import json
import re
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "build", "catalog_raw.json")
OUT = os.path.join(ROOT, "src", "catalogData.js")

data = json.load(open(SRC, encoding="utf-8"))


def clean_store(value):
    m = re.search(r"[0-9A-Z]{12,}", str(value or ""))
    return m.group(0) if m else ""


def clean_cmd(value):
    s = str(value or "")
    s = re.sub(r'(["\'])\s*,\s*//[^\r\n]*', r"\1", s)
    s = re.sub(r"\s+//\s+(Package|globally|Skype|https?://)[^\r\n]*", "", s)
    return s.strip().strip(",")


def ids_of(it):
    out = []
    if it.get("wingetId"):
        out.append(str(it["wingetId"]).strip())
    for w in it.get("wingetIds") or []:
        if w and str(w).strip() not in out:
            out.append(str(w).strip())
    return out


def winget_install(wid, source=None):
    cmd = f"winget install --id {wid} --accept-source-agreements --accept-package-agreements --disable-interactivity"
    if source:
        cmd += f" --source {source}"
    return cmd


def winget_uninstall(wid, source=None):
    cmd = f"winget uninstall --id {wid} --accept-source-agreements --disable-interactivity"
    if source:
        cmd += f" --source {source}"
    return cmd


def appx_list(value):
    if isinstance(value, list):
        return [str(x) for x in value if x]
    s = str(value or "").strip()
    if s.startswith("["):
        try:
            return [str(x) for x in json.loads(s)]
        except Exception:
            return []
    return [s] if s and s not in ("[", "]") else []


def reregister(names):
    ps = "; ".join(
        f"Get-AppxPackage -Name '{n}' | ForEach-Object {{ Add-AppxPackage -DisableDevelopmentMode -Register (Join-Path $_.InstallLocation 'AppxManifest.xml') -ErrorAction SilentlyContinue }}"
        for n in names
    )
    return ps


def remove_appx(names):
    ps = "; ".join(
        f"Get-AppxPackage -Name '{n}' | Remove-AppxPackage -ErrorAction SilentlyContinue"
        for n in names
    )
    return ps


def generic_uninstall(display_pattern):
    return (
        f"$u=@('HKLM:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*',"
        f"'HKLM:\\Software\\WOW6432Node\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*',"
        f"'HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\*') | "
        f"ForEach-Object {{ Get-ItemProperty $_ -ErrorAction SilentlyContinue }} | "
        f"Where-Object {{ $_.DisplayName -like '*{display_pattern}*' }} | Select-Object -First 1; "
        f"if($u){{ if($u.QuietUninstallString){{ Start-Process cmd -ArgumentList '/c',$u.QuietUninstallString -Verb RunAs -Wait }} "
        f"elseif($u.UninstallString -match 'msiexec'){{ Start-Process msiexec -ArgumentList '/x',$u.PSChildName,'/qn','/norestart' -Verb RunAs -Wait }} "
        f"else {{ Start-Process cmd -ArgumentList '/c',($u.UninstallString + ' /S') -Verb RunAs -Wait }} }} "
        f"else {{ Write-Host 'Not installed' -ForegroundColor Yellow }}"
    )


def direct_install(name, url_cmd):
    return f"$f=Join-Path $env:TEMP '{name}'; {url_cmd}; Start-Process $f -Wait"


UNAVAILABLE_MSG = "Write-Host 'This app is no longer available from the Microsoft Store; it can only be removed if already installed.' -ForegroundColor Yellow"

CORR = {
    # install catalog - valid winget IDs
    "external-app-ungoogled-chromium": {"wingetId": "eloston.ungoogled-chromium"},
    "external-app-unigetui": {"wingetId": "Devolutions.UniGetUI"},
    # install catalog - missing install methods
    "external-app-autohotkey-v1": {
        "installCmd": "Invoke-WebRequest 'https://www.autohotkey.com/download/ahk-install.exe' -OutFile (Join-Path $env:TEMP 'ahk-v1-install.exe') -UseBasicParsing; Start-Process (Join-Path $env:TEMP 'ahk-v1-install.exe') -ArgumentList '/S' -Verb RunAs -Wait",
        "uninstallCmd": "if(Test-Path 'C:\Program Files\AutoHotkey\AutoHotkey.exe'){ Start-Process 'C:\Program Files\AutoHotkey\AutoHotkey.exe' -ArgumentList '\"C:\Program Files\AutoHotkey\Installer.ahk\"','/Uninstall' -Verb RunAs -Wait } else { Write-Host 'AutoHotkey is not installed' -ForegroundColor Yellow }",
    },
    "external-app-foxit-reader": {"wingetId": "Foxit.FoxitReader"},
    "external-app-adobe-reader": {"wingetId": "Adobe.Acrobat.Reader.64-bit"},
    "external-app-whatsapp": {"msStoreId": "9NKSQGP7F2NH"},
    "external-app-musicbee": {"msStoreId": "9P4CLT2RJ1RS"},
    "external-app-streamlabs-obs": {"wingetId": "Streamlabs.Streamlabs"},
    "external-app-freac": {"wingetId": "enzo1982.freac"},
    "external-app-freefilesync": {
        "installCmd": "$p=(Invoke-WebRequest 'https://freefilesync.org/download.php' -UseBasicParsing).Links | Where-Object { $_.href -match 'FreeFileSync_[0-9.]+_Windows_Setup\\.exe' } | Select-Object -First 1 -ExpandProperty href; if($p -notmatch '^https?://'){ $p='https://freefilesync.org'+$p }; Invoke-WebRequest $p -OutFile (Join-Path $env:TEMP 'ffs-setup.exe') -UseBasicParsing; Start-Process (Join-Path $env:TEMP 'ffs-setup.exe') -Verb RunAs -Wait",
        "uninstallCmd": generic_uninstall("FreeFileSync"),
    },
    "external-app-cdburnerxp": {"unavailable": True},
    "external-app-sniffnet": {
        "installCmd": "$r=Invoke-RestMethod 'https://api.github.com/repos/GyulyVGC/sniffnet/releases/latest' -UseBasicParsing; $a=$r.assets | Where-Object { $_.name -eq 'Sniffnet_Windows_x64.msi' } | Select-Object -First 1; Invoke-WebRequest $a.browser_download_url -OutFile (Join-Path $env:TEMP 'sniffnet.msi') -UseBasicParsing; Start-Process msiexec -ArgumentList '/i',(Join-Path $env:TEMP 'sniffnet.msi'),'/qn','/norestart' -Verb RunAs -Wait",
        "uninstallCmd": generic_uninstall("Sniffnet"),
    },
    "external-app-teleguard": {
        "installCmd": "Invoke-WebRequest 'https://pub.teleguard.com/teleguard-desktop-latest.exe' -OutFile (Join-Path $env:TEMP 'teleguard-setup.exe') -UseBasicParsing; Start-Process (Join-Path $env:TEMP 'teleguard-setup.exe') -Verb RunAs -Wait",
        "uninstallCmd": generic_uninstall("TeleGuard"),
    },
    "external-app-rustdesk": {
        "installCmd": "$r=Invoke-RestMethod 'https://api.github.com/repos/rustdesk/rustdesk/releases/latest' -UseBasicParsing; $a=$r.assets | Where-Object { $_.name -match 'rustdesk-.*-x86_64\\.msi$' } | Select-Object -First 1; Invoke-WebRequest $a.browser_download_url -OutFile (Join-Path $env:TEMP 'rustdesk.msi') -UseBasicParsing; Start-Process msiexec -ArgumentList '/i',(Join-Path $env:TEMP 'rustdesk.msi'),'/qn','/norestart' -Verb RunAs -Wait",
        "uninstallCmd": generic_uninstall("RustDesk"),
    },
    # winapps - delisted store apps
    "windows-app-3d-viewer": {"msStoreId": "9NBLGGH42THS", "appxPackageName": ["Microsoft.Microsoft3DViewer"], "unavailable": True},
    "windows-app-cortana": {"msStoreId": "9NFFX4SZZ23L", "appxPackageName": ["Microsoft.549981C3F5F10"], "unavailable": True},
    "windows-app-maps": {"msStoreId": "9WZDNCRDTBVB", "appxPackageName": ["Microsoft.WindowsMaps"], "unavailable": True},
    "windows-app-people": {"msStoreId": "9NBLGGH10PG8", "appxPackageName": ["Microsoft.People"], "unavailable": True},
    "windows-app-skype": {"msStoreId": "9WZDNCRFJ364", "appxPackageName": ["Microsoft.SkypeApp"], "unavailable": True},
    "windows-app-solitaire": {"msStoreId": "9WZDNCRFHWD2", "appxPackageName": ["Microsoft.MicrosoftSolitaireCollection"], "unavailable": True},
    "windows-app-xbox-game-bar-plugin": {"msStoreId": "9NBLGGH537C2", "appxPackageName": ["Microsoft.XboxGameOverlay"], "unavailable": True},
    # winapps - built-in packages with no store listing
    "windows-app-ai-manager": {"appxPackageName": ["aimgr"]},
    "windows-app-ai-workloads": {"appxPackageName": ["Microsoft.AIFabric.CBS.1.6", "MicrosoftWindows.Client.CoreAI"]},
    "windows-app-copilot-plus-pc": {"appxPackageName": ["MicrosoftWindows.Client.CoreAI"]},
    "windows-app-edge-game-assist": {"appxPackageName": ["Microsoft.Edge.GameAssist"]},
    "windows-app-office-actions-server": {"appxPackageName": ["Microsoft.Office.ActionsServer"]},
    "windows-app-client-aix": {"appxPackageName": ["MicrosoftWindows.Client.AIX"]},
    "windows-app-client-copilot": {"appxPackageName": ["MicrosoftWindows.Client.CoPilot"]},
    "windows-app-writing-assistant": {"appxPackageName": ["Microsoft.WritingAssistant"]},
    "windows-app-onedrive": {"wingetId": "Microsoft.OneDrive", "appxPackageName": []},
    "windows-app-paint-3d": {"appxPackageName": ["Microsoft.MSPaint"], "unavailable": True},
    "windows-app-tips": {"appxPackageName": ["Microsoft.Getstarted"], "unavailable": True},
}

changed = []
for cat in data:
    for sub in cat.get("subCategories", []):
        for it in sub.get("items", []):
            iid = it.get("id", "")
            corr = CORR.get(iid)
            if corr:
                it.update(corr)
            for k in ("installCmd", "uninstallCmd", "cmd", "offCmd", "msStoreId"):
                if k in it and isinstance(it[k], str):
                    it[k] = clean_cmd(it[k])

            if cat["id"] not in ("install", "winapps"):
                continue

            store = clean_store(it.get("msStoreId"))
            if store:
                it["msStoreId"] = store
            wids = ids_of(it)
            appx = appx_list(it.get("appxPackageName"))
            if appx:
                it["appxPackageName"] = appx

            unavail = bool(it.get("unavailable"))
            if unavail:
                it["installCmd"] = UNAVAILABLE_MSG
                if appx:
                    it["uninstallCmd"] = remove_appx(appx)
                elif store:
                    it["uninstallCmd"] = winget_uninstall(store, "msstore")
                elif wids:
                    it["uninstallCmd"] = winget_uninstall(wids[0])
                it["unavailable"] = True
                continue

            # winapps: prefer Store for install/uninstall
            if cat["id"] == "winapps":
                if it.get("isOptionalFeature") or it.get("optionalFeatureName"):
                    feat = it.get("optionalFeatureName")
                    if feat:
                        it["installCmd"] = f"Enable-WindowsOptionalFeature -Online -FeatureName {feat} -All -NoRestart -ErrorAction SilentlyContinue"
                        it["uninstallCmd"] = f"Disable-WindowsOptionalFeature -Online -FeatureName {feat} -NoRestart -ErrorAction SilentlyContinue"
                    continue
                if store:
                    it["installCmd"] = winget_install(store, "msstore")
                    it["uninstallCmd"] = winget_uninstall(store, "msstore")
                elif appx:
                    it["installCmd"] = reregister(appx)
                    it["uninstallCmd"] = remove_appx(appx)
                continue

            # install catalog
            if iid in CORR and "installCmd" in CORR[iid]:
                pass
            elif store:
                it["installCmd"] = winget_install(store, "msstore")
            elif wids:
                it["wingetId"] = wids[0]
                it["wingetIds"] = wids
                it["installCmd"] = winget_install(wids[0])
                if not it.get("uninstallCmd") or it["uninstallCmd"].startswith("winget uninstall"):
                    cmds = [winget_uninstall(w) for w in wids]
                    it["uninstallCmd"] = "; ".join(cmds)
            if not it.get("uninstallCmd"):
                if store:
                    it["uninstallCmd"] = winget_uninstall(store, "msstore")
                elif wids:
                    it["uninstallCmd"] = winget_uninstall(wids[0])

js = "let catalogData = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"
open(OUT, "w", encoding="utf-8", newline="\n").write(js)
print("wrote", OUT, len(js), "chars")
