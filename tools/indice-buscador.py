"""Genera el índice automático del buscador a partir de TODAS las páginas publicadas.

Uso (desde la raíz del repo):  python3 tools/indice-buscador.py
Recorre las páginas del sitemap (y las de PAGINAS_EXTRA), saca de cada una su título,
sus secciones (encabezados h2/h3 y desplegables) y las palabras de su texto, y escribe el
resultado en hg-buscador.js entre /*AUTO*/ y /*FIN AUTO*/.
Las entradas hechas a mano (IDX) siguen mandando; las automáticas pesan menos y sirven
para que cualquier cosa publicada se pueda encontrar. Vuelve a ejecutarlo al publicar una
página nueva o al cambiar una landing.
"""
import json, re, sys, unicodedata
from pathlib import Path
from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parent.parent
JS = ROOT / 'hg-buscador.js'
# Páginas que no están en el sitemap (noindex) pero sí deben salir en el buscador.
# /apertura y /2x1 van ocultas a propósito: solo se añaden cuando Marcos lo diga.
PAGINAS_EXTRA = ['por-donde-empiezo.html', 'condiciones.html']
EXCLUIR = {'apertura.html', '2x1.html', 'aviso-legal.html', 'privacidad.html', 'cookies.html'}

STOP = set('''de del la las el los lo un una unos unas y e o u a al en con por para se me mi mis te tu tus su sus es son
le les hay si mas muy ya yo os nos eso esto este esta estos estas ese esa que como cuando donde porque pero sin sobre
entre hasta desde tras ante bajo cada todo toda todos todas otro otra otros otras mismo misma tambien solo aqui ahi asi
puede pueden puedes tienes tiene tener hacer hace haces vas va van vamos ser estar fue sido era eres esta estan estas
nuestro nuestra nuestros nuestras vuestro tuyo suyo cual cuales quien hola cuidate mucho muchos poco menos ni no o
ver mas antes despues dia dias vez veces hingabe agustin guadalix san'''.split())

def norm(s):
    s = unicodedata.normalize('NFD', (s or '').lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', ' ', s).strip()

def clean(s):
    return re.sub(r'\s+', ' ', s or '').strip()

def words(text, n):
    out, seen = [], set()
    for w in norm(text).split():
        if len(w) < 4 or w in STOP or w.isdigit() or w in seen:
            continue
        seen.add(w); out.append(w)
        if len(out) >= n:
            break
    return out

def paginas():
    sm = (ROOT / 'sitemap.xml').read_text(encoding='utf-8')
    locs = re.findall(r'<loc>https://www\.hingabefisioterapia\.com/([^<]*)</loc>', sm)
    files = ['index.html' if l == '' else (l if l.endswith('.html') else l + '.html') for l in locs]
    files += PAGINAS_EXTRA
    seen, out = set(), []
    for f in files:
        if f in seen or f in EXCLUIR or not (ROOT / f).exists():
            continue
        seen.add(f); out.append(f)
    return out

def clave(f, html):
    m = re.search(r'window\.HG_PAGE="([^"]+)"', html)
    return m.group(1) if m else re.sub(r'\.html$', '', f)

def main():
    js = JS.read_text(encoding='utf-8')
    pages = json.loads(re.search(r'var PAGES = (\{.*?\});', js).group(1))
    # destinos que ya tienen entrada hecha a mano: no se duplican
    manual = set(re.findall(r'\["([a-z0-9-]+)","([^"]*)","', js.split('/*AUTO*/')[0]))
    auto_pages, auto = {}, []
    for f in paginas():
        html = (ROOT / f).read_text(encoding='utf-8')
        soup = BeautifulSoup(html, 'html.parser')
        key = clave(f, html)
        h1 = soup.find('h1')
        titulo = clean(soup.title.string if soup.title else '').split('|')[0].strip()
        nombre = pages.get(key, [None, None])[1] or titulo or f
        if key not in pages:
            auto_pages[key] = ['/' if f == 'index.html' else f, nombre]
        for s in soup(['script', 'style', 'noscript', 'svg', 'header', 'footer', 'nav']):
            s.decompose()
        main_el = soup.find('main') or soup.body or soup
        desc = soup.find('meta', attrs={'name': 'description'})
        # entrada de la página completa
        h1t = clean(h1.get_text(' ')) if h1 else ''
        auto.append({'t': (titulo or h1t or nombre)[:90], 'd': clean(desc['content'] if desc else '')[:150],
                     'g': [[key, '', nombre]],
                     'k': [nombre, clean(h1.get_text(' ')) if h1 else ''] + words(main_el.get_text(' '), 60)})
        # una entrada por sección / desplegable con ancla
        for el in main_el.find_all(['section', 'details', 'article', 'li', 'div'], id=True):
            hid = el.get('id')
            if hid in ('sbox', 's-res', 'mnav') or hid.startswith('s-'):
                continue
            if (key, hid) in manual:
                continue
            h = el.find(['summary', 'h2', 'h3', 'h4'])
            if not h:
                continue
            if h.name == 'summary':
                h = h.find(['h2', 'h3', 'h4', 'b', 'strong']) or h
            t = re.sub(r'\s*(Ver más|Cerrar|\+)\s*', ' ', clean(h.get_text(' '))).strip()[:90]
            if not t:
                continue
            p = el.find('p')
            auto.append({'t': t, 'd': clean(p.get_text(' ') if p else '')[:150],
                         'g': [[key, hid, nombre]],
                         'k': [t] + words(el.get_text(' '), 30)})
    block = '/*AUTO*/ var AUTO_PAGES = %s; var AUTO = %s; /*FIN AUTO*/' % (
        json.dumps(auto_pages, ensure_ascii=False), json.dumps(auto, ensure_ascii=False))
    if '/*AUTO*/' in js:
        js = re.sub(r'/\*AUTO\*/.*?/\*FIN AUTO\*/', lambda m: block, js, flags=re.S)
    else:
        sys.exit('Falta el marcador /*AUTO*/ en hg-buscador.js')
    JS.write_text(js, encoding='utf-8')
    print(len(auto), 'entradas automáticas de', len(paginas()), 'páginas;', 'páginas nuevas:', list(auto_pages))

if __name__ == '__main__':
    main()
