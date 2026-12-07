const DP_INSTALLER = 'https://raw.githubusercontent.com/phwyverysad/discord-phoenix/main/install.ps1';
function dpCmd(verb, slug) {
  return "$ProgressPreference='SilentlyContinue'; $local=Join-Path $env:LOCALAPPDATA 'phwyverysad\\discord-phoenix\\install.ps1'; $f=Join-Path $env:TEMP 'discord-phoenix-install.ps1'; if (Test-Path $local) { $f=$local } else { Invoke-WebRequest '" + DP_INSTALLER + "' -OutFile $f -UseBasicParsing }; powershell.exe -NoProfile -ExecutionPolicy Bypass -File $f -" + verb + " " + slug + " -NoGui";
}
function dpBaseCmd() {
  return "$ProgressPreference='SilentlyContinue'; $local=Join-Path $env:LOCALAPPDATA 'phwyverysad\\discord-phoenix\\install.ps1'; $f=Join-Path $env:TEMP 'discord-phoenix-install.ps1'; if (Test-Path $local) { $f=$local } else { Invoke-WebRequest '" + DP_INSTALLER + "' -OutFile $f -UseBasicParsing }; powershell.exe -NoProfile -ExecutionPolicy Bypass -File $f -PrepareBase -NoGui";
}
function dpBatchCmd(verb, slugs) {
  return "$ProgressPreference='SilentlyContinue'; $local=Join-Path $env:LOCALAPPDATA 'phwyverysad\\discord-phoenix\\install.ps1'; $f=Join-Path $env:TEMP 'discord-phoenix-install.ps1'; if (Test-Path $local) { $f=$local } else { Invoke-WebRequest '" + DP_INSTALLER + "' -OutFile $f -UseBasicParsing }; powershell.exe -NoProfile -ExecutionPolicy Bypass -File $f -" + verb + " '" + slugs.join(',') + "' -NoGui";
}
function dpBaseRemoveCmd() {
  return "$ProgressPreference='SilentlyContinue'; $d=Join-Path $env:LOCALAPPDATA 'DiscordPhoenix'; $s=Join-Path $env:LOCALAPPDATA 'Sunbird'; Get-Process Discord -ErrorAction SilentlyContinue | Where-Object { $_.Path -like ($d + '\app\*') } | Stop-Process -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 500; foreach($p in @($d,$s)){ for($i=0;$i -lt 8;$i++){ if(-not (Test-Path $p)){ break }; Remove-Item $p -Recurse -Force -ErrorAction SilentlyContinue; Start-Sleep -Milliseconds 300 } }; Remove-Item (Join-Path $env:TEMP 'windows-x64-setup.exe') -Force -ErrorAction SilentlyContinue; Remove-Item (Join-Path $env:TEMP 'DiscordPhoenixSetup.exe') -Force -ErrorAction SilentlyContinue; Write-Host 'Base files removed'";
}
const DISCORD_ITEMS = [
  {
    id: 'discord-phoenix',
    name: 'Discord Phoenix',
    desc: { th: 'ตัวหลักสายพลัง / เกิดใหม่พร้อมฟีเจอร์จัดเต็ม', en: 'The main phoenix build with the full feature set.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAEE0lEQVR42q1Xy27TQBS94zhpQ15GICg0C1iA1FXzB4QvoH8ACxasaKouqITES42QANH0T8IXNJ/QbCokkApSAy1Sadw0feRhc+94ph7bkzRJGcnyeGZ8H+eeuXeGwRjtTwke4avoulDAt8UYfwN+b+Krid/0rt2owJdRZbIRlFqOC2u4cAEVWKjM/1n8HR7D7yYOVQ0GS2hMc2IDUPlrFFYib+nbIOEjeOT4iwiVChrxdiwDyGtUvIHdguqpzttBY6HxTRx/qEPD0Cgv4I/bpJyECUgDSi5qcr38n2SRTJI9FAHh+TbFepDHI3JgECIUkrsqEkbI8g0ZbwbjeT0MDcUGGdpoCHYX4Y2EHQSRGNNAq/GMCXK6GqNpTpJShkPo8kMgoRd7OwJh3wHo4RNDc5MmwGkPx3BNTBhB/TjOJWIAJz1PIc3R+gHhOQ+FKTyr6JRT6/QB0nGA3DR+lMXkSwbHXW9bSrQ6T7fAuj/nxQ/n7VOAo65nWCAcng5L6HzCRewtwoHOABJsooDra5ORYa/EuDyD6VG4uQ5XDYSfZzi5SNk6HPbki52JCZhe2eEywnINr2+RbhO9LDLBhrD3mQRAamZ2YgPo317C44UR2vyC0EUyJpIcXOG9+2zr8tsQZXBZ+jRcIMNy2hyNs9a9uch489vXgcrau43IGMlggytOzpQlNZzZclPR1c1lBq0OQAv7M+8PIZ7OnCveX817oUti6D4G/SVZ7W40d4BAINIo/ulEdPzwzNvrvCquZn1hn/MQx/Ep3NR/T6L/TZuDs6qBE3U5KYuIM2TXOWKeDJHtStzjjKMkJ7XRVu67waIm+nVCoBkmIDegHLUiu7jFU+e1ZGge+wQzzaWfj0XcpulSrQZ4MMpqTsp1PTzZTy5kx90hqNvAeNZ4khDEoPgSZPb3INs7Ry0k268LhdIaWhuJNfOTkaKrJlMxhSEn06Qj0mcKs2DqlpeIOq1D6LzLcTYT3NNmUAEVKBtJmkI+JF7ZkMh4eLR/N+D4Q54XNIMFUrGNqdiSYqr4PFatJSP2y3mIpZBASw3Mareht9yATnkWDk59IyUxqU9EzKw0uHJCIrY2C/ttf+eEWjVcjn+oKIBS37uOVxGJyX3lgBE+EdGLl2HmV0IJeagQ2di/Q+WY5wHq4HglnJAMwQny4KzvKVdjqa6X/KE1tFZ6rRY5hXwVeSwLAINcoIvFvLTa0Zxuxj0Tqsd5MV7H2Be0Z0L8uUjwSDgZu3QtOj+uifZT6NAfywkWWoCW2q4bhW4S5UrWI+UL4bvBsItJjcLxny4mdXJMdzEZ6h+dXnFBSZbsCa5mNhFuZt0/BU90ORUHSDq65UYkIfGoiv3SpS6nGmMWxBFOXs/nhQF1Kiw8tzN+Pa+OKvQfezHmhPlu6PcAAAAASUVORK5CYII=',
    cmd: dpCmd('Install', 'phoenix'),
    installCmd: dpCmd('Install', 'phoenix'),
    uninstallCmd: dpCmd('Uninstall', 'phoenix'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-titan',
    name: 'Discord Titan',
    desc: { th: 'ตัวใหญ่ รองรับงานหนักหรือเซิร์ฟเวอร์เยอะ', en: 'Heavy-duty build for large servers and workloads.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADlUlEQVR42q1XXXISQRDumRA08reWVgDDgz744FNyA/EEcpR4As0J5Ch4gnAEeEn5VxWtSkKgCt1NiEYkjN07vWEyzJCFuFVdOzs7Pf33dc+0gCWeAcBrfNUVwA6+A6HfgN8dfIVCv9ubAB/S7ilSCA2mAO9xYQMpUA5mew6/Q6SWBHiDyoQrK4DC3+JGu2QtfUtLmG/D6eyTvNJEJfaWUmCgLd0HdrG5KI0HHGs7OP/K5Q3pEL6DjIckXMxceqvlYAlWzMsKxXsO2CCvB9jyQ8Eu98Q3DQZ8HqGQPDM9IS3N95N4iyWtXuQNQ4kktPMhOAV4l7gdGEjC41rbMjNMagEok3CwrNlc4nrO7TkXXiFNkNaQNpAueW6N19B4HSmL9JsFrjF5wnMdCsmWNV3C6Rmz0BpSVSnUVEEFxw85VgGPs58O4n+0Zot5xv5wBCxTf/cBfroUIEsySI/VamjoCxHvJz1eKKPucsAVThoLkviS2zd6RysDMI+8E8e+Uo8Dkp1BK+uudCLrC0i5ytbKChDvhHEh3YCuS+EoDoqtV58P7p6GuMfEk9IkmxQr+Wp08PzF3Hz45aNX2MXp8dwc7bHgwCmJgUM5cn+OYmiBL0RQnfO4cn4G6/nCteBhtRaPKSMKFt8I+S5cdd8zFyuQd8yfca7Hp2KhOPMWCqc6cA/ph4Pv/oKqKvFHV1mVbrogplOmrDH3gDEzNYqT+WS4WJmVksddMia0ARgr4Mj9IgKK4vnI/o/jEuMmvxxww4zSZ/XLNKtjUHqKUhHni8sfVB2JLmgLo1BIdln09Sbax6NzBNvJrZvSGlrrApuwKJFNpTiMU8IIATHkTo4gV9WFaIyoHxdLMZpLDCzzoQMq4uzJnkWQZZBe9I7h15NajAF5sxRHZaMCt2xtSYkhMl5SCqFVtKHEzeiAoYODMr7HdMxz9I/W0FriId6hIdx6WvZx/M30gpkVfzktr5iE50akjGN4xEe0sNYn1uP46fVxvKmv0U37GiWZKOX+sHBpbQoWfq54bdbgd1zNmsm17EaV7OvGYlvMX69XvhOa13me75aN80daAuqMJfsut/JjKfSdZbhL8aa+KlHrFam0rVOKroetJ+ENuzdY1Ji0KRz/qTHpkmGpGpPEE2XdTFBLFdmNhg+EjkaGePdoL1+PmKo55Qyhq1spJQgJRy0c796pOXUo0+ArXNKeb7MCXdCp3JG6PW+l3fQfqRhdab2T1JkAAAAASUVORK5CYII=',
    cmd: dpCmd('Install', 'titan'),
    installCmd: dpCmd('Install', 'titan'),
    uninstallCmd: dpCmd('Uninstall', 'titan'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-hydra',
    name: 'Discord Hydra',
    desc: { th: 'ตัวแยกหลายหัว ใช้รันหลายโปรไฟล์หรือบอทพร้อมกัน', en: 'Run multiple profiles or bots side by side.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADIUlEQVR42rVXzW7TQBBeOz8EShtXXCj0AAcOnJo3IDwBeZQiESGK3DRCalWlEnmU8ATNIySXqkClgtQfLoDTUkEDiZmpZ93BmXUcJ4w0sr2emW92dnZ21lITUFWpZ/AoA5eAHXoidYA9erYbSr1LatNKAOr4Sr0FwQqBJiEPdFqg87wROJbOAQCvwWNVA6Own2BGTAbBm+BEfSIHqgHgLgvxtIRL81SKhiWAlwjcUbMlj5zoGB2gmR/+B3DuxEMeCTsisMvXe1bEbOmlVSMOvFBqg6+5KdnixhPqlAjr2rlxoUcDQxLOAf+hb+09vmeIf5O8HR/FcCm0jaYJfACcBb4DvOP7agt4Ed5vAheI8X3t/d7VP5RxSGdgdsAhzDAC3yUH9Ey2fT/V2lctK67YeBCBRbtKFU4SwtCunx6lTr4N0B2ak9JBbNsPavtIAuF3Hnju7v3UDqBu3mCbnmXbEqqdTrqXH/am3oJoY2jYIYiNS1w0Zsqjx6ML93HfCHbx5TiRDUbFrKneF4SxV5BUl/S+fX6mcrfnQ2B3aTnU24wkLY71ZQdKtmnfSw5c0l7HJHozvxCObwG4Tf9+CnrZmBCgXldyIDOm4uXYWI5yxhdqO9IN+i9Q11aRI1IDrAl7fx0SCmd/C9hl/2vwXqDIuJMlrpcFMx1QfJJEGhOqYShKmymKFWLjNmzzamVRGHsH/2Z7/8c5JNvJWKMog7JxjQfDautS7PHt6JNQ7eRIzS0FhagPWV9fKF5ls67//LzA8V9UvGpnPZWnJL04PVb1e8uhTUY9KMWOzpmW1Ne5oOjC1sNZocHXYGxAmf4V+BuxR2P4D2VQFnVQ15XBQ0x+HH+KFiWfzTAfOZZNO0Qfw322kwT5HvCD8DhuBG10U1o3iwwNxoBr+SHJZpi+4GhTt2XRnhAbxpWkLfgkLRmz1W2w6hutG2UKz8zAI7Y+E4YSHaCwhE7MmBC8Er0bxF1M2no5ZkBY7suJLiacsHu1gqtZMeXVrIcJt8O64FSXU2ogK3G9g7DNcJ+vTnU5FZypYBtlXV/PV1iIPTpX8HreSmr0L84UD5rZjzxWAAAAAElFTkSuQmCC',
    cmd: dpCmd('Install', 'hydra'),
    installCmd: dpCmd('Install', 'hydra'),
    uninstallCmd: dpCmd('Uninstall', 'hydra'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-valkyrie',
    name: 'Discord Valkyrie',
    desc: { th: 'ตัวรันเร็ว คล่องตัว ตอบสนองไว', en: 'Fast, lightweight and responsive.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAD60lEQVR42q1XW04bMRS9MwnhkddEIKBNPtqPVuKL7KDpCsoO2iXQFbSsoCwlXQFZAvlBlVqprRRaggRMXjySwPQej00cjwcmoZas8fhx77lv26EZ2ukpveNPLQioyl/PccSX+P+QPz7/49tYX6evSWk6CZh6d3f0hYnvcPeY2eSwPG3O8b/Pve669JHB+HMDYOafmNAupMU/E5xiZiXIFBmwatDKPoPYmwkApGZGBzys6pLapI2bM+YPef6tTRuuhXmVD/4EcxCTKn1Ucr2p/eo8aIEmaD+oASn5T9g6TuKEPhCnEZjkpa4J10B+oOxtEpq3KU3IpkwbNcHJCX1WakeDIzmOXbWmZLqZTNC6UypzSF4TEyjVy9iOqPD2lmg8JkqliJaXia6vwzn8o2G8sECUyRBdXYUMsYYeY557U6SlZPs25mjDIVEuR1Qsip33uC8vw7BU2hq2jsh7vUVeaEDqdIj6/RCYaQ7+epLnB6GBdpsubABAOM0Q19bmc4Z22xH0XNeuhY0NKrmsfpHh1CYtdITal8etuR0wF7QEDZMueIEneKdZypotnCB9Pk+ULZbnBpDdLNO4E/qF61oduuaqgmIuAnlwevT0MGQaglZgTdtV4CrG5XTv1VZk3v/+LZbZ4OQ4MgcaTnzFKTpshwg2qD+bhfdPL/m+Q71eON4sdWkhl79nfDasiHGpBNNNn+v3HRoMomaw1gIFAKFntm43jHVRFTOFibYKFRFui4tE5+fRc0tL8VnV5YWmWlSZTCunVnDoAKLaykroMyoBmQ2hjGSlZ0o5bkIDvumAIYAo5MLNkbDn6qq5HohEhbXc1UyO66dxneKDb5LsDp3SrstCIeAO55ipUB26bM+GShLosC9U1vkx7e3Dfo+d7c+jRLEHeyO2dic8NF4NlYp9ERLOxAQ4kL1tUfZZmIiGvS4NnaLwZqgbjqU3FCjkf0RPJuhQJh866eDvMV2mK8IHFAjpBx1OxV5anq9zf6+jBYizUYVSqHz+MWe15zTmcBuOynRxMQGpHBNjOGI+OKbMZkFoIuWVmQYDcqwhWDfL8S9dC3pUjEZhWEIKdJVYzBSOryrDqhLqNUCXnscvUI4FLgxkeZwiDNToCLmbG5pSo3khUf6DPdir8oVe5DTn21fXMme6fIqHxbYiaOaDee6E+nVezjfZ9lVrJuTDNajHcpebuxmAfkse9lQMtWADH+jY7n7zMNd8Ccx3zLfBQw+TBszxnx4mTQiW6GGiNAE7MQE8qTrmQyPOCS0PGZzdA624N2Kix6mMEFzdigmdEH5U5/Hukx6nFjA78gqnnufbEkAThSXM7eJ5Xk9K9B/viglbQUkFBwAAAABJRU5ErkJggg==',
    cmd: dpCmd('Install', 'valkyrie'),
    installCmd: dpCmd('Install', 'valkyrie'),
    uninstallCmd: dpCmd('Uninstall', 'valkyrie'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-atlas',
    name: 'Discord Atlas',
    desc: { th: 'ตัวศูนย์กลางรวมทุกบัญชีและข้อมูล', en: 'A central hub for accounts and data.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADlklEQVR42q0X21JTMTAJpai9jw5Q8UEffPCJ/oH1C+RT8AuUL5BPqV9gPwHeFJ1BHqDQGe2VEUp74m6y6cnJSeC0NTN7miab3c3ew9lCo/sePk3GZAN+q4zxhl6XR/Dpw3/8bTO2+SUrRZ6BKTCKPgPqHgDMpee4uyZBGNliTHwAYforCND9CIT29W1xCIdZiGRk/qBWDkGIgwUFwFvLrzBppNGyaCCFC6bh73zaEB7mwFSeaubcqDTDzZnDWLL4PCOa3cYDGlA3P9W2Dt04kw+ENIImeWVrwtGAUnvVT2jZIW0hjGl9Jrj8FKudkSPxgGrdm9lmkvc4pTGH4mVTMapXse1R4QxgCrAG8BjghtbWCAfn6wB5gL/EcI3Aa565KUgD8tDPHMeEmL5gUtYB0ELbADWyVlXNe99/qz3EYWyHzkxC5qgST6OBq55fALxJDog+W8r6nF8RPRHQwlYNdrqU4YSFYOw7ZePO7dLuN+5MyXQuXeSFPLt7Obhl0x9OePsSK2xXlhagsI2mGJBfCJ9DN0VcUNzNKeudXKwchJrGNBDSvIFiVUJZuvr6TWq1/+NbkNn15XlqTdMIlpwK7HQ9oqH6C+B8RcepMIGNdGyMqmy9WJozLtZnhFWDcyXn3BixvJlf+AVDAYqe9SHFumD50sZ8tVivUR7AtT+ec4+CWRUEkMfxpslk0T1WjQjy1toTsnNkJSd75ChZ2ZlSzY+FjkfXASNQo8+hrsmeTxP7el5Re72T0SI+2s/pdoq/zYKNDiUD9UnKMnzLlCUzF6oj0IBox0mCk1vk2OBn0tsn4xE428NhiTiI67V2go/i1TapuK91yC0fEGx8cccK9R3y+iHbKAvy5go5lj1uKOkU2O0wAicta4E6ECHP8+QDwk7FgLxVNVHQSksbwcEZhNCNuhUSvO4MqcBg6cCY7xCc09pE4ShcOINnkUbMPDFabjn+ldSCHRV3FJaGGA90RNIqw2MKTe7gm9vzl1Y5xhZJl8ckYUGAKrx11Og2JMZ/ZoSbt86nWrND05Y5OfIKHxa7McHI090s2hPa7bxah7yz1QhkQt4kT3J7uRVGQqAz4hFKxagWRJADf++3DPO5L53p11XybXDfw6StzfFfHibH+mKZHiZGE2gneaBN4j40Qk6YesgMNA2k5X8jZnycqgjB1q2S0QkHOs75/oqP05Qwe9TCmec5mQgrKhY1rCuY2jdbWUn+A3gnY2psx2JTAAAAAElFTkSuQmCC',
    cmd: dpCmd('Install', 'atlas'),
    installCmd: dpCmd('Install', 'atlas'),
    uninstallCmd: dpCmd('Uninstall', 'atlas'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-griffin',
    name: 'Discord Griffin',
    desc: { th: 'ตัวผสมผสานฟีเจอร์ทั้งทำงานและเล่นเกม', en: 'Balanced for work and play.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADZ0lEQVR42rVX3U4TQRQ+u5R/K+udSi/0QhOu7BtYn8D6Amq80hgTSGgEtFQgqUBJ4EKfw/oE9BHoDTHRRE0seucWLD/lp55vd2Y77M6u21JPMpnZnTPnO3P+ZsagDiiXo/vcZbiluVmiB21xs0VfKZXoY1yZRgxQq9WidcOgrACNQzavKfOaKVbG7loBBi9wNymBWSCx4OgdnecB+AYrsdCRAtg1d5uKiS9KcM09nTUMDXhagFvUW7KFEluhCoidf/0P4KoSN1VLmD6GTdXfvSJFlnQtBRSYnqY3qs/Dgi3qf8w1aYHVdsG/TA8BZ2fuTvr7iU5O3G9TqI9xX5/bjo9dfsxFWNFzRUL82AgDPz0lGhggSiaJ5ubcrRSLBu3vtwEAOP1wm6zbE8730pI732y6SmnIEpiPpQV+6xSQO1lZaXXl+1zOoIh4stkCVwwGR4X7oCsy2P1i7geNXh3vSoHGrxrNl1IBKyhYD0weZHTBhW+YvltwENZChk626DMma5MOC7qXT7YvnIKQAVm6DAE24ngsbLF1ayLouM+fIk0eR4ZCY4mwej80FPw3O2vQ0ZE7Xlncpf5LSQ84v5ry1hWLrYAsZISG0mZY3usUADgCCkG0tHrZ+//2XcrJFswdHATXJRLhJoACVZ0CIfnrVTwUJEkYSz+bmi0NDrrzGqqaoioFAGTRUWn+2baz+5ERony+PV8otByLYS7/tKPAtRMMtsUL78bhRkCVSvqi5Pd7HAI20rCiViv0MGP9y/lob/7Z42DbiVF8dhzeiBNRxarIUmyr6QgXgKkwxVXwmluImnu7tLA85kQzzD08fL5i4v/hoVu8CjN1Gki6Qdr4WaOF9ZQnU6E6l2JLxmeZ2yN/qcxzGR0dJZp5XuOqdp1evajR69VxJ9L9hxHGCDTwAByWWH4/To1GO3N8VPYfx9/8RUlWL3kiqsdyWIbIY1g9CTX8dW43cBw7SYMBL97Q+Q0NgqBEFLjkBw945a51/MCS1zL/nRAXxjtxr+CdXMkUWVUGT4fdCTPCPD0D98n6LjBIq4Awi6dEjwngWf/bIOphUpHu6AGh3GdiPUxUwu2V/Tcps6OLp1kdAbe21r4Fd/U4FRfIbNTdQZNmyPPJCz1ONcpkcY0StyhLcVFVvIhxruB5Xo4r9C/80G03UzMT7AAAAABJRU5ErkJggg==',
    cmd: dpCmd('Install', 'griffin'),
    installCmd: dpCmd('Install', 'griffin'),
    uninstallCmd: dpCmd('Uninstall', 'griffin'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-orion',
    name: 'Discord Orion',
    desc: { th: 'ตัวสอดส่อง เน้นการมอนิเตอร์เซิร์ฟเวอร์', en: 'Focused on server monitoring.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADKklEQVR42rVXzW4TMRC289eUpm0qLqS9wIEDp+4bEJ6APEElJDghQZCIEEhV2wuoSivCidcIT9A8QnIDigQcaLhANm0qSCAxM97ZjTdrbzbZMNJkN97xzOf5sceczUSVu/BTBLaA8/REagLb9GwwVn0XVSOPYBQMidcgWiKjUQjAiDrMeQJg7BgAKnvwUx4bRnERYU1CAcJqAOJgRgC4anaiuDguYWju6LyhAVCxyHieLZZsAtEMASBX/vk/GFdB3FA9kZgQOPHHe1Hk6XJDyzQAnu77Y25KtrDxSHMssqVCm+Z6VDAi8TTwX/rv4sf3JPEfkk+EedELhauhZjY+BE4BX2VCHAG/gvcN4GXgLPEy63y4J7+hjKMqRXO1lCebngc6egDOSoQ4nC/yvBJW7eCF6gZ4oEI7nE5oxHrtR3OnXq9dpvBokzKPtgGAKOqTC/9n2Mq1rbkBOHMzBt3yWQQA3DIlXefjTuwCdHSMDBXCLUzCdWOm3LwVDNzpe6Oxy+/fIulQaD1l3u+zmqR6Dr99+T64OGDp3KpnOFc49uYJ8VKja6AzYiXMdZ/VjPep1jnLrFa90VzhLdU9fvulmZcyugBntfQAklN2vLQyllbirFvTkqEaWCtBu1LAgBAvNAn1gEroCnzfHc8Qe+QxDjL3ZzqcwDcCjkd+O4o0JpQQVb1fAnGPQqKJZdjw71ZcurH7yZ/tg94FJNvZVJUog7LhvY9nq+Fuxba/HIUU6p09ZiuFLcr6c7a0dkjZnKWzQD0vcPy33Hj6588gSdccQG2okM03nk6FurAV592Mqev6utzmMZTerlwVKrxsPyRjmOk/gH8S2zQ2lDJSFubgXNShMe7ZVI/jL8FNSSgrzEwcy6YKcY/hgVJJAXlYPbuuHMfYIomaPm6cFA2nGHflRySbVOYHgNbctmyyJ8SGcTt6Cz5LS+bpgn2napl6wiK5Z4HGfbq+kg1mACDdooBYKKHx0uTdIOxi0hiHIza1nIVFupiohN0rL4+rY+arWddJuKP9mJdT2UCWwnoHTZnVnXtlrMtpAEzJaeG4ez3fVlxs07mC1/N6VJX/AA0CD5pQCf9KAAAAAElFTkSuQmCC',
    cmd: dpCmd('Install', 'orion'),
    installCmd: dpCmd('Install', 'orion'),
    uninstallCmd: dpCmd('Uninstall', 'orion'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-kraken',
    name: 'Discord Kraken',
    desc: { th: 'ตัวจัดการเบื้องหลังหรือไฟล์ขนาดใหญ่', en: 'Background jobs and large files.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADa0lEQVR42rVXS2/TQBAep3m0TULNjccFDiD1RP4B4RcQzkgFIZCoKkSLakErVWmpVDVxoEEC8TMIv6D5CckNCSTgQOEWhyZtkz7MjHf9XrvOg5E2dryz883Oa2clGIQU5S7+5nHkcMj8SdTAofFnHVT1c1SRUgRQGXR9BySpwEGjkIZrarhmCZXRhldAUYr4u2gBS8iu6+dsycVD4FVUYmMwBWjXALsOE49K5Jo7ImtIAvAcB5dhvKRxJRrBCrCdf/8P4E4lrjstEfMw7Lr8PS6yZZmuBb8Cy8vrLp8HBVvY92hrchzL4YLzTE8Czs7YThIJgJMT9j/G9af3iQk2jo8ZP80FW9FyRZx/qAaCn54CJJMA2Szoq6tM660tgIMDGwABW3P3Qb45y+Y3N9l8v8+U8pPMMR+aFmgJFeA70Uul4VyvKBASTxpa4KKE4FThPgmLDO6+o7yA9KWrQynQ/fMLMupbvxVsrHu4PT0vDC76j6YfFpzIWEvuE8lmz3wMtckFBV3r0dzIGWjIoCAVZQhiUxjPBC2Wb8z6Hff1S6jJo8hw0Ew8sN5PTvoVXlkB6PWM9/7rDUhksravy2+sdTpliVcWZYSfcrHAvBcoYIBTQGEQJcuq9Tnz/iPLe5o7PPSvi8cDTUAKNIUKiPPXrnhUkEyid9PPMcGeUik276dmjFclH4BZdFwBNf+EpdD0NOhra/aSYpFZDOdaTx8PdDjFEayBC29H4aaA0lVVbBiv36MQYlMa1l3Vip5oxvY3d7T3O/sYbHsRis+ewRtyIjqx6mYp1lzpSG5Aps7Sc0hfZoWov/8XUtslFs1k7qkp93lB34+OjMLTe/USktkLTKHfmCE77yyZDmpjKZbN8KzheOAtlRkVUyudhs7CPFa1K9B9tgDpcoVFuucwMt4x0IiHwMkSmQ+YHd2ulTkeqnmP4x++omRWL/NEdB7LQRliHsPOk9DP38ZxjY5jljPUIul6Veg3GiSIlAgDN/mJh3jNXYv4CYu3Zd6ekBrGW5Fb8EFaMltWE8FzQT1hnptnfOBuWT85BogVYGaxlRgvEXjBezcIu5jULXeMTk1jY5EuJk6i7lWSFq3sGPxq1jYCrlJZH+1yyhrIQljvIEizmnGvHOly6lemYLRwrIuSHS5q8htxwyjtqlqLKvMfODxtN8XXRHYAAAAASUVORK5CYII=',
    cmd: dpCmd('Install', 'kraken'),
    installCmd: dpCmd('Install', 'kraken'),
    uninstallCmd: dpCmd('Uninstall', 'kraken'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-genesis',
    name: 'Discord Genesis',
    desc: { th: 'ตัวเริ่มต้น บิลด์ทดลองโครงสร้างใหม่', en: 'A fresh experimental build.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADsElEQVR42q0XW07bQHB2CaFtEmzUiofIR/vRj36RG5SeoBylPUHLCZqjpCeAI5AfVKmVKBIUyEdjgyMgELszu2Njr3eDE2ppEnt3dt4zOyNglmcAH/F3GxLo4L8PQv0Dfh/gb4Df9L8Pq/C9KklRgakPMXxDzB0EH5mVT5trCQqTQA8kfEZhgvkFGMAXJPRJaUuPNJi5KMbZF1mli0LszibAQGm6h2+dElYVC5RxD3D9g80a0sK8gwePFHORmfRxzcFgnPBZLZCmOWCFnBbQmh8pX4PTv1ViwGURcsmbvCWkIfle5m8xo9bTrPEgROpaiwvO4WtmduBAEg7Tmprl3ZRMCcrUHZpXbik1vc7tsgknCPcICwjPEW54bYFx6H0RoY5wzQwXGOzuyVwhWbOulTk9Y2baxq2NBBIfEdbxe4Wd5ev3YXCo9ggHNvnM2OkOn3ny5wUMrQKQJjVcejVfMIgLoelJhxXWYEWi+XWFkzmE1L9o9uj+ZO74i5IT7TqTrlTvPvGuoZbb1nQi7VsADW9zbgEa63g25LiQ1oDeltmFYm6i5MPB4ZOzUNG4d6Q08ia5PFeR9t++Ky0HP384mY3OT0triob7xvEE+qEsG5m/gUI3i1siQEpXnBwrl7DYbGWMm+O23sCMSFrGuQjPjayF37bEAjQt65ec63iqXl/OlpvLbV0HlhD+Ws49c1dViRv9bDOtZPEUp8YM9dzaCy5Uca445Z8aF6t8pdTvfany0QzAmP7KIg9vD7U/Xxb31bun42Z4PVPgBjXVTgl4XwWbAipx2DJZxnXyyvpMF9WBRCfsZ0VCcFSgycJfxWgfR1cYbH8epUk4hGuNNmEA8k5LcaDSUeRiAA9EkxNobOhCNL66hCXh6Wj2OLDyD11Qoc6e2ySEeksH6egMM6TW1jEgC6U4xFLsp1nQK0mLQjTv2iBuhNKKCI6iU33B0M1BKX/GcMpruEc4ChfP0FmikTEvPj3zOv5dsEI+K+44LScMwtERJblrOOIrWhj4qfYCXj9cx6uqje6W2ijJQCl3C0Uzmg1JGj8Txq3nzpdbs27alhWL5IUaLLYygrGlu5m1J8y383q9j77v2CuhwJtRh5LZy83/FAU6Zh6OUryqWiUavUJr7zcP84dYOlbTlTEbTBtM9pU7/s9g0leKVRpMUkusqWFiV7nEHDRcQVgeZEJFg2g5ZsRqw6nOEGrdvIpBGKo8FzhXPmk4LQuzwy1cOp5vsQB9danRvSLVeN6rSvMfRSNjbX1BwR4AAAAASUVORK5CYII=',
    cmd: dpCmd('Install', 'genesis'),
    installCmd: dpCmd('Install', 'genesis'),
    uninstallCmd: dpCmd('Uninstall', 'genesis'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-cerberus',
    name: 'Discord Cerberus',
    desc: { th: 'ตัวเฝ้าระวังและป้องกัน เน้นความปลอดภัยหรือบัญชีแอดมิน', en: 'Guardian build with a security focus.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADM0lEQVR42rVXzW7TQBBeOz8tNCWuuIDIAQ4cONVvQHgC8gyIAxyQqCASIFUFDvw0lZoDD5I+QfMIySVCAgmQWuACcdpU0ECzzOyO7XW86zhOGGljxzs73+z87azFZqE6uw2/VRguDIeeSB0YHj3brMH20oq0UoA6jLNd4KwRaBryYE0L1myAMl52BepsC34fBsDIzVNsiSuKMNYEJV7MpkBdAO4rJp6X0DW3dNawNOAugTtsseSREh2zAnLnn/4DuKrENdUS9gTDfsTfi6JQlu9aFlfgMXse8bkp2JK+p1vjEpai2zTTo4AxcRdg/KX/vvr4nqPxh/jtRCsGrvBFNI3gZzDyMC6C3B3O+GuQvgb/z8FYpgHv/bs9MYc8QlKe1urJIczAAn2tArQT/pZnc33dSkp2DyywZgO4rHA6JjDtcOMgc+wNHx1I9+iD0kFsG3ZZ1QYX/i8ytnLpSmYFxNqiQbZ8Vm3QxjUFXf9Ob+4MFDLGhgwBbAzCsjFSrt+IO+7DeyPYyffDVDIUKueN9X5Zo/BTcN6pfB+9PGKF0moAXNquBOv4Kx6XNdKiuLYx7zUKCPCcDKLi9oXgc+ldReY9zv3SrMubTYDLuloFclMqXkH5VmChn3VbWmL6bABsm6pSDIA/i0dN/35PptB5mN8M5/kWlxaDuf69mQLXywNYBxbeTMONAcUb+qIU83saAmxMw3akWlnSjIOP0WgfDY8h2L5OlYk8yJvY+oRYbb8Ue5F05JIJq+DKZVmIRsdHbOlNWUYz1f/IeYHff8vidfpkwIqrMkhPvkGG7FYCmQoNoBQ7fsi0dH1dqVFh1qYldoUCTx4cSjCM9B8wftLw6BvMIY/ghTW4FmVowANM9Tj+HCtKXNlhceJYNmWIfwyPlEyK8w9gXA2P44Zoo5tav1kk6GwKuM8/Jt6csj6uaNNvyyZ7QmwY11O34LO0ZKGsLoC7pp6wSuZZHHhU1hfCYHoFpFlCJRZLCF6bvBskXUzagTvmp67YWKqLiUrYvVrialbOeDUbiIDbCbvgbJdT2UDWknoHTZq1xL1yrstpXJmaaOGs4Hq+rpjYo3MFr+ettDL/AW2LD5po5EVBAAAAAElFTkSuQmCC',
    cmd: dpCmd('Install', 'cerberus'),
    installCmd: dpCmd('Install', 'cerberus'),
    uninstallCmd: dpCmd('Uninstall', 'cerberus'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-helios',
    name: 'Discord Helios',
    desc: { th: 'ตัวสว่าง เน้นโหมดสว่าง คมชัด และอ่านง่าย', en: 'Bright, crisp and easy to read.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAD7UlEQVR42q1XXVIaQRDuGRF/AFmihSa+JA9JlU9yg5ATxBskRzAnSDxBPAo5gRxB3lKVVCVW5Ud4EBBQ+Z10T+8su7OzCmu6athldqb76/8ZActQq/UWf6ugVAWfHghR0fNKneNvB//Tsw7l8pdFWYoFhHowm31G5kc4PBQW2u1vt+eU6uCogZQfEEwnPYBW6yMyOtbaEkkZFebkiCxnM/OPrHKKIE6WA0BaK3WGb5WIpi5tk+ai8+c4/8ZlDekQXsGNP7RwYsYmfVjzMJn1Zj/xIp7E+14LsOY/tK+TNF4sBpIsQi55EbaEtJCfBf62GaUlYwkm41qHCy4vPwVmJ6JAEsJtWluzsJts0OGgNO5gWSEXGNNzbsdNOJ0CTCYAKysAGxsAd3c8R/+J6H11FSCbBbi9ZYH0jYbbPYErMr5mp07hRKMRQD4PUCyCCqO+ueG09K3V/nUB3qsD5OLx924XoN9nYLY7lPJ8me/ZAs1m2wmANMlkQO3spHK/aDaZn5RuK+zuliSanyucWTRPHW32/mSYOv76asKus/mSLJKJsjOoZdWZTqR9oQA5NH1ayu3tsysoLqR0BXRVBg3F/ojI260/j85CzYOs4EpplE2wikk13Xt5EJvufPuaKGxw+Ts2p3mIxJZTFOiHODQyfy4HiqI/jKmDBazX4+QoebCaLwSC86MpLyqVQBUK0X2UDYNB3A3OXmAAWMI1XV9zriOjbHYtmM5vlTjd1nDu6iq+b309sapK/NAIPppKNm+nbnA0CIihzU32sylANmEq62IVrpT83pA6H+0AREYuvO3hgP25vR35rt8pW/Bb+7a3TIxiJaTjlBCvF1lNAZXUntTWFgCNvb1lGtW5RH/WgyJBgwIFTdb9Ho32Ub+HwfZwWtIaWht3toSIHJZVN6W4o9PRlEnyJW7oT8eQe7rPAHrXsCYkRzOZmwIrTNSgqOhg9gzVDLKFLQb0FzMkk+UYMCA4DrpYir2Mv72G410ELYLIj6eacb9zhVXtmdYuR3PtdgAyCEx6x0AcqClk/bV57wkArRdTVwrW7Hb8M2KFcFaMx5yWpAUNU1jsEk5P04ZNJwz3gLD2Qjyndsyw6IjE7THKmFDToJQbDqNmtA8kJn5oDa3160Wkyc2D79Qcy6I1stmki8VhwNCuB2nOhOHjPM830PcVdyUUoqrNEz/LpacooAtfRkIpJrPQAqW6zrNfGuHzWLrQtyvrbnDfxaSu3fF/LiYNrdhCFxNjCfKTUifaJfZFIykI4xeZruZBvBLuiItdTjlD6OhWXDAIuzrPhTh+3OU0DubIP8KZ6/mhD6Chmxr1FSrt5XJtUZ7/AOL9D1FXIjDdAAAAAElFTkSuQmCC',
    cmd: dpCmd('Install', 'helios'),
    installCmd: dpCmd('Install', 'helios'),
    uninstallCmd: dpCmd('Uninstall', 'helios'),
    noDetect: true,
    installed: false
  },
  {
    id: 'discord-chronos',
    name: 'Discord Chronos',
    desc: { th: 'ตัวควบคุมเวลา เน้นการตั้งเวลาแจ้งเตือน บอท หรือรันอัตโนมัติ', en: 'Timers, reminders and automation.' },
    iconUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAADX0lEQVR42rVXy3ISQRS9M5L4QJJxJ7jRhVZlJX8gfoG4tkpd6MJyIVpQMVFCMFUoBVFc+RniF4RPgJ2iVeoi4E4Ixgc+xnsm3WNn6JkMD++tqZ6Z7r7n9n11t0FjUI5yl7hJ8ZPkxxItqMlPT7SNClVehZVphAC1bLKfGWSkBWgY6vGcOs+5y8r0JlaAwQvcZCQwCyQWfMCK9o0BeI2VKI6lAFbNzZZi4mkJrrmos4ahAU8KcItmSz2hRNNXAbHy9/8BXFXijGoJ0zNgS/X3rEiRJV1LIwpkKbuu+twv2IL+h5yTFFj/XHCQ6SHgDzNWMsf8ixnfptAf74cE/2TGePQFWNF1RUT8qPmB/2aeZ44xr9qrzr+SUaKvzBIAgNk3V8g6t+R8bxgbTv+QGUppyBKY16UFPusUkCsp2+WJfJ8zchQQTz22wAkekkOFe6krMlj9o+49ip48NZECu5+2aS3+dMQKCtZlk19SuuDCN0w/KTgIcyFDJ1u0KZO1SfoF3XL76tQpCBmQpcsQYCOMF/0mW2eXRh339nWgycPIUGgx4lfvjzB7acVYoR/MoPKgSHPHYy5wPr7pzivZpRFZyAgNJU2/vNcpAHAEFIJoI1Zx/z+Ov3CyBX3fmL0UoYivCaBAS6eAT/66FQ8FSRLepZ9NGl3TYWb0a6hliqo0AiCLjkpr7ZvO6o8x5+28+79gFxyLoS/fvjHW5hRhsCZPvBBmNAKqYle0fV6/hyFgIw0barVCCzP23+2P9uGXAQdbJ0Tx6ThjA3ZEFashS3FPTUe4AIMKnTsUje8VouFgh4oLZSeaYe6jzGrFxP/vzCg8hZ1lmo8t7CnU3aZi4rkrU6E+l2JLhmedn2veUplPbFKU+X73Fle1BD3o3qaH8aoT6d7NCO8INIwBOCzxhLNjl1lmjofq3u34g7coyeold0R1W/bLELkNqzuhZnyfn9PYjp2cwQtPrun8BoYgKBEELsdjDMbKVevGA0sey7xnQhwYz4c9go9zJFNktRg86XcmTAnzzAzcI+ujwCCtAsIsrhIzJoCnvXeDoItJQ7pjBoRynwp1MVEJp1f2X0ZmxwRXsz4CrkrV9akup+IAmQ46O2jSDHmemepyqlEmjWOUOEVZiota4kaMfQXX83pYoX8BmoZtN8237SIAAAAASUVORK5CYII=',
    cmd: dpCmd('Install', 'chronos'),
    installCmd: dpCmd('Install', 'chronos'),
    uninstallCmd: dpCmd('Uninstall', 'chronos'),
    noDetect: true,
    installed: false
  },
];
catalogData.unshift({
  id: 'discord',
  name: { th: 'ดิสคอร์ด', en: 'Discord' },
  icon: 'discord',
  subCategories: [{
    id: 'variants',
    name: { th: 'ทั้ง 12 ชุด', en: 'All 12 variants' },
    items: DISCORD_ITEMS
  }]
});