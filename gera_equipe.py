"""Gera equipe/index.html (só obra, sem listas pessoais) a partir do index.html. Rodar a cada versão."""
import json, os
s = open('index.html', encoding='utf-8').read()
for a, b in [("const EQUIPE = false;", "const EQUIPE = true;"), ('web-app-title" content="Carreira"', 'web-app-title" content="Obras GPA"'), ('<title>Carreira</title>', '<title>Obras GPA</title>')]:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
os.makedirs('equipe', exist_ok=True)
open('equipe/index.html', 'w', encoding='utf-8').write(s)
m = json.load(open('manifest.webmanifest', encoding='utf-8')); m['name'] = m['short_name'] = 'Obras GPA'
for i in m['icons']: i['src'] = '../' + i['src']
json.dump(m, open('equipe/manifest.webmanifest', 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
