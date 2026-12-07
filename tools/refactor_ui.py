import os, re

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(root, 'src', 'app.template.html')
s = open(p, encoding='utf-8').read()

# brand subtitle
s = s.replace('        <span class="brand-sub">Windows Studio</span>\n', '')

# titlebar center -> language pill
s = s.replace('    <div class="titlebar-center"><span id="modeDot" class="dot gray"></span><span id="modeLabel">Preview</span></div>\n', '')
s = s.replace('    <div class="window-controls">', '    <button id="btnLang" class="lang-pill">EN</button>\n    <div class="window-controls">')

# sidebar
start = s.index('    <aside id="sidebar">')
end = s.index('    </aside>', start) + len('    </aside>')
s = s[:start] + s[end:]

# main top -> topbar (reuse search)
start = s.index('      <div class="main-top">')
hero_start = s.index('      <section class="hero">')
ss = s.index('          <label class="search">', start)
se = s.index('          </label>', ss) + len('          </label>')
search = s[ss:se]
topbar = '''      <div class="topbar">
        <nav id="mainNav" class="nav-list"></nav>
        <div class="top-actions">
''' + search + '''
        </div>
      </div>

'''
s = s[:start] + topbar + s[hero_start:]

# hero
start = s.index('      <section class="hero">')
end = s.index('      <div id="subBar"', start)
s = s[:start] + s[end:]

# aside bottom note
start = s.index('      <div class="tray-note" style="padding:0 4px">')
end = s.index('</div>\n', start) + len('</div>\n')
s = s[:start] + s[end:]

# CSS additions
css = '''
/* ── minimal layout: top navigation ─────────────────────────── */
#workspace{grid-template-columns:minmax(0,1fr) 306px}
#sidebar{display:none}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:14px;flex-wrap:wrap}
#mainNav{display:flex;flex-direction:row;align-items:center;gap:3px;flex-wrap:wrap;background:rgba(255,255,255,.55);border:1px solid var(--line-2);border-radius:13px;padding:4px;box-shadow:var(--shadow-xs);max-width:100%;overflow-x:auto}
#mainNav .nav-item{width:auto;height:32px;padding:0 11px;gap:7px;font-size:11.5px;white-space:nowrap;border-radius:9px}
#mainNav .nav-item .nav-count{background:transparent;padding:0 0 0 2px;min-width:0;font-size:9.5px;color:var(--muted-2)}
#mainNav .nav-item.active{background:var(--ink);color:#fff;box-shadow:var(--shadow-sm)}
#mainNav .nav-item.active .nav-count{color:rgba(255,255,255,.65);background:transparent}
.lang-pill{height:28px;min-width:38px;padding:0 10px;border:1px solid var(--line);border-radius:8px;font-size:10px;font-weight:650;color:var(--muted);background:rgba(255,255,255,.55);margin-right:2px}
.lang-pill:hover{background:#fff;color:var(--ink)}
#main{padding:18px 24px 28px}
.section-head{margin-top:12px}
@media(max-width:1200px){#workspace{grid-template-columns:minmax(0,1fr) 280px}}
@media(max-width:1050px){#workspace{grid-template-columns:minmax(0,1fr)}#aside{display:none}}
'''
s = s.replace('</style>', css + '</style>')

# JS: default main = discord
s = s.replace("let activeMain = 'install';", "let activeMain = 'discord';")
s = s.replace("const MAIN_ICON = { install:'download', winapps:'package', defender:'shield', tweaks:'sliders', network:'globe' };",
              "const MAIN_ICON = { discord:'discord', install:'download', winapps:'package', defender:'shield', tweaks:'sliders', network:'globe' };")
s = s.replace("const INSTALL_MAINS = new Set(['install','winapps']);",
              "const INSTALL_MAINS = new Set(['discord','install','winapps']);")
# add discord icon
s = s.replace("  lock:'<rect x=\"5\" y=\"10\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/>'",
              "  lock:'<rect x=\"5\" y=\"10\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/>',\n  discord:'<path d=\"M7 8.5c3.3-1.5 6.7-1.5 10 0M6.5 16c3.7 2 7.3 2 11 0M8 7.5 7 5m9 2.5L17 5M6 9c-1.5 4-1.5 8 0 10m12-10c1.5 4 1.5 8 0 10M9 13h.01M15 13h.01\"/>'")

# remove renderStats function
s = re.sub(r"function renderStats\(\) \{.*?\n\}\n\n", "", s, flags=re.S)
s = s.replace("  renderStats();\n", "")
s = s.replace("  $('#statSelected').textContent = String(count);\n", "")

# remove crumbs in renderGrid
s = s.replace("  $('#crumbMain').textContent = query ? (lang === 'th' ? 'ค้นหา' : 'Search') : L(cat.name);\n  $('#crumbSub').textContent = query ? (lang === 'th' ? 'ทั้งหมด' : 'All') : (activeSub === 'all' ? t('all') : L(cat.subCategories.find(s => s.id === activeSub)?.name));\n", "")

# i18n: button text + remove mode
s = s.replace("  $('#btnLang').querySelector('span').textContent = lang === 'th' ? 'English' : 'ไทย';\n  $('#modeLabel').textContent = hasBridge ? t('desktop') : t('preview');\n  $('#modeDot').classList.toggle('gray', !hasBridge);",
              "  $('#btnLang').textContent = lang === 'th' ? 'EN' : 'TH';")

# boot mode lines
s = s.replace("$('#modeLabel').textContent = hasBridge ? t('desktop') : t('preview');\n$('#modeDot').classList.toggle('gray', !hasBridge);\n", "")

# Discord placeholder after catalog
s = s.replace("/*__CATALOG__*/\n", "/*__CATALOG__*/\n/*__DISCORD__*/\n")

open(p, 'w', encoding='utf-8', newline='\n').write(s)
print('refactored')
