import os

p = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'generate_launcher.py')
lines = open(p, encoding='utf-8').read().splitlines(True)
out = []
inserted = False
for line in lines:
    if line.startswith('html_file = r"'):
        out.append('html_file = os.path.join(os.path.dirname(os.path.abspath(__file__)), "index.html")\n')
    elif line.startswith('out_launcher = r"'):
        if not inserted:
            out.append('ps1_content = ps1_content.replace("# All-in-One Utility Launcher", "# Lumen - Windows Utility Launcher").replace("All-in-One Launcher", "Lumen - Windows Studio").replace("clean_utility_launcher_gui.html", "lumen.html")\n\n')
            inserted = True
        out.append('out_launcher = os.path.join(os.path.dirname(os.path.abspath(__file__)), "launcher.ps1")\n')
    elif line.startswith('out_run = r"'):
        out.append('out_run = os.path.join(os.path.dirname(os.path.abspath(__file__)), "run.ps1")\n')
    else:
        out.append(line)
open(p, 'w', encoding='utf-8', newline='\n').write(''.join(out))
print('patched')
