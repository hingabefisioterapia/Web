"""Arreglos automáticos antes de revisar (los ejecuta GitHub en cada publicación):
1) Añade al sitemap.xml toda página indexable (con canonical y sin noindex) que falte.
2) Regenera el índice del buscador (tools/indice-buscador.py).
Después, tools/revisar-web.py comprueba el resto.
"""
import re, subprocess, sys, datetime
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
sm_p = ROOT / 'sitemap.xml'; sm = sm_p.read_text(encoding='utf-8')
hoy = datetime.date.today().isoformat(); added = []
for p in sorted(ROOT.glob('*.html')):
    h = p.read_text(encoding='utf-8')
    if re.search(r'<meta name="robots" content="[^"]*noindex', h): continue
    m = re.search(r'<link rel="canonical" href="([^"]+)"', h)
    if not m or f'<loc>{m.group(1)}</loc>' in sm: continue
    sm = sm.replace('</urlset>', f'  <url><loc>{m.group(1)}</loc><lastmod>{hoy}</lastmod></url>\n</urlset>'); added.append(m.group(1))
if added: sm_p.write_text(sm, encoding='utf-8')
print('sitemap: añadidas', added or 'ninguna')
subprocess.run([sys.executable, str(ROOT / 'tools' / 'indice-buscador.py')], check=True)
