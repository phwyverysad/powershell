import os, base64, json

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
icons_dir = r"C:\Users\woran\OneDrive\เอกสาร\My_Project\discord-phoenix\assets\icons"

variants = [
    ("phoenix", "Discord Phoenix", "ตัวหลักสายพลัง / เกิดใหม่พร้อมฟีเจอร์จัดเต็ม", "The main phoenix build with the full feature set."),
    ("titan", "Discord Titan", "ตัวใหญ่ รองรับงานหนักหรือเซิร์ฟเวอร์เยอะ", "Heavy-duty build for large servers and workloads."),
    ("hydra", "Discord Hydra", "ตัวแยกหลายหัว ใช้รันหลายโปรไฟล์หรือบอทพร้อมกัน", "Run multiple profiles or bots side by side."),
    ("valkyrie", "Discord Valkyrie", "ตัวรันเร็ว คล่องตัว ตอบสนองไว", "Fast, lightweight and responsive."),
    ("atlas", "Discord Atlas", "ตัวศูนย์กลางรวมทุกบัญชีและข้อมูล", "A central hub for accounts and data."),
    ("griffin", "Discord Griffin", "ตัวผสมผสานฟีเจอร์ทั้งทำงานและเล่นเกม", "Balanced for work and play."),
    ("orion", "Discord Orion", "ตัวสอดส่อง เน้นการมอนิเตอร์เซิร์ฟเวอร์", "Focused on server monitoring."),
    ("kraken", "Discord Kraken", "ตัวจัดการเบื้องหลังหรือไฟล์ขนาดใหญ่", "Background jobs and large files."),
    ("genesis", "Discord Genesis", "ตัวเริ่มต้น บิลด์ทดลองโครงสร้างใหม่", "A fresh experimental build."),
    ("cerberus", "Discord Cerberus", "ตัวเฝ้าระวังและป้องกัน เน้นความปลอดภัยหรือบัญชีแอดมิน", "Guardian build with a security focus."),
    ("helios", "Discord Helios", "ตัวสว่าง เน้นโหมดสว่าง คมชัด และอ่านง่าย", "Bright, crisp and easy to read."),
    ("chronos", "Discord Chronos", "ตัวควบคุมเวลา เน้นการตั้งเวลาแจ้งเตือน บอท หรือรันอัตโนมัติ", "Timers, reminders and automation."),
]

lines = []
lines.append("const DP_INSTALLER = 'https://raw.githubusercontent.com/phwyverysad/discord-phoenix/main/install.ps1';")
lines.append("function dpCmd(verb, slug) {")
lines.append("  return \"$ProgressPreference='SilentlyContinue'; $local=Join-Path $env:LOCALAPPDATA 'phwyverysad\\\\discord-phoenix\\\\install.ps1'; $f=Join-Path $env:TEMP 'discord-phoenix-install.ps1'; if (Test-Path $local) { $f=$local } else { Invoke-WebRequest '\" + DP_INSTALLER + \"' -OutFile $f -UseBasicParsing }; powershell.exe -NoProfile -ExecutionPolicy Bypass -File $f -\" + verb + \" \" + slug + \" -NoGui\";")
lines.append("}")
lines.append("function dpBaseCmd() {")
lines.append("  return \"$ProgressPreference='SilentlyContinue'; $local=Join-Path $env:LOCALAPPDATA 'phwyverysad\\\\discord-phoenix\\\\install.ps1'; $f=Join-Path $env:TEMP 'discord-phoenix-install.ps1'; if (Test-Path $local) { $f=$local } else { Invoke-WebRequest '\" + DP_INSTALLER + \"' -OutFile $f -UseBasicParsing }; powershell.exe -NoProfile -ExecutionPolicy Bypass -File $f -PrepareBase -NoGui\";")
lines.append("}")
lines.append("function dpBatchCmd(verb, slugs) {")
lines.append("  return \"$ProgressPreference='SilentlyContinue'; $local=Join-Path $env:LOCALAPPDATA 'phwyverysad\\\\discord-phoenix\\\\install.ps1'; $f=Join-Path $env:TEMP 'discord-phoenix-install.ps1'; if (Test-Path $local) { $f=$local } else { Invoke-WebRequest '\" + DP_INSTALLER + \"' -OutFile $f -UseBasicParsing }; powershell.exe -NoProfile -ExecutionPolicy Bypass -File $f -\" + verb + \" '\" + slugs.join(',') + \"' -NoGui\";")
lines.append("}")
lines.append("function dpBaseRemoveCmd() {")
lines.append("  return \"$ProgressPreference='SilentlyContinue'; $d=Join-Path $env:LOCALAPPDATA 'DiscordPhoenix'; $s=Join-Path $env:LOCALAPPDATA 'Sunbird'; Get-Process Discord -ErrorAction SilentlyContinue | Where-Object { $_.Path -like ($d + '\\app\\*') } | Stop-Process -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 500; foreach($p in @($d,$s)){ for($i=0;$i -lt 8;$i++){ if(-not (Test-Path $p)){ break }; Remove-Item $p -Recurse -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 300 } }; Remove-Item (Join-Path $env:TEMP 'windows-x64-setup.exe') -Force -ErrorAction SilentlyContinue; Remove-Item (Join-Path $env:TEMP 'DiscordPhoenixSetup.exe') -Force -ErrorAction SilentlyContinue; Write-Host 'Base files removed'\";")
lines.append("}")
lines.append("const DISCORD_ITEMS = [")
for slug, name, th, en in variants:
    p = os.path.join(icons_dir, slug + '.png')
    b64 = base64.b64encode(open(p, 'rb').read()).decode('ascii')
    lines.append("  {")
    lines.append(f"    id: 'discord-{slug}',")
    lines.append(f"    name: '{name}',")
    lines.append(f"    desc: {{ th: '{th}', en: '{en}' }},")
    lines.append(f"    iconUrl: 'data:image/png;base64,{b64}',")
    lines.append(f"    cmd: dpCmd('Install', '{slug}'),")
    lines.append(f"    installCmd: dpCmd('Install', '{slug}'),")
    lines.append(f"    uninstallCmd: dpCmd('Uninstall', '{slug}'),")
    lines.append("    noDetect: true,")
    lines.append("    installed: false")
    lines.append("  },")
lines.append("];")
lines.append("catalogData.unshift({")
lines.append("  id: 'discord',")
lines.append("  name: { th: 'ดิสคอร์ด', en: 'Discord' },")
lines.append("  icon: 'discord',")
lines.append("  subCategories: [{")
lines.append("    id: 'variants',")
lines.append("    name: { th: 'ทั้ง 12 ชุด', en: 'All 12 variants' },")
lines.append("    items: DISCORD_ITEMS")
lines.append("  }]")
lines.append("});")

out = os.path.join(root, 'src', 'discord-catalog.js')
open(out, 'w', encoding='utf-8', newline='\n').write('\n'.join(lines))
print('wrote', out, len('\n'.join(lines)), 'chars')
