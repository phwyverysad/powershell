import re, os, sys

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
html = open(os.path.join(root, 'clean_utility_launcher_gui.html'), encoding='utf-8').read()
key = 'let catalogData = '
start = html.index(key)
i = start + len(key)
depth = 0
instr = None
esc = False
end = None
while i < len(html):
    c = html[i]
    if instr:
        if esc:
            esc = False
        elif c == '\\':
            esc = True
        elif c == instr:
            instr = None
    else:
        if c in ('"', "'", '`'):
            instr = c
        elif c == '[':
            depth += 1
        elif c == ']':
            depth -= 1
            if depth == 0:
                end = i + 1
                break
    i += 1
js = html[start:end]
os.makedirs(os.path.join(root, 'src'), exist_ok=True)
open(os.path.join(root, 'src', 'catalogData.js'), 'w', encoding='utf-8').write(js)
print('length', len(js), 'start', start, 'end', end)
print(js[:200])
print('...')
# top-level ids (8 spaces indentation in this file)
for m in re.finditer(r"\n\s{12}id: '([^']+)',\n\s{12}name: \{ th: '([^']*)'", js):
    print('MAIN', m.group(1), '|', m.group(2))
print('subcats', len(re.findall(r'\n\s{20}id: ', js)))
