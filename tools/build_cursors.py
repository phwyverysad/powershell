import base64
import os
import struct
import sys
import zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else r"C:\Users\woran\Downloads\My-Melody-Ver-2-0-Cursor-Set-4dbb3e1b"
OUT = os.path.join(ROOT, "assets", "cursors")
CSS = os.path.join(ROOT, "src", "cursors.css")

WANT = [
    ("default", "Sanrio - My Melody Ver. 2.0 Pointer_32-48-64.ani", "auto"),
    ("pointer", "Sanrio - My Melody Ver. 2.0 Link Select_32-48-64.ani", "pointer"),
    ("text", "text_32-48-64.ani", "text"),
    ("move", "move_32-48-64.ani", "move"),
    ("not", "unavailable_32-48-64.ani", "not-allowed"),
]


def walk_chunks(data, out):
    pos, end = 0, len(data)
    while pos + 8 <= end:
        cid = data[pos:pos + 4]
        size = struct.unpack("<I", data[pos + 4:pos + 8])[0]
        payload = data[pos + 8:pos + 8 + size]
        if cid == b"icon":
            out.append(payload)
        elif cid == b"LIST":
            if payload[:4] == b"fram":
                walk_chunks(payload[4:], out)
        pos += 8 + size + (size & 1)


def riff_icons(data):
    if data[:4] != b"RIFF":
        raise ValueError("not a RIFF file")
    out = []
    walk_chunks(data[12:], out)
    return out


def parse_cur(blob, want_w=48):
    reserved, ctype, count = struct.unpack("<HHH", blob[:6])
    entries = []
    for i in range(count):
        off = 6 + i * 16
        w, h, colors, res, hx, hy, size, offset = struct.unpack("<BBBBHHII", blob[off:off + 16])
        entries.append((w or 256, h or 256, hx, hy, size, offset))
    pick = None
    for e in entries:
        if e[0] == want_w:
            pick = e
            break
    if pick is None:
        pick = max(entries, key=lambda e: e[0])
    w, h, hx, hy, size, offset = pick
    img = blob[offset:offset + size]
    if img[:8] == b"\x89PNG\r\n\x1a\n":
        return w, h, hx, hy, img
    bi_size, bi_w, bi_h, planes, bpp, comp = struct.unpack("<IiiHHI", img[:24])
    if comp != 0 or bpp != 32:
        raise ValueError(f"unsupported cursor bitmap bpp={bpp} comp={comp}")
    pix = img[bi_size:]
    xor_size = w * h * 4
    xor = pix[:xor_size]
    mask_stride = ((w + 31) // 32) * 4
    mask = pix[xor_size:xor_size + mask_stride * h]
    rows = []
    any_alpha = any(xor[i + 3] for i in range(0, len(xor), 4))
    for y in range(h):
        src = (h - 1 - y) * w * 4
        row = bytearray()
        for x in range(w):
            b, g, r, a = xor[src + x * 4:src + x * 4 + 4]
            if not any_alpha:
                a = 255
            if mask:
                mx = x >> 3
                bit = 0x80 >> (x & 7)
                if mask[y * mask_stride + mx] & bit:
                    a = 0
            row += bytes((r, g, b, a))
        rows.append(bytes(row))
    return w, h, hx, hy, png(w, h, rows)


def png(w, h, rows):
    def chunk(tag, payload):
        return struct.pack(">I", len(payload)) + tag + payload + struct.pack(">I", zlib.crc32(tag + payload) & 0xFFFFFFFF)
    raw = b"".join(b"\x00" + r for r in rows)
    return (b"\x89PNG\r\n\x1a\n"
            + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(raw, 9))
            + chunk(b"IEND", b""))


def main():
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(os.path.dirname(CSS), exist_ok=True)
    rules = []
    for key, filename, keyword in WANT:
        path = os.path.join(SRC, filename)
        icons = riff_icons(open(path, "rb").read())
        if not icons:
            raise SystemExit(f"no icon chunk in {filename}")
        w, h, hx, hy, data = parse_cur(icons[0], 48)
        png_path = os.path.join(OUT, key + ".png")
        open(png_path, "wb").write(data)
        b64 = base64.b64encode(data).decode("ascii")
        rules.append(f'  --cur-{key}:url("data:image/png;base64,{b64}") {hx} {hy},{keyword};')
        print(f"{key:8s} {w}x{h} hotspot=({hx},{hy}) png={len(data)}B  {filename}")
    # build forced app cursor (.cur) at 40px from the default 48px frame
    dw, dh, ddata = None, None, None
    icons = riff_icons(open(os.path.join(SRC, WANT[0][1]), "rb").read())
    dw, dh, dhx, dhy, ddata = parse_cur(icons[0], 48)
    dw, dh, drows = decode_png(ddata)
    nw = 40
    nrows = resize_rgba(dw, dh, drows, nw, nw)
    write_cur(os.path.join(OUT, "app.cur"), nw, nw, nrows, 0, 0)
    app_png = png(nw, nw, nrows)
    open(os.path.join(OUT, "app.png"), "wb").write(app_png)
    print("app.cur/app.png 40x40")

    app_b64 = base64.b64encode(open(os.path.join(OUT, "app.png"), "rb").read()).decode("ascii")
    rules.append(f'  --cur-app:url("data:image/png;base64,{app_b64}");')
    css = ":root{\n" + "\n".join(rules) + "\n}\n"
    open(CSS, "w", encoding="utf-8", newline="\n").write(css)
    print("wrote", CSS, len(css), "chars")




def decode_png(data):
    assert data[:8] == b"\x89PNG\r\n\x1a\n"
    pos, w, h, ct, bd = 8, 0, 0, 0, 0
    idat = b""
    while pos < len(data):
        ln = struct.unpack(">I", data[pos:pos + 4])[0]
        tag = data[pos + 4:pos + 8]
        payload = data[pos + 8:pos + 8 + ln]
        if tag == b"IHDR":
            w, h, bd, ct, comp, filt, inter = struct.unpack(">IIBBBBB", payload)
            if bd != 8 or ct != 6 or inter != 0:
                raise ValueError(f"unsupported png {bd}/{ct}/{inter}")
        elif tag == b"IDAT":
            idat += payload
        elif tag == b"IEND":
            break
        pos += 12 + ln
    raw = zlib.decompress(idat)
    stride = w * 4
    rows = []
    prev = bytearray(stride)
    p = 0
    for y in range(h):
        f = raw[p]; p += 1
        line = bytearray(raw[p:p + stride]); p += stride
        if f == 1:
            for i in range(4, stride):
                line[i] = (line[i] + line[i - 4]) & 255
        elif f == 2:
            for i in range(stride):
                line[i] = (line[i] + prev[i]) & 255
        elif f == 3:
            for i in range(stride):
                a = line[i - 4] if i >= 4 else 0
                line[i] = (line[i] + ((a + prev[i]) >> 1)) & 255
        elif f == 4:
            for i in range(stride):
                a = line[i - 4] if i >= 4 else 0
                b = prev[i]
                c = prev[i - 4] if i >= 4 else 0
                pa, pb, pc = abs(b - c), abs(a - c), abs(a + b - 2 * c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                line[i] = (line[i] + pr) & 255
        rows.append(bytes(line))
        prev = line
    return w, h, rows


def resize_rgba(w, h, rows, nw, nh):
    src = []
    for row in rows:
        r = []
        for x in range(w):
            r.append(tuple(row[x * 4:x * 4 + 4]))
        src.append(r)
    out = []
    for y in range(nh):
        sy = (y + 0.5) * h / nh - 0.5
        y0 = max(0, min(h - 1, int(sy)))
        y1 = max(0, min(h - 1, y0 + 1))
        fy = sy - int(sy) if sy >= 0 else 0
        row = bytearray()
        for x in range(nw):
            sx = (x + 0.5) * w / nw - 0.5
            x0 = max(0, min(w - 1, int(sx)))
            x1 = max(0, min(w - 1, x0 + 1))
            fx = sx - int(sx) if sx >= 0 else 0
            px = []
            for c in range(4):
                a = src[y0][x0][c] * (1 - fx) + src[y0][x1][c] * fx
                b = src[y1][x0][c] * (1 - fx) + src[y1][x1][c] * fx
                px.append(int(round(a * (1 - fy) + b * fy)))
            row += bytes(px)
        out.append(row)
    return out


def write_cur(path, w, h, rows, hx, hy):
    xor = bytearray()
    for y in range(h - 1, -1, -1):
        row = rows[y]
        for x in range(w):
            r, g, b, a = row[x * 4:x * 4 + 4]
            xor += bytes((b, g, r, a))
    stride = ((w + 31) // 32) * 4
    mask = bytearray()
    for y in range(h - 1, -1, -1):
        line = bytearray(stride)
        row = rows[y]
        for x in range(w):
            if row[x * 4 + 3] == 0:
                line[x >> 3] |= 0x80 >> (x & 7)
        mask += line
    bih = struct.pack("<IiiHHIIiiII", 40, w, h * 2, 1, 32, 0, len(xor) + len(mask), 0, 0, 0, 0)
    data = bytes(bih) + bytes(xor) + bytes(mask)
    entry = struct.pack("<BBBBHHII", w & 255, h & 255, 0, 0, hx, hy, len(data), 22)
    blob = struct.pack("<HHH", 0, 2, 1) + entry + data
    open(path, "wb").write(blob)


if __name__ == "__main__":
    main()
