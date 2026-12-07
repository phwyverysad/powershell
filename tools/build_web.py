import os, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
catalog = open(os.path.join(root, 'src', 'catalogData.js'), encoding='utf-8').read()
tpl = open(os.path.join(root, 'src', 'app.template.html'), encoding='utf-8').read()
discord = open(os.path.join(root, 'src', 'discord-catalog.js'), encoding='utf-8').read()
cursors = open(os.path.join(root, 'src', 'cursors.css'), encoding='utf-8').read()
import base64
icon_path = os.path.join(root, 'assets', 'icons', 'app-icon.png')
icon_uri = 'data:image/png;base64,' + base64.b64encode(open(icon_path, 'rb').read()).decode('ascii')

if '</script' in catalog.lower():
    catalog = catalog.replace('</script', '<\\/script')

tailwind = open(os.path.join(root, 'src', 'tailwind.generated.css'), encoding='utf-8').read()
out = tpl.replace('/*__TAILWIND__*/', tailwind)
out = out.replace('/*__CATALOG__*/', catalog).replace('/*__DISCORD__*/', discord).replace('/*__CURSORS__*/', cursors).replace('/*__APP_ICON__*/', icon_uri)
dest = os.path.join(root, 'index.html')
open(dest, 'w', encoding='utf-8', newline='\n').write(out)
print('built', dest, len(out.encode('utf-8')), 'bytes')
