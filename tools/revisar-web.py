"""Revisión automática de la web de Hingabe: obligaciones legales y cosas prácticas.

Uso: python3 tools/revisar-web.py      (sale con código 1 si hay ERRORES; los AVISOS no bloquean)
Lo ejecuta GitHub en cada publicación (.github/workflows/revision-web.yml) y cualquier chat
antes de subir cambios. Si añades una comprobación, añádela aquí para que valga para siempre.
"""
import json, re, sys, subprocess
from pathlib import Path
from urllib.parse import urlparse, unquote
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://www.hingabefisioterapia.com/'
OCULTAS = {'apertura.html', '2x1.html'}           # landings ocultas a propósito (noindex, sin enlaces)
LEGALES = {'aviso-legal.html', 'privacidad.html', 'cookies.html', 'condiciones.html'}
errores, avisos = [], []
def E(f, m): errores.append(f'{f}: {m}')
def A(f, m): avisos.append(f'{f}: {m}')

pages = sorted(p.name for p in ROOT.glob('*.html')) + ['app/index.html']
sm = (ROOT / 'sitemap.xml').read_text(encoding='utf-8')
sm_locs = set(re.findall(r'<loc>([^<]+)</loc>', sm))
ids_cache = {}
def ids(f):
    if f not in ids_cache:
        p = ROOT / f
        ids_cache[f] = set(re.findall(r'\bid="([^"]+)"', p.read_text(encoding='utf-8'))) if p.exists() else None
    return ids_cache[f]

for f in pages:
    html = (ROOT / f).read_text(encoding='utf-8')
    s = BeautifulSoup(html, 'html.parser')
    noindex = bool(s.find('meta', attrs={'name': 'robots', 'content': re.compile('noindex')}))
    app = f.startswith('app/')
    # básicos
    if not s.html or s.html.get('lang') != 'es': E(f, 'falta lang="es"')
    if not s.find('meta', attrs={'name': 'viewport'}): E(f, 'falta meta viewport (móvil)')
    t = s.title.string.strip() if s.title and s.title.string else ''
    if not t: E(f, 'falta <title>')
    elif len(t) > 65 and not noindex: A(f, f'título largo ({len(t)} car.), Google lo corta a ~60')
    d = s.find('meta', attrs={'name': 'description'})
    if not noindex and not (d and d.get('content')): E(f, 'falta meta description')
    if not s.find('link', rel=lambda r: r and 'icon' in r): E(f, 'falta favicon')
    if not noindex and not app:
        og = s.find('meta', attrs={'property': 'og:image'})
        if not og: E(f, 'falta imagen al compartir (og:image)')
        elif og['content'].startswith(SITE) and not (ROOT / og['content'][len(SITE):]).exists(): E(f, 'og:image no existe')
        c = s.find('link', rel='canonical')
        if not c: E(f, 'falta canonical')
        elif c['href'] not in sm_locs: E(f, f'indexable pero NO está en sitemap.xml ({c["href"]})')
        if 'hg-estilo.css' not in html and f not in OCULTAS: A(f, 'no carga hg-estilo.css (estética común)')
    if noindex:
        for loc in sm_locs:
            if loc.rstrip('/').endswith(f.replace('.html', '')) and f != 'index.html': E(f, 'es noindex pero está en el sitemap')
    # medición y cookies
    if f in OCULTAS:
        if 'cloud.umami.is' not in html: E(f, 'sin Umami')
        if 'G-8MNS6BZWEE' not in html: E(f, 'sin Google Analytics')
        if 'hg-consent' not in html: E(f, 'sin aviso de cookies')
    elif app:
        if 'cloud.umami.is' not in html: A(f, 'la mini app no mide visitas (Umami)')
    else:
        if 'hg-ga.js' not in html: E(f, 'no carga hg-ga.js: sin aviso de cookies, Analytics ni Umami')
        if not re.search(r'window\.HG_PAGE="[^"]+"', html): A(f, 'sin HG_PAGE (el buscador no sabe en qué página está)')
    # legal: enlaces en el pie
    if not app and f not in LEGALES:
        for leg in ('aviso-legal.html', 'privacidad.html', 'cookies.html'):
            if leg not in html: E(f, f'el pie no enlaza a {leg}')
        if 'CS14561' not in html: A(f, 'no muestra el n.º de registro sanitario CS14561')
    # imágenes
    for img in s.find_all('img'):
        src = img.get('src', '')
        if img.get('alt') is None: E(f, f'imagen sin texto alternativo: {src}')
        if src and not src.startswith(('http', 'data:')):
            p = ROOT / unquote(src.lstrip('/')) if src.startswith('/') else (ROOT / f).parent / unquote(src)
            if not p.exists(): E(f, f'imagen que no existe: {src}')
            elif p.stat().st_size > 350_000: A(f, f'imagen pesada ({p.stat().st_size//1024} KB): {src}')
            elif p.suffix.lower() in ('.png', '.jpg', '.jpeg') and p.stat().st_size > 120_000: A(f, f'imagen sin comprimir a webp: {src}')
            if not img.get('width') and not img.get('style'): A(f, f'imagen sin tamaño (la página salta al cargar): {src}')
    # enlaces
    for a in s.find_all('a', href=True):
        h = a['href'].strip()
        if h.startswith('http://'): E(f, f'enlace sin HTTPS: {h}')
        if a.get('target') == '_blank' and 'noopener' not in (a.get('rel') or []): A(f, f'enlace a pestaña nueva sin rel=noopener: {h[:60]}')
        if h.startswith(('mailto:', 'tel:', 'javascript:', 'data:')) or (h.startswith('http') and not h.startswith(SITE)): continue
        path = h[len(SITE):] if h.startswith(SITE) else h
        path, _, frag = path.partition('#'); path = path.split('?')[0]
        if not path: target = f if not h.startswith(SITE) else 'index.html'
        elif path.startswith('/'): target = path.lstrip('/') or 'index.html'
        else: target = str(Path(f).parent / path) if '/' in f else path
        if target.endswith('/'): target += 'index.html'
        if not target.endswith(('.html', '.xml', '.pdf', '.jpg', '.png', '.webp', '.js', '.css', '.webmanifest')) and (ROOT / (target + '.html')).exists(): target += '.html'
        if not (ROOT / target).exists(): E(f, f'enlace roto: {h}'); continue
        if frag and target.endswith('.html') and ids(target) is not None and frag not in ids(target) and frag not in ('', 'top', 'inicio'):
            A(f, f'enlace a una sección que no existe: {h}')
        if Path(target).name in OCULTAS and f not in OCULTAS: E(f, f'enlaza a una landing oculta: {h}')
    # formularios
    for form in s.find_all('form'):
        if form.find('input', attrs={'type': 'email'}) or form.find('textarea'):
            if not (form.find(attrs={'name': re.compile('honeypot|_gotcha|website')}) or 'captcha' in str(form).lower()):
                A(f, 'formulario sin antispam')
    # secretos en el código público
    for m in re.finditer(r'(AIza[0-9A-Za-z_\-]{35}|sk_live_[0-9a-zA-Z]{20,}|ghp_[0-9A-Za-z]{36}|-----BEGIN [A-Z ]*PRIVATE KEY)', html):
        E(f, f'posible clave secreta en el código: {m.group(0)[:12]}…')
    # contraste básico: dorado sobre crema prohibido en texto
    if re.search(r'color:\s*#C8A77F[^}]*background:\s*#EDE8D8', html, re.I): A(f, 'texto dorado sobre crema (poco contraste)')

# sitemap: todo lo del sitemap existe y responde
for loc in sm_locs:
    p = loc[len(SITE):] or 'index.html'
    if not (ROOT / p).exists() and not (ROOT / (p + '.html')).exists(): E('sitemap.xml', f'URL que no existe: {loc}')
if 'Sitemap:' not in (ROOT / 'robots.txt').read_text(): E('robots.txt', 'no indica el sitemap')
if not (ROOT / '404.html').exists(): A('404.html', 'no hay página 404 propia')
# buscador al día
before = (ROOT / 'hg-buscador.js').read_text(encoding='utf-8')
subprocess.run([sys.executable, str(ROOT / 'tools' / 'indice-buscador.py')], capture_output=True)
after = (ROOT / 'hg-buscador.js').read_text(encoding='utf-8')
if before != after:
    A('hg-buscador.js', 'el índice del buscador no estaba al día (regenerado ahora: súbelo)')

print(f'ERRORES ({len(errores)}):'); [print('  ✗', x) for x in errores]
print(f'AVISOS ({len(avisos)}):'); [print('  ·', x) for x in avisos]
sys.exit(1 if errores else 0)
