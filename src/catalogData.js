let catalogData = [
            {
                id: 'install',
                name: { th: 'ติดตั้งโปรแกรม', en: 'External Software' },
                icon: 'apps',
                subCategories: [
                    {
                                        "id": "browsers",
                                        "name": {
                                                            "th": "เบราว์เซอร์",
                                                            "en": "Browsers"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-edge-webview",
                                                                                "name": "Microsoft EdgeWebView",
                                                                                "desc_en": "WebView2 runtime for Windows applications",
                                                                                "wingetId": "Microsoft.EdgeWebView2Runtime",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.EdgeWebView2Runtime"
                                                                                ],
                                                                                "website": "https://developer.microsoft.com/en-us/microsoft-edge/webview2/",
                                                                                "regDisplayName": "Microsoft Edge WebView2 Runtime",
                                                                                "regSubKeyName": "Microsoft EdgeWebView",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.edgewebview2runtime.png",
                                                                                "desc": {
                                                                                                    "th": "รันไทม์ WebView2 สำหรับการทำงานของแอปพลิเคชัน Windows",
                                                                                                    "en": "WebView2 runtime for Windows applications"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.EdgeWebView2Runtime",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-thorium",
                                                                                "name": "Thorium",
                                                                                "desc_en": "Chromium-based browser with enhanced privacy features",
                                                                                "wingetId": "Alex313031.Thorium",
                                                                                "wingetIds": [
                                                                                                    "Alex313031.Thorium"
                                                                                ],
                                                                                "website": "https://thorium.rocks/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/alex313031.thorium.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์บนฐาน Chromium พร้อมฟีเจอร์เพิ่มความเป็นส่วนตัวและประสิทธิภาพสูง",
                                                                                                    "en": "Chromium-based browser with enhanced privacy features"
                                                                                },
                                                                                "cmd": "winget install -e --id Alex313031.Thorium",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-mercury",
                                                                                "name": "Mercury",
                                                                                "desc_en": "Compiler optimized, private Firefox fork",
                                                                                "wingetId": "Alex313031.Mercury",
                                                                                "wingetIds": [
                                                                                                    "Alex313031.Mercury"
                                                                                ],
                                                                                "website": "https://thorium.rocks/mercury",
                                                                                "regDisplayName": "Mercury ({arch} {locale})",
                                                                                "regSubKeyName": "Mercury {version} ({arch} {locale})",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/alex313031.mercury.png",
                                                                                "desc": {
                                                                                                    "th": "เบราว์เซอร์ Firefox ที่ปรับแต่งคอมไพเลอร์เพื่อความเร็วและตัดการติดตาม",
                                                                                                    "en": "Compiler optimized, private Firefox fork"
                                                                                },
                                                                                "cmd": "winget install -e --id Alex313031.Mercury",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-firefox",
                                                                                "name": "Mozilla Firefox",
                                                                                "desc_en": "Popular web browser known for privacy and customization",
                                                                                "wingetId": "Mozilla.Firefox",
                                                                                "wingetIds": [
                                                                                                    "Mozilla.Firefox"
                                                                                ],
                                                                                "website": "https://www.mozilla.org/firefox/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": "Mozilla Firefox {version} ({arch} {locale})",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/mozilla.firefox.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์ยอดนิยมที่เน้นความเป็นส่วนตัวและการปรับแต่งระดับสูง",
                                                                                                    "en": "Popular web browser known for privacy and customization"
                                                                                },
                                                                                "cmd": "winget install -e --id Mozilla.Firefox",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-chrome",
                                                                                "name": "Google Chrome",
                                                                                "desc_en": "Google's web browser with sync and extension support",
                                                                                "wingetId": "Google.Chrome",
                                                                                "wingetIds": [
                                                                                                    "Google.Chrome",
                                                                                                    "Google.Chrome.EXE"
                                                                                ],
                                                                                "website": "https://www.google.com/chrome/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/google.chrome.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์ยอดนิยมจาก Google ซิงค์ข้อมูลข้ามอุปกรณ์และรองรับส่วนขยายครบครัน",
                                                                                                    "en": "Google's web browser with sync and extension support"
                                                                                },
                                                                                "cmd": "winget install -e --id Google.Chrome",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-ungoogled-chromium",
                                                                                "name": "ungoogled-chromium",
                                                                                "desc_en": "Chromium-based browser with privacy enhancements",
                                                                                "wingetId": "Eloston.Ungoogled-Chromium",
                                                                                "wingetIds": [
                                                                                                    "Eloston.Ungoogled-Chromium"
                                                                                ],
                                                                                "website": "https://github.com/ungoogled-software/ungoogled-chromium-windows",
                                                                                "regDisplayName": "Chromium",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/eloston.ungoogled-chromium.png",
                                                                                "desc": {
                                                                                                    "th": "เบราว์เซอร์ Chromium ที่ตัดบริการและการเชื่อมต่อของ Google ออกทั้งหมด",
                                                                                                    "en": "Chromium-based browser with privacy enhancements"
                                                                                },
                                                                                "cmd": "winget install -e --id Eloston.Ungoogled-Chromium",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-brave",
                                                                                "name": "Brave",
                                                                                "desc_en": "Privacy-focused browser with built-in ad blocking",
                                                                                "wingetId": "Brave.Brave",
                                                                                "wingetIds": [
                                                                                                    "Brave.Brave"
                                                                                ],
                                                                                "website": "https://brave.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/brave.brave.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์เน้นความเป็นส่วนตัว บล็อกโฆษณาและแทร็กเกอร์ในตัว",
                                                                                                    "en": "Privacy-focused browser with built-in ad blocking"
                                                                                },
                                                                                "cmd": "winget install -e --id Brave.Brave",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-opera",
                                                                                "name": "Opera",
                                                                                "desc_en": "Feature-rich web browser with built-in VPN and ad blocker",
                                                                                "wingetId": "Opera.Opera",
                                                                                "wingetIds": [
                                                                                                    "Opera.Opera"
                                                                                ],
                                                                                "website": "https://www.opera.com/",
                                                                                "regDisplayName": "Opera Stable {version}",
                                                                                "regSubKeyName": "Opera {version}",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/opera.opera.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์พร้อม VPN ในตัว ตัวบล็อกโฆษณา และเครื่องมืออำนวยความสะดวก",
                                                                                                    "en": "Feature-rich web browser with built-in VPN and ad blocker"
                                                                                },
                                                                                "cmd": "winget install -e --id Opera.Opera",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-opera-gx",
                                                                                "name": "Opera GX",
                                                                                "desc_en": "Gaming-oriented version of Opera with unique features",
                                                                                "wingetId": "Opera.OperaGX",
                                                                                "wingetIds": [
                                                                                                    "Opera.OperaGX"
                                                                                ],
                                                                                "website": "https://www.opera.com/gx",
                                                                                "regDisplayName": "Opera GX Stable {version}",
                                                                                "regSubKeyName": "Opera GX {version}",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/opera.operagx.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์สำหรับเกมเมอร์ พร้อมตัวจำกัดการใช้ RAM, CPU และเครือข่าย",
                                                                                                    "en": "Gaming-oriented version of Opera with unique features"
                                                                                },
                                                                                "cmd": "winget install -e --id Opera.OperaGX",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-arc",
                                                                                "name": "Arc Browser",
                                                                                "desc_en": "Browser with sidebar tabs and Spaces, focused on design",
                                                                                "wingetId": "TheBrowserCompany.Arc",
                                                                                "wingetIds": [
                                                                                                    "TheBrowserCompany.Arc"
                                                                                ],
                                                                                "website": "https://arc.net/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/thebrowsercompany.arc.png",
                                                                                "desc": {
                                                                                                    "th": "เบราว์เซอร์สมัยใหม่พร้อมแท็บด้านข้างและฟีเจอร์ Spaces เน้นการจัดระเบียบ",
                                                                                                    "en": "Browser with sidebar tabs and Spaces, focused on design"
                                                                                },
                                                                                "cmd": "winget install -e --id TheBrowserCompany.Arc",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-tor",
                                                                                "name": "Tor Browser",
                                                                                "desc_en": "Privacy-focused browser that routes traffic through the Tor network",
                                                                                "wingetId": "TorProject.TorBrowser",
                                                                                "wingetIds": [
                                                                                                    "TorProject.TorBrowser"
                                                                                ],
                                                                                "website": "https://www.torproject.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [
                                                                                                    "%USERPROFILE%\\Desktop\\Tor Browser"
                                                                                ],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/torproject.torbrowser.png",
                                                                                "desc": {
                                                                                                    "th": "เบราว์เซอร์นิรนาม ท่องเว็บอย่างปลอดภัยผ่านเครือข่าย Tor แบบกระจายศูนย์",
                                                                                                    "en": "Privacy-focused browser that routes traffic through the Tor network"
                                                                                },
                                                                                "cmd": "winget install -e --id TorProject.TorBrowser",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vivaldi",
                                                                                "name": "Vivaldi",
                                                                                "desc_en": "Highly customizable browser with a focus on user control",
                                                                                "wingetId": "Vivaldi.Vivaldi",
                                                                                "wingetIds": [
                                                                                                    "Vivaldi.Vivaldi"
                                                                                ],
                                                                                "website": "https://vivaldi.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/vivaldi.vivaldi.png",
                                                                                "desc": {
                                                                                                    "th": "เบราว์เซอร์ที่ปรับแต่งได้สูงพร้อมตัวจัดการแท็บและเครื่องมือในตัวมากมาย",
                                                                                                    "en": "Highly customizable browser with a focus on user control"
                                                                                },
                                                                                "cmd": "winget install -e --id Vivaldi.Vivaldi",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-waterfox",
                                                                                "name": "Waterfox",
                                                                                "desc_en": "Firefox-based browser with a focus on privacy and customization",
                                                                                "wingetId": "Waterfox.Waterfox",
                                                                                "wingetIds": [
                                                                                                    "Waterfox.Waterfox"
                                                                                ],
                                                                                "website": "https://www.waterfox.net/",
                                                                                "regDisplayName": "Waterfox ({arch} {locale})",
                                                                                "regSubKeyName": "Waterfox {version} ({arch} {locale})",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/waterfox.waterfox.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์ที่เร็ว ปรับแต่งได้ และเน้นความเป็นส่วนตัว พัฒนาต่อยอดจาก Firefox",
                                                                                                    "en": "Firefox-based browser with a focus on privacy and customization"
                                                                                },
                                                                                "cmd": "winget install -e --id Waterfox.Waterfox",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-zen",
                                                                                "name": "Zen Browser",
                                                                                "desc_en": "Firefox-based browser with workspaces, split tabs, and a clean UI",
                                                                                "wingetId": "Zen-Team.Zen-Browser",
                                                                                "wingetIds": [
                                                                                                    "Zen-Team.Zen-Browser"
                                                                                ],
                                                                                "website": "https://zen-browser.app/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/zen-team.zen-browser.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์ดีไซน์ทันสมัย แท็บแนวตั้ง และพื้นที่ทำงานที่เงียบสงบ",
                                                                                                    "en": "Firefox-based browser with workspaces, split tabs, and a clean UI"
                                                                                },
                                                                                "cmd": "winget install -e --id Zen-Team.Zen-Browser",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-mullvad",
                                                                                "name": "Mullvad Browser",
                                                                                "desc_en": "Privacy-focused browser designed to minimize tracking and fingerprints",
                                                                                "wingetId": "MullvadVPN.MullvadBrowser",
                                                                                "wingetIds": [
                                                                                                    "MullvadVPN.MullvadBrowser"
                                                                                ],
                                                                                "website": "https://mullvad.net/en/browser",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/mullvadvpn.mullvadbrowser.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์เน้นความเป็นส่วนตัวขั้นสุดยอด พัฒนาร่วมกับ The Tor Project",
                                                                                                    "en": "Privacy-focused browser designed to minimize tracking and fingerprints"
                                                                                },
                                                                                "cmd": "winget install -e --id MullvadVPN.MullvadBrowser",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-pale-moon",
                                                                                "name": "Pale Moon Browser",
                                                                                "desc_en": "Open Source, Goanna-based web browser focusing on efficiency and customization",
                                                                                "wingetId": "MoonchildProductions.PaleMoon",
                                                                                "wingetIds": [
                                                                                                    "MoonchildProductions.PaleMoon"
                                                                                ],
                                                                                "website": "https://www.palemoon.org/",
                                                                                "regDisplayName": "Pale Moon {version} ({arch} {locale})",
                                                                                "regSubKeyName": "Pale Moon {version} ({arch} {locale})",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/moonchildproductions.palemoon.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์แบบโอเพนซอร์สที่เน้นประสิทธิภาพและหน้าตาสไตล์คลาสสิก",
                                                                                                    "en": "Open Source, Goanna-based web browser focusing on efficiency and customization"
                                                                                },
                                                                                "cmd": "winget install -e --id MoonchildProductions.PaleMoon",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-maxthon",
                                                                                "name": "Maxthon",
                                                                                "desc_en": "Privacy focused browser with built-in ad blocking and VPN",
                                                                                "wingetId": "Maxthon.Maxthon",
                                                                                "wingetIds": [
                                                                                                    "Maxthon.Maxthon"
                                                                                ],
                                                                                "website": "https://www.maxthon.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/maxthon.maxthon.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์เน้นความปลอดภัยพร้อมระบบบล็อกโฆษณาและบริการคลาวด์ในตัว",
                                                                                                    "en": "Privacy focused browser with built-in ad blocking and VPN"
                                                                                },
                                                                                "cmd": "winget install -e --id Maxthon.Maxthon",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-floorp",
                                                                                "name": "Ablaze Floorp",
                                                                                "desc_en": "Privacy focused browser with strong tracking protection",
                                                                                "wingetId": "Ablaze.Floorp",
                                                                                "wingetIds": [
                                                                                                    "Ablaze.Floorp"
                                                                                ],
                                                                                "website": "https://floorp.app/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/ablaze.floorp.png",
                                                                                "desc": {
                                                                                                    "th": "เบราว์เซอร์เน้นความเป็นส่วนตัวพร้อมการป้องกันการติดตามระดับสูง",
                                                                                                    "en": "Privacy focused browser with strong tracking protection"
                                                                                },
                                                                                "cmd": "winget install -e --id Ablaze.Floorp",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-duckduckgo",
                                                                                "name": "DuckDuckGo",
                                                                                "desc_en": "Privacy-focused web browser with built-in tracker blocking",
                                                                                "wingetId": "DuckDuckGo.DesktopBrowser",
                                                                                "wingetIds": [
                                                                                                    "DuckDuckGo.DesktopBrowser"
                                                                                ],
                                                                                "website": "https://duckduckgo.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/duckduckgo.desktopbrowser.png",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์เน้นความเป็นส่วนตัวพร้อมระบบบล็อกตัวติดตามในตัว",
                                                                                                    "en": "Privacy-focused web browser with built-in tracker blocking"
                                                                                },
                                                                                "cmd": "winget install -e --id DuckDuckGo.DesktopBrowser",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-librewolf",
                                                                                "name": "LibreWolf",
                                                                                "desc_en": "A custom version of Firefox, focused on privacy, security and freedom",
                                                                                "wingetId": "LibreWolf.LibreWolf",
                                                                                "wingetIds": [
                                                                                                    "LibreWolf.LibreWolf"
                                                                                ],
                                                                                "website": "https://librewolf.net/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/librewolf.librewolf.png",
                                                                                "desc": {
                                                                                                    "th": "ฟอร์กของ Firefox ที่เน้นความเป็นส่วนตัวและความปลอดภัยสูงสุด",
                                                                                                    "en": "A custom version of Firefox, focused on privacy, security and freedom"
                                                                                },
                                                                                "cmd": "winget install -e --id LibreWolf.LibreWolf",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-helium",
                                                                                "name": "Helium",
                                                                                "desc_en": "Open source Chromium-based browser built on ungoogled-chromium with uBlock Origin",
                                                                                "wingetId": "ImputNet.Helium",
                                                                                "wingetIds": [
                                                                                                    "ImputNet.Helium"
                                                                                ],
                                                                                "website": "https://helium.computer/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/imputnet.helium.png",
                                                                                "desc": {
                                                                                                    "th": "เบราว์เซอร์ Chromium แบบโอเพนซอร์สที่สร้างบน ungoogled-chromium พร้อม uBlock Origin",
                                                                                                    "en": "Open source Chromium-based browser built on ungoogled-chromium with uBlock Origin"
                                                                                },
                                                                                "cmd": "winget install -e --id ImputNet.Helium",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "compression",
                                        "name": {
                                                            "th": "การบีบอัดไฟล์",
                                                            "en": "Compression"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-7zip",
                                                                                "name": "7-Zip",
                                                                                "desc_en": "Open-source file archiver with a high compression ratio",
                                                                                "wingetId": "7zip.7zip",
                                                                                "wingetIds": [
                                                                                                    "7zip.7zip"
                                                                                ],
                                                                                "website": "https://www.7-zip.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/7zip.7zip.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมบีบอัดและคลายไฟล์โอเพนซอร์สที่มีอัตราการบีบอัดสูงมาก",
                                                                                                    "en": "Open-source file archiver with a high compression ratio"
                                                                                },
                                                                                "cmd": "winget install -e --id 7zip.7zip",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-winrar",
                                                                                "name": "WinRAR archiver",
                                                                                "desc_en": "File archiver with a high compression ratio",
                                                                                "wingetId": "RARLab.WinRAR",
                                                                                "wingetIds": [
                                                                                                    "RARLab.WinRAR"
                                                                                ],
                                                                                "website": "https://www.win-rar.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/rarlab.winrar.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมบีบอัดไฟล์ยอดนิยม รองรับไฟล์บีบอัดรูปแบบ RAR และ ZIP ครบวงจร",
                                                                                                    "en": "File archiver with a high compression ratio"
                                                                                },
                                                                                "cmd": "winget install -e --id RARLab.WinRAR",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-peazip",
                                                                                "name": "PeaZip",
                                                                                "desc_en": "Free file archiver utility. Open and extract RAR, TAR, ZIP files and more",
                                                                                "wingetId": "Giorgiotani.Peazip",
                                                                                "wingetIds": [
                                                                                                    "Giorgiotani.Peazip"
                                                                                ],
                                                                                "website": "https://peazip.github.io/",
                                                                                "regDisplayName": "PeaZip {version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/giorgiotani.peazip.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมจัดการไฟล์บีบอัดแบบโอเพนซอร์ส รองรับรูปแบบไฟล์มากกว่า 200 ชนิด",
                                                                                                    "en": "Free file archiver utility. Open and extract RAR, TAR, ZIP files and more"
                                                                                },
                                                                                "cmd": "winget install -e --id Giorgiotani.Peazip",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-nanazip",
                                                                                "name": "NanaZip",
                                                                                "desc_en": "Open source fork of 7-zip intended for the modern Windows experience",
                                                                                "wingetId": "M2Team.NanaZip",
                                                                                "wingetIds": [
                                                                                                    "M2Team.NanaZip"
                                                                                ],
                                                                                "website": "https://github.com/M2Team/NanaZip",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/m2team.nanazip.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมบีบอัดและคลายไฟล์โอเพนซอร์สที่ออกแบบมาเพื่อ Windows 11 โดยเฉพาะ",
                                                                                                    "en": "Open source fork of 7-zip intended for the modern Windows experience"
                                                                                },
                                                                                "cmd": "winget install -e --id M2Team.NanaZip",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "customization-utilities",
                                        "name": {
                                                            "th": "เครื่องมือปรับแต่งระบบ",
                                                            "en": "Customization Utilities"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-nilesoft-shell",
                                                                                "name": "Nilesoft Shell",
                                                                                "desc_en": "Windows context menu customization tool",
                                                                                "wingetId": "Nilesoft.Shell",
                                                                                "wingetIds": [
                                                                                                    "Nilesoft.Shell"
                                                                                ],
                                                                                "website": "https://nilesoft.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/nilesoft.shell.png",
                                                                                "desc": {
                                                                                                    "th": "เมนูคลิกขวาบริบททรงพลัง ปรับแต่งได้ตามต้องการสำหรับ Windows Explorer",
                                                                                                    "en": "Windows context menu customization tool"
                                                                                },
                                                                                "cmd": "winget install -e --id Nilesoft.Shell",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-startallback",
                                                                                "name": "StartAllBack (Win 11)",
                                                                                "desc_en": "Windows 11 Start menu and taskbar customization",
                                                                                "wingetId": "StartIsBack.StartAllBack",
                                                                                "wingetIds": [
                                                                                                    "StartIsBack.StartAllBack"
                                                                                ],
                                                                                "website": "https://www.startallback.com/",
                                                                                "regDisplayName": "StartAllBack",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/startisback.startallback.png",
                                                                                "desc": {
                                                                                                    "th": "ปรับแต่งเมนู Start และแถบงาน Windows 11 ให้เป็นสไตล์คลาสสิกที่รวดเร็ว",
                                                                                                    "en": "Windows 11 Start menu and taskbar customization"
                                                                                },
                                                                                "cmd": "winget install -e --id StartIsBack.StartAllBack",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-startisback",
                                                                                "name": "StartIsBack++ (Win 10)",
                                                                                "desc_en": "Windows 10 Start menu and taskbar customization",
                                                                                "wingetId": "StartIsBack.StartIsBack",
                                                                                "wingetIds": [
                                                                                                    "StartIsBack.StartIsBack"
                                                                                ],
                                                                                "website": "https://www.startisback.com/",
                                                                                "regDisplayName": "StartIsBack++",
                                                                                "regSubKeyName": "StartIsBack",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/startisback.startisback.png",
                                                                                "desc": {
                                                                                                    "th": "ปรับแต่งเมนู Start และแถบงาน Windows 10 ให้คลาสสิกและสวยงาม",
                                                                                                    "en": "Windows 10 Start menu and taskbar customization"
                                                                                },
                                                                                "cmd": "winget install -e --id StartIsBack.StartIsBack",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-open-shell",
                                                                                "name": "Open-Shell",
                                                                                "desc_en": "Classic style Start Menu for Windows",
                                                                                "wingetId": "Open-Shell.Open-Shell-Menu",
                                                                                "wingetIds": [
                                                                                                    "Open-Shell.Open-Shell-Menu"
                                                                                ],
                                                                                "website": "https://open-shell.github.io/Open-Shell-Menu/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/open-shell.open-shell-menu.png",
                                                                                "desc": {
                                                                                                    "th": "เมนู Start สไตล์คลาสสิกดั้งเดิมสำหรับ Windows",
                                                                                                    "en": "Classic style Start Menu for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id Open-Shell.Open-Shell-Menu",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-windhawk",
                                                                                "name": "Windhawk",
                                                                                "desc_en": "Customization platform for Windows",
                                                                                "wingetId": "RamenSoftware.Windhawk",
                                                                                "wingetIds": [
                                                                                                    "RamenSoftware.Windhawk"
                                                                                ],
                                                                                "website": "https://windhawk.net/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/ramensoftware.windhawk.png",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มปรับแต่งระบบ Windows รองรับม็อดเพิ่มความสามารถมากมาย",
                                                                                                    "en": "Customization platform for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id RamenSoftware.Windhawk",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-lively-wallpaper",
                                                                                "name": "Lively Wallpaper",
                                                                                "desc_en": "Free and open-source animated desktop wallpaper application",
                                                                                "wingetId": "rocksdanister.LivelyWallpaper",
                                                                                "wingetIds": [
                                                                                                    "rocksdanister.LivelyWallpaper"
                                                                                ],
                                                                                "website": "https://www.rocksdanister.com/lively/",
                                                                                "regDisplayName": "Lively Wallpaper version {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/rocksdanister.livelywallpaper.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมตั้งค่าวอลเปเปอร์เคลื่อนไหวและภาพพักหน้าจอแบบอินเทอร์แอคทีฟ",
                                                                                                    "en": "Free and open-source animated desktop wallpaper application"
                                                                                },
                                                                                "cmd": "winget install -e --id rocksdanister.LivelyWallpaper",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-sucrose-wallpaper",
                                                                                "name": "Sucrose Wallpaper Engine",
                                                                                "desc_en": "Open-source alternative to Wallpaper Engine for animated desktop backgrounds",
                                                                                "wingetId": "Taiizor.SucroseWallpaperEngine",
                                                                                "wingetIds": [
                                                                                                    "Taiizor.SucroseWallpaperEngine"
                                                                                ],
                                                                                "website": "https://github.com/Taiizor/Sucrose",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/taiizor.sucrosewallpaperengine.png",
                                                                                "desc": {
                                                                                                    "th": "เอนจินวอลเปเปอร์เคลื่อนไหวแบบโอเพนซอร์ส รองรับทั้งธีมสว่างและมืด",
                                                                                                    "en": "Open-source alternative to Wallpaper Engine for animated desktop backgrounds"
                                                                                },
                                                                                "cmd": "winget install -e --id Taiizor.SucroseWallpaperEngine",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-rainmeter",
                                                                                "name": "Rainmeter",
                                                                                "desc_en": "Desktop customization tool for Windows",
                                                                                "wingetId": "Rainmeter.Rainmeter",
                                                                                "wingetIds": [
                                                                                                    "Rainmeter.Rainmeter"
                                                                                ],
                                                                                "website": "https://www.rainmeter.net/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/rainmeter.rainmeter.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือปรับแต่งเดสก์ท็อป เพิ่มวิดเจ็ตแสดงข้อมูลระบบและสกินสวยงาม",
                                                                                                    "en": "Desktop customization tool for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id Rainmeter.Rainmeter",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-explorerpatcher",
                                                                                "name": "ExplorerPatcher",
                                                                                "desc_en": "Utility that enhances the Windows Explorer experience",
                                                                                "wingetId": "valinet.ExplorerPatcher",
                                                                                "wingetIds": [
                                                                                                    "valinet.ExplorerPatcher"
                                                                                ],
                                                                                "website": "https://github.com/valinet/ExplorerPatcher",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/valinet.explorerpatcher.png",
                                                                                "desc": {
                                                                                                    "th": "ยูทิลิตี้เสริมประสิทธิภาพและฟังก์ชันการทำงานของ Windows Explorer",
                                                                                                    "en": "Utility that enhances the Windows Explorer experience"
                                                                                },
                                                                                "cmd": "winget install -e --id valinet.ExplorerPatcher",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-johns-background-switcher",
                                                                                "name": "John's Background Switcher",
                                                                                "desc_en": "Automatically changes your desktop wallpaper at regular intervals",
                                                                                "wingetId": "johnsadventures.JohnsBackgroundSwitcher",
                                                                                "wingetIds": [
                                                                                                    "johnsadventures.JohnsBackgroundSwitcher"
                                                                                ],
                                                                                "website": "https://johnsad.ventures/software/backgroundswitcher/",
                                                                                "regDisplayName": "John's Background Switcher {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/johnsadventures.johnsbackgroundswitcher.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมสลับภาพพื้นหลังเดสก์ท็อปอัตโนมัติจากหลายแหล่งข้อมูล",
                                                                                                    "en": "Automatically changes your desktop wallpaper at regular intervals"
                                                                                },
                                                                                "cmd": "winget install -e --id johnsadventures.JohnsBackgroundSwitcher",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-powertoys",
                                                                                "name": "Microsoft PowerToys",
                                                                                "desc_en": "Set of utilities for power users to tune and streamline their Windows experience",
                                                                                "wingetId": "Microsoft.PowerToys",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.PowerToys"
                                                                                ],
                                                                                "website": "https://github.com/microsoft/PowerToys",
                                                                                "regDisplayName": "PowerToys (Preview) {arch}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.powertoys.png",
                                                                                "desc": {
                                                                                                    "th": "ชุดเครื่องมือเพิ่มประสิทธิภาพจาก Microsoft สำหรับการปรับแต่งและทำงานบน Windows อย่างรวดเร็ว",
                                                                                                    "en": "Set of utilities for power users to tune and streamline their Windows experience"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.PowerToys",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-nexus-dock",
                                                                                "name": "Nexus",
                                                                                "desc_en": "The advanced docking system for Windows",
                                                                                "wingetId": "WinStep.Nexus",
                                                                                "wingetIds": [
                                                                                                    "WinStep.Nexus"
                                                                                ],
                                                                                "website": "https://www.winstep.net/nexus.asp",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/winstep.nexus.png",
                                                                                "desc": {
                                                                                                    "th": "แท่นเรียกใช้โปรแกรม (Dock) บนเดสก์ท็อปที่สวยงามและใช้งานสะดวก",
                                                                                                    "en": "The advanced docking system for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id WinStep.Nexus",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-autohotkey-v2",
                                                                                "name": "AutoHotkey v2",
                                                                                "desc_en": "Free macro-creation and automation scripting language (v2, current)",
                                                                                "wingetId": "AutoHotkey.AutoHotkey",
                                                                                "wingetIds": [
                                                                                                    "AutoHotkey.AutoHotkey"
                                                                                ],
                                                                                "website": "https://www.autohotkey.com/",
                                                                                "regDisplayName": "AutoHotkey",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/autohotkey.autohotkey.png",
                                                                                "desc": {
                                                                                                    "th": "ภาษาเขียนสคริปต์สร้างแมโครและระบบอัตโนมัติเวอร์ชัน 2 รุ่นใหม่ล่าสุด",
                                                                                                    "en": "Free macro-creation and automation scripting language (v2, current)"
                                                                                },
                                                                                "cmd": "winget install -e --id AutoHotkey.AutoHotkey",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-autohotkey-v1",
                                                                                "name": "AutoHotkey v1",
                                                                                "desc_en": "Legacy branch of AutoHotkey (v1.1) for older scripts",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://www.autohotkey.com/",
                                                                                "regDisplayName": "AutoHotkey 1.{version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/autohotkey-v1.png",
                                                                                "desc": {
                                                                                                    "th": "ภาษาเขียนสคริปต์อัตโนมัติและสร้างปุ่มลัดเวอร์ชัน 1.1 สำหรับสคริปต์รุ่นเก่า",
                                                                                                    "en": "Legacy branch of AutoHotkey (v1.1) for older scripts"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "development-apps",
                                        "name": {
                                                            "th": "เครื่องมือนักพัฒนา",
                                                            "en": "Development Apps"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-python313",
                                                                                "name": "Python 3.13",
                                                                                "desc_en": "Python programming language",
                                                                                "wingetId": "Python.Python.3.13",
                                                                                "wingetIds": [
                                                                                                    "Python.Python.3.13"
                                                                                ],
                                                                                "website": "https://www.python.org/",
                                                                                "regDisplayName": "Python {version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/python.python.3.13.png",
                                                                                "desc": {
                                                                                                    "th": "ภาษาการเขียนโปรแกรม Python เวอร์ชัน 3.13 พร้อมการปรับปรุงประสิทธิภาพใหม่",
                                                                                                    "en": "Python programming language"
                                                                                },
                                                                                "cmd": "winget install -e --id Python.Python.3.13",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-powershell",
                                                                                "name": "PowerShell",
                                                                                "desc_en": "Cross-platform task automation and configuration management shell",
                                                                                "wingetId": "Microsoft.PowerShell",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.PowerShell"
                                                                                ],
                                                                                "website": "https://github.com/PowerShell/PowerShell",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.powershell.png",
                                                                                "desc": {
                                                                                                    "th": "เชลล์บรรทัดคำสั่งข้ามแพลตฟอร์มและภาษาเขียนสคริปต์สำหรับการจัดการระบบขั้นสูง",
                                                                                                    "en": "Cross-platform task automation and configuration management shell"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.PowerShell",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-notepadplusplus",
                                                                                "name": "Notepad++",
                                                                                "desc_en": "Free source code editor and Notepad replacement",
                                                                                "wingetId": "Notepad++.Notepad++",
                                                                                "wingetIds": [
                                                                                                    "Notepad++.Notepad++"
                                                                                ],
                                                                                "website": "https://notepad-plus-plus.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/notepad++.notepad++.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมแก้ไขข้อความและซอร์สโค้ดน้ำหนักเบา รองรับการไฮไลต์ไวยากรณ์หลากหลายภาษา",
                                                                                                    "en": "Free source code editor and Notepad replacement"
                                                                                },
                                                                                "cmd": "winget install -e --id Notepad++.Notepad++",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-winscp",
                                                                                "name": "WinSCP",
                                                                                "desc_en": "Free SFTP, SCP, Amazon S3, WebDAV, and FTP client",
                                                                                "wingetId": "WinSCP.WinSCP",
                                                                                "wingetIds": [
                                                                                                    "WinSCP.WinSCP"
                                                                                ],
                                                                                "website": "https://winscp.net/",
                                                                                "regDisplayName": "WinSCP {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/winscp.winscp.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมไคลเอนต์ SFTP, SCP, Amazon S3, WebDAV และ FTP ฟรีสำหรับถ่ายโอนไฟล์",
                                                                                                    "en": "Free SFTP, SCP, Amazon S3, WebDAV, and FTP client"
                                                                                },
                                                                                "cmd": "winget install -e --id WinSCP.WinSCP",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-putty",
                                                                                "name": "PuTTY",
                                                                                "desc_en": "Free SSH and telnet client",
                                                                                "wingetId": "PuTTY.PuTTY",
                                                                                "wingetIds": [
                                                                                                    "PuTTY.PuTTY"
                                                                                ],
                                                                                "website": "https://www.putty.org/",
                                                                                "regDisplayName": "PuTTY release {version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/putty.putty.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมไคลเอนต์ SSH และ Telnet น้ำหนักเบาสำหรับเชื่อมต่อไปยังเซิร์ฟเวอร์และอุปกรณ์เน็ตเวิร์ก",
                                                                                                    "en": "Free SSH and telnet client"
                                                                                },
                                                                                "cmd": "winget install -e --id PuTTY.PuTTY",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-winmerge",
                                                                                "name": "WinMerge",
                                                                                "desc_en": "Open source differencing and merging tool",
                                                                                "wingetId": "WinMerge.WinMerge",
                                                                                "wingetIds": [
                                                                                                    "WinMerge.WinMerge"
                                                                                ],
                                                                                "website": "https://winmerge.org/",
                                                                                "regDisplayName": "WinMerge {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/winmerge.winmerge.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือเปรียบเทียบความแตกต่างและรวมเนื้อหาไฟล์หรือโฟลเดอร์แบบโอเพนซอร์ส",
                                                                                                    "en": "Open source differencing and merging tool"
                                                                                },
                                                                                "cmd": "winget install -e --id WinMerge.WinMerge",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-eclipse",
                                                                                "name": "Eclipse IDE for Java",
                                                                                "desc_en": "Java IDE and development platform",
                                                                                "wingetId": "EclipseFoundation.Eclipse.Java",
                                                                                "wingetIds": [
                                                                                                    "EclipseFoundation.Eclipse.Java"
                                                                                ],
                                                                                "website": "https://eclipseide.org/",
                                                                                "regDisplayName": "Eclipse IDE for Java Developers",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/eclipsefoundation.eclipse.java.png",
                                                                                "desc": {
                                                                                                    "th": "สภาพแวดล้อมการพัฒนาแอปพลิเคชันภาษา Java และแพลตฟอร์มการพัฒนาโปรแกรมชั้นนำ",
                                                                                                    "en": "Java IDE and development platform"
                                                                                },
                                                                                "cmd": "winget install -e --id EclipseFoundation.Eclipse.Java",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vscode",
                                                                                "name": "Microsoft Visual Studio Code",
                                                                                "desc_en": "Microsoft's code editor with extensions, debugging, and Git integration",
                                                                                "wingetId": "Microsoft.VisualStudioCode",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VisualStudioCode"
                                                                                ],
                                                                                "website": "https://code.visualstudio.com/",
                                                                                "regDisplayName": "Microsoft Visual Studio Code ({version})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.visualstudiocode.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมแก้ไขโค้ดทรงพลังจาก Microsoft รองรับส่วนขยายและเทอร์มินัลในตัว",
                                                                                                    "en": "Microsoft's code editor with extensions, debugging, and Git integration"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VisualStudioCode",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-git",
                                                                                "name": "Git",
                                                                                "desc_en": "Distributed version control system",
                                                                                "wingetId": "Git.Git",
                                                                                "wingetIds": [
                                                                                                    "Git.Git"
                                                                                ],
                                                                                "website": "https://git-scm.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/git.git.png",
                                                                                "desc": {
                                                                                                    "th": "ระบบควบคุมเวอร์ชันแบบกระจายศูนย์ยอดนิยมสำหรับติดตามการแก้ไขซอร์สโค้ด",
                                                                                                    "en": "Distributed version control system"
                                                                                },
                                                                                "cmd": "winget install -e --id Git.Git",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-github-desktop",
                                                                                "name": "GitHub Desktop",
                                                                                "desc_en": "GUI for Git and GitHub workflows without the command line",
                                                                                "wingetId": "GitHub.GitHubDesktop",
                                                                                "wingetIds": [
                                                                                                    "GitHub.GitHubDesktop"
                                                                                ],
                                                                                "website": "https://desktop.github.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/github.githubdesktop.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชัน GUI สำหรับจัดการคลังโค้ด Git และทำงานร่วมกับ GitHub ได้สะดวกสบาย",
                                                                                                    "en": "GUI for Git and GitHub workflows without the command line"
                                                                                },
                                                                                "cmd": "winget install -e --id GitHub.GitHubDesktop",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-meld",
                                                                                "name": "Meld",
                                                                                "desc_en": "Visual diff and merge tool",
                                                                                "wingetId": "Meld.Meld",
                                                                                "wingetIds": [
                                                                                                    "Meld.Meld"
                                                                                ],
                                                                                "website": "https://meldmerge.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/meld.meld.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือเปรียบเทียบและรวมซอร์สโค้ดแบบภาพที่ใช้งานง่ายและชัดเจน",
                                                                                                    "en": "Visual diff and merge tool"
                                                                                },
                                                                                "cmd": "winget install -e --id Meld.Meld",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "document-viewers",
                                        "name": {
                                                            "th": "โปรแกรมอ่านเอกสาร",
                                                            "en": "Document Viewers"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-libreoffice",
                                                                                "name": "LibreOffice",
                                                                                "desc_en": "Free and open-source office suite",
                                                                                "wingetId": "TheDocumentFoundation.LibreOffice",
                                                                                "wingetIds": [
                                                                                                    "TheDocumentFoundation.LibreOffice"
                                                                                ],
                                                                                "website": "https://www.libreoffice.org/",
                                                                                "regDisplayName": "LibreOffice {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/thedocumentfoundation.libreoffice.png",
                                                                                "desc": {
                                                                                                    "th": "ชุดโปรแกรมสำนักงานโอเพนซอร์สฟรี รองรับเอกสาร สเปรดชีต และงานนำเสนอ",
                                                                                                    "en": "Free and open-source office suite"
                                                                                },
                                                                                "cmd": "winget install -e --id TheDocumentFoundation.LibreOffice",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-onlyoffice",
                                                                                "name": "ONLYOFFICE Desktop Editors",
                                                                                "desc_en": "100% open-source free alternative to Microsoft Office",
                                                                                "wingetId": "ONLYOFFICE.DesktopEditors",
                                                                                "wingetIds": [
                                                                                                    "ONLYOFFICE.DesktopEditors"
                                                                                ],
                                                                                "website": "https://www.onlyoffice.com/",
                                                                                "regDisplayName": "ONLYOFFICE {version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/onlyoffice.desktopeditors.png",
                                                                                "desc": {
                                                                                                    "th": "ชุดโปรแกรมสำนักงานโอเพนซอร์สฟรี 100% สำหรับทดแทน Microsoft Office",
                                                                                                    "en": "100% open-source free alternative to Microsoft Office"
                                                                                },
                                                                                "cmd": "winget install -e --id ONLYOFFICE.DesktopEditors",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-pdfgear",
                                                                                "name": "PDFgear",
                                                                                "desc_en": "Free PDF reader, editor, converter, and signer with no sign-up required",
                                                                                "wingetId": "PDFgear.PDFgear",
                                                                                "wingetIds": [
                                                                                                    "PDFgear.PDFgear"
                                                                                ],
                                                                                "website": "https://www.pdfgear.com/",
                                                                                "regDisplayName": "PDFgear {version}",
                                                                                "regSubKeyName": "{7DACF63A-4EE4-4837-9AF9-C65D4509FFB4}_is1",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/pdfgear.pdfgear.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมอ่าน แก้ไข แปลงไฟล์ และลงนาม PDF ฟรีโดยไม่ต้องสมัครสมาชิก",
                                                                                                    "en": "Free PDF reader, editor, converter, and signer with no sign-up required"
                                                                                },
                                                                                "cmd": "winget install -e --id PDFgear.PDFgear",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-foxit-reader",
                                                                                "name": "Foxit PDF Reader",
                                                                                "desc_en": "Lightweight PDF reader with advanced features",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://www.foxit.com/pdf-reader/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/foxitreader.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมอ่านและเพิ่มคำอธิบายในไฟล์ PDF ที่ทรงพลังและทำงานรวดเร็ว",
                                                                                                    "en": "Lightweight PDF reader with advanced features"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-sumatra-pdf",
                                                                                "name": "SumatraPDF",
                                                                                "desc_en": "PDF, eBook (epub, mobi), comic book (cbz/cbr), DjVu, XPS, CHM, image viewer for Windows",
                                                                                "wingetId": "SumatraPDF.SumatraPDF",
                                                                                "wingetIds": [
                                                                                                    "SumatraPDF.SumatraPDF"
                                                                                ],
                                                                                "website": "https://www.sumatrapdfreader.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/sumatrapdf.sumatrapdf.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมอ่านเอกสาร PDF, eBook และ Comic Book ที่เบาและเร็วมาก",
                                                                                                    "en": "PDF, eBook (epub, mobi), comic book (cbz/cbr), DjVu, XPS, CHM, image viewer for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id SumatraPDF.SumatraPDF",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-openoffice",
                                                                                "name": "OpenOffice",
                                                                                "desc_en": "Largely inactive open-source office suite; users typically migrate to LibreOffice",
                                                                                "wingetId": "Apache.OpenOffice",
                                                                                "wingetIds": [
                                                                                                    "Apache.OpenOffice"
                                                                                ],
                                                                                "website": "https://www.openoffice.org/",
                                                                                "regDisplayName": "OpenOffice {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/apache.openoffice.png",
                                                                                "desc": {
                                                                                                    "th": "ชุดโปรแกรมสำนักงานฟรีสำหรับจัดการเอกสาร สเปรดชีต และงานนำเสนอ",
                                                                                                    "en": "Largely inactive open-source office suite; users typically migrate to LibreOffice"
                                                                                },
                                                                                "cmd": "winget install -e --id Apache.OpenOffice",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-adobe-reader",
                                                                                "name": "Adobe Acrobat Reader DC",
                                                                                "desc_en": "Adobe's free PDF reader with form filling and basic markup",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://www.adobe.com/acrobat/pdf-reader.html",
                                                                                "regDisplayName": "Adobe Acrobat ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/adobereader.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมอ่านไฟล์ PDF มาตรฐานจาก Adobe รองรับการกรอกฟอร์มและลงนามเอกสาร",
                                                                                                    "en": "Adobe's free PDF reader with form filling and basic markup"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-evernote",
                                                                                "name": "Evernote",
                                                                                "desc_en": "Cloud-synced notebook for typed notes, web clips, and tasks",
                                                                                "wingetId": "Evernote.Evernote",
                                                                                "wingetIds": [
                                                                                                    "Evernote.Evernote"
                                                                                ],
                                                                                "website": "https://evernote.com/",
                                                                                "regDisplayName": "Evernote {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/evernote.evernote.png",
                                                                                "desc": {
                                                                                                    "th": "สมุดบันทึกบนคลาวด์สำหรับบันทึกข้อความ คลิปหน้าเว็บ และจัดการงาน",
                                                                                                    "en": "Cloud-synced notebook for typed notes, web clips, and tasks"
                                                                                },
                                                                                "cmd": "winget install -e --id Evernote.Evernote",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-cherrytree",
                                                                                "name": "CherryTree",
                                                                                "desc_en": "Hierarchical note taking application with rich text and syntax highlighting",
                                                                                "wingetId": "Giuspen.Cherrytree",
                                                                                "wingetIds": [
                                                                                                    "Giuspen.Cherrytree"
                                                                                ],
                                                                                "website": "https://www.giuspen.net/cherrytree/",
                                                                                "regDisplayName": "CherryTree version {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/giuspen.cherrytree.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมจดบันทึกแบบลำดับชั้น รองรับ Rich Text และการไฮไลต์ไวยากรณ์โค้ด",
                                                                                                    "en": "Hierarchical note taking application with rich text and syntax highlighting"
                                                                                },
                                                                                "cmd": "winget install -e --id Giuspen.Cherrytree",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-okular",
                                                                                "name": "Okular",
                                                                                "desc_en": "Universal document viewer supporting PDF, eBook, and more",
                                                                                "wingetId": "KDE.Okular",
                                                                                "wingetIds": [
                                                                                                    "KDE.Okular",
                                                                                                    "KDE.Okular.AppX"
                                                                                ],
                                                                                "website": "https://okular.kde.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/kde.okular.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมอ่านเอกสารสากล รองรับทั้ง PDF, eBook, ภาพ และเอกสารหลากหลายรูปแบบ",
                                                                                                    "en": "Universal document viewer supporting PDF, eBook, and more"
                                                                                },
                                                                                "cmd": "winget install -e --id KDE.Okular",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-pdf24-creator",
                                                                                "name": "PDF24 Creator",
                                                                                "desc_en": "Free PDF creator and converter",
                                                                                "wingetId": "geeksoftwareGmbH.PDF24Creator",
                                                                                "wingetIds": [
                                                                                                    "geeksoftwareGmbH.PDF24Creator"
                                                                                ],
                                                                                "website": "https://www.pdf24.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/geeksoftwaregmbh.pdf24creator.png",
                                                                                "desc": {
                                                                                                    "th": "ชุดเครื่องมือสร้าง รวม แปลง และจัดการเอกสาร PDF ครบวงจรโดยไม่มีค่าใช้จ่าย",
                                                                                                    "en": "Free PDF creator and converter"
                                                                                },
                                                                                "cmd": "winget install -e --id geeksoftwareGmbH.PDF24Creator",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-microsoft-365",
                                                                                "name": "Microsoft 365",
                                                                                "desc_en": "Microsoft Office productivity suite",
                                                                                "wingetId": "Microsoft.Office",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.Office"
                                                                                ],
                                                                                "website": "https://www.microsoft.com/microsoft-365",
                                                                                "regDisplayName": "Microsoft 365 Apps for enterprise - {locale}",
                                                                                "regSubKeyName": "O365ProPlusRetail - {locale}",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.office.png",
                                                                                "desc": {
                                                                                                    "th": "ชุดโปรแกรมสำนักงานระดับพรีเมียมจาก Microsoft รวมถึง Word, Excel และ PowerPoint",
                                                                                                    "en": "Microsoft Office productivity suite"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.Office",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "file-disk-management",
                                        "name": {
                                                            "th": "จัดการไฟล์และดิสก์",
                                                            "en": "File & Disk Management"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-windirstat",
                                                                                "name": "WinDirStat",
                                                                                "desc_en": "Disk usage statistics viewer and cleanup tool",
                                                                                "wingetId": "WinDirStat.WinDirStat",
                                                                                "wingetIds": [
                                                                                                    "WinDirStat.WinDirStat"
                                                                                ],
                                                                                "website": "https://windirstat.net/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/windirstat.windirstat.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมตรวจสอบการใช้พื้นที่ดิสก์และเครื่องมือช่วยทำความสะอาดระบบ",
                                                                                                    "en": "Disk usage statistics viewer and cleanup tool"
                                                                                },
                                                                                "cmd": "winget install -e --id WinDirStat.WinDirStat",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-wiztree",
                                                                                "name": "WizTree",
                                                                                "desc_en": "Disk space analyzer with extremely fast scanning",
                                                                                "wingetId": "AntibodySoftware.WizTree",
                                                                                "wingetIds": [
                                                                                                    "AntibodySoftware.WizTree"
                                                                                ],
                                                                                "website": "https://www.diskanalyzer.com/",
                                                                                "regDisplayName": "WizTree {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/antibodysoftware.wiztree.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมค้นหาไฟล์ขนาดใหญ่และวิเคราะห์พื้นที่ดิสก์ที่เร็วที่สุดในโลก",
                                                                                                    "en": "Disk space analyzer with extremely fast scanning"
                                                                                },
                                                                                "cmd": "winget install -e --id AntibodySoftware.WizTree",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-treesize-free",
                                                                                "name": "TreeSize Free",
                                                                                "desc_en": "Folder size analyzer for finding what's filling up your drive",
                                                                                "wingetId": "JAMSoftware.TreeSize.Free",
                                                                                "wingetIds": [
                                                                                                    "JAMSoftware.TreeSize.Free"
                                                                                ],
                                                                                "website": "https://www.jam-software.com/treesize_free",
                                                                                "regDisplayName": "TreeSize Free {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/jamsoftware.treesize.free.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือสแกนและวิเคราะห์การใช้งานพื้นที่ฮาร์ดดิสก์แบบรวดเร็วและแม่นยำ",
                                                                                                    "en": "Folder size analyzer for finding what's filling up your drive"
                                                                                },
                                                                                "cmd": "winget install -e --id JAMSoftware.TreeSize.Free",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-everything",
                                                                                "name": "Everything",
                                                                                "desc_en": "Locate files and folders by name instantly",
                                                                                "wingetId": "voidtools.Everything",
                                                                                "wingetIds": [
                                                                                                    "voidtools.Everything"
                                                                                ],
                                                                                "website": "https://www.voidtools.com/",
                                                                                "regDisplayName": "Everything {version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/voidtools.everything.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือค้นหาไฟล์และโฟลเดอร์ใน Windows ที่รวดเร็วและแสดงผลทันทีตามชื่อ",
                                                                                                    "en": "Locate files and folders by name instantly"
                                                                                },
                                                                                "cmd": "winget install -e --id voidtools.Everything",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-teracopy",
                                                                                "name": "TeraCopy",
                                                                                "desc_en": "Copy files faster and more securely",
                                                                                "wingetId": "CodeSector.TeraCopy",
                                                                                "wingetIds": [
                                                                                                    "CodeSector.TeraCopy"
                                                                                ],
                                                                                "website": "https://www.codesector.com/teracopy",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/codesector.teracopy.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมคัดลอกและย้ายไฟล์ที่รวดเร็วขึ้น พร้อมการตรวจสอบความถูกต้องของข้อมูล",
                                                                                                    "en": "Copy files faster and more securely"
                                                                                },
                                                                                "cmd": "winget install -e --id CodeSector.TeraCopy",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-file-converter",
                                                                                "name": "File Converter",
                                                                                "desc_en": "Batch file converter for Windows",
                                                                                "wingetId": "AdrienAllard.FileConverter",
                                                                                "wingetIds": [
                                                                                                    "AdrienAllard.FileConverter"
                                                                                ],
                                                                                "website": "https://file-converter.io/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/adrienallard.fileconverter.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือแปลงไฟล์เอกสาร รูปภาพ เสียง และวิดีโออย่างง่ายดายผ่านเมนูคลิกขวา",
                                                                                                    "en": "Batch file converter for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id AdrienAllard.FileConverter",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-crystal-disk-info",
                                                                                "name": "Crystal Disk Info",
                                                                                "desc_en": "Hard drive health monitoring utility",
                                                                                "wingetId": "WsSolInfor.CrystalDiskInfo",
                                                                                "wingetIds": [
                                                                                                    "WsSolInfor.CrystalDiskInfo"
                                                                                ],
                                                                                "website": "https://crystalmark.info/en/software/crystaldiskinfo/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/wssolinfor.crystaldiskinfo.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมตรวจสอบสุขภาพ สถานะ และอุณหภูมิของฮาร์ดดิสก์และ SSD ด้วย S.M.A.R.T.",
                                                                                                    "en": "Hard drive health monitoring utility"
                                                                                },
                                                                                "cmd": "winget install -e --id WsSolInfor.CrystalDiskInfo",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-bulk-rename-utility",
                                                                                "name": "Bulk Rename Utility",
                                                                                "desc_en": "Powerful batch file renamer with regex and metadata support",
                                                                                "wingetId": "TGRMNSoftware.BulkRenameUtility",
                                                                                "wingetIds": [
                                                                                                    "TGRMNSoftware.BulkRenameUtility"
                                                                                ],
                                                                                "website": "https://www.bulkrenameutility.co.uk/",
                                                                                "regDisplayName": "Bulk Rename Utility {version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/tgrmnsoftware.bulkrenameutility.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเปลี่ยนชื่อไฟล์จำนวนมากพร้อมกัน รองรับเงื่อนไขขั้นสูงและ Regex",
                                                                                                    "en": "Powerful batch file renamer with regex and metadata support"
                                                                                },
                                                                                "cmd": "winget install -e --id TGRMNSoftware.BulkRenameUtility",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-iobit-unlocker",
                                                                                "name": "IObit Unlocker",
                                                                                "desc_en": "Tool to unlock files that are in use by other processes",
                                                                                "wingetId": "IObit.IObitUnlocker",
                                                                                "wingetIds": [
                                                                                                    "IObit.IObitUnlocker"
                                                                                ],
                                                                                "website": "https://www.iobit.com/en/iobit-unlocker.php",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/iobit.iobitunlocker.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมปลดล็อกและลบไฟล์หรือโฟลเดอร์ที่ไม่สามารถลบได้เนื่องจากถูกระบบใช้งาน",
                                                                                                    "en": "Tool to unlock files that are in use by other processes"
                                                                                },
                                                                                "cmd": "winget install -e --id IObit.IObitUnlocker",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-hibit-uninstaller",
                                                                                "name": "HiBit Uninstaller",
                                                                                "desc_en": "Completely Uninstall Stubborn Software, Windows Apps & Browser Extension",
                                                                                "wingetId": "HiBitSoftware.HiBitUninstaller",
                                                                                "wingetIds": [
                                                                                                    "HiBitSoftware.HiBitUninstaller"
                                                                                ],
                                                                                "website": "https://www.hibitsoft.ir/Uninstaller.html",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/iobit.uninstaller.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมถอนการติดตั้งซอฟต์แวร์ แอพ Windows และส่วนขยายเบราว์เซอร์อย่างหมดจด",
                                                                                                    "en": "Completely Uninstall Stubborn Software, Windows Apps & Browser Extension"
                                                                                },
                                                                                "cmd": "winget install -e --id HiBitSoftware.HiBitUninstaller",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-sandisk-dashboard",
                                                                                "name": "SanDisk Dashboard",
                                                                                "desc_en": "Drive management tool for SanDisk SSDs and flash drives",
                                                                                "wingetId": "SanDisk.Dashboard",
                                                                                "wingetIds": [
                                                                                                    "SanDisk.Dashboard"
                                                                                ],
                                                                                "website": "https://support-en.sandisk.com/app/products/downloads/softwaredownloads",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": "SanDisk Dashboard",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/sandisk.dashboard.png",
                                                                                "desc": {
                                                                                                    "th": "ซอฟต์แวร์จัดการและตรวจสอบสถานะไดรฟ์ Western Digital และ SanDisk SSD",
                                                                                                    "en": "Drive management tool for SanDisk SSDs and flash drives"
                                                                                },
                                                                                "cmd": "winget install -e --id SanDisk.Dashboard",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-rufus",
                                                                                "name": "Rufus",
                                                                                "desc_en": "Utility to create bootable USB flash drives",
                                                                                "wingetId": "Rufus.Rufus",
                                                                                "wingetIds": [
                                                                                                    "Rufus.Rufus"
                                                                                ],
                                                                                "website": "https://rufus.ie/en/",
                                                                                "regDisplayName": "Rufus",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/rufus.rufus.png",
                                                                                "desc": {
                                                                                                    "th": "ยูทิลิตี้สร้างแฟลชไดรฟ์ USB สำหรับบูตระบบปฏิบัติการที่เร็วและเชื่อถือได้",
                                                                                                    "en": "Utility to create bootable USB flash drives"
                                                                                },
                                                                                "cmd": "winget install -e --id Rufus.Rufus",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-advanced-renamer",
                                                                                "name": "Advanced Renamer",
                                                                                "desc_en": "Batch file renaming utility with advanced options",
                                                                                "wingetId": "HulubuluSoftware.AdvancedRenamer",
                                                                                "wingetIds": [
                                                                                                    "HulubuluSoftware.AdvancedRenamer"
                                                                                ],
                                                                                "website": "https://www.advancedrenamer.com/",
                                                                                "regDisplayName": "Advanced Renamer",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/hulubulusoftware.advancedrenamer.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเปลี่ยนชื่อไฟล์และโฟลเดอร์พร้อมกันเป็นชุดด้วยฟังก์ชันที่ยืดหยุ่น",
                                                                                                    "en": "Batch file renaming utility with advanced options"
                                                                                },
                                                                                "cmd": "winget install -e --id HulubuluSoftware.AdvancedRenamer",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-ventoy",
                                                                                "name": "Ventoy",
                                                                                "desc_en": "Open source tool to create bootable USB drive for ISO files",
                                                                                "wingetId": "Ventoy.Ventoy",
                                                                                "wingetIds": [
                                                                                                    "Ventoy.Ventoy"
                                                                                ],
                                                                                "website": "https://www.ventoy.net/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/ventoy.ventoy.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือโอเพนซอร์สสร้างแฟลชไดรฟ์บูตได้หลายระบบปฏิบัติการ เพียงลากไฟล์ ISO มาวาง",
                                                                                                    "en": "Open source tool to create bootable USB drive for ISO files"
                                                                                },
                                                                                "cmd": "winget install -e --id Ventoy.Ventoy",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "gaming",
                                        "name": {
                                                            "th": "เกมและแพลตฟอร์ม",
                                                            "en": "Gaming"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-steam",
                                                                                "name": "Steam",
                                                                                "desc_en": "Valve's PC gaming storefront, library, and social platform",
                                                                                "wingetId": "Valve.Steam",
                                                                                "wingetIds": [
                                                                                                    "Valve.Steam"
                                                                                ],
                                                                                "website": "https://store.steampowered.com/",
                                                                                "regDisplayName": "Steam",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [
                                                                                                    "%ProgramFiles(x86)%\\Steam\\Steam.exe",
                                                                                                    "%ProgramFiles%\\Steam\\Steam.exe"
                                                                                ],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/valve.steam.png",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มร้านค้าและศูนย์รวมเกมดิจิทัลที่ใหญ่ที่สุดในโลก",
                                                                                                    "en": "Valve's PC gaming storefront, library, and social platform"
                                                                                },
                                                                                "cmd": "winget install -e --id Valve.Steam",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-epic-games",
                                                                                "name": "Epic Games Launcher",
                                                                                "desc_en": "Epic's PC game store and launcher with weekly free games",
                                                                                "wingetId": "EpicGames.EpicGamesLauncher",
                                                                                "wingetIds": [
                                                                                                    "EpicGames.EpicGamesLauncher"
                                                                                ],
                                                                                "website": "https://www.epicgames.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/epicgames.epicgameslauncher.png",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มร้านค้าเกมของ Epic Games พร้อมเกมแจกฟรีทุกสัปดาห์",
                                                                                                    "en": "Epic's PC game store and launcher with weekly free games"
                                                                                },
                                                                                "cmd": "winget install -e --id EpicGames.EpicGamesLauncher",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-good-old-games",
                                                                                "name": "GOG GALAXY",
                                                                                "desc_en": "DRM-free PC game store and library manager from CD Projekt",
                                                                                "wingetId": "GOG.Galaxy",
                                                                                "wingetIds": [
                                                                                                    "GOG.Galaxy"
                                                                                ],
                                                                                "website": "https://www.gogalaxy.com/en/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/gog.galaxy.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันรวมคลังเกมจากทุกแพลตฟอร์มเข้าไว้ในที่เดียวโดยไม่มีระบบ DRM",
                                                                                                    "en": "DRM-free PC game store and library manager from CD Projekt"
                                                                                },
                                                                                "cmd": "winget install -e --id GOG.Galaxy",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-battle-net",
                                                                                "name": "Battle.net",
                                                                                "desc_en": "Blizzard's game launcher and store for Warcraft, Diablo, Overwatch, and Call of Duty",
                                                                                "wingetId": "Blizzard.BattleNet",
                                                                                "wingetIds": [
                                                                                                    "Blizzard.BattleNet"
                                                                                ],
                                                                                "website": "https://www.blizzard.com/apps/battle.net/desktop",
                                                                                "regDisplayName": "Battle.net",
                                                                                "regSubKeyName": "Battle.net",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/blizzard.battlenet.png",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มเล่นและซื้อเกมจาก Blizzard รวมถึง Warcraft, Diablo และ Overwatch",
                                                                                                    "en": "Blizzard's game launcher and store for Warcraft, Diablo, Overwatch, and Call of Duty"
                                                                                },
                                                                                "cmd": "winget install -e --id Blizzard.BattleNet",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-ea-app",
                                                                                "name": "EA app",
                                                                                "desc_en": "Electronic Arts' PC game launcher and store, successor to Origin",
                                                                                "wingetId": "ElectronicArts.EADesktop",
                                                                                "wingetIds": [
                                                                                                    "ElectronicArts.EADesktop"
                                                                                ],
                                                                                "website": "https://www.ea.com/ea-app",
                                                                                "regDisplayName": "EA app",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/electronicarts.eadesktop.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันสำหรับเล่น จัดการ และซื้อเกมอย่างเป็นทางการจาก Electronic Arts",
                                                                                                    "en": "Electronic Arts' PC game launcher and store, successor to Origin"
                                                                                },
                                                                                "cmd": "winget install -e --id ElectronicArts.EADesktop",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-rockstar-games-launcher",
                                                                                "name": "Rockstar Games Launcher",
                                                                                "desc_en": "Rockstar's PC launcher and store for Grand Theft Auto and Red Dead Redemption",
                                                                                "wingetId": "RockstarGames.Launcher",
                                                                                "wingetIds": [
                                                                                                    "RockstarGames.Launcher"
                                                                                ],
                                                                                "website": "https://socialclub.rockstargames.com/rockstar-games-launcher",
                                                                                "regDisplayName": "Rockstar Games Launcher",
                                                                                "regSubKeyName": "Rockstar Games Launcher",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/rockstargames.launcher.png",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มสำหรับเปิดเล่นและซื้อเกมจาก Rockstar Games รวมถึง Grand Theft Auto",
                                                                                                    "en": "Rockstar's PC launcher and store for Grand Theft Auto and Red Dead Redemption"
                                                                                },
                                                                                "cmd": "winget install -e --id RockstarGames.Launcher",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-ubisoft-connect",
                                                                                "name": "Ubisoft Connect",
                                                                                "desc_en": "Ubisoft's PC game launcher, store, and rewards platform, successor to Uplay",
                                                                                "wingetId": "Ubisoft.Connect",
                                                                                "wingetIds": [
                                                                                                    "Ubisoft.Connect"
                                                                                ],
                                                                                "website": "https://www.ubisoft.com/ubisoft-connect",
                                                                                "regDisplayName": "Ubisoft Connect",
                                                                                "regSubKeyName": "Uplay",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/ubisoft.connect.png",
                                                                                "desc": {
                                                                                                    "th": "เครือข่ายและระบบเปิดเล่นเกมอย่างเป็นทางการสำหรับค่าย Ubisoft",
                                                                                                    "en": "Ubisoft's PC game launcher, store, and rewards platform, successor to Uplay"
                                                                                },
                                                                                "cmd": "winget install -e --id Ubisoft.Connect",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-playnite",
                                                                                "name": "Playnite",
                                                                                "desc_en": "Open-source video game library manager with support for multiple game stores",
                                                                                "wingetId": "Playnite.Playnite",
                                                                                "wingetIds": [
                                                                                                    "Playnite.Playnite"
                                                                                ],
                                                                                "website": "https://playnite.link/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/playnite.playnite.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมรวมคลังวิดีโอเกมแบบโอเพนซอร์ส รองรับการจัดการเกมจากทุกร้านค้าในที่เดียว",
                                                                                                    "en": "Open-source video game library manager with support for multiple game stores"
                                                                                },
                                                                                "cmd": "winget install -e --id Playnite.Playnite",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "imaging",
                                        "name": {
                                                            "th": "ตกแต่งและดูรูปภาพ",
                                                            "en": "Imaging"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-irfanview",
                                                                                "name": "IrfanView64",
                                                                                "desc_en": "Fast and compact image viewer and converter",
                                                                                "wingetId": "IrfanSkiljan.IrfanView",
                                                                                "wingetIds": [
                                                                                                    "IrfanSkiljan.IrfanView"
                                                                                ],
                                                                                "website": "https://www.irfanview.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/irfanskiljan.irfanview.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมดูและแปลงรูปภาพขนาดกะทัดรัดที่ทำงานได้รวดเร็วเป็นพิเศษ",
                                                                                                    "en": "Fast and compact image viewer and converter"
                                                                                },
                                                                                "cmd": "winget install -e --id IrfanSkiljan.IrfanView",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-krita",
                                                                                "name": "Krita",
                                                                                "desc_en": "Digital painting and illustration software",
                                                                                "wingetId": "KDE.Krita",
                                                                                "wingetIds": [
                                                                                                    "KDE.Krita"
                                                                                ],
                                                                                "website": "https://krita.org/",
                                                                                "regDisplayName": "Krita ({arch}) {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/kde.krita.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมวาดภาพดิจิทัลและสร้างสรรค์ภาพประกอบระดับมืออาชีพแบบโอเพนซอร์ส",
                                                                                                    "en": "Digital painting and illustration software"
                                                                                },
                                                                                "cmd": "winget install -e --id KDE.Krita",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-blender",
                                                                                "name": "Blender",
                                                                                "desc_en": "3D modeling, animation, rendering, and video editing suite",
                                                                                "wingetId": "BlenderFoundation.Blender",
                                                                                "wingetIds": [
                                                                                                    "BlenderFoundation.Blender"
                                                                                ],
                                                                                "website": "https://www.blender.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/blenderfoundation.blender.png",
                                                                                "desc": {
                                                                                                    "th": "ชุดโปรแกรมสร้างแบบจำลอง 3 มิติ แอนิเมชัน เรนเดอร์ และตัดต่อวิดีโอระดับมืออาชีพ",
                                                                                                    "en": "3D modeling, animation, rendering, and video editing suite"
                                                                                },
                                                                                "cmd": "winget install -e --id BlenderFoundation.Blender",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-paint-net",
                                                                                "name": "Paint.NET",
                                                                                "desc_en": "Image and photo editing software",
                                                                                "wingetId": "dotPDN.PaintDotNet",
                                                                                "wingetIds": [
                                                                                                    "dotPDN.PaintDotNet"
                                                                                ],
                                                                                "website": "https://www.getpaint.net/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/dotpdn.paintdotnet.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมวาดภาพและแก้ไขรูปภาพที่ใช้งานง่าย รองรับเลเยอร์และปลั๊กอินมากมาย",
                                                                                                    "en": "Image and photo editing software"
                                                                                },
                                                                                "cmd": "winget install -e --id dotPDN.PaintDotNet",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-gimp",
                                                                                "name": "GIMP",
                                                                                "desc_en": "Open-source raster image editor with layers, masks, and plugins",
                                                                                "wingetId": "GIMP.GIMP.3",
                                                                                "wingetIds": [
                                                                                                    "GIMP.GIMP.3"
                                                                                ],
                                                                                "website": "https://www.gimp.org/",
                                                                                "regDisplayName": "GIMP {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/gimp.gimp.3.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมตกแต่งภาพและแก้ไขกราฟิกแบบโอเพนซอร์สเทียบชั้น Photoshop",
                                                                                                    "en": "Open-source raster image editor with layers, masks, and plugins"
                                                                                },
                                                                                "cmd": "winget install -e --id GIMP.GIMP.3",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-xnviewmp",
                                                                                "name": "XnViewMP",
                                                                                "desc_en": "Image viewer, browser and converter",
                                                                                "wingetId": "XnSoft.XnViewMP",
                                                                                "wingetIds": [
                                                                                                    "XnSoft.XnViewMP"
                                                                                ],
                                                                                "website": "https://www.xnview.com/en/xnviewmp/",
                                                                                "regDisplayName": "XnView MP ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/xnsoft.xnviewmp.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมดูรูปภาพ เบราว์เซอร์คลังรูปภาพ และเครื่องมือแปลงไฟล์ภาพประสิทธิภาพสูง",
                                                                                                    "en": "Image viewer, browser and converter"
                                                                                },
                                                                                "cmd": "winget install -e --id XnSoft.XnViewMP",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-xnview-classic",
                                                                                "name": "XnView",
                                                                                "desc_en": "Image viewer, browser and converter (Classic Version)",
                                                                                "wingetId": "XnSoft.XnView.Classic",
                                                                                "wingetIds": [
                                                                                                    "XnSoft.XnView.Classic"
                                                                                ],
                                                                                "website": "https://www.xnview.com/en/xnview/",
                                                                                "regDisplayName": "XnView",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/xnsoft.xnview.classic.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมดู แปลง และจัดการคลังรูปภาพที่ทรงพลังและรองรับฟอร์แมตมหาศาล",
                                                                                                    "en": "Image viewer, browser and converter (Classic Version)"
                                                                                },
                                                                                "cmd": "winget install -e --id XnSoft.XnView.Classic",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-inkscape",
                                                                                "name": "Inkscape",
                                                                                "desc_en": "Open-source SVG vector graphics editor",
                                                                                "wingetId": "Inkscape.Inkscape",
                                                                                "wingetIds": [
                                                                                                    "Inkscape.Inkscape"
                                                                                ],
                                                                                "website": "https://inkscape.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/inkscape.inkscape.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมแก้ไขและวาดกราฟิกแบบเวกเตอร์โอเพนซอร์สเทียบชั้น Illustrator",
                                                                                                    "en": "Open-source SVG vector graphics editor"
                                                                                },
                                                                                "cmd": "winget install -e --id Inkscape.Inkscape",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-greenshot",
                                                                                "name": "Greenshot",
                                                                                "desc_en": "Screenshot tool with annotation features",
                                                                                "wingetId": "Greenshot.Greenshot",
                                                                                "wingetIds": [
                                                                                                    "Greenshot.Greenshot"
                                                                                ],
                                                                                "website": "https://getgreenshot.org/",
                                                                                "regDisplayName": "Greenshot {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/greenshot.greenshot.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือจับภาพหน้าจอน้ำหนักเบาที่ช่วยเพิ่มประสิทธิภาพการทำงานบน Windows",
                                                                                                    "en": "Screenshot tool with annotation features"
                                                                                },
                                                                                "cmd": "winget install -e --id Greenshot.Greenshot",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-sharex",
                                                                                "name": "ShareX",
                                                                                "desc_en": "Screen capture, file sharing and productivity tool",
                                                                                "wingetId": "ShareX.ShareX",
                                                                                "wingetIds": [
                                                                                                    "ShareX.ShareX"
                                                                                ],
                                                                                "website": "https://getsharex.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/sharex.sharex.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือจับภาพหน้าจอ อัดวิดีโอหน้าจอ และอัปโหลดไฟล์โอเพนซอร์สที่ครบเครื่องที่สุด",
                                                                                                    "en": "Screen capture, file sharing and productivity tool"
                                                                                },
                                                                                "cmd": "winget install -e --id ShareX.ShareX",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-flameshot",
                                                                                "name": "Flameshot",
                                                                                "desc_en": "Powerful yet simple to use screenshot software",
                                                                                "wingetId": "Flameshot.Flameshot",
                                                                                "wingetIds": [
                                                                                                    "Flameshot.Flameshot"
                                                                                ],
                                                                                "website": "https://flameshot.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/flameshot.flameshot.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือจับภาพหน้าจอที่ทรงพลังและเพิ่มคำอธิบายสไตล์มินิมอลได้อย่างรวดเร็ว",
                                                                                                    "en": "Powerful yet simple to use screenshot software"
                                                                                },
                                                                                "cmd": "winget install -e --id Flameshot.Flameshot",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-faststone",
                                                                                "name": "FastStone Image Viewer",
                                                                                "desc_en": "Image browser, converter and editor",
                                                                                "wingetId": "FastStone.Viewer",
                                                                                "wingetIds": [
                                                                                                    "FastStone.Viewer"
                                                                                ],
                                                                                "website": "https://www.faststone.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/faststone.viewer.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมดู เบราว์เซอร์ แปลงไฟล์ และตกแต่งรูปภาพที่ใช้งานง่ายและคล่องตัว",
                                                                                                    "en": "Image browser, converter and editor"
                                                                                },
                                                                                "cmd": "winget install -e --id FastStone.Viewer",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-imageglass",
                                                                                "name": "ImageGlass",
                                                                                "desc_en": "Lightweight, versatile image viewer",
                                                                                "wingetId": "DuongDieuPhap.ImageGlass",
                                                                                "wingetIds": [
                                                                                                    "DuongDieuPhap.ImageGlass"
                                                                                ],
                                                                                "website": "https://imageglass.org/",
                                                                                "regDisplayName": "ImageGlass",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/duongdieuphap.imageglass.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมดูรูปภาพน้ำหนักเบา ทำงานรวดเร็ว และรองรับไฟล์ภาพหลากหลายฟอร์แมต",
                                                                                                    "en": "Lightweight, versatile image viewer"
                                                                                },
                                                                                "cmd": "winget install -e --id DuongDieuPhap.ImageGlass",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "messaging-email-calendar",
                                        "name": {
                                                            "th": "แชทและอีเมล",
                                                            "en": "Messaging & Email"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-telegram",
                                                                                "name": "Telegram Desktop",
                                                                                "desc_en": "Instant messaging and voice calling app",
                                                                                "wingetId": "Telegram.TelegramDesktop",
                                                                                "wingetIds": [
                                                                                                    "Telegram.TelegramDesktop"
                                                                                ],
                                                                                "website": "https://telegram.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/telegram.telegramdesktop.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันรับส่งข้อความและโทรด้วยเสียงที่รวดเร็วและปลอดภัยบนเดสก์ท็อป",
                                                                                                    "en": "Instant messaging and voice calling app"
                                                                                },
                                                                                "cmd": "winget install -e --id Telegram.TelegramDesktop",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-whatsapp",
                                                                                "name": "WhatsApp",
                                                                                "desc_en": "Meta's instant messaging app with end-to-end encryption",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://www.whatsapp.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/whatsapp.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันรับส่งข้อความและการโทรที่เรียบง่าย ปลอดภัย และเป็นส่วนตัว",
                                                                                                    "en": "Meta's instant messaging app with end-to-end encryption"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-zoom",
                                                                                "name": "Zoom Workplace",
                                                                                "desc_en": "Video conferencing and messaging platform",
                                                                                "wingetId": "Zoom.Zoom",
                                                                                "wingetIds": [
                                                                                                    "Zoom.Zoom"
                                                                                ],
                                                                                "website": "https://zoom.us/",
                                                                                "regDisplayName": "Zoom Workplace ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/zoom.zoom.png",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มการประชุมทางวิดีโอ การแชท และการทำงานร่วมกันในองค์กร",
                                                                                                    "en": "Video conferencing and messaging platform"
                                                                                },
                                                                                "cmd": "winget install -e --id Zoom.Zoom",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-discord",
                                                                                "name": "Discord",
                                                                                "desc_en": "Voice, video and text communication service",
                                                                                "wingetId": "Discord.Discord",
                                                                                "wingetIds": [
                                                                                                    "Discord.Discord"
                                                                                ],
                                                                                "website": "https://discord.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/discord.discord.png",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มสื่อสารผ่านเสียง วิดีโอ และข้อความสำหรับชุมชนและเพื่อนฝูง",
                                                                                                    "en": "Voice, video and text communication service"
                                                                                },
                                                                                "cmd": "winget install -e --id Discord.Discord",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-pidgin",
                                                                                "name": "Pidgin",
                                                                                "desc_en": "Multi-protocol instant messaging client",
                                                                                "wingetId": "Pidgin.Pidgin",
                                                                                "wingetIds": [
                                                                                                    "Pidgin.Pidgin"
                                                                                ],
                                                                                "website": "https://pidgin.im/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/pidgin.pidgin.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมรับส่งข้อความหลายโพรโทคอลในแอปเดียว",
                                                                                                    "en": "Multi-protocol instant messaging client"
                                                                                },
                                                                                "cmd": "winget install -e --id Pidgin.Pidgin",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-thunderbird",
                                                                                "name": "Mozilla Thunderbird",
                                                                                "desc_en": "Mozilla's open-source email and calendar client",
                                                                                "wingetId": "Mozilla.Thunderbird",
                                                                                "wingetIds": [
                                                                                                    "Mozilla.Thunderbird"
                                                                                ],
                                                                                "website": "https://www.thunderbird.net/",
                                                                                "regDisplayName": "Mozilla Thunderbird ({arch} {locale})",
                                                                                "regSubKeyName": "Mozilla Thunderbird {version} ({arch} {locale})",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/mozilla.thunderbird.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมจัดการอีเมล ปฏิทิน และสมุดรายชื่อแบบโอเพนซอร์สที่ปลอดภัยและปรับแต่งได้",
                                                                                                    "en": "Mozilla's open-source email and calendar client"
                                                                                },
                                                                                "cmd": "winget install -e --id Mozilla.Thunderbird",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-emclient",
                                                                                "name": "eM Client",
                                                                                "desc_en": "Email client with calendar, tasks, and chat",
                                                                                "wingetId": "eMClient.eMClient",
                                                                                "wingetIds": [
                                                                                                    "eMClient.eMClient"
                                                                                ],
                                                                                "website": "https://www.emclient.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/emclient.emclient.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมจัดการอีเมลพร้อมปฏิทิน จัดการงาน และระบบแชทในตัว",
                                                                                                    "en": "Email client with calendar, tasks, and chat"
                                                                                },
                                                                                "cmd": "winget install -e --id eMClient.eMClient",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-proton-mail",
                                                                                "name": "Proton Mail",
                                                                                "desc_en": "Secure email service with end-to-end encryption",
                                                                                "wingetId": "Proton.ProtonMail",
                                                                                "wingetIds": [
                                                                                                    "Proton.ProtonMail"
                                                                                ],
                                                                                "website": "https://proton.me/mail",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/proton.protonmail.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันเดสก์ท็อปสำหรับอีเมลที่เข้ารหัสและมีความเป็นส่วนตัวสูงจาก Proton",
                                                                                                    "en": "Secure email service with end-to-end encryption"
                                                                                },
                                                                                "cmd": "winget install -e --id Proton.ProtonMail",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-trillian",
                                                                                "name": "Trillian",
                                                                                "desc_en": "Instant messaging application",
                                                                                "wingetId": "CeruleanStudios.Trillian",
                                                                                "wingetIds": [
                                                                                                    "CeruleanStudios.Trillian"
                                                                                ],
                                                                                "website": "https://www.trillian.im/",
                                                                                "regDisplayName": "Trillian Machine-Wide Installer",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/ceruleanstudios.trillian.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันส่งข้อความและแชทที่มีประวัติยาวนานและเชื่อมต่อได้หลายช่องทาง",
                                                                                                    "en": "Instant messaging application"
                                                                                },
                                                                                "cmd": "winget install -e --id CeruleanStudios.Trillian",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-element",
                                                                                "name": "Element",
                                                                                "desc_en": "Secure and decentralized messaging app built on Matrix protocol",
                                                                                "wingetId": "Element.Element",
                                                                                "wingetIds": [
                                                                                                    "Element.Element"
                                                                                ],
                                                                                "website": "https://element.io/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/element.element.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันส่งข้อความที่ปลอดภัยและทำงานบนเครือข่ายเปิดแบบกระจายศูนย์ Matrix",
                                                                                                    "en": "Secure and decentralized messaging app built on Matrix protocol"
                                                                                },
                                                                                "cmd": "winget install -e --id Element.Element",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "multimedia",
                                        "name": {
                                                            "th": "มัลติมีเดียและเสียง",
                                                            "en": "Multimedia"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-vlc",
                                                                                "name": "VLC media player",
                                                                                "desc_en": "Open-source multimedia player and framework",
                                                                                "wingetId": "VideoLAN.VLC",
                                                                                "wingetIds": [
                                                                                                    "VideoLAN.VLC"
                                                                                ],
                                                                                "website": "https://www.videolan.org/vlc/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/videolan.vlc.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นมีเดียโอเพนซอร์สยอดนิยม เล่นไฟล์เสียงและวิดีโอได้เกือบทุกฟอร์แมต",
                                                                                                    "en": "Open-source multimedia player and framework"
                                                                                },
                                                                                "cmd": "winget install -e --id VideoLAN.VLC",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-itunes",
                                                                                "name": "iTunes",
                                                                                "desc_en": "Apple's music and media library; legacy iPhone and iPad sync tool",
                                                                                "wingetId": "Apple.iTunes",
                                                                                "wingetIds": [
                                                                                                    "Apple.iTunes"
                                                                                ],
                                                                                "website": "https://www.apple.com/itunes/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/apple.itunes.png",
                                                                                "desc": {
                                                                                                    "th": "คลังเพลงและสื่อของ Apple พร้อมเครื่องมือซิงค์อุปกรณ์ iPhone และ iPad รุ่นคลาสสิก",
                                                                                                    "en": "Apple's music and media library; legacy iPhone and iPad sync tool"
                                                                                },
                                                                                "cmd": "winget install -e --id Apple.iTunes",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-aimp",
                                                                                "name": "AIMP",
                                                                                "desc_en": "Audio player with support for various formats",
                                                                                "wingetId": "AIMP.AIMP",
                                                                                "wingetIds": [
                                                                                                    "AIMP.AIMP"
                                                                                ],
                                                                                "website": "https://www.aimp.ru/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/aimp.aimp.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นไฟล์เสียงที่ให้คุณภาพเสียงดีเยี่ยมและรองรับฟอร์แมตเพลงหลากหลาย",
                                                                                                    "en": "Audio player with support for various formats"
                                                                                },
                                                                                "cmd": "winget install -e --id AIMP.AIMP",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-foobar2000",
                                                                                "name": "foobar2000",
                                                                                "desc_en": "Advanced audio player for Windows",
                                                                                "wingetId": "PeterPawlowski.foobar2000",
                                                                                "wingetIds": [
                                                                                                    "PeterPawlowski.foobar2000"
                                                                                ],
                                                                                "website": "https://www.foobar2000.org/",
                                                                                "regDisplayName": "foobar2000 {version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/peterpawlowski.foobar2000.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นเพลงขั้นสูงที่เบา ปรับแต่งได้ตามใจชอบ และจัดการเพลงได้ยอดเยี่ยม",
                                                                                                    "en": "Advanced audio player for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id PeterPawlowski.foobar2000",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-musicbee",
                                                                                "name": "MusicBee",
                                                                                "desc_en": "Music manager and player",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://www.getmusicbee.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/musicbee.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นและจัดการคลังเพลงที่ยอดเยี่ยม ครบครันด้วยเครื่องมือจัดการแท็ก",
                                                                                                    "en": "Music manager and player"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-audacity",
                                                                                "name": "Audacity",
                                                                                "desc_en": "Audio editor and recorder",
                                                                                "wingetId": "Audacity.Audacity",
                                                                                "wingetIds": [
                                                                                                    "Audacity.Audacity"
                                                                                ],
                                                                                "website": "https://www.audacityteam.org/",
                                                                                "regDisplayName": "Audacity {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/audacity.audacity.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมบันทึกเสียงและแก้ไขเสียงแบบโอเพนซอร์สที่ใช้งานง่ายและเป็นที่นิยม",
                                                                                                    "en": "Audio editor and recorder"
                                                                                },
                                                                                "cmd": "winget install -e --id Audacity.Audacity",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-gom-player",
                                                                                "name": "GOM Player",
                                                                                "desc_en": "Media player for Windows",
                                                                                "wingetId": "GOMLab.GOMPlayer",
                                                                                "wingetIds": [
                                                                                                    "GOMLab.GOMPlayer"
                                                                                ],
                                                                                "website": "https://www.gomlab.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/gomlab.gomplayer.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นวิดีโอฟรียอดนิยมที่ค้นหาตัวแปลงสัญญาณ (Codec) อัตโนมัติ",
                                                                                                    "en": "Media player for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id GOMLab.GOMPlayer",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-spotify",
                                                                                "name": "Spotify",
                                                                                "desc_en": "Music streaming service",
                                                                                "wingetId": "Spotify.Spotify",
                                                                                "wingetIds": [
                                                                                                    "Spotify.Spotify"
                                                                                ],
                                                                                "website": "https://www.spotify.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/spotify.spotify.png",
                                                                                "desc": {
                                                                                                    "th": "บริการสตรีมมิ่งเพลงและพอดแคสต์ดิจิทัลที่ให้คุณเข้าถึงบทเพลงนับล้านได้ทันที",
                                                                                                    "en": "Music streaming service"
                                                                                },
                                                                                "cmd": "winget install -e --id Spotify.Spotify",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-mediamonkey",
                                                                                "name": "MediaMonkey",
                                                                                "desc_en": "Media manager and player",
                                                                                "wingetId": "VentisMedia.MediaMonkey.5",
                                                                                "wingetIds": [
                                                                                                    "VentisMedia.MediaMonkey.5"
                                                                                ],
                                                                                "website": "https://www.mediamonkey.com/",
                                                                                "regDisplayName": "MediaMonkey {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/ventismedia.mediamonkey.5.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมจัดการและจัดระเบียบคลังเพลง วิดีโอ และสื่อขนาดใหญ่",
                                                                                                    "en": "Media manager and player"
                                                                                },
                                                                                "cmd": "winget install -e --id VentisMedia.MediaMonkey.5",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-handbrake",
                                                                                "name": "HandBrake",
                                                                                "desc_en": "Open-source video transcoder",
                                                                                "wingetId": "HandBrake.HandBrake",
                                                                                "wingetIds": [
                                                                                                    "HandBrake.HandBrake"
                                                                                ],
                                                                                "website": "https://handbrake.fr/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/handbrake.handbrake.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือแปลงไฟล์วิดีโอแบบโอเพนซอร์สที่แปลงวิดีโอได้เกือบทุกฟอร์แมต",
                                                                                                    "en": "Open-source video transcoder"
                                                                                },
                                                                                "cmd": "winget install -e --id HandBrake.HandBrake",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-obs-studio",
                                                                                "name": "OBS Studio",
                                                                                "desc_en": "Free and open source software for video recording and live streaming",
                                                                                "wingetId": "OBSProject.OBSStudio",
                                                                                "wingetIds": [
                                                                                                    "OBSProject.OBSStudio"
                                                                                ],
                                                                                "website": "https://obsproject.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/obsproject.obsstudio.png",
                                                                                "desc": {
                                                                                                    "th": "ซอฟต์แวร์บันทึกวิดีโอหน้าจอและถ่ายทอดสด (Live Stream) ระดับมาตรฐานอุตสาหกรรม",
                                                                                                    "en": "Free and open source software for video recording and live streaming"
                                                                                },
                                                                                "cmd": "winget install -e --id OBSProject.OBSStudio",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-streamlabs-obs",
                                                                                "name": "Streamlabs OBS",
                                                                                "desc_en": "Streaming software built on OBS with additional features for streamers",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://streamlabs.com/",
                                                                                "regDisplayName": "Streamlabs Desktop {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/streamlabs-obs.png",
                                                                                "desc": {
                                                                                                    "th": "ซอฟต์แวร์สตรีมมิ่งที่พัฒนาบนฐาน OBS เสริมด้วยฟีเจอร์สำหรับสตรีมเมอร์",
                                                                                                    "en": "Streaming software built on OBS with additional features for streamers"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-mpc-be",
                                                                                "name": "MPC-BE",
                                                                                "desc_en": "Lightweight Media Player Classic fork for video and audio playback",
                                                                                "wingetId": "MPC-BE.MPC-BE",
                                                                                "wingetIds": [
                                                                                                    "MPC-BE.MPC-BE"
                                                                                ],
                                                                                "website": "https://sourceforge.net/projects/mpcbe/",
                                                                                "regDisplayName": "MPC-BE {arch} {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/mpc-be.mpc-be.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นเสียงและวิดีโอสไตล์คลาสสิกที่พัฒนาต่อยอดให้ทันสมัยยิ่งขึ้น",
                                                                                                    "en": "Lightweight Media Player Classic fork for video and audio playback"
                                                                                },
                                                                                "cmd": "winget install -e --id MPC-BE.MPC-BE",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-k-lite-codec-pack",
                                                                                "name": "K-Lite Codec Pack (Mega)",
                                                                                "desc_en": "Codec bundle for playing video formats Windows can't open natively",
                                                                                "wingetId": "CodecGuide.K-LiteCodecPack.Mega",
                                                                                "wingetIds": [
                                                                                                    "CodecGuide.K-LiteCodecPack.Mega"
                                                                                ],
                                                                                "website": "https://codecguide.com/",
                                                                                "regDisplayName": "K-Lite Mega Codec Pack {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/codecguide.k-litecodecpack.mega.png",
                                                                                "desc": {
                                                                                                    "th": "ชุดตัวแปลงสัญญาณมัลติมีเดียครบวงจรสำหรับการเล่นไฟล์วิดีโอทุกชนิดบน Windows",
                                                                                                    "en": "Codec bundle for playing video formats Windows can't open natively"
                                                                                },
                                                                                "cmd": "winget install -e --id CodecGuide.K-LiteCodecPack.Mega",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-capcut",
                                                                                "name": "CapCut",
                                                                                "desc_en": "ByteDance's video editor with templates, effects, and AI tools",
                                                                                "wingetId": "ByteDance.CapCut",
                                                                                "wingetIds": [
                                                                                                    "ByteDance.CapCut"
                                                                                ],
                                                                                "website": "https://www.capcut.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/bytedance.capcut.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมตัดต่อวิดีโอจาก ByteDance พร้อมเทมเพลต เอฟเฟกต์ และเครื่องมือ AI อัจฉริยะ",
                                                                                                    "en": "ByteDance's video editor with templates, effects, and AI tools"
                                                                                },
                                                                                "cmd": "winget install -e --id ByteDance.CapCut",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-potplayer",
                                                                                "name": "PotPlayer64",
                                                                                "desc_en": "Comprehensive multimedia player for Windows",
                                                                                "wingetId": "Daum.PotPlayer",
                                                                                "wingetIds": [
                                                                                                    "Daum.PotPlayer"
                                                                                ],
                                                                                "website": "https://potplayer.tv/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/daum.potplayer.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นมัลติมีเดีย 64-bit ครบเครื่อง ปรับแต่งภาพและเสียงได้ระดับสูง",
                                                                                                    "en": "Comprehensive multimedia player for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id Daum.PotPlayer",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-kdenlive",
                                                                                "name": "kdenlive",
                                                                                "desc_en": "Free and open-source video editing software",
                                                                                "wingetId": "KDE.Kdenlive",
                                                                                "wingetIds": [
                                                                                                    "KDE.Kdenlive"
                                                                                ],
                                                                                "website": "https://kdenlive.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/kde.kdenlive.png",
                                                                                "desc": {
                                                                                                    "th": "ซอฟต์แวร์ตัดต่อวิดีโอแบบโอเพนซอร์สฟรีที่มีประสิทธิภาพสูงและเครื่องมือครบครัน",
                                                                                                    "en": "Free and open-source video editing software"
                                                                                },
                                                                                "cmd": "winget install -e --id KDE.Kdenlive",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-mediainfo-gui",
                                                                                "name": "MediaInfo",
                                                                                "desc_en": "Technical information display tool for multimedia files",
                                                                                "wingetId": "MediaArea.MediaInfo.GUI",
                                                                                "wingetIds": [
                                                                                                    "MediaArea.MediaInfo.GUI"
                                                                                ],
                                                                                "website": "https://mediaarea.net/en/MediaInfo",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/mediaarea.mediainfo.gui.png",
                                                                                "desc": {
                                                                                                    "th": "ยูทิลิตี้แสดงข้อมูลทางเทคนิคและแท็กของไฟล์วิดีโอและเสียงอย่างละเอียด",
                                                                                                    "en": "Technical information display tool for multimedia files"
                                                                                },
                                                                                "cmd": "winget install -e --id MediaArea.MediaInfo.GUI",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-freac",
                                                                                "name": "fre:ac - free audio converter",
                                                                                "desc_en": "Free audio converter and CD ripper",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://www.freac.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/freac.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมแปลงไฟล์เสียงและริปเพลงจากแผ่นซีดีฟรีแบบโอเพนซอร์ส",
                                                                                                    "en": "Free audio converter and CD ripper"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-smplayer",
                                                                                "name": "SMPlayer",
                                                                                "desc_en": "Media Player with built-in codecs that can play virtually all video and audio formats",
                                                                                "wingetId": "SMPlayer.SMPlayer",
                                                                                "wingetIds": [
                                                                                                    "SMPlayer.SMPlayer"
                                                                                ],
                                                                                "website": "https://www.smplayer.info/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/smplayer.smplayer.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นวิดีโอพร้อมตัวแปลงสัญญาณในตัว เล่นไฟล์วิดีโอและเสียงได้ทุกชนิด",
                                                                                                    "en": "Media Player with built-in codecs that can play virtually all video and audio formats"
                                                                                },
                                                                                "cmd": "winget install -e --id SMPlayer.SMPlayer",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-shotcut",
                                                                                "name": "Shotcut",
                                                                                "desc_en": "Free, open-source, cross-platform video editor",
                                                                                "wingetId": "Meltytech.Shotcut",
                                                                                "wingetIds": [
                                                                                                    "Meltytech.Shotcut"
                                                                                ],
                                                                                "website": "https://www.shotcut.org/",
                                                                                "regDisplayName": "Shotcut",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/meltytech.shotcut.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมตัดต่อวิดีโอแบบโอเพนซอร์ส ใช้งานฟรี และรองรับความละเอียดสูงระดับ 4K",
                                                                                                    "en": "Free, open-source, cross-platform video editor"
                                                                                },
                                                                                "cmd": "winget install -e --id Meltytech.Shotcut",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-losslesscut",
                                                                                "name": "LosslessCut",
                                                                                "desc_en": "Cross-platform FFmpeg GUI for fast, lossless video/audio trimming",
                                                                                "wingetId": "ch.LosslessCut",
                                                                                "wingetIds": [
                                                                                                    "ch.LosslessCut"
                                                                                ],
                                                                                "website": "https://github.com/mifi/lossless-cut",
                                                                                "regDisplayName": "LosslessCut",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/ch.losslesscut.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือตัดแต่งและแก้ไขไฟล์วิดีโอและเสียงโดยไม่สูญเสียคุณภาพดั้งเดิม",
                                                                                                    "en": "Cross-platform FFmpeg GUI for fast, lossless video/audio trimming"
                                                                                },
                                                                                "cmd": "winget install -e --id ch.LosslessCut",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-fxsound",
                                                                                "name": "FxSound",
                                                                                "desc_en": "Audio enhancer for boosting sound quality on Windows",
                                                                                "wingetId": "FxSound.FxSound",
                                                                                "wingetIds": [
                                                                                                    "FxSound.FxSound"
                                                                                ],
                                                                                "website": "https://www.fxsound.com/",
                                                                                "regDisplayName": "FxSound",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/fxsound.fxsound.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมปรับแต่งและเร่งมิติเสียงเพื่อเพิ่มคุณภาพเสียงลำโพงและหูฟังบน Windows",
                                                                                                    "en": "Audio enhancer for boosting sound quality on Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id FxSound.FxSound",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-volume2",
                                                                                "name": "Volume2",
                                                                                "desc_en": "Advanced Windows volume control",
                                                                                "wingetId": "irzyxa.Volume2Portable",
                                                                                "wingetIds": [
                                                                                                    "irzyxa.Volume2Portable"
                                                                                ],
                                                                                "website": "https://github.com/irzyxa/Volume2",
                                                                                "regDisplayName": "Volume2 {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/irzyxa.volume2portable.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือควบคุมและปรับระดับเสียงขั้นสูงสำหรับ Windows",
                                                                                                    "en": "Advanced Windows volume control"
                                                                                },
                                                                                "cmd": "winget install -e --id irzyxa.Volume2Portable",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "online-storage-backup",
                                        "name": {
                                                            "th": "คลาวด์และสำรองข้อมูล",
                                                            "en": "Cloud & Backup"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-google-drive",
                                                                                "name": "Google Drive",
                                                                                "desc_en": "Cloud storage and file synchronization service",
                                                                                "wingetId": "Google.GoogleDrive",
                                                                                "wingetIds": [
                                                                                                    "Google.GoogleDrive"
                                                                                ],
                                                                                "website": "https://www.google.com/drive/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/google.googledrive.png",
                                                                                "desc": {
                                                                                                    "th": "ไคลเอนต์เดสก์ท็อปอย่างเป็นทางการสำหรับการซิงค์และเข้าถึงไฟล์บน Google Drive",
                                                                                                    "en": "Cloud storage and file synchronization service"
                                                                                },
                                                                                "cmd": "winget install -e --id Google.GoogleDrive",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-dropbox",
                                                                                "name": "Dropbox",
                                                                                "desc_en": "File hosting service that offers cloud storage, file synchronization, personal cloud",
                                                                                "wingetId": "Dropbox.Dropbox",
                                                                                "wingetIds": [
                                                                                                    "Dropbox.Dropbox"
                                                                                ],
                                                                                "website": "https://www.dropbox.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/dropbox.dropbox.png",
                                                                                "desc": {
                                                                                                    "th": "บริการจัดเก็บไฟล์บนคลาวด์สำหรับการแชร์และสำรองข้อมูลอย่างสะดวกสบาย",
                                                                                                    "en": "File hosting service that offers cloud storage, file synchronization, personal cloud"
                                                                                },
                                                                                "cmd": "winget install -e --id Dropbox.Dropbox",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-sugarsync",
                                                                                "name": "SugarSync",
                                                                                "desc_en": "Automatically access and share your photos, videos, and files in any folder",
                                                                                "wingetId": "IPVanish.SugarSync",
                                                                                "wingetIds": [
                                                                                                    "IPVanish.SugarSync"
                                                                                ],
                                                                                "website": "https://www.sugarsync.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/ipvanish.sugarsync.png",
                                                                                "desc": {
                                                                                                    "th": "เข้าถึงและแชร์รูปภาพ วิดีโอ และไฟล์ในโฟลเดอร์ใดก็ได้บนคลาวด์โดยอัตโนมัติ",
                                                                                                    "en": "Automatically access and share your photos, videos, and files in any folder"
                                                                                },
                                                                                "cmd": "winget install -e --id IPVanish.SugarSync",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-nextcloud",
                                                                                "name": "Nextcloud",
                                                                                "desc_en": "Self-hosted cloud platform for files, calendar, contacts, and chat",
                                                                                "wingetId": "Nextcloud.NextcloudDesktop",
                                                                                "wingetIds": [
                                                                                                    "Nextcloud.NextcloudDesktop"
                                                                                ],
                                                                                "website": "https://nextcloud.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/nextcloud.nextclouddesktop.png",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มคลาวด์ส่วนตัวสำหรับจัดเก็บไฟล์ ปฏิทิน รายชื่อผู้ติดต่อ และแชท",
                                                                                                    "en": "Self-hosted cloud platform for files, calendar, contacts, and chat"
                                                                                },
                                                                                "cmd": "winget install -e --id Nextcloud.NextcloudDesktop",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-proton-drive",
                                                                                "name": "Proton Drive",
                                                                                "desc_en": "Secure cloud storage with end-to-end encryption",
                                                                                "wingetId": "Proton.ProtonDrive",
                                                                                "wingetIds": [
                                                                                                    "Proton.ProtonDrive"
                                                                                ],
                                                                                "website": "https://proton.me/drive",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/proton.protondrive.png",
                                                                                "desc": {
                                                                                                    "th": "พื้นที่จัดเก็บข้อมูลบนคลาวด์ที่ปลอดภัยและเข้ารหัสแบบ End-to-End จาก Proton",
                                                                                                    "en": "Secure cloud storage with end-to-end encryption"
                                                                                },
                                                                                "cmd": "winget install -e --id Proton.ProtonDrive",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-freefilesync",
                                                                                "name": "FreeFileSync",
                                                                                "desc_en": "Open-source folder comparison and synchronization tool",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://freefilesync.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/freefilesync.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือเปรียบเทียบและซิงโครไนซ์โฟลเดอร์แบบโอเพนซอร์สสำหรับการสำรองข้อมูล",
                                                                                                    "en": "Open-source folder comparison and synchronization tool"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-hekasoft-backup",
                                                                                "name": "Hekasoft Backup & Restore",
                                                                                "desc_en": "Backs up and restores browser bookmarks, settings, and profiles",
                                                                                "wingetId": "Hekasoft.Backup-Restore",
                                                                                "wingetIds": [
                                                                                                    "Hekasoft.Backup-Restore"
                                                                                ],
                                                                                "website": "https://hekasoft.com/hekasoft-backup-restore/",
                                                                                "regDisplayName": "Hekasoft Backup & Restore {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/hekasoft.backup-restore.png",
                                                                                "desc": {
                                                                                                    "th": "โซลูชันสำรองและกู้คืนข้อมูลโปรไฟล์ของเว็บเบราว์เซอร์ต่างๆ ทั้งหมดในที่เดียว",
                                                                                                    "en": "Backs up and restores browser bookmarks, settings, and profiles"
                                                                                },
                                                                                "cmd": "winget install -e --id Hekasoft.Backup-Restore",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "optical-disc-tools",
                                        "name": {
                                                            "th": "จัดการแผ่นดิสก์",
                                                            "en": "Optical Disc Tools"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-imgburn",
                                                                                "name": "ImgBurn",
                                                                                "desc_en": "Lightweight CD / DVD / HD DVD / Blu-ray burning application",
                                                                                "wingetId": "LIGHTNINGUK.ImgBurn",
                                                                                "wingetIds": [
                                                                                                    "LIGHTNINGUK.ImgBurn"
                                                                                ],
                                                                                "website": "https://www.imgburn.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/lightninguk.imgburn.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันเขียนแผ่น CD, DVD, HD DVD และ Blu-ray น้ำหนักเบาและแม่นยำสูง",
                                                                                                    "en": "Lightweight CD / DVD / HD DVD / Blu-ray burning application"
                                                                                },
                                                                                "cmd": "winget install -e --id LIGHTNINGUK.ImgBurn",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-anyburn",
                                                                                "name": "AnyBurn",
                                                                                "desc_en": "Lightweight CD/DVD/Blu-ray burning software",
                                                                                "wingetId": "PowerSoftware.AnyBurn",
                                                                                "wingetIds": [
                                                                                                    "PowerSoftware.AnyBurn"
                                                                                ],
                                                                                "website": "http://www.anyburn.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/powersoftware.anyburn.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเขียนแผ่น CD, DVD และ Blu-ray น้ำหนักเบาแต่มากด้วยความสามารถ",
                                                                                                    "en": "Lightweight CD/DVD/Blu-ray burning software"
                                                                                },
                                                                                "cmd": "winget install -e --id PowerSoftware.AnyBurn",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-cdburnerxp",
                                                                                "name": "CDBurnerXP",
                                                                                "desc_en": "Free CD/DVD/Blu-ray burning software",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://cdburnerxp.se/",
                                                                                "regDisplayName": "CDBurnerXP",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/cdburnerxp.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเขียนแผ่น CD และ DVD ฟรี รวมถึง Blu-ray และการสร้างไฟล์ ISO",
                                                                                                    "en": "Free CD/DVD/Blu-ray burning software"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-makemkv",
                                                                                "name": "MakeMKV",
                                                                                "desc_en": "DVD and Blu-ray to MKV converter and streaming tool",
                                                                                "wingetId": "GuinpinSoft.MakeMKV",
                                                                                "wingetIds": [
                                                                                                    "GuinpinSoft.MakeMKV"
                                                                                ],
                                                                                "website": "https://www.makemkv.com/",
                                                                                "regDisplayName": "MakeMKV {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/guinpinsoft.makemkv.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือแปลงแผ่น DVD และ Blu-ray เป็นไฟล์ MKV พร้อมระบบสตรีมวิดีโอ",
                                                                                                    "en": "DVD and Blu-ray to MKV converter and streaming tool"
                                                                                },
                                                                                "cmd": "winget install -e --id GuinpinSoft.MakeMKV",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "other-utilities",
                                        "name": {
                                                            "th": "ยูทิลิตี้อื่นๆ",
                                                            "en": "Other Utilities"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-ccleaner",
                                                                                "name": "CCleaner",
                                                                                "desc_en": "System optimization and cleaning tool",
                                                                                "wingetId": "Piriform.CCleaner",
                                                                                "wingetIds": [
                                                                                                    "Piriform.CCleaner"
                                                                                ],
                                                                                "website": "https://www.ccleaner.com/",
                                                                                "regDisplayName": "CCleaner {version}",
                                                                                "regSubKeyName": "CCleaner {version}",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/piriform.ccleaner.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือทำความสะอาดระบบ ล้างไฟล์ชั่วคราว และปรับแต่งการทำงานของ Windows ยอดนิยม",
                                                                                                    "en": "System optimization and cleaning tool"
                                                                                },
                                                                                "cmd": "winget install -e --id Piriform.CCleaner",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-snappy-driver-installer",
                                                                                "name": "Snappy Driver Installer Origin",
                                                                                "desc_en": "Offline-capable driver installer and updater for Windows",
                                                                                "wingetId": "GlennDelahoy.SnappyDriverInstallerOrigin",
                                                                                "wingetIds": [
                                                                                                    "GlennDelahoy.SnappyDriverInstallerOrigin"
                                                                                ],
                                                                                "website": "https://www.snappy-driver-installer.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/glenndelahoy.snappydriverinstallerorigin.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือติดตั้งและอัปเดตไดรเวอร์ฮาร์ดแวร์สำหรับ Windows แบบออฟไลน์",
                                                                                                    "en": "Offline-capable driver installer and updater for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id GlennDelahoy.SnappyDriverInstallerOrigin",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-wise-disk-cleaner",
                                                                                "name": "Wise Disk Cleaner",
                                                                                "desc_en": "Free disk cleanup and defragmentation utility",
                                                                                "wingetId": "WiseCleaner.WiseDiskCleaner",
                                                                                "wingetIds": [
                                                                                                    "WiseCleaner.WiseDiskCleaner"
                                                                                ],
                                                                                "website": "https://www.wisecleaner.com/wise-disk-cleaner.html",
                                                                                "regDisplayName": "Wise Disk Cleaner",
                                                                                "regSubKeyName": "Wise Disk Cleaner_is1",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/wisecleaner.wisediskcleaner.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือทำความสะอาดไฟล์ขยะและเพิ่มพื้นที่ว่างบนฮาร์ดดิสก์ให้ระบบทำงานเร็วขึ้น",
                                                                                                    "en": "Free disk cleanup and defragmentation utility"
                                                                                },
                                                                                "cmd": "winget install -e --id WiseCleaner.WiseDiskCleaner",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-wise-registry-cleaner",
                                                                                "name": "Wise Registry Cleaner",
                                                                                "desc_en": "Registry cleaning and optimization tool",
                                                                                "wingetId": "WiseCleaner.WiseRegistryCleaner",
                                                                                "wingetIds": [
                                                                                                    "WiseCleaner.WiseRegistryCleaner"
                                                                                ],
                                                                                "website": "https://www.wisecleaner.com/wise-registry-cleaner.html",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/wisecleaner.wiseregistrycleaner.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือสแกน ซ่อมแซม และจัดเรียงฐานข้อมูลรีจิสทรีของ Windows เพื่อความเสถียร",
                                                                                                    "en": "Registry cleaning and optimization tool"
                                                                                },
                                                                                "cmd": "winget install -e --id WiseCleaner.WiseRegistryCleaner",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-unigetui",
                                                                                "name": "UniGetUI",
                                                                                "desc_en": "Universal package manager interface supporting WinGet, Chocolatey, and more",
                                                                                "wingetId": "MartiCliment.UniGetUI",
                                                                                "wingetIds": [
                                                                                                    "MartiCliment.UniGetUI"
                                                                                ],
                                                                                "website": "https://www.marticliment.com/unigetui/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/marticliment.unigetui.png",
                                                                                "desc": {
                                                                                                    "th": "ส่วนต่อประสานจัดการแพ็กเกจสากล รองรับทั้ง WinGet, Chocolatey และ Scoop ในที่เดียว",
                                                                                                    "en": "Universal package manager interface supporting WinGet, Chocolatey, and more"
                                                                                },
                                                                                "cmd": "winget install -e --id MartiCliment.UniGetUI",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-openrgb",
                                                                                "name": "OpenRGB",
                                                                                "desc_en": "Open source RGB lighting control software",
                                                                                "wingetId": "OpenRGB.OpenRGB",
                                                                                "wingetIds": [
                                                                                                    "OpenRGB.OpenRGB"
                                                                                ],
                                                                                "website": "https://openrgb.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/openrgb.openrgb.png",
                                                                                "desc": {
                                                                                                    "th": "ซอฟต์แวร์ควบคุมไฟ RGB โอเพนซอร์สแบบรวมศูนย์ ไม่ผูกติดกับผู้ผลิตฮาร์ดแวร์",
                                                                                                    "en": "Open source RGB lighting control software"
                                                                                },
                                                                                "cmd": "winget install -e --id OpenRGB.OpenRGB",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-openaudible",
                                                                                "name": "OpenAudible",
                                                                                "desc_en": "Audiobook manager and converter for Audible files",
                                                                                "wingetId": "OpenAudible.OpenAudible",
                                                                                "wingetIds": [
                                                                                                    "OpenAudible.OpenAudible"
                                                                                ],
                                                                                "website": "https://openaudible.org/",
                                                                                "regDisplayName": "OpenAudible {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/openaudible.openaudible.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมจัดการและแปลงไฟล์หนังสือเสียงจาก Audible",
                                                                                                    "en": "Audiobook manager and converter for Audible files"
                                                                                },
                                                                                "cmd": "winget install -e --id OpenAudible.OpenAudible",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-naps2",
                                                                                "name": "NAPS2",
                                                                                "desc_en": "Document scanning application with OCR support",
                                                                                "wingetId": "Cyanfish.NAPS2",
                                                                                "wingetIds": [
                                                                                                    "Cyanfish.NAPS2"
                                                                                ],
                                                                                "website": "https://www.naps2.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/cyanfish.naps2.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันสแกนเอกสารที่ใช้งานง่าย พร้อมระบบแปลงตัวอักษรจากภาพ (OCR)",
                                                                                                    "en": "Document scanning application with OCR support"
                                                                                },
                                                                                "cmd": "winget install -e --id Cyanfish.NAPS2",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-iobit-uninstaller",
                                                                                "name": "IObit Uninstaller",
                                                                                "desc_en": "Removes apps, leftover files, and stubborn browser plug-ins",
                                                                                "wingetId": "IObit.Uninstaller",
                                                                                "wingetIds": [
                                                                                                    "IObit.Uninstaller"
                                                                                ],
                                                                                "website": "https://www.iobit.com/en/advanceduninstaller.php",
                                                                                "regDisplayName": "IObit Uninstaller {version}",
                                                                                "regSubKeyName": "IObitUninstall",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/iobit.uninstaller.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมถอนการติดตั้งซอฟต์แวร์และส่วนเสริมเบราว์เซอร์พร้อมระบบล้างไฟล์ตกค้าง",
                                                                                                    "en": "Removes apps, leftover files, and stubborn browser plug-ins"
                                                                                },
                                                                                "cmd": "winget install -e --id IObit.Uninstaller",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-revo-uninstaller",
                                                                                "name": "Revo Uninstaller",
                                                                                "desc_en": "Uninstaller that scans for and removes leftover files and registry entries",
                                                                                "wingetId": "RevoUninstaller.RevoUninstaller",
                                                                                "wingetIds": [
                                                                                                    "RevoUninstaller.RevoUninstaller"
                                                                                ],
                                                                                "website": "https://www.revouninstaller.com/products/revo-uninstaller-free/",
                                                                                "regDisplayName": "Revo Uninstaller {version}",
                                                                                "regSubKeyName": "{A28DBDA2-3CC7-4ADC-8BFE-66D7743C6C97}_is1",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/revouninstaller.revouninstaller.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมถอนการติดตั้งระดับมืออาชีพที่สแกนและลบไฟล์ตกค้างในรีจิสทรีได้อย่างหมดจด",
                                                                                                    "en": "Uninstaller that scans for and removes leftover files and registry entries"
                                                                                },
                                                                                "cmd": "winget install -e --id RevoUninstaller.RevoUninstaller",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-virtualbox",
                                                                                "name": "Oracle VirtualBox",
                                                                                "desc_en": "Free and open-source virtualization software",
                                                                                "wingetId": "Oracle.VirtualBox",
                                                                                "wingetIds": [
                                                                                                    "Oracle.VirtualBox"
                                                                                ],
                                                                                "website": "https://www.virtualbox.org/",
                                                                                "regDisplayName": "Oracle VirtualBox {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/oracle.virtualbox.png",
                                                                                "desc": {
                                                                                                    "th": "ซอฟต์แวร์จำลองระบบปฏิบัติการเสมือนจริง (Virtual Machine) แบบโอเพนซอร์สและใช้งานฟรี",
                                                                                                    "en": "Free and open-source virtualization software"
                                                                                },
                                                                                "cmd": "winget install -e --id Oracle.VirtualBox",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "privacy-security",
                                        "name": {
                                                            "th": "ความปลอดภัยและความเป็นส่วนตัว",
                                                            "en": "Privacy & Security"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-malwarebytes",
                                                                                "name": "Malwarebytes",
                                                                                "desc_en": "Anti-malware software for Windows",
                                                                                "wingetId": "Malwarebytes.Malwarebytes",
                                                                                "wingetIds": [
                                                                                                    "Malwarebytes.Malwarebytes"
                                                                                ],
                                                                                "website": "https://www.malwarebytes.com/",
                                                                                "regDisplayName": "Malwarebytes version {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/malwarebytes.malwarebytes.png",
                                                                                "desc": {
                                                                                                    "th": "ซอฟต์แวร์ป้องกันและกำจัดมัลแวร์ ไวรัส แรนซัมแวร์ และภัยคุกคามทางไซเบอร์",
                                                                                                    "en": "Anti-malware software for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id Malwarebytes.Malwarebytes",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-malwarebytes-adwcleaner",
                                                                                "name": "Malwarebytes AdwCleaner",
                                                                                "desc_en": "Adware removal tool for Windows",
                                                                                "wingetId": "Malwarebytes.AdwCleaner",
                                                                                "wingetIds": [
                                                                                                    "Malwarebytes.AdwCleaner"
                                                                                ],
                                                                                "website": "https://www.malwarebytes.com/adwcleaner",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/malwarebytes.adwcleaner.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือลบแอดแวร์ ทูลบาร์ที่ไม่ต้องการ และโปรแกรมไม่พึงประสงค์ (PUP)",
                                                                                                    "en": "Adware removal tool for Windows"
                                                                                },
                                                                                "cmd": "winget install -e --id Malwarebytes.AdwCleaner",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-malwarebytes-firewall-control",
                                                                                "name": "Windows Firewall Control",
                                                                                "desc_en": "Friendly UI on top of Windows Firewall by Malwarebytes",
                                                                                "wingetId": "BiniSoft.WindowsFirewallControl",
                                                                                "wingetIds": [
                                                                                                    "BiniSoft.WindowsFirewallControl"
                                                                                ],
                                                                                "website": "https://www.binisoft.org/wfc",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/binisoft.windowsfirewallcontrol.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเสริมสำหรับควบคุมและจัดการไฟร์วอลล์ดั้งเดิมของ Windows ให้สะดวกยิ่งขึ้น",
                                                                                                    "en": "Friendly UI on top of Windows Firewall by Malwarebytes"
                                                                                },
                                                                                "cmd": "winget install -e --id BiniSoft.WindowsFirewallControl",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-onionshare",
                                                                                "name": "OnionShare",
                                                                                "desc_en": "Securely and anonymously share files, host websites, and chat via Tor network",
                                                                                "wingetId": "OnionShare.OnionShare",
                                                                                "wingetIds": [
                                                                                                    "OnionShare.OnionShare"
                                                                                ],
                                                                                "website": "https://onionshare.org/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/onionshare.onionshare.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือแชร์ไฟล์ โฮสต์เว็บไซต์ และแชทอย่างปลอดภัยและไม่ระบุตัวตนผ่านเครือข่าย Tor",
                                                                                                    "en": "Securely and anonymously share files, host websites, and chat via Tor network"
                                                                                },
                                                                                "cmd": "winget install -e --id OnionShare.OnionShare",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-sniffnet",
                                                                                "name": "Sniffnet",
                                                                                "desc_en": "Network monitoring tool to analyze your internet traffic",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://sniffnet.net/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/sniffnet.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันตรวจสอบและวิเคราะห์การรับส่งข้อมูลเครือข่ายที่ใช้งานง่ายและสวยงาม",
                                                                                                    "en": "Network monitoring tool to analyze your internet traffic"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-teleguard",
                                                                                "name": "TeleGuard",
                                                                                "desc_en": "Secure messaging app with end-to-end encryption",
                                                                                "wingetId": null,
                                                                                "wingetIds": [],
                                                                                "website": "https://teleguard.com/en",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/teleguard.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันส่งข้อความปลอดภัยสูงพร้อมการเข้ารหัสตั้งแต่ต้นทางถึงปลายทาง",
                                                                                                    "en": "Secure messaging app with end-to-end encryption"
                                                                                },
                                                                                "cmd": "",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-shutup10",
                                                                                "name": "O&O ShutUp10++",
                                                                                "desc_en": "Free antispy tool for Windows 10 and 11",
                                                                                "wingetId": "OO-Software.ShutUp10",
                                                                                "wingetIds": [
                                                                                                    "OO-Software.ShutUp10"
                                                                                ],
                                                                                "website": "https://www.oo-software.com/en/shutup10",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/oo-software.shutup10.png",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือปิดระบบสอดแนมและปกป้องความเป็นส่วนตัวฟรีสำหรับ Windows 10 และ 11",
                                                                                                    "en": "Free antispy tool for Windows 10 and 11"
                                                                                },
                                                                                "cmd": "winget install -e --id OO-Software.ShutUp10",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "remote-access",
                                        "name": {
                                                            "th": "ควบคุมทางไกล",
                                                            "en": "Remote Access"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-rustdesk",
                                                                                "name": "RustDesk",
                                                                                "desc_en": "Fast Open-Source Remote Access and Support Software",
                                                                                "wingetId": "RustDesk.RustDesk",
                                                                                "wingetIds": [
                                                                                                    "RustDesk.RustDesk"
                                                                                ],
                                                                                "website": "https://rustdesk.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/rustdesk.rustdesk.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมรีโมทเดสก์ท็อปแบบโอเพนซอร์ส สามารถโฮสต์เซิร์ฟเวอร์ส่วนตัวได้",
                                                                                                    "en": "Fast Open-Source Remote Access and Support Software"
                                                                                },
                                                                                "cmd": "winget install -e --id RustDesk.RustDesk",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-anydesk",
                                                                                "name": "AnyDesk",
                                                                                "desc_en": "Remote desktop software for remote access and support",
                                                                                "wingetId": "AnyDesk.AnyDesk",
                                                                                "wingetIds": [
                                                                                                    "AnyDesk.AnyDesk"
                                                                                ],
                                                                                "website": "https://anydesk.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/anydesk.anydesk.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมควบคุมคอมพิวเตอร์ระยะไกลที่รวดเร็ว ลื่นไหล และปลอดภัย",
                                                                                                    "en": "Remote desktop software for remote access and support"
                                                                                },
                                                                                "cmd": "winget install -e --id AnyDesk.AnyDesk",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-teamviewer",
                                                                                "name": "TeamViewer",
                                                                                "desc_en": "Remote control, desktop sharing, online meetings, web conferencing and file transfer",
                                                                                "wingetId": "TeamViewer.TeamViewer",
                                                                                "wingetIds": [
                                                                                                    "TeamViewer.TeamViewer"
                                                                                ],
                                                                                "website": "https://www.teamviewer.com/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/teamviewer.teamviewer.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมรีโมทเดสก์ท็อปยอดนิยมสำหรับการซัพพอร์ตและประชุมออนไลน์",
                                                                                                    "en": "Remote control, desktop sharing, online meetings, web conferencing and file transfer"
                                                                                },
                                                                                "cmd": "winget install -e --id TeamViewer.TeamViewer",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-ultraviewer",
                                                                                "name": "UltraViewer",
                                                                                "desc_en": "Remote support tool for assisting clients or family members",
                                                                                "wingetId": "DucFabulous.UltraViewer",
                                                                                "wingetIds": [
                                                                                                    "DucFabulous.UltraViewer"
                                                                                ],
                                                                                "website": "https://www.ultraviewer.net/",
                                                                                "regDisplayName": "UltraViewer version {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/ducfabulous.ultraviewer.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมสนับสนุนทางไกลสำหรับช่วยเหลือลูกค้า เพื่อน หรือคนในครอบครัวได้อย่างรวดเร็ว",
                                                                                                    "en": "Remote support tool for assisting clients or family members"
                                                                                },
                                                                                "cmd": "winget install -e --id DucFabulous.UltraViewer",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vnc-server",
                                                                                "name": "RealVNC Server",
                                                                                "desc_en": "VNC server for hosting remote access connections",
                                                                                "wingetId": "RealVNC.VNCServer",
                                                                                "wingetIds": [
                                                                                                    "RealVNC.VNCServer"
                                                                                ],
                                                                                "website": "https://www.realvnc.com/",
                                                                                "regDisplayName": "RealVNC Server {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/realvnc.vncserver.png",
                                                                                "desc": {
                                                                                                    "th": "ซอฟต์แวร์เซิร์ฟเวอร์สำหรับการแชร์หน้าจอและควบคุมอุปกรณ์จากระยะไกลอย่างปลอดภัย",
                                                                                                    "en": "VNC server for hosting remote access connections"
                                                                                },
                                                                                "cmd": "winget install -e --id RealVNC.VNCServer",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vnc-viewer",
                                                                                "name": "RealVNC Viewer",
                                                                                "desc_en": "VNC client for connecting to remote VNC servers",
                                                                                "wingetId": "RealVNC.VNCViewer",
                                                                                "wingetIds": [
                                                                                                    "RealVNC.VNCViewer"
                                                                                ],
                                                                                "website": "https://www.realvnc.com/",
                                                                                "regDisplayName": "RealVNC Viewer {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/realvnc.vncviewer.png",
                                                                                "desc": {
                                                                                                    "th": "แอปพลิเคชันไคลเอนต์สำหรับเชื่อมต่อและควบคุมหน้าจอคอมพิวเตอร์ระยะไกลผ่านระบบ VNC",
                                                                                                    "en": "VNC client for connecting to remote VNC servers"
                                                                                },
                                                                                "cmd": "winget install -e --id RealVNC.VNCViewer",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-chrome-remote-desktop",
                                                                                "name": "Chrome Remote Desktop",
                                                                                "desc_en": "Remote access to your computer through Chrome browser",
                                                                                "wingetId": "Google.ChromeRemoteDesktopHost",
                                                                                "wingetIds": [
                                                                                                    "Google.ChromeRemoteDesktopHost"
                                                                                ],
                                                                                "website": "https://remotedesktop.google.com/",
                                                                                "regDisplayName": "Chrome Remote Desktop Host",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/google.chromeremotedesktophost.png",
                                                                                "desc": {
                                                                                                    "th": "บริการเข้าถึงคอมพิวเตอร์ของคุณจากระยะไกลอย่างปลอดภัยผ่านเบราว์เซอร์ Chrome",
                                                                                                    "en": "Remote access to your computer through Chrome browser"
                                                                                },
                                                                                "cmd": "winget install -e --id Google.ChromeRemoteDesktopHost",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-parsec",
                                                                                "name": "Parsec",
                                                                                "desc_en": "Low-latency remote desktop built for gaming and creative workflows",
                                                                                "wingetId": "Parsec.Parsec",
                                                                                "wingetIds": [
                                                                                                    "Parsec.Parsec"
                                                                                ],
                                                                                "website": "https://parsec.app/",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/parsec.parsec.png",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมรีโมทเดสก์ท็อปความหน่วงต่ำพิเศษ ออกแบบมาสำหรับการเล่นเกมและงานสร้างสรรค์",
                                                                                                    "en": "Low-latency remote desktop built for gaming and creative workflows"
                                                                                },
                                                                                "cmd": "winget install -e --id Parsec.Parsec",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-parsec-display",
                                                                                "name": "Parsec Virtual Display Driver",
                                                                                "desc_en": "Virtual display driver for Parsec Remote Desktop",
                                                                                "wingetId": "Parsec.ParsecVDD",
                                                                                "wingetIds": [
                                                                                                    "Parsec.ParsecVDD"
                                                                                ],
                                                                                "website": "https://parsec.app/",
                                                                                "regDisplayName": "Parsec Virtual Display Driver",
                                                                                "regSubKeyName": "ParsecVDD",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/parsec.parsecvdd.png",
                                                                                "desc": {
                                                                                                    "th": "ไดรเวอร์จำลองหน้าจอเสมือนเพื่อเพิ่มประสิทธิภาพการสตรีมมิ่งผ่าน Parsec",
                                                                                                    "en": "Virtual display driver for Parsec Remote Desktop"
                                                                                },
                                                                                "cmd": "winget install -e --id Parsec.ParsecVDD",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-parsec-usb",
                                                                                "name": "Parsec Virtual USB Driver",
                                                                                "desc_en": "Virtual USB driver for Parsec Remote Desktop",
                                                                                "wingetId": "Parsec.ParsecVUD",
                                                                                "wingetIds": [
                                                                                                    "Parsec.ParsecVUD"
                                                                                ],
                                                                                "website": "https://parsec.app/",
                                                                                "regDisplayName": "Parsec Virtual USB Adapter Driver",
                                                                                "regSubKeyName": "ParsecVUD",
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/parsec.parsecvud.png",
                                                                                "desc": {
                                                                                                    "th": "ไดรเวอร์จำลองพอร์ต USB เสมือนสำหรับการส่งต่อคอนโทรลเลอร์ผ่าน Parsec",
                                                                                                    "en": "Virtual USB driver for Parsec Remote Desktop"
                                                                                },
                                                                                "cmd": "winget install -e --id Parsec.ParsecVUD",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-input-leap",
                                                                                "name": "InputLeap",
                                                                                "desc_en": "Open-source KVM software for sharing mouse and keyboard between computers",
                                                                                "wingetId": "input-leap.input-leap",
                                                                                "wingetIds": [
                                                                                                    "input-leap.input-leap"
                                                                                ],
                                                                                "website": "https://github.com/input-leap/input-leap",
                                                                                "regDisplayName": "InputLeap {version}-release",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/input-leap.input-leap.png",
                                                                                "desc": {
                                                                                                    "th": "ซอฟต์แวร์ KVM โอเพนซอร์สสำหรับแชร์เมาส์และคีย์บอร์ดชุดเดียวข้ามหลายเครื่อง",
                                                                                                    "en": "Open-source KVM software for sharing mouse and keyboard between computers"
                                                                                },
                                                                                "cmd": "winget install -e --id input-leap.input-leap",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-deskflow",
                                                                                "name": "Deskflow",
                                                                                "desc_en": "Share a single keyboard and mouse between multiple computers",
                                                                                "wingetId": "Deskflow.Deskflow",
                                                                                "wingetIds": [
                                                                                                    "Deskflow.Deskflow"
                                                                                ],
                                                                                "website": "https://github.com/deskflow/deskflow",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/deskflow.deskflow.png",
                                                                                "desc": {
                                                                                                    "th": "แชร์แป้นพิมพ์และเมาส์ชุดเดียวเพื่อควบคุมคอมพิวเตอร์หลายเครื่องได้อย่างลื่นไหล",
                                                                                                    "en": "Share a single keyboard and mouse between multiple computers"
                                                                                },
                                                                                "cmd": "winget install -e --id Deskflow.Deskflow",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "runtimes-and-dependencies",
                                        "name": {
                                                            "th": "รันไทม์และไลบรารี",
                                                            "en": "Runtimes & Dependencies"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "external-app-dotnet-runtime-3-1",
                                                                                "name": "Microsoft .NET Runtime 3.1",
                                                                                "desc_en": ".NET Runtime 3.1 for running applications",
                                                                                "wingetId": "Microsoft.DotNet.Runtime.3_1",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.DotNet.Runtime.3_1"
                                                                                ],
                                                                                "website": "https://dotnet.microsoft.com/",
                                                                                "regDisplayName": "Microsoft .NET Runtime - 3.1.{version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.dotnet.runtime.3_1.png",
                                                                                "desc": {
                                                                                                    "th": "รันไทม์ Microsoft .NET 3.1 สำหรับรันแอปพลิเคชันบน Windows",
                                                                                                    "en": ".NET Runtime 3.1 for running applications"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.DotNet.Runtime.3_1",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-dotnet-runtime-5",
                                                                                "name": "Microsoft .NET Runtime 5.0",
                                                                                "desc_en": ".NET Runtime 5.0 for running applications",
                                                                                "wingetId": "Microsoft.DotNet.Runtime.5",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.DotNet.Runtime.5"
                                                                                ],
                                                                                "website": "https://dotnet.microsoft.com/",
                                                                                "regDisplayName": "Microsoft .NET Runtime - 5.0.{version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.dotnet.runtime.5.png",
                                                                                "desc": {
                                                                                                    "th": "รันไทม์ Microsoft .NET 5.0 สำหรับรันแอปพลิเคชันบน Windows",
                                                                                                    "en": ".NET Runtime 5.0 for running applications"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.DotNet.Runtime.5",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-dotnet-runtime-6",
                                                                                "name": "Microsoft .NET Runtime 6.0",
                                                                                "desc_en": ".NET Runtime 6.0 LTS for running applications",
                                                                                "wingetId": "Microsoft.DotNet.Runtime.6",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.DotNet.Runtime.6"
                                                                                ],
                                                                                "website": "https://dotnet.microsoft.com/",
                                                                                "regDisplayName": "Microsoft .NET Runtime - 6.0.{version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.dotnet.runtime.6.png",
                                                                                "desc": {
                                                                                                    "th": "รันไทม์ Microsoft .NET 6.0 (LTS) สำหรับการรันแอปพลิเคชันที่สร้างด้วย .NET",
                                                                                                    "en": ".NET Runtime 6.0 LTS for running applications"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.DotNet.Runtime.6",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-dotnet-runtime-7",
                                                                                "name": "Microsoft .NET Runtime 7.0",
                                                                                "desc_en": ".NET Runtime 7.0 for running applications",
                                                                                "wingetId": "Microsoft.DotNet.Runtime.7",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.DotNet.Runtime.7"
                                                                                ],
                                                                                "website": "https://dotnet.microsoft.com/",
                                                                                "regDisplayName": "Microsoft .NET Runtime - 7.0.{version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.dotnet.runtime.7.png",
                                                                                "desc": {
                                                                                                    "th": "รันไทม์ Microsoft .NET 7.0 สำหรับการรันแอปพลิเคชันยุคใหม่",
                                                                                                    "en": ".NET Runtime 7.0 for running applications"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.DotNet.Runtime.7",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-dotnet-runtime-8",
                                                                                "name": "Microsoft .NET Runtime 8.0",
                                                                                "desc_en": ".NET Runtime 8.0 LTS for running applications",
                                                                                "wingetId": "Microsoft.DotNet.Runtime.8",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.DotNet.Runtime.8"
                                                                                ],
                                                                                "website": "https://dotnet.microsoft.com/",
                                                                                "regDisplayName": "Microsoft .NET Runtime - 8.0.{version} ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.dotnet.runtime.8.png",
                                                                                "desc": {
                                                                                                    "th": "รันไทม์ Microsoft .NET 8.0 (LTS) ตัวล่าสุดสำหรับการรันแอปพลิเคชันอย่างราบรื่น",
                                                                                                    "en": ".NET Runtime 8.0 LTS for running applications"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.DotNet.Runtime.8",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-dotnet-framework",
                                                                                "name": ".NET Framework 4.8.1",
                                                                                "desc_en": ".NET Framework Developer Pack",
                                                                                "wingetId": "Microsoft.DotNet.Framework.DeveloperPack_4",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.DotNet.Framework.DeveloperPack_4"
                                                                                ],
                                                                                "website": "https://dotnet.microsoft.com/download/dotnet-framework",
                                                                                "regDisplayName": "Microsoft .NET Framework 4.8.1 SDK",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.dotnet.framework.developerpack_4.png",
                                                                                "desc": {
                                                                                                    "th": "ชุดแพ็กเกจ .NET Framework 4.8.1 สำหรับการพัฒนาและรันแอปพลิเคชัน Windows",
                                                                                                    "en": ".NET Framework Developer Pack"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.DotNet.Framework.DeveloperPack_4",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-directx",
                                                                                "name": "DirectX Runtime",
                                                                                "desc_en": "DirectX runtime components for running games and multimedia applications",
                                                                                "wingetId": "Microsoft.DirectX",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.DirectX"
                                                                                ],
                                                                                "website": "https://www.microsoft.com/en-us/download/details.aspx?id=35",
                                                                                "regDisplayName": null,
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.directx.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ DirectX สำหรับการเล่นเกมและประมวลผลกราฟิกมัลติมีเดีย",
                                                                                                    "en": "DirectX runtime components for running games and multimedia applications"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.DirectX",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-java-jre",
                                                                                "name": "Java Runtime Environment",
                                                                                "desc_en": "Java runtime environment for running Java applications",
                                                                                "wingetId": "Oracle.JavaRuntimeEnvironment",
                                                                                "wingetIds": [
                                                                                                    "Oracle.JavaRuntimeEnvironment"
                                                                                ],
                                                                                "website": "https://www.oracle.com/java/technologies/downloads/",
                                                                                "regDisplayName": "Java {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/oracle.javaruntimeenvironment.png",
                                                                                "desc": {
                                                                                                    "th": "สภาพแวดล้อมรันไทม์ Java สำหรับการรันโปรแกรมและแอปเพล็ต Java บนเครื่อง",
                                                                                                    "en": "Java runtime environment for running Java applications"
                                                                                },
                                                                                "cmd": "winget install -e --id Oracle.JavaRuntimeEnvironment",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2005-x86",
                                                                                "name": "Visual C++ 2005 (x86)",
                                                                                "desc_en": "Visual C++ 2005 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2005.x86",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2005.x86"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2005 Redistributable",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2005.x86.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2005 (32-bit) สำหรับแอปพลิเคชันรุ่นเก่า",
                                                                                                    "en": "Visual C++ 2005 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2005.x86",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2005-x64",
                                                                                "name": "Visual C++ 2005 (x64)",
                                                                                "desc_en": "Visual C++ 2005 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2005.x64",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2005.x64"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2005 Redistributable ({arch})",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2005.x64.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2005 (64-bit) สำหรับแอปพลิเคชันรุ่นเก่า",
                                                                                                    "en": "Visual C++ 2005 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2005.x64",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2008-x86",
                                                                                "name": "Visual C++ 2008 (x86)",
                                                                                "desc_en": "Visual C++ 2008 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2008.x86",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2008.x86"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2008 Redistributable - x86 {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2008.x86.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2008 (32-bit) สำหรับซอฟต์แวร์ Windows",
                                                                                                    "en": "Visual C++ 2008 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2008.x86",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2008-x64",
                                                                                "name": "Visual C++ 2008 (x64)",
                                                                                "desc_en": "Visual C++ 2008 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2008.x64",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2008.x64"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2008 Redistributable - x64 {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2008.x64.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2008 (64-bit) สำหรับซอฟต์แวร์ Windows",
                                                                                                    "en": "Visual C++ 2008 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2008.x64",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2010-x86",
                                                                                "name": "Visual C++ 2010 (x86)",
                                                                                "desc_en": "Visual C++ 2010 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2010.x86",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2010.x86"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2010  x86 Redistributable - {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2010.x86.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2010 (32-bit) สำหรับซอฟต์แวร์ Windows",
                                                                                                    "en": "Visual C++ 2010 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2010.x86",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2010-x64",
                                                                                "name": "Visual C++ 2010 (x64)",
                                                                                "desc_en": "Visual C++ 2010 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2010.x64",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2010.x64"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2010  x64 Redistributable - {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2010.x64.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2010 (64-bit) สำหรับซอฟต์แวร์ Windows",
                                                                                                    "en": "Visual C++ 2010 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2010.x64",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2012-x86",
                                                                                "name": "Visual C++ 2012 (x86)",
                                                                                "desc_en": "Visual C++ 2012 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2012.x86",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2012.x86"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2012 Redistributable (x86) - {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2012.x86.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2012 (32-bit) สำหรับซอฟต์แวร์ Windows",
                                                                                                    "en": "Visual C++ 2012 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2012.x86",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2012-x64",
                                                                                "name": "Visual C++ 2012 (x64)",
                                                                                "desc_en": "Visual C++ 2012 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2012.x64",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2012.x64"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2012 Redistributable (x64) - {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2012.x64.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2012 (64-bit) สำหรับซอฟต์แวร์ Windows",
                                                                                                    "en": "Visual C++ 2012 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2012.x64",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2013-x86",
                                                                                "name": "Visual C++ 2013 (x86)",
                                                                                "desc_en": "Visual C++ 2013 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2013.x86",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2013.x86"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2013 Redistributable (x86) - {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2013.x86.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2013 (32-bit) สำหรับซอฟต์แวร์ Windows",
                                                                                                    "en": "Visual C++ 2013 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2013.x86",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2013-x64",
                                                                                "name": "Visual C++ 2013 (x64)",
                                                                                "desc_en": "Visual C++ 2013 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2013.x64",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2013.x64"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2013 Redistributable (x64) - {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2013.x64.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2013 (64-bit) สำหรับซอฟต์แวร์ Windows",
                                                                                                    "en": "Visual C++ 2013 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2013.x64",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2015-2022-x86",
                                                                                "name": "Visual C++ 2015-2022 (x86)",
                                                                                "desc_en": "Visual C++ 2015-2022 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2015+.x86",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2015+.x86"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2015-2022 Redistributable (x86) - {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2015+.x86.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2015-2022 (32-bit) รุ่นรวมสากล",
                                                                                                    "en": "Visual C++ 2015-2022 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2015+.x86",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2015-2022-x64",
                                                                                "name": "Visual C++ 2015-2022 (x64)",
                                                                                "desc_en": "Visual C++ 2015-2022 runtime components",
                                                                                "wingetId": "Microsoft.VCRedist.2015+.x64",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2015+.x64"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2015-2022 Redistributable (x64) - {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2015+.x64.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2015-2022 (64-bit) รุ่นรวมสากลที่จำเป็นสำหรับแอปและเกมส่วนใหญ่",
                                                                                                    "en": "Visual C++ 2015-2022 runtime components"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2015+.x64",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "external-app-vcredist-2022-arm64",
                                                                                "name": "Visual C++ 2022 (ARM64)",
                                                                                "desc_en": "Visual C++ 2022 runtime components for ARM64",
                                                                                "wingetId": "Microsoft.VCRedist.2015+.arm64",
                                                                                "wingetIds": [
                                                                                                    "Microsoft.VCRedist.2015+.arm64"
                                                                                ],
                                                                                "website": "https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist",
                                                                                "regDisplayName": "Microsoft Visual C++ 2022 Redistributable (arm64) - {version}",
                                                                                "regSubKeyName": null,
                                                                                "detectionPaths": [],
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.vcredist.2015+.arm64.png",
                                                                                "desc": {
                                                                                                    "th": "คอมโพเนนต์รันไทม์ Visual C++ 2022 สำหรับอุปกรณ์สถาปัตยกรรม ARM64",
                                                                                                    "en": "Visual C++ 2022 runtime components for ARM64"
                                                                                },
                                                                                "cmd": "winget install -e --id Microsoft.VCRedist.2015+.arm64",
                                                                                "installed": false
                                                            }
                                        ]
                    }
]
            },
            {
            "id": "winapps",
            "name": {
                        "th": "แอพและฟีเจอร์ของ Windows",
                        "en": "Windows Apps & Features"
            },
            "icon": "windows",
            "subCategories": [
                    {
                                        "id": "ai",
                                        "name": {
                                                            "th": "ปัญญาประดิษฐ์ (AI)",
                                                            "en": "Artificial Intelligence"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "windows-app-ai-manager",
                                                                                "name": "AI Manager",
                                                                                "desc": {
                                                                                                    "th": "ระบบจัดการบริการและโมเดลปัญญาประดิษฐ์ภายในเครื่อง",
                                                                                                    "en": "Office AI Manager that brokers local AI requests for Office apps"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.copilot.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "aimgr"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('aimgr'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-ai-workloads",
                                                                                "name": "AI Workload Packages",
                                                                                "desc": {
                                                                                                    "th": "ชุดไลบรารีและแพ็กเกจรองรับการประมวลผลภาระงานด้าน AI",
                                                                                                    "en": "On-device AI packages for OCR, image search, super-resolution, and summarization"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.copilot.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": "[",
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('['); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-copilot",
                                                                                "name": "Copilot",
                                                                                "desc": {
                                                                                                    "th": "ผู้ช่วยปัญญาประดิษฐ์อัจฉริยะจาก Microsoft ช่วยตอบคำถาม สรุปข้อมูล และสร้างเนื้อหา",
                                                                                                    "en": "AI assistant for Windows, includes Copilot provider and Store components"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/XP9CXNGPPJ97XX",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.copilot.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Copilot",
                                                                                                    "Microsoft.Windows.Ai.Copilot.Provider",
                                                                                                    "Microsoft.Copilot_8wekyb3d8bbwe"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "XP9CXNGPPJ97XX",
                                                                                "installCmd": "winget install --id XP9CXNGPPJ97XX --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Copilot','Microsoft.Windows.Ai.Copilot.Provider','Microsoft.Copilot_8wekyb3d8bbwe'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id XP9CXNGPPJ97XX --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-copilot-plus-pc",
                                                                                "name": "Copilot+ PC AI Packages",
                                                                                "desc": {
                                                                                                    "th": "แพ็กเกจฟีเจอร์ AI พิเศษเฉพาะคอมพิวเตอร์มาตรฐาน Copilot+ PC",
                                                                                                    "en": "AI voice, speech, live typing, input, and file operation packages for NPU-equipped Copilot+ PCs"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.copilot.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": "[",
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('['); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-edge-game-assist",
                                                                                "name": "Edge Game Assist",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือช่วยเหลือการเล่นเกมและแสดงเคล็ดลับอัจฉริยะผ่าน Microsoft Edge",
                                                                                                    "en": "Browser-based overlay for guides and search while playing PC games"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.edge.gameassist.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Edge.GameAssist"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Edge.GameAssist'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-office-actions-server",
                                                                                "name": "Office Actions Server",
                                                                                "desc": {
                                                                                                    "th": "บริการประมวลผลคำสั่งอัตโนมัติสำหรับแอปพลิเคชันตระกูล Microsoft Office",
                                                                                                    "en": "Background server that runs Office's AI-powered automated actions"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.microsoftofficehub.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Office.ActionsServer"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Office.ActionsServer'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-client-aix",
                                                                                "name": "Windows AI Experience",
                                                                                "desc": {
                                                                                                    "th": "แพ็กเกจระบบขับเคลื่อนความสามารถ AI อัจฉริยะบน Windows 11",
                                                                                                    "en": "Core Windows AI platform package powering Copilot and Click to Do features"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.copilot.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "MicrosoftWindows.Client.AIX"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('MicrosoftWindows.Client.AIX'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-client-copilot",
                                                                                "name": "Windows Copilot Client",
                                                                                "desc": {
                                                                                                    "th": "ไคลเอนต์หลักของระบบ Copilot สำหรับเชื่อมต่อการสั่งการกับระบบปฏิบัติการ",
                                                                                                    "en": "System Copilot client powering the Copilot button and shell integrations"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.copilot.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "MicrosoftWindows.Client.CoPilot"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('MicrosoftWindows.Client.CoPilot'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-writing-assistant",
                                                                                "name": "Writing Assistant",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือช่วยเขียนและปรับปรุงสำนวนภาษาด้วย AI",
                                                                                                    "en": "Office AI helper for grammar, rewriting, and content suggestions"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windows.notepad.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WritingAssistant"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WritingAssistant'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "utilities",
                                        "name": {
                                                            "th": "ยูทิลิตี้พื้นฐาน",
                                                            "en": "Utilities"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "windows-app-alarms-clock",
                                                                                "name": "Alarms & Clock",
                                                                                "desc": {
                                                                                                    "th": "นาฬิกา ปลุก จับเวลา นาฬิกาโลก และฟังก์ชัน Focus Sessions",
                                                                                                    "en": "Clock, alarms, timer, and stopwatch app"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFJ3PR",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windowsalarms.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WindowsAlarms"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFJ3PR",
                                                                                "installCmd": "winget install --id 9WZDNCRFJ3PR --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WindowsAlarms'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFJ3PR --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-calculator",
                                                                                "name": "Calculator",
                                                                                "desc": {
                                                                                                    "th": "เครื่องคิดเลขมาตรฐาน คำนวณวิทยาศาสตร์ โปรแกรมเมอร์ และแปลงหน่วย",
                                                                                                    "en": "Calculator app with standard, scientific, and programmer modes"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFHVN5",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windowscalculator.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WindowsCalculator"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFHVN5",
                                                                                "installCmd": "winget install --id 9WZDNCRFHVN5 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WindowsCalculator'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFHVN5 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-cortana",
                                                                                "name": "Cortana",
                                                                                "desc": {
                                                                                                    "th": "อดีตผู้ช่วยเสียงสั่งการของ Microsoft (ยุติการให้บริการแล้ว)",
                                                                                                    "en": "Microsoft's voice assistant; deprecated and replaced by Copilot in Windows 11"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/\"9NFFX4SZZ23L\", // Package is deprecated",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.549981c3f5f10.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.549981C3F5F10"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "\"9NFFX4SZZ23L\", // Package is deprecated",
                                                                                "installCmd": "winget install --id \"9NFFX4SZZ23L\", // Package is deprecated --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.549981C3F5F10'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id \"9NFFX4SZZ23L\", // Package is deprecated --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-get-help",
                                                                                "name": "Get Help",
                                                                                "desc": {
                                                                                                    "th": "ระบบค้นหาวิธีแก้ไขปัญหาคอมพิวเตอร์และติดต่อฝ่ายสนับสนุนเทคนิค",
                                                                                                    "en": "Microsoft's built-in help and support assistant for Windows issues"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9PKDZBMV1H3T",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.gethelp.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.GetHelp"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9PKDZBMV1H3T",
                                                                                "installCmd": "winget install --id 9PKDZBMV1H3T --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.GetHelp'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9PKDZBMV1H3T --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "system-tools",
                                        "name": {
                                                            "th": "เครื่องมือระบบ",
                                                            "en": "System Tools"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "windows-app-app-installer",
                                                                                "name": "App Installer",
                                                                                "desc": {
                                                                                                    "th": "แพ็กเกจติดตั้งแอปพลิเคชัน MSIX/Appx และตัวรันคำสั่ง WinGet บน Windows",
                                                                                                    "en": "Microsoft's MSIX/AppX installer and winget command-line package manager"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NBLGGH4NNS1",
                                                                                "iconUrl": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22ai%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2329B6F6%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230288D1%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20x%3D%226%22%20y%3D%228%22%20width%3D%2236%22%20height%3D%2232%22%20rx%3D%227%22%20fill%3D%22url%28%23ai%29%22/%3E%3Cpath%20d%3D%22M24%2014v14m-6-6l6%206%206-6%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%223.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22/%3E%3Crect%20x%3D%2212%22%20y%3D%2232%22%20width%3D%2224%22%20height%3D%223%22%20rx%3D%221.5%22%20fill%3D%22%23fff%22%20opacity%3D%220.9%22/%3E%3C/svg%3E",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.DesktopAppInstaller"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NBLGGH4NNS1",
                                                                                "installCmd": "winget install --id 9NBLGGH4NNS1 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.DesktopAppInstaller'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NBLGGH4NNS1 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-feedback-hub",
                                                                                "name": "Feedback Hub",
                                                                                "desc": {
                                                                                                    "th": "ศูนย์ส่งข้อเสนอแนะและรายงานปัญหาการใช้งาน Windows ตรงถึง Microsoft",
                                                                                                    "en": "App for sending feedback to Microsoft"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NBLGGH4R32N",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windowsfeedbackhub.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WindowsFeedbackHub"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NBLGGH4R32N",
                                                                                "installCmd": "winget install --id 9NBLGGH4R32N --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WindowsFeedbackHub'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NBLGGH4R32N --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-maps",
                                                                                "name": "Maps",
                                                                                "desc": {
                                                                                                    "th": "แอปแผนที่นำทาง ค้นหาสถานที่ และดาวน์โหลดแผนที่ออฟไลน์",
                                                                                                    "en": "Offline maps and turn-by-turn directions (removed from Store July 2025)"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/\"9WZDNCRDTBVB\", // globally Accessible=false; Microsoft removed July 2025",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windowsmaps.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WindowsMaps"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "\"9WZDNCRDTBVB\", // globally Accessible=false; Microsoft removed July 2025",
                                                                                "installCmd": "winget install --id \"9WZDNCRDTBVB\", // globally Accessible=false; Microsoft removed July 2025 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WindowsMaps'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id \"9WZDNCRDTBVB\", // globally Accessible=false; Microsoft removed July 2025 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-edge",
                                                                                "name": "Microsoft Edge",
                                                                                "desc": {
                                                                                                    "th": "เว็บเบราว์เซอร์ความเร็วสูงและปลอดภัยจาก Microsoft พร้อมฟีเจอร์ AI ในตัว",
                                                                                                    "en": "Microsoft's Chromium-based web browser bundled with Windows"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/XPFFTQ037JWMHS",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.microsoftedge.stable.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.MicrosoftEdge.Stable"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "XPFFTQ037JWMHS",
                                                                                "installCmd": "winget install --id XPFFTQ037JWMHS --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.MicrosoftEdge.Stable'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id XPFFTQ037JWMHS --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-onedrive",
                                                                                "name": "OneDrive",
                                                                                "desc": {
                                                                                                    "th": "บริการคลาวด์สตอเรจสำหรับสำรองข้อมูลและซิงค์ไฟล์อัตโนมัติ",
                                                                                                    "en": "Microsoft's built-in cloud storage and file sync client"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.onedrivesync.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.OneDriveSync"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.OneDriveSync'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-quick-assist",
                                                                                "name": "Quick Assist",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือช่วยเหลือระยะไกล ช่วยให้ผู้เชี่ยวชาญเชื่อมต่อเข้ามาดูแลเครื่องได้ปลอดภัย",
                                                                                                    "en": "Remote assistance app for sharing your screen with someone helping you"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9P7BP5VNWKX5",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoftcorporationii.quickassist.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "MicrosoftCorporationII.QuickAssist"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9P7BP5VNWKX5",
                                                                                "installCmd": "winget install --id 9P7BP5VNWKX5 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('MicrosoftCorporationII.QuickAssist'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9P7BP5VNWKX5 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "feature-recall",
                                                                                "name": "Recall",
                                                                                "desc": {
                                                                                                    "th": "ฟีเจอร์ AI บันทึกภาพหน้าจอย้อนหลัง เพื่อช่วยให้ค้นหากิจกรรมเก่าๆ ได้อย่างง่ายดาย",
                                                                                                    "en": "Windows 11 AI feature that takes periodic screenshots of activity to make them searchable"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/recall.png",
                                                                                "isWindowsApp": false,
                                                                                "isOptionalFeature": true,
                                                                                "appxPackageName": [],
                                                                                "optionalFeatureName": "Recall",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Recall' -NoRestart",
                                                                                "uninstallCmd": "Disable-WindowsOptionalFeature -Online -FeatureName 'Recall' -NoRestart",
                                                                                "cmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Recall' -NoRestart",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-terminal",
                                                                                "name": "Terminal",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเทอร์มินัลระดับโปร รองรับหลายแท็บสำหรับ PowerShell, CMD และ WSL",
                                                                                                    "en": "Tabbed terminal that hosts PowerShell, Command Prompt, and WSL shells"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9N0DX20HK701",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windowsterminal.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WindowsTerminal"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9N0DX20HK701",
                                                                                "installCmd": "winget install --id 9N0DX20HK701 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WindowsTerminal'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9N0DX20HK701 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "media",
                                        "name": {
                                                            "th": "3D และมัลติมีเดีย",
                                                            "en": "3D & Multimedia"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "windows-app-3d-viewer",
                                                                                "name": "3D Viewer",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเปิดดูโมเดล 3D ภาพเคลื่อนไหว และมุมมอง AR ในฟอร์แมต glTF, FBX และ OBJ",
                                                                                                    "en": "View 3D models, animations, and AR scenes in glTF, FBX, and OBJ formats"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NBLGGH42THS",
                                                                                "iconUrl": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g1%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%2300C7FD%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230078D4%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g2%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%232896F3%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23005A9E%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id%3D%22g3%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%230078D4%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23106EBE%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath%20fill%3D%22url%28%23g1%29%22%20d%3D%22M24%204l18%2010.4-18%2010.4L6%2014.4z%22/%3E%3Cpath%20fill%3D%22url%28%23g2%29%22%20d%3D%22M24%2024.8l18-10.4v20.8L24%2045.6z%22/%3E%3Cpath%20fill%3D%22url%28%23g3%29%22%20d%3D%22M6%2014.4l18%2010.4v20.8L6%2035.2z%22/%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2224.8%22%20r%3D%225%22%20fill%3D%22%23fff%22%20opacity%3D%220.9%22/%3E%3C/svg%3E",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Microsoft3DViewer"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NBLGGH42THS",
                                                                                "installCmd": "winget install --id 9NBLGGH42THS --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Microsoft3DViewer'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NBLGGH42THS --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-camera",
                                                                                "name": "Camera",
                                                                                "desc": {
                                                                                                    "th": "แอปถ่ายภาพและบันทึกวิดีโอผ่านเว็บแคมหรือกล้องคอมพิวเตอร์",
                                                                                                    "en": "Take photos and record video using your webcam or built-in camera"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFJBBG",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windowscamera.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WindowsCamera"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFJBBG",
                                                                                "installCmd": "winget install --id 9WZDNCRFJBBG --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WindowsCamera'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFJBBG --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-clipchamp",
                                                                                "name": "Clipchamp",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมตัดต่อวิดีโอจาก Microsoft พร้อมเทมเพลต เอฟเฟกต์ และระบบบันทึกหน้าจอ",
                                                                                                    "en": "Microsoft's video editor with templates, effects, and screen recording"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9P1J8S7CCWWT",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/clipchamp.clipchamp.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Clipchamp.Clipchamp"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9P1J8S7CCWWT",
                                                                                "installCmd": "winget install --id 9P1J8S7CCWWT --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Clipchamp.Clipchamp'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9P1J8S7CCWWT --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-media-player",
                                                                                "name": "Media Player",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นไฟล์เพลงและวิดีโอโฉมใหม่ ดีไซน์โมเดิร์น",
                                                                                                    "en": "Plays local music and video files; replaces Groove Music"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFJ3PT",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.zunemusic.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.ZuneMusic"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFJ3PT",
                                                                                "installCmd": "winget install --id 9WZDNCRFJ3PT --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.ZuneMusic'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFJ3PT --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-mixed-reality-portal",
                                                                                "name": "Mixed Reality Portal",
                                                                                "desc": {
                                                                                                    "th": "ศูนย์รวมการตั้งค่าและเข้าใช้งานแว่นเสมือนจริง Windows Mixed Reality",
                                                                                                    "en": "Setup and launcher for Windows VR headsets (deprecated in Windows 11 24H2)"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NG1H8B3ZC7M",
                                                                                "iconUrl": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22mr%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%237B1FA2%22/%3E%3Cstop%20offset%3D%2250%25%22%20stop-color%3D%22%236200EA%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%230091EA%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect%20x%3D%224%22%20y%3D%2212%22%20width%3D%2240%22%20height%3D%2224%22%20rx%3D%228%22%20fill%3D%22url%28%23mr%29%22/%3E%3Cpath%20d%3D%22M4%2022h40v4H4z%22%20fill%3D%22%23000%22%20opacity%3D%220.25%22/%3E%3Cellipse%20cx%3D%2216%22%20cy%3D%2224%22%20rx%3D%226%22%20ry%3D%225%22%20fill%3D%22%23fff%22%20opacity%3D%220.85%22/%3E%3Cellipse%20cx%3D%2232%22%20cy%3D%2224%22%20rx%3D%226%22%20ry%3D%225%22%20fill%3D%22%23fff%22%20opacity%3D%220.85%22/%3E%3Cpath%20d%3D%22M4%2018c0-3.3%202.7-6%206-6h28c3.3%200%206%202.7%206%206%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%20opacity%3D%220.4%22/%3E%3C/svg%3E",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.MixedReality.Portal"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NG1H8B3ZC7M",
                                                                                "installCmd": "winget install --id 9NG1H8B3ZC7M --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.MixedReality.Portal'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NG1H8B3ZC7M --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-movies-tv",
                                                                                "name": "Movies & TV",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมเล่นภาพยนตร์ วิดีโอ และจัดการคลังมีเดียส่วนตัว",
                                                                                                    "en": "Plays local video files and rented or purchased Microsoft Store content"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFJ3P2",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.zunevideo.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.ZuneVideo"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFJ3P2",
                                                                                "installCmd": "winget install --id 9WZDNCRFJ3P2 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.ZuneVideo'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFJ3P2 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-sound-recorder",
                                                                                "name": "Sound Recorder",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมบันทึกเสียงและแก้ไขคลิปเสียงอย่างง่าย",
                                                                                                    "en": "Voice and audio recording app with playback, trim, and export"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFHWKN",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windowssoundrecorder.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WindowsSoundRecorder"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFHWKN",
                                                                                "installCmd": "winget install --id 9WZDNCRFHWKN --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WindowsSoundRecorder'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFHWKN --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "graphics",
                                        "name": {
                                                            "th": "กราฟิกและภาพ",
                                                            "en": "Graphics & Photos"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "windows-app-paint",
                                                                                "name": "Paint",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมวาดรูปและตกแต่งภาพพื้นฐานยอดนิยมของ Windows พร้อมเครื่องมือ AI",
                                                                                                    "en": "Classic image editor with brushes, layers, and AI Cocreator generation"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9PCFS5B6T72H",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.paint.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Paint"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9PCFS5B6T72H",
                                                                                "installCmd": "winget install --id 9PCFS5B6T72H --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Paint'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9PCFS5B6T72H --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-paint-3d",
                                                                                "name": "Paint 3D",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมวาดภาพและปั้นโมเดล 3 มิติอย่างง่ายและสนุกสนาน",
                                                                                                    "en": "3D modeling app for creating and editing scenes; deprecated by Microsoft"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.mspaint.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.MSPaint"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.MSPaint'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-photos",
                                                                                "name": "Photos",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมดูรูปภาพ วิดีโอ และจัดการอัลบั้มภาพในเครื่องและบน OneDrive",
                                                                                                    "en": "Default photo viewer and editor with crop, markup, and slideshow tools"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFJBH4",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windows.photos.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Windows.Photos"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFJBH4",
                                                                                "installCmd": "winget install --id 9WZDNCRFJBH4 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Windows.Photos'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFJBH4 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-snipping-tool",
                                                                                "name": "Snipping Tool",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือจับภาพหน้าจอ บันทึกวิดีโอหน้าจอ พร้อมระบบคัดลอกข้อความ OCR",
                                                                                                    "en": "Screen capture and annotation tool"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9MZ95KL8MR0L",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.screensketch.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.ScreenSketch"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9MZ95KL8MR0L",
                                                                                "installCmd": "winget install --id 9MZ95KL8MR0L --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.ScreenSketch'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9MZ95KL8MR0L --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "productivity",
                                        "name": {
                                                            "th": "การทำงานและออฟฟิศ",
                                                            "en": "Office"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "windows-app-office-hub",
                                                                                "name": "MS 365 Copilot (Office Hub)",
                                                                                "desc": {
                                                                                                    "th": "ศูนย์รวมแอปพลิเคชัน เอกสาร และบริการทั้งหมดของ Microsoft 365",
                                                                                                    "en": "Launcher and recent-files dashboard for Microsoft 365 apps and Copilot"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRD29V9",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.microsoftofficehub.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.MicrosoftOfficeHub"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRD29V9",
                                                                                "installCmd": "winget install --id 9WZDNCRD29V9 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.MicrosoftOfficeHub'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRD29V9 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-notepad",
                                                                                "name": "Notepad",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมแก้ไขข้อความยอดนิยม ปรับปรุงใหม่พร้อมแท็บและบันทึกอัตโนมัติ",
                                                                                                    "en": "Default text editor with tabs, autosave, and optional AI rewrite"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9MSMLRH6LZF3",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windowsnotepad.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WindowsNotepad"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9MSMLRH6LZF3",
                                                                                "installCmd": "winget install --id 9MSMLRH6LZF3 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WindowsNotepad'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9MSMLRH6LZF3 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-onenote",
                                                                                "name": "OneNote",
                                                                                "desc": {
                                                                                                    "th": "สมุดบันทึกดิจิทัลสำหรับจดโน้ต วาดเขียน และรวบรวมไอเดียในที่เดียว",
                                                                                                    "en": "Free-form notebook app for typed, handwritten, and clipped notes"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/XPFFZHVGQWWLHB",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.office.onenote.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Office.OneNote"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "XPFFZHVGQWWLHB",
                                                                                "installCmd": "winget install --id XPFFZHVGQWWLHB --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Office.OneNote'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id XPFFZHVGQWWLHB --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-outlook",
                                                                                "name": "Outlook for Windows",
                                                                                "desc": {
                                                                                                    "th": "โปรแกรมจัดการอีเมล ปฏิทิน และรายชื่อติดต่อเวอร์ชันใหม่สำหรับ Windows",
                                                                                                    "en": "New web-based Outlook client replacing the classic Mail and Calendar apps"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NRX63209R7B",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.outlookforwindows.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.OutlookForWindows"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NRX63209R7B",
                                                                                "installCmd": "winget install --id 9NRX63209R7B --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.OutlookForWindows'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NRX63209R7B --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-power-automate",
                                                                                "name": "Power Automate",
                                                                                "desc": {
                                                                                                    "th": "เครื่องมือสร้างระบบอัตโนมัติบนเดสก์ท็อป ช่วยทำงานซ้ำๆ ได้อย่างสะดวกรวดเร็ว",
                                                                                                    "en": "Desktop automation builder for recording and scheduling repetitive tasks"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NFTCH6J7FHV",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.powerautomatedesktop.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.PowerAutomateDesktop"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NFTCH6J7FHV",
                                                                                "installCmd": "winget install --id 9NFTCH6J7FHV --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.PowerAutomateDesktop'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NFTCH6J7FHV --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-sticky-notes",
                                                                                "name": "Sticky Notes",
                                                                                "desc": {
                                                                                                    "th": "กระดาษโน้ตแปะหน้าจอ สำหรับบันทึกเตือนความจำอย่างรวดเร็ว",
                                                                                                    "en": "On-screen notes that sync across devices via your Microsoft account"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NBLGGH4QGHW",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.microsoftstickynotes.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.MicrosoftStickyNotes"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NBLGGH4QGHW",
                                                                                "installCmd": "winget install --id 9NBLGGH4QGHW --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.MicrosoftStickyNotes'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NBLGGH4QGHW --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-tips",
                                                                                "name": "Tips",
                                                                                "desc": {
                                                                                                    "th": "แอปแนะนำเคล็ดลับ ทางลัด และฟีเจอร์ใหม่ๆ ในการใช้งาน Windows 11",
                                                                                                    "en": "Walk-through tutorials and tips for new Windows features"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22tip%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23FFD54F%22/%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23FF9800%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2220%22%20r%3D%2214%22%20fill%3D%22url%28%23tip%29%22/%3E%3Cpath%20d%3D%22M18%2034h12v4a2%202%200%200%201-2%202h-8a2%202%200%200%201-2-2z%22%20fill%3D%22%2378909C%22/%3E%3Cpath%20d%3D%22M19%2030h10v4H19z%22%20fill%3D%22%23B0BEC5%22/%3E%3Cpath%20d%3D%22M22%2013a6%206%200%200%201%206%206%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222.5%22%20stroke-linecap%3D%22round%22/%3E%3C/svg%3E",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Getstarted"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Getstarted'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "Write-Host 'Cannot automatically reinstall built-in system package without Store ID'",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-todo",
                                                                                "name": "To Do: Lists, Tasks & Reminders",
                                                                                "desc": {
                                                                                                    "th": "แอปจัดการรายการสิ่งที่ต้องทำ แพลนเนอร์ และการแจ้งเตือนงาน",
                                                                                                    "en": "Cloud-synced task list and reminders, integrated with Outlook tasks"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NBLGGH5R558",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.todos.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Todos"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NBLGGH5R558",
                                                                                "installCmd": "winget install --id 9NBLGGH5R558 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Todos'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NBLGGH5R558 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "communication",
                                        "name": {
                                                            "th": "การสื่อสาร",
                                                            "en": "Communication"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "windows-app-mail-calendar",
                                                                                "name": "Mail and Calendar",
                                                                                "desc": {
                                                                                                    "th": "แอปจัดการอีเมลและปฏิทินนัดหมายอย่างง่ายบน Windows",
                                                                                                    "en": "Built-in email client and calendar (replaced by new Outlook in Windows 11)"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFHVQM",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.outlookforwindows.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "microsoft.windowscommunicationsapps"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFHVQM",
                                                                                "installCmd": "winget install --id 9WZDNCRFHVQM --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('microsoft.windowscommunicationsapps'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFHVQM --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-family-safety",
                                                                                "name": "Microsoft Family Safety",
                                                                                "desc": {
                                                                                                    "th": "ระบบดูแลความปลอดภัยและควบคุมเวลาการใช้งานสำหรับครอบครัว",
                                                                                                    "en": "Family safety and screen time management"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9PDJDJS743XF",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoftcorporationii.microsoftfamily.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "MicrosoftCorporationII.MicrosoftFamily"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9PDJDJS743XF",
                                                                                "installCmd": "winget install --id 9PDJDJS743XF --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('MicrosoftCorporationII.MicrosoftFamily'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9PDJDJS743XF --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-teams",
                                                                                "name": "Microsoft Teams",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มการสื่อสาร ประชุมออนไลน์ และทำงานร่วมกันสำหรับทีมและองค์กร",
                                                                                                    "en": "Microsoft's team chat, meetings, and collaboration app"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/XP8BT8DW290MPQ",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/msteams.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "MSTeams"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "XP8BT8DW290MPQ",
                                                                                "installCmd": "winget install --id XP8BT8DW290MPQ --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('MSTeams'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id XP8BT8DW290MPQ --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-people",
                                                                                "name": "People",
                                                                                "desc": {
                                                                                                    "th": "ศูนย์รวมรายชื่อและสมุดโทรศัพท์สำหรับจัดการบุคคลที่ติดต่อ",
                                                                                                    "en": "Contacts hub for Outlook, Skype, and other accounts (no longer installable)"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/\"9NBLGGH10PG8\", // globally Accessible=false; Microsoft deprecated",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.people.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.People"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "\"9NBLGGH10PG8\", // globally Accessible=false; Microsoft deprecated",
                                                                                "installCmd": "winget install --id \"9NBLGGH10PG8\", // globally Accessible=false; Microsoft deprecated --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.People'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id \"9NBLGGH10PG8\", // globally Accessible=false; Microsoft deprecated --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-phone-link",
                                                                                "name": "Phone Link",
                                                                                "desc": {
                                                                                                    "th": "เชื่อมต่อสมาร์ทโฟน Android/iOS เข้ากับคอมพิวเตอร์เพื่อดูการแจ้งเตือนและโทรออก",
                                                                                                    "en": "Connect your Android or iOS device to Windows"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NMPJ99VJBWV",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.yourphone.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.YourPhone"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NMPJ99VJBWV",
                                                                                "installCmd": "winget install --id 9NMPJ99VJBWV --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.YourPhone'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NMPJ99VJBWV --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-skype",
                                                                                "name": "Skype",
                                                                                "desc": {
                                                                                                    "th": "แอปโทรฟรี วิดีโอคอล และส่งข้อความยอดนิยมระดับโลก",
                                                                                                    "en": "Video calling and messaging app; retired by Microsoft in May 2025"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/\"9WZDNCRFJ364\", // Skype is retired",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.skypeapp.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.SkypeApp"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "\"9WZDNCRFJ364\", // Skype is retired",
                                                                                "installCmd": "winget install --id \"9WZDNCRFJ364\", // Skype is retired --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.SkypeApp'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id \"9WZDNCRFJ364\", // Skype is retired --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "games",
                                        "name": {
                                                            "th": "เกมและ Xbox",
                                                            "en": "Gaming & Xbox"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "windows-app-solitaire",
                                                                                "name": "Solitaire Collection",
                                                                                "desc": {
                                                                                                    "th": "รวมเกมไพ่คลาสสิกระดับตำนานของ Windows เช่น Klondike, Spider, FreeCell",
                                                                                                    "en": "Bundle of card games including Klondike, Spider, and FreeCell (with ads)"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/\"9WZDNCRFHWD2\", // https://apps.microsoft.com/detail/9wzdncrfhwd2?hl=en-US&gl=ZA",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.microsoftsolitairecollection.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.MicrosoftSolitaireCollection"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "\"9WZDNCRFHWD2\", // https://apps.microsoft.com/detail/9wzdncrfhwd2?hl=en-US&gl=ZA",
                                                                                "installCmd": "winget install --id \"9WZDNCRFHWD2\", // https://apps.microsoft.com/detail/9wzdncrfhwd2?hl=en-US&gl=ZA --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.MicrosoftSolitaireCollection'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id \"9WZDNCRFHWD2\", // https://apps.microsoft.com/detail/9wzdncrfhwd2?hl=en-US&gl=ZA --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-xbox",
                                                                                "name": "Xbox",
                                                                                "desc": {
                                                                                                    "th": "แอปศูนย์รวมเกมพีซี จัดการคลังเกม และสมัครสมาชิก PC Game Pass",
                                                                                                    "en": "Game library, Game Pass storefront, and PC game launcher"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9MV0B5HZVK9Z",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.gamingapp.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.GamingApp",
                                                                                                    "Microsoft.XboxApp"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9MV0B5HZVK9Z",
                                                                                "installCmd": "winget install --id 9MV0B5HZVK9Z --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.GamingApp','Microsoft.XboxApp'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9MV0B5HZVK9Z --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-xbox-game-bar",
                                                                                "name": "Xbox Game Bar",
                                                                                "desc": {
                                                                                                    "th": "โอเวอร์เลย์เกมแถบลัดสำหรับจับภาพหน้าจอ ดูสถิติเครื่อง และแชทกับเพื่อนขณะเล่นเกม",
                                                                                                    "en": "Gaming overlay with screen capture, performance monitoring, and social features"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NZKPSTSNW4P",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.xboxgamingoverlay.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.XboxGamingOverlay"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NZKPSTSNW4P",
                                                                                "installCmd": "winget install --id 9NZKPSTSNW4P --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.XboxGamingOverlay'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NZKPSTSNW4P --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-xbox-game-bar-plugin",
                                                                                "name": "Xbox Game Bar Plugin",
                                                                                "desc": {
                                                                                                    "th": "ปลั๊กอินส่วนขยายเสริมประสิทธิภาพสำหรับแถบควบคุม Xbox Game Bar",
                                                                                                    "en": "Game Bar overlay component (Microsoft unpublished; auto-installed with Game Bar)"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/\"9NBLGGH537C2\", // globally Accessible=false since 2020-06; bundled with Xbox Game Bar",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/xbox.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.XboxGameOverlay"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "\"9NBLGGH537C2\", // globally Accessible=false since 2020-06; bundled with Xbox Game Bar",
                                                                                "installCmd": "winget install --id \"9NBLGGH537C2\", // globally Accessible=false since 2020-06; bundled with Xbox Game Bar --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.XboxGameOverlay'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id \"9NBLGGH537C2\", // globally Accessible=false since 2020-06; bundled with Xbox Game Bar --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-xbox-identity-provider",
                                                                                "name": "Xbox Identity Provider",
                                                                                "desc": {
                                                                                                    "th": "บริการยืนยันตัวตนและเข้าสู่ระบบบัญชีเครือข่าย Xbox Live",
                                                                                                    "en": "Authentication service for Xbox Live and related Microsoft gaming services"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRD1HKW",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/xbox.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.XboxIdentityProvider"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRD1HKW",
                                                                                "installCmd": "winget install --id 9WZDNCRD1HKW --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.XboxIdentityProvider'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRD1HKW --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-xbox-live-ingame",
                                                                                "name": "Xbox Live In-Game Experience",
                                                                                "desc": {
                                                                                                    "th": "ระบบรองรับการเชื่อมต่อและความสำเร็จ (Achievements) ระหว่างเล่นเกม",
                                                                                                    "en": "Title Callable UI for Xbox Live overlays and dialogs shown inside games"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NKNC0LD5NN6",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/walkxcode/dashboard-icons/png/xbox.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Xbox.TCUI"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NKNC0LD5NN6",
                                                                                "installCmd": "winget install --id 9NKNC0LD5NN6 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Xbox.TCUI'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NKNC0LD5NN6 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "search",
                                        "name": {
                                                            "th": "การค้นหาและข่าวสาร",
                                                            "en": "Search & News"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "windows-app-bing-search",
                                                                                "name": "Bing Search",
                                                                                "desc": {
                                                                                                    "th": "ระบบค้นหาเว็บและข้อมูลออนไลน์ผสานใน Start Menu และแถบค้นหาของ Windows",
                                                                                                    "en": "Web search results delivered inside Windows Search and the Start menu"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9NZBF4GT040C",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.bingsearch.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.BingSearch"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9NZBF4GT040C",
                                                                                "installCmd": "winget install --id 9NZBF4GT040C --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.BingSearch'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9NZBF4GT040C --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-msn-weather",
                                                                                "name": "MSN Weather",
                                                                                "desc": {
                                                                                                    "th": "รายงานสภาพอากาศล่วงหน้า เรดาร์เมฆฝน และพยากรณ์อากาศ 10 วันจาก MSN",
                                                                                                    "en": "Weather forecasts, radar, and 10-day outlook from MSN"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFJ3Q2",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.bingweather.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.BingWeather"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFJ3Q2",
                                                                                "installCmd": "winget install --id 9WZDNCRFJ3Q2 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.BingWeather'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFJ3Q2 --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-microsoft-news",
                                                                                "name": "Microsoft News",
                                                                                "desc": {
                                                                                                    "th": "แอปอ่านข่าวสารล่าสุดและพาดหัวข่าวเด่นทั่วโลกจาก Microsoft Start",
                                                                                                    "en": "News reader powered by Microsoft Start with personalised headlines"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFHVFW",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.bingnews.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.BingNews"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFHVFW",
                                                                                "installCmd": "winget install --id 9WZDNCRFHVFW --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.BingNews'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFHVFW --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-store",
                                                                                "name": "Microsoft Store",
                                                                                "desc": {
                                                                                                    "th": "ร้านค้าอย่างเป็นทางการสำหรับดาวน์โหลดแอปพลิเคชัน เกม และภาพยนตร์บน Windows",
                                                                                                    "en": "Official storefront for installing apps, games, and updates on Windows"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9WZDNCRFJBMP",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windowsstore.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.WindowsStore"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9WZDNCRFJBMP",
                                                                                "installCmd": "winget install --id 9WZDNCRFJBMP --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.WindowsStore'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9WZDNCRFJBMP --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            }
                                        ]
                    },
                    {
                                        "id": "dev-features",
                                        "name": {
                                                            "th": "ฟีเจอร์ขั้นสูงและนักพัฒนา",
                                                            "en": "Advanced & Dev Features"
                                        },
                                        "items": [
                                                            {
                                                                                "id": "feature-dotnet35",
                                                                                "name": ".NET Framework 3.5",
                                                                                "desc": {
                                                                                                    "th": "แพ็กเกจไลบรารีรันไทม์ .NET 3.5 สำหรับรันโปรแกรมและเกมรุ่นเก่า",
                                                                                                    "en": "Legacy .NET Framework for older applications"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/external/microsoft.dotnet.framework.developerpack_4.png",
                                                                                "isWindowsApp": false,
                                                                                "isOptionalFeature": true,
                                                                                "appxPackageName": [],
                                                                                "optionalFeatureName": "NetFx3",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'NetFx3' -NoRestart",
                                                                                "uninstallCmd": "Disable-WindowsOptionalFeature -Online -FeatureName 'NetFx3' -NoRestart",
                                                                                "cmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'NetFx3' -NoRestart",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "feature-hyperv",
                                                                                "name": "Hyper-V",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์ม Virtual Machine ระดับองค์กร สำหรับสร้างและรันระบบปฏิบัติการอื่นบนเครื่อง",
                                                                                                    "en": "Virtualization platform for running multiple operating systems"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft-hyper-v-all.png",
                                                                                "isWindowsApp": false,
                                                                                "isOptionalFeature": true,
                                                                                "appxPackageName": [],
                                                                                "optionalFeatureName": "Microsoft-Hyper-V-All",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Hyper-V-All' -NoRestart",
                                                                                "uninstallCmd": "Disable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Hyper-V-All' -NoRestart",
                                                                                "cmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Hyper-V-All' -NoRestart",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "feature-hyperv-tools",
                                                                                "name": "Hyper-V Management Tools",
                                                                                "desc": {
                                                                                                    "th": "ชุดเครื่องมือจัดการและคอนฟิกเครื่องเสมือนสำหรับ Hyper-V",
                                                                                                    "en": "Tools for managing Hyper-V virtual machines"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft-hyper-v-all.png",
                                                                                "isWindowsApp": false,
                                                                                "isOptionalFeature": true,
                                                                                "appxPackageName": [],
                                                                                "optionalFeatureName": "Microsoft-Hyper-V-Tools-All",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Hyper-V-Tools-All' -NoRestart",
                                                                                "uninstallCmd": "Disable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Hyper-V-Tools-All' -NoRestart",
                                                                                "cmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Hyper-V-Tools-All' -NoRestart",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "feature-wsl",
                                                                                "name": "Subsystem for Linux",
                                                                                "desc": {
                                                                                                    "th": "ระบบรันระบบปฏิบัติการ Linux (WSL) บน Windows ได้โดยตรงโดยไม่ต้องใช้ VM เต็มรูปแบบ",
                                                                                                    "en": "Allows running Linux binary executables natively on Windows"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft-windows-subsystem-linux.png",
                                                                                "isWindowsApp": false,
                                                                                "isOptionalFeature": true,
                                                                                "appxPackageName": [],
                                                                                "optionalFeatureName": "Microsoft-Windows-Subsystem-Linux",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Windows-Subsystem-Linux' -NoRestart",
                                                                                "uninstallCmd": "Disable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Windows-Subsystem-Linux' -NoRestart",
                                                                                "cmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Windows-Subsystem-Linux' -NoRestart",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "windows-app-dev-home",
                                                                                "name": "Windows Advanced Settings",
                                                                                "desc": {
                                                                                                    "th": "ศูนย์การตั้งค่าขั้นสูงและฟีเจอร์เสริมสำหรับนักพัฒนาซอฟต์แวร์",
                                                                                                    "en": "Power-user Settings page: sudo, long paths, Dev Drive, Git in Explorer"
                                                                                },
                                                                                "website": "https://apps.microsoft.com/detail/9N8MHTPHNGVV",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft.windows.devhome.png",
                                                                                "isWindowsApp": true,
                                                                                "isOptionalFeature": false,
                                                                                "appxPackageName": [
                                                                                                    "Microsoft.Windows.DevHome"
                                                                                ],
                                                                                "optionalFeatureName": "",
                                                                                "msStoreId": "9N8MHTPHNGVV",
                                                                                "installCmd": "winget install --id 9N8MHTPHNGVV --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "uninstallCmd": "$pkgs = @('Microsoft.Windows.DevHome'); foreach ($p in $pkgs) { Get-AppxPackage -AllUsers -Name \"*$p*\" | Remove-AppxPackage -AllUsers -ErrorAction SilentlyContinue; Get-AppxProvisionedPackage -Online | Where-Object { $_.PackageName -like \"*$p*\" } | Remove-AppxProvisionedPackage -Online -ErrorAction SilentlyContinue }",
                                                                                "cmd": "winget install --id 9N8MHTPHNGVV --source msstore --accept-package-agreements --accept-source-agreements",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "feature-hyperv-platform",
                                                                                "name": "Windows Hypervisor Platform",
                                                                                "desc": {
                                                                                                    "th": "แพลตฟอร์มระบบจำลองเสมือนระดับเคอร์เนลสำหรับโปรแกรมจำลองอื่นๆ",
                                                                                                    "en": "Core virtualization platform without Hyper-V management tools"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/microsoft-hyper-v-all.png",
                                                                                "isWindowsApp": false,
                                                                                "isOptionalFeature": true,
                                                                                "appxPackageName": [],
                                                                                "optionalFeatureName": "Microsoft-Hyper-V-Hypervisor",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Hyper-V-Hypervisor' -NoRestart",
                                                                                "uninstallCmd": "Disable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Hyper-V-Hypervisor' -NoRestart",
                                                                                "cmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Microsoft-Hyper-V-Hypervisor' -NoRestart",
                                                                                "installed": false
                                                            },
                                                            {
                                                                                "id": "feature-windows-sandbox",
                                                                                "name": "Windows Sandbox",
                                                                                "desc": {
                                                                                                    "th": "สภาพแวดล้อมเดสก์ท็อปแยกต่างหากชั่วคราว สำหรับเปิดไฟล์หรือทดสอบแอปที่น่าสงสัยอย่างปลอดภัย",
                                                                                                    "en": "Throwaway isolated desktop for running suspicious or untrusted apps"
                                                                                },
                                                                                "website": "",
                                                                                "iconUrl": "https://cdn.jsdelivr.net/gh/memstechtips/package-icons@main/icons/windows/containers-disposableclientvm.png",
                                                                                "isWindowsApp": false,
                                                                                "isOptionalFeature": true,
                                                                                "appxPackageName": [],
                                                                                "optionalFeatureName": "Containers-DisposableClientVM",
                                                                                "msStoreId": "",
                                                                                "installCmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Containers-DisposableClientVM' -NoRestart",
                                                                                "uninstallCmd": "Disable-WindowsOptionalFeature -Online -FeatureName 'Containers-DisposableClientVM' -NoRestart",
                                                                                "cmd": "Enable-WindowsOptionalFeature -Online -FeatureName 'Containers-DisposableClientVM' -NoRestart",
                                                                                "installed": false
                                                            }
                                        ]
                    }
]
},
            {
                id: 'defender',
                name: { th: 'Windows Defender', en: 'Windows Defender' },
                icon: 'shield',
                subCategories: [
                    {
                        id: 'def-scan',
                        name: { th: 'สแกนและอัปเดต', en: 'Scan & Intelligence' },
                        items: [
                            {
                                id: 'def-quick-scan',
                                name: 'Quick Scan',
                                desc: { th: 'สแกนหน่วยความจำและโฟลเดอร์ระบบที่มักพบภัยคุกคามบ่อยที่สุดอย่างรวดเร็ว', en: 'Perform a fast scan of system memory and common infection spots' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m16 12-4-4-4 4M12 16V8"></path></svg>`,
                                website: '',
                                cmd: 'Start-MpScan -ScanType QuickScan',
                                offCmd: 'Stop-MpScan -ErrorAction SilentlyContinue; Write-Host "[OK] Quick scan stopped" -ForegroundColor Yellow',
                                installed: false
                            },
                            {
                                id: 'def-full-scan',
                                name: 'Full System Scan',
                                desc: { th: 'สแกนไฟล์และข้อมูลทุกไดรฟ์ในระบบอย่างละเอียดรอบคอบ', en: 'Perform comprehensive deep scan of all files and drives' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="22" y1="12" x2="18" y2="12"></line><line x1="6" y1="12" x2="2" y2="12"></line><line x1="12" y1="6" x2="12" y2="2"></line><line x1="12" y1="22" x2="12" y2="18"></line></svg>`,
                                website: '',
                                cmd: 'Start-MpScan -ScanType FullScan',
                                offCmd: 'Stop-MpScan -ErrorAction SilentlyContinue; Write-Host "[OK] Full scan stopped" -ForegroundColor Yellow',
                                installed: false
                            },
                            {
                                id: 'def-update-sig',
                                name: 'Update Signatures',
                                desc: { th: 'ดาวน์โหลดและติดตั้งนิยามไวรัสและมัลแวร์เวอร์ชันล่าสุดจาก Microsoft ทันที', en: 'Download and install latest security intelligence updates' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path><path d="M16 21h5v-5"></path></svg>`,
                                website: '',
                                cmd: 'Update-MpSignature',
                                offCmd: 'Write-Host "[INFO] Security signatures are up to date" -ForegroundColor Green',
                                installed: false
                            },
                            {
                                id: 'def-open-security',
                                name: 'Windows Security Center',
                                desc: { th: 'เปิดหน้าต่างแอป Windows Security เพื่อดูสถานะภาพรวมความปลอดภัยของเครื่อง', en: 'Open the main Windows Security app dashboard' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>`,
                                website: '',
                                cmd: 'Start-Process "windowsdefender:"',
                                offCmd: 'Stop-Process -Name "SecHealthUI" -Force -ErrorAction SilentlyContinue; Write-Host "[OK] Windows Security closed" -ForegroundColor Yellow',
                                installed: false
                            }
                        ]
                    },
                    {
                        id: 'def-protection',
                        name: { th: 'การป้องกันเรียลไทม์', en: 'Real-Time Shields' },
                        items: [
                            {
                                id: 'def-pua-enable',
                                name: 'Enable PUA / PUP Protection',
                                desc: { th: 'เปิดการบล็อกแอปที่อาจไม่พึงประสงค์ แอดแวร์ และโปรแกรมขุดเหรียญอัตโนมัติ', en: 'Block potentially unwanted applications (PUA/PUP), adware, and miners' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"></line></svg>`,
                                website: '',
                                cmd: 'Set-MpPreference -PUAProtection Enabled',
                                offCmd: 'Set-MpPreference -PUAProtection Disabled; Write-Host "[OK] PUA Protection Disabled" -ForegroundColor Yellow',
                                installed: false
                            },
                            {
                                id: 'def-cloud-protection',
                                name: 'Cloud-Delivered Protection',
                                desc: { th: 'เปิดใช้งานการตรวจจับภัยคุกคาม Zero-day และส่งตัวอย่างไฟล์ปลอดภัยไปยังคลาวด์', en: 'Enable advanced cloud-delivered protection and sample submission' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>`,
                                website: '',
                                cmd: 'Set-MpPreference -MAPSReporting Advanced; Set-MpPreference -SubmitSamplesConsent SendSafeSamples',
                                offCmd: 'Set-MpPreference -MAPSReporting Disabled; Set-MpPreference -SubmitSamplesConsent NeverSend; Write-Host "[OK] Cloud Protection Disabled" -ForegroundColor Yellow',
                                installed: false
                            },
                            {
                                id: 'def-network-protection',
                                name: 'Network Protection',
                                desc: { th: 'บล็อกการเชื่อมต่อไปยังเว็บไซต์ฟิชชิ่ง มัลแวร์ และโดเมนหลอกลวงระดับเครือข่าย', en: 'Block outbound network traffic to malicious and phishing domains' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
                                website: '',
                                cmd: 'Set-MpPreference -EnableNetworkProtection Enabled',
                                offCmd: 'Set-MpPreference -EnableNetworkProtection Disabled; Write-Host "[OK] Network Protection Disabled" -ForegroundColor Yellow',
                                installed: false
                            },
                            {
                                id: 'def-behavior-monitoring',
                                name: 'Real-Time & Behavior Monitoring',
                                desc: { th: 'เปิดการสแกนแบบเรียลไทม์ ตรวจจับพฤติกรรมผิดปกติ และตรวจสอบไฟล์แนบดาวน์โหลด', en: 'Ensure real-time monitoring, behavioral analysis, and attachment scanning are enabled' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>`,
                                website: '',
                                cmd: 'Set-MpPreference -DisableRealtimeMonitoring $false; Set-MpPreference -DisableBehaviorMonitoring $false; Set-MpPreference -DisableIOAVProtection $false',
                                offCmd: 'Set-MpPreference -DisableRealtimeMonitoring $true; Set-MpPreference -DisableBehaviorMonitoring $true; Set-MpPreference -DisableIOAVProtection $true; Write-Host "[OK] Real-time Monitoring Disabled" -ForegroundColor Yellow',
                                installed: false
                            }
                        ]
                    },
                    {
                        id: 'def-asr',
                        name: { th: 'กฎลดช่องโหว่ (ASR Rules)', en: 'Attack Surface Reduction' },
                        items: [
                            {
                                id: 'def-asr-scripts',
                                name: 'Block Malicious Scripts',
                                desc: { th: 'บล็อกการรันสคริปต์ที่ซ่อนรูป (Obfuscated) และสคริปต์ที่พยายามดาวน์โหลดไฟล์อันตราย', en: 'Block obfuscated scripts and scripts that download executable payloads' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
                                website: '',
                                cmd: 'Add-MpPreference -AttackSurfaceReductionRules_Ids 56a863a9-875e-4185-98a7-b882c60b3ce5,d3e037e1-3eb8-44c8-a917-57927947596d -AttackSurfaceReductionRules_Actions Enabled,Enabled',
                                offCmd: 'Remove-MpPreference -AttackSurfaceReductionRules_Ids 56a863a9-875e-4185-98a7-b882c60b3ce5,d3e037e1-3eb8-44c8-a917-57927947596d -ErrorAction SilentlyContinue; Write-Host "[OK] Malicious Scripts Blocking Disabled" -ForegroundColor Yellow',
                                installed: false
                            },
                            {
                                id: 'def-asr-office',
                                name: 'Block Office Macro Exploits',
                                desc: { th: 'ป้องกันไฟล์ Word และ Excel สร้างโปรเซสลูกหรือแทรกโค้ดอันตรายเพื่อโจมตีระบบ', en: 'Block Office applications from creating child processes and injecting code' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
                                website: '',
                                cmd: 'Add-MpPreference -AttackSurfaceReductionRules_Ids d4f940ab-401b-4efc-aadc-ad5f3c50688a,3b576869-a4ec-4529-8536-b80a7769e899 -AttackSurfaceReductionRules_Actions Enabled,Enabled',
                                offCmd: 'Remove-MpPreference -AttackSurfaceReductionRules_Ids d4f940ab-401b-4efc-aadc-ad5f3c50688a,3b576869-a4ec-4529-8536-b80a7769e899 -ErrorAction SilentlyContinue; Write-Host "[OK] Office Macro Exploits Blocking Disabled" -ForegroundColor Yellow',
                                installed: false
                            },
                            {
                                id: 'def-asr-usb',
                                name: 'Block Untrusted USB Executables',
                                desc: { th: 'บล็อกการรันโปรแกรมที่ไม่น่าเชื่อถือและไม่มีลายเซ็นจากแฟลชไดรฟ์ USB', en: 'Block untrusted and unsigned executables from running on USB storage' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="12" x="8" y="8" rx="2"></rect><path d="M12 8V2"></path><path d="M9 2h6"></path><circle cx="12" cy="14" r="1"></circle></svg>`,
                                website: '',
                                cmd: 'Add-MpPreference -AttackSurfaceReductionRules_Ids b2b3f03d-6a65-4f7b-a9c7-1c7ef74a9ba4 -AttackSurfaceReductionRules_Actions Enabled',
                                offCmd: 'Remove-MpPreference -AttackSurfaceReductionRules_Ids b2b3f03d-6a65-4f7b-a9c7-1c7ef74a9ba4 -ErrorAction SilentlyContinue; Write-Host "[OK] Untrusted USB Executables Blocking Disabled" -ForegroundColor Yellow',
                                installed: false
                            },
                            {
                                id: 'def-asr-credentials',
                                name: 'Block LSASS Credential Stealing',
                                desc: { th: 'ป้องกันเครื่องมืออย่าง Mimikatz แอบดัมป์หน่วยความจำ LSASS เพื่อขโมยรหัสผ่านเครื่อง', en: 'Block credential stealing from Local Security Authority Subsystem (LSASS)' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
                                website: '',
                                cmd: 'Add-MpPreference -AttackSurfaceReductionRules_Ids 9e6c4e1f-7d60-472f-ba1a-a39ef669e4b2 -AttackSurfaceReductionRules_Actions Enabled',
                                offCmd: 'Remove-MpPreference -AttackSurfaceReductionRules_Ids 9e6c4e1f-7d60-472f-ba1a-a39ef669e4b2 -ErrorAction SilentlyContinue; Write-Host "[OK] LSASS Credential Protection Disabled" -ForegroundColor Yellow',
                                installed: false
                            }
                        ]
                    },
                    {
                        id: 'def-maintenance',
                        name: { th: 'การจัดการและบำรุงรักษา', en: 'Maintenance & Exclusions' },
                        items: [
                            {
                                id: 'def-clear-history',
                                name: 'Clear Detection History',
                                desc: { th: 'ล้างแคชประวัติภัยคุกคามเก่าที่แจ้งเตือนซ้ำซากแม้กำจัดมัลแวร์ไปแล้ว', en: 'Purge old stuck detection history and resolved alert entries from Defender cache' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>`,
                                website: '',
                                cmd: 'Remove-Item -Path "$env:ProgramData\\Microsoft\\Windows Defender\\Scans\\History\\Service\\DetectionHistory\\*" -Recurse -Force -ErrorAction SilentlyContinue; Restart-Service WinDefend -ErrorAction SilentlyContinue; Write-Host "[OK] Protection history cache cleared successfully" -ForegroundColor Green',
                                offCmd: 'Write-Host "[INFO] Protection history cache is clean" -ForegroundColor Green',
                                installed: false
                            },
                            {
                                id: 'def-open-exclusions',
                                name: 'Manage Exclusions',
                                desc: { th: 'เปิดหน้าต่าง Exclusions เพื่อยกเว้นโฟลเดอร์หรือโปรแกรมจากการถูกสแกนผิดพลาด', en: 'Open Windows Security Exclusions settings page' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path><line x1="9" y1="14" x2="15" y2="14"></line></svg>`,
                                website: '',
                                cmd: 'Start-Process "windowsdefender://threatsettings"',
                                offCmd: 'Write-Host "[INFO] Exclusions window closed" -ForegroundColor Green',
                                installed: false
                            },
                            {
                                id: 'def-open-quarantine',
                                name: 'View Quarantined Items',
                                desc: { th: 'เปิดหน้าต่าง Protection History เพื่อกู้คืนหรือลบไฟล์ที่ถูกกักกันอย่างถาวร', en: 'Open Protection History to inspect or restore quarantined files' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="5" x="2" y="3" rx="1"></rect><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"></path><path d="M10 12h4"></path></svg>`,
                                website: '',
                                cmd: 'Start-Process "windowsdefender://history"',
                                offCmd: 'Write-Host "[INFO] Quarantine window closed" -ForegroundColor Green',
                                installed: false
                            },
                            {
                                id: 'def-reset-defender',
                                name: 'Restore Secure Defaults',
                                desc: { th: 'รีเซ็ตการตั้งค่า Windows Defender กลับสู่ค่ามาตรฐานความปลอดภัยสูงสุดของระบบ', en: 'Reset all Windows Defender settings and preferences to secure defaults' },
                                iconSvg: `<svg class="w-5 h-5 theme-text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path><path d="M21 3v5h-5"></path><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path><path d="M8 16H3v5"></path></svg>`,
                                website: '',
                                cmd: 'Set-MpPreference -DisableRealtimeMonitoring $false; Set-MpPreference -DisableBehaviorMonitoring $false; Set-MpPreference -DisableIOAVProtection $false; Set-MpPreference -DisableScriptScanning $false; Set-MpPreference -PUAProtection Enabled; Write-Host "[OK] Windows Defender reset to secure defaults" -ForegroundColor Green',
                                offCmd: 'Write-Host "[INFO] Secure defaults maintained" -ForegroundColor Green',
                                installed: false
                            }
                        ]
                    }
                ]
            },
            {
                id: 'tweaks',
                name: { th: 'ปรับแต่งระบบ', en: 'System Tweaks' },
                icon: 'system',
                subCategories: [
                    {
                        id: 'performance',
                        name: { th: 'ประสิทธิภาพและความเร็ว', en: 'Performance' },
                        items: [
                            {
                                id: 'ultimate-plan',
                                name: 'Ultimate Performance Plan',
                                desc: { th: 'เปิดใช้งานโหมดพลังงานสูงสุดของ Windows', en: 'Unlock and activate Ultimate Performance power scheme' },
                                website: '',
                                cmd: 'powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61',
                                installed: false
                            },
                            {
                                id: 'disable-telemetry',
                                name: 'Disable Telemetry',
                                desc: { th: 'ลดการส่งข้อมูลวินิจฉัยเบื้องหลัง', en: 'Minimize background Windows diagnostic telemetry' },
                                website: '',
                                cmd: 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\DataCollection" /v AllowTelemetry /t REG_DWORD /d 0 /f',
                                installed: false
                            },
                            {
                                id: 'clean-temp',
                                name: 'Clean Temp Files',
                                desc: { th: 'ล้างไฟล์ชั่วคราวและแคชของระบบ', en: 'Remove temporary system and user cache files' },
                                website: '',
                                cmd: 'Remove-Item -Path "$env:TEMP\\*" -Recurse -Force -ErrorAction SilentlyContinue',
                                installed: false
                            }
                        ]
                    },
                    {
                        id: 'appearance',
                        name: { th: 'หน้าตาและการใช้งาน', en: 'UI & Appearance' },
                        items: [
                            {
                                id: 'classic-menu',
                                name: 'Classic Context Menu',
                                desc: { th: 'กู้คืนเมนูคลิกขวาแบบดั้งเดิมใน Windows 11', en: 'Restore classic full context menu in Windows 11' },
                                website: '',
                                cmd: 'reg add "HKCU\\Software\\Classes\\CLSID\\{86ca1aa0-34aa-4e8b-a509-50c905bae2a2}\\InprocServer32" /f /ve',
                                installed: false
                            },
                            {
                                id: 'show-ext',
                                name: 'Show File Extensions',
                                desc: { th: 'แสดงนามสกุลไฟล์ทั้งหมดใน File Explorer', en: 'Always display file name extensions in Explorer' },
                                website: '',
                                cmd: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\Advanced" /v HideFileExt /t REG_DWORD /d 0 /f',
                                installed: false
                            },
                            {
                                id: 'dark-theme',
                                name: 'Dark Mode System',
                                desc: { th: 'สลับธีมระบบและแอปเป็นโหมดมืด', en: 'Enable system-wide dark theme for Windows and apps' },
                                website: '',
                                cmd: 'reg add "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Themes\\Personalize" /v AppsUseLightTheme /t REG_DWORD /d 0 /f',
                                installed: false
                            }
                        ]
                    }
                ]
            },
            {
                id: 'network',
                name: { th: 'เครือข่ายและการซ่อมแซม', en: 'Network & Repair' },
                icon: 'network',
                subCategories: [
                    {
                        id: 'net-tools',
                        name: { th: 'จัดการเครือข่าย', en: 'Network Tools' },
                        items: [
                            {
                                id: 'flush-dns',
                                name: 'Flush DNS Cache',
                                desc: { th: 'ล้างค่าแคช DNS เพื่อแก้ปัญหาเข้าเว็บไม่ได้', en: 'Clear DNS resolver cache to fix connection issues' },
                                website: '',
                                cmd: 'ipconfig /flushdns',
                                installed: false
                            },
                            {
                                id: 'reset-winsock',
                                name: 'Reset Winsock & TCP/IP',
                                desc: { th: 'รีเซ็ตการตั้งค่าเครือข่ายกลับเป็นค่าเริ่มต้น', en: 'Reset network stack and Winsock catalog' },
                                website: '',
                                cmd: 'netsh winsock reset; netsh int ip reset',
                                installed: false
                            },
                            {
                                id: 'cf-dns',
                                name: 'Cloudflare DNS (1.1.1.1)',
                                desc: { th: 'ตั้งค่า DNS ความเร็วสูงและปลอดภัย', en: 'Configure fast and privacy-first 1.1.1.1 DNS' },
                                website: '',
                                cmd: 'Set-DnsClientServerAddress -InterfaceAlias "Ethernet" -ServerAddresses ("1.1.1.1","1.0.0.1")',
                                installed: false
                            }
                        ]
                    },
                    {
                        id: 'repair',
                        name: { th: 'ซ่อมแซมระบบ', en: 'System Repair' },
                        items: [
                            {
                                id: 'sfc-scan',
                                name: 'SFC /Scannow',
                                desc: { th: 'ตรวจสอบและซ่อมแซมไฟล์ระบบที่เสียหาย', en: 'Scan and repair corrupted Windows system files' },
                                website: '',
                                cmd: 'sfc /scannow',
                                installed: false
                            },
                            {
                                id: 'dism-restore',
                                name: 'DISM RestoreHealth',
                                desc: { th: 'ซ่อมแซม Windows Image ด้วยเครื่องมือ DISM', en: 'Repair Windows component store health via DISM' },
                                website: '',
                                cmd: 'DISM /Online /Cleanup-Image /RestoreHealth',
                                installed: false
                            }
                        ]
                    }
                ]
            }
        ]