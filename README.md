# Install Discord Phoenix Custom — Windows Installer

โปรแกรม Launcher สำหรับติดตั้งและปรับแต่ง Windows พัฒนาด้วย **HTML5 / Tailwind CSS / Vanilla JS** ไฟล์เดียว และรันเป็น **Desktop GUI ไร้ขอบ ขอบมน พื้นหลังขาว-ชมพูอ่อน** ผ่าน PowerShell + Microsoft Edge WebView2

---

## วิธีใช้งานด่วน (One-Liner)

เปิด **PowerShell** (แนะนำ Run as Administrator) แล้ววางคำสั่งนี้:

```powershell
irm https://raw.githubusercontent.com/phwyverysad/powershell/main/launcher.ps1 | iex
```

หรือรันในเครื่อง:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\launcher.ps1
```

---

## คุณสมบัติเด่น

- **Single-file HTML UI** — UI ทั้งหมดอยู่ใน `index.html` ไฟล์เดียว (Tailwind CDN + Vanilla JS) ฝังเข้า launcher แบบ gzip+base64
- **Frameless rounded window** — หน้าต่างไร้ขอบ มุมโค้งมนแบบ native Windows 11 (DWM) พร้อมเงา
- **ลากหน้าต่างได้** — คลิกค้างที่แถบด้านบนเพื่อเลื่อนโปรแกรม รองรับการย่อ/ขยาย/ปิดที่มุมขวาบน
- **ธีมขาว-ชมพูอ่อน** — พื้นผิวสีขาวสะอาด เส้นขอบและไฮไลต์ชมพูอ่อน พร้อมเลเยอร์การ์ดที่ชัดเจน
- **Discord 12 variants** — ติดตั้ง/ถอนการติดตั้งแยกกันได้ทีละตัว:
  Phoenix, Titan, Hydra, Valkyrie, Atlas, Griffin, Orion, Kraken, Genesis, Cerberus, Helios, Chronos
- **Base gating** — ตอนเปิดแอพ ถ้ายังไม่มีไฟล์ฐาน Discord Phoenix จะแสดงป๊อปอัปให้ดาวน์โหลดก่อน (aria2c) และล็อกการ์ด Discord ทั้ง 12 ตัวจนกว่าฐานจะพร้อม
- **Windows catalog** — แอปติดตั้งผ่าน winget, Windows apps, Defender, Tweaks, Network
- **ค้นหา + เลือกหลายรายการ + Live log** — สตรีม log แบบเรียลไทม์ ไม่ทำให้ UI ค้าง
- **TH / EN** — สลับภาษาได้จากปุ่มมุมขวาบน
- **My Melody cursor set** — เคอร์เซอร์ชุด My Melody Ver. 2.0 ขนาด 40px และ **บังคับใช้เคอร์เซอร์ของแอปเมื่อเมาส์อยู่เหนือหน้าต่างโปรแกรม**
- **Input hardening** — ปิดการเลือก/ไฮไลต์ข้อความในแอป และบล็อก F12, Ctrl+Shift+I/J/C, Ctrl+U/S/P, คลิกขวา

> หมายเหตุ: Discord variants ใช้ตัวติดตั้งจากโปรเจกต์ [`phwyverysad/discord-phoenix`](https://github.com/phwyverysad/discord-phoenix) และดาวน์โหลดสคริปต์ตอนติดตั้ง

---

## ความต้องการของระบบ

- Windows 10/11 (แนะนำ Windows 11 สำหรับมุมโค้งแบบ DWM)
- Microsoft Edge WebView2 Runtime (มากับ Windows 11 / Edge รุ่นใหม่)
- PowerShell 5.1+
- winget (สำหรับรายการที่ติดตั้งผ่าน winget)

---

## โครงสร้างโปรเจกต์

```
launcher.ps1            # ไฟล์รันจริง (HTML ฝัง + WPF/WebView2 host)
run.ps1                 # ชุดเดียวกับ launcher.ps1 สำหรับรันในเครื่อง
index.html              # UI ที่ build แล้ว (ไฟล์เดียว)
generate_launcher.py    # สร้าง launcher.ps1 / run.ps1 จาก index.html
src/
  app.template.html     # เทมเพลต UI (Tailwind + Vanilla JS)
  catalogData.js        # แคตตาล็อก Windows apps
  discord-catalog.js    # 12 Discord variants + ไอคอน
  cursors.css           # data-URI cursors (My Melody)
assets/cursors/         # ไฟล์ PNG ของเคอร์เซอร์ + LICENSE
tools/
  build_discord_catalog.py
  build_web.py
  build_cursors.py
  extract_catalog.py
  patch_generator.py
```

---

## การ build (สำหรับพัฒนา)

```powershell
python -I tools\build_cursors.py
python -I tools\build_discord_catalog.py
python -I tools\build_web.py
python -I generate_launcher.py
```

---

## เครดิตและสัญญาอนุญาต

- **My Melody Ver. 2.0 Cursor Set** โดย [Cursors-4U.com](https://www.cursors-4u.com) — สัญญาอนุญาต CC BY-NC 4.0 (ดู `assets/cursors/LICENSE-MyMelody.txt`) ใช้เพื่อการไม่แสวงหากำไรพร้อมระบุที่มา
- **Discord Phoenix / Sunbird** — โปรเจกต์ดิสคอร์ดที่เกี่ยวข้อง
- UI framework: Tailwind CSS, Geist font, Noto Sans Thai, Microsoft Edge WebView2

---

## Validation

- ตรวจสอบ winget ID ทั้งหมด 184 รายการ: 180 ใช้งานได้, 4 รายการแก้ ID เป็นตัวใหม่แล้ว
- ตรวจสอบ Microsoft Store ID 45 รายการ: 38 ใช้งานได้, 7 รายการถูก Microsoft ถอดออกจาก Store (ทำเครื่องหมาย "ไม่พร้อมใช้งาน")
- ทดสอบติดตั้ง + ถอนการติดตั้งจริงผ่าน GUI/คำสั่งเดียวกับแอป: 7-Zip, Notepad++, Everything, Rufus, ShareX, VS Code, Feedback Hub (Store), Discord Hydra, AutoHotkey v1, Sniffnet
- บางตัวติดตั้งแบบมีหน้าต่าง (FreeFileSync, TeleGuard) เพราะผู้พัฒนาไม่มี silent switch
- แอปที่ต้องใช้สิทธิ์ผู้ดูแล ระบบจะเรียก UAC ให้อัตโนมัติ (winget/msiexec/installer)
