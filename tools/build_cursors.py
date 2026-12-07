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
    css = ":root{\n" + "\n".join(rules) + "\n}\n"
    open(CSS, "w", encoding="utf-8", newline="\n").write(css)
    print("wrote", CSS, len(css), "chars")


if __name__ == "__main__":
    main()
