import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const PORT = 9333;
const targetUrl = process.argv[2] || 'http://localhost:8765/index.html';
const runCount = Number(process.argv[3] || 3);
const profile = mkdtempSync(join(tmpdir(), 'lumen-bench-'));

const edge = spawn(EDGE, [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--disable-background-networking',
    '--disable-sync',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    '--window-size=1366,768',
    'about:blank'
], { stdio: 'ignore' });

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitEndpoint() {
    for (let i = 0; i < 120; i++) {
        try {
            const response = await fetch(`http://127.0.0.1:${PORT}/json/version`);
            if (response.ok) return;
        } catch {}
        await sleep(150);
    }
    throw new Error('edge devtools endpoint not ready');
}

async function pageTarget() {
    for (let i = 0; i < 60; i++) {
        const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
        const page = list.find(item => item.type === 'page');
        if (page) return page;
        try { await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' }); } catch {}
        await sleep(150);
    }
    throw new Error('no page target');
}

class Cdp {
    constructor(url) {
        this.ws = new WebSocket(url);
        this.id = 0;
        this.pending = new Map();
        this.events = new Map();
        this.ready = new Promise((resolve, reject) => {
            this.ws.onopen = resolve;
            this.ws.onerror = reject;
        });
        this.ws.onmessage = event => {
            const message = JSON.parse(event.data);
            if (message.id && this.pending.has(message.id)) {
                const pending = this.pending.get(message.id);
                this.pending.delete(message.id);
                if (message.error) pending.reject(new Error(JSON.stringify(message.error)));
                else pending.resolve(message.result);
            } else if (message.method) {
                for (const handler of this.events.get(message.method) || []) handler(message.params);
            }
        };
    }
    async send(method, params = {}) {
        await this.ready;
        return new Promise((resolve, reject) => {
            const id = ++this.id;
            this.pending.set(id, { resolve, reject });
            this.ws.send(JSON.stringify({ id, method, params }));
        });
    }
    on(method, handler) {
        const handlers = this.events.get(method) || [];
        handlers.push(handler);
        this.events.set(method, handlers);
    }
    once(method, timeout = 30000) {
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => reject(new Error('timeout ' + method)), timeout);
            const handler = params => {
                clearTimeout(timer);
                this.events.set(method, (this.events.get(method) || []).filter(item => item !== handler));
                resolve(params);
            };
            this.on(method, handler);
        });
    }
    close() {
        try { this.ws.close(); } catch {}
    }
}

const OBSERVER = `window.__lt = [];
try {
    new PerformanceObserver(list => {
        for (const entry of list.getEntries()) window.__lt.push({ d: Math.round(entry.duration), s: Math.round(entry.startTime) });
    }).observe({ type: 'longtask', buffered: true });
} catch (e) {}`;

const BENCH = `(async () => {
    await new Promise(r => { if (document.readyState === 'complete') r(); else addEventListener('load', r, { once: true }); });
    await new Promise(r => setTimeout(r, 400));
    const nav = performance.getEntriesByType('navigation')[0] || {};
    const paints = performance.getEntriesByType('paint').map(p => [p.name, Math.round(p.startTime)]);
    const lt = window.__lt || [];
    let target = null;
    for (const el of document.querySelectorAll('*')) {
        const style = getComputedStyle(el);
        if (el.scrollHeight > el.clientHeight + 40 && (style.overflowY === 'auto' || style.overflowY === 'scroll')) { target = el; break; }
    }
    let times = [];
    const start = performance.now();
    let last = start;
    await new Promise(resolve => {
        function step(now) {
            times.push(now - last);
            last = now;
            if (now - start < 2500) {
                if (target) target.scrollTop += 14; else window.scrollBy(0, 14);
                requestAnimationFrame(step);
            } else resolve();
        }
        requestAnimationFrame(step);
    });
    times = times.slice(2);
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    const sorted = [...times].sort((a, b) => a - b);
    const p95 = sorted[Math.floor(sorted.length * 0.95)];
    const overlay = document.querySelector('.confirm-overlay') || document.querySelector('.log-overlay');
    let overlayMs = null;
    let blurFps = null;
    let blurFrameAvg = null;
    let blurP95 = null;
    if (overlay) {
        overlay.style.display = 'flex';
        overlay.style.visibility = 'visible';
        overlay.style.opacity = '1';
        overlay.style.transition = 'none';
        const t0 = performance.now();
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r())));
        overlayMs = Math.round(performance.now() - t0);
        let blurTimes = [];
        const blurStart = performance.now();
        let blurLast = blurStart;
        await new Promise(resolve => {
            function step(now) {
                blurTimes.push(now - blurLast);
                blurLast = now;
                if (now - blurStart < 1500) {
                    if (target) target.scrollTop += 20; else window.scrollBy(0, 20);
                    requestAnimationFrame(step);
                } else resolve();
            }
            requestAnimationFrame(step);
        });
        blurTimes = blurTimes.slice(2);
        if (blurTimes.length) {
            const blurAvg = blurTimes.reduce((a, b) => a + b, 0) / blurTimes.length;
            const blurSorted = [...blurTimes].sort((a, b) => a - b);
            blurFps = Math.round(1000 / blurAvg);
            blurFrameAvg = +blurAvg.toFixed(2);
            blurP95 = +blurSorted[Math.floor(blurSorted.length * 0.95)].toFixed(2);
        }
        overlay.style.display = '';
        overlay.style.visibility = '';
        overlay.style.opacity = '';
        overlay.style.transition = '';
    }
    return {
        dcl: Math.round(nav.domContentLoadedEventEnd || 0),
        load: Math.round(nav.loadEventEnd || 0),
        fcp: (paints.find(p => p[0] === 'first-contentful-paint') || [])[1] ?? null,
        longTasks: lt.length,
        longTaskMs: lt.reduce((a, b) => a + b.d, 0),
        maxLongTask: lt.length ? Math.max(...lt.map(x => x.d)) : 0,
        fps: Math.round(1000 / avg),
        frameAvg: +avg.toFixed(2),
        p95: +p95.toFixed(2),
        overlayMs,
        blurFps,
        blurFrameAvg,
        blurP95,
        nodes: document.getElementsByTagName('*').length,
        sheets: document.styleSheets.length
    };
})()`;

await waitEndpoint();
const results = [];

for (let run = 1; run <= runCount; run++) {
    const target = await pageTarget();
    const cdp = new Cdp(target.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.send('Network.clearBrowserCache');
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', { source: OBSERVER });
    const loaded = cdp.once('Page.loadEventFired');
    await cdp.send('Page.navigate', { url: targetUrl + (targetUrl.includes('?') ? '&' : '?') + 'bench=' + Date.now() });
    await loaded.catch(() => {});
    const evaluated = await cdp.send('Runtime.evaluate', { expression: BENCH, awaitPromise: true, returnByValue: true });
    results.push(evaluated.result.value);
    cdp.close();
    await sleep(500);
}

edge.kill();
try { rmSync(profile, { recursive: true, force: true }); } catch {}

function median(values) {
    const sorted = [...values].sort((a, b) => a - b);
    return sorted.length ? sorted[Math.floor(sorted.length / 2)] : null;
}

const keys = ['dcl', 'load', 'fcp', 'longTasks', 'longTaskMs', 'maxLongTask', 'fps', 'frameAvg', 'p95', 'overlayMs', 'blurFps', 'blurFrameAvg', 'blurP95', 'nodes', 'sheets'];
const summary = {};
for (const key of keys) {
    const values = results.map(result => result[key]).filter(value => typeof value === 'number');
    summary[key] = values.length ? median(values) : null;
}

console.log(JSON.stringify({ url: targetUrl, runs: results, median: summary }, null, 2));
