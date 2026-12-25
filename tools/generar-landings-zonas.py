# -*- coding: utf-8 -*-
"""Genera las landings por zona a partir de la de pie y tobillo (plantilla aprobada).
Uso (desde la raíz):  python3 tools/generar-landings-zonas.py
Contenido en tools/landings_zonas_datos.py. Después actualiza el menú «Qué tratamos»
y «Otras dolencias» de todas las landings (incluida pie y tobillo).
"""
import json, re, sys, html
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
from landings_zonas_datos import Z, PIE

TPL = ROOT / PIE['slug']
BASE = 'https://www.hingabefisioterapia.com/'
DC = ('fisioterapia-dolor-cronico-san-agustin-del-guadalix.html', 'Dolor crónico')
LP = ('rehabilitacion-lesiones-operaciones-san-agustin-del-guadalix.html', 'Lesiones y operaciones')
RES_SM = '<!--res:PGEgY2xhc3M9ImJ0biBidG4tcmVzIGJ0bi1zbSBqcy1yZXMiIGhyZWY9Imh0dHBzOi8vYXBwLmZpc2lvb3MuaW8vYm9vay9oaW5nYWJlLWZpc2lvdGVyYXBpYSIgdGFyZ2V0PSJfYmxhbmsiIHJlbD0ibm9vcGVuZXIiPlBpZGUgdHUgY2l0YTwvYT4=--><!--/res-->'
SHARE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>'
PIE_WA = quote('Hola, Marcos. Te escribo desde la web: me duele el pie o el tobillo y quiero contarte mi caso.', safe='')


def wa(text):
    return 'https://wa.me/34669992941?text=' + quote(f'Hola, Marcos. Te escribo desde la web: {text} y quiero contarte mi caso.', safe='')


def esc(s):
    return html.escape(s, quote=True)


def sub_once(s, pat, rep, flags=re.S):
    new, n = re.subn(pat, lambda m: rep, s, count=1, flags=flags)
    assert n == 1, f'No encontrado: {pat[:70]}'
    return new


def slugify(q):
    import unicodedata
    q = unicodedata.normalize('NFD', q.lower())
    q = ''.join(c for c in q if unicodedata.category(c) != 'Mn')
    return 'p-' + re.sub(r'[^a-z0-9]+', '-', q).strip('-')[:60]


JUMP = {'rotula':'Delante de la rodilla','tendon-rotuliano':'Tendón rotuliano','ligamento':'Ligamentos','menisco':'Menisco','artrosis-rodilla':'Artrosis','cintilla':'Cintilla iliotibial','protesis-rodilla':'Prótesis y operaciones',
 'artrosis-cadera':'Artrosis','lateral':'Por fuera de la cadera','pinzamiento':'Pinzamiento','ingle':'Ingle y pubalgia','protesis-cadera':'Prótesis y operaciones',
 'lumbalgia':'Lumbalgia','lumbago':'Lumbago','ciatica':'Ciática y hernia','estenosis':'Estenosis','sacroiliaca':'Nalga y pelvis',
 'cervicalgia':'Cuello cargado','rigidez':'Cuello rígido','brazo':'Dolor que baja al brazo','cabeza':'Dolor de cabeza','latigazo':'Latigazo',
 'manguito':'Manguito rotador','congelado':'Hombro congelado','luxacion':'Luxación','operacion-hombro':'Operaciones','deporte-hombro':'Deporte',
 'epicondilitis':'Codo de tenista','epitrocleitis':'Codo de golfista','cubital':'Hormigueo en los dedos','fractura-codo':'Fracturas y operaciones',
 'tunel-carpiano':'Túnel carpiano','de-quervain':'De Quervain','rizartrosis':'Rizartrosis','dedo-resorte':'Dedo en resorte','esguince-muneca':'Esguince','fractura-muneca':'Fracturas y operaciones',
 'piernas-cansadas':'Piernas cansadas','retencion':'Tobillos hinchados','linfedema':'Linfedema','lipedema':'Lipedema','recuperacion-deportiva':'Recuperación deportiva','hinchazon-lesion-operacion':'Tras lesión u operación'}


def card(z, c):
    P = z['slug']
    img = f"img/card-{z['code']}-{c['img']}.webp"
    return f'''        <article class="lcard has-ph" id="{c['id']}" style="--img:url({img})">
          <div class="lc-img"><img src="{img}" alt="{esc(c['alt'])}" width="960" height="720" loading="lazy" decoding="async"></div>
          <div class="lc-body">
            <div class="lc-head"><span class="lc-tag">{c['tag']}</span><h3>{c['h3']}</h3></div>
            <details class="lc-more"><summary aria-label="Ver más sobre {esc(c['h3'])}">Ver más</summary><div class="in"><p class="lc-pain">{c['pain']}</p><h4>Por qué pasa</h4><p>{c['why']}</p><h4>Qué hacemos</h4><p>{c['what']}</p><div class="lc-btns">{RES_SM}<a class="btn btn-wa btn-sm" href="{wa(c['wa'])}" target="_blank" rel="noopener"><svg><use href="#wa"/></svg>Cuéntanos tu caso</a></div><button class="share js-share" type="button" data-url="{P}#{c['id']}" data-title="{esc(c['h3'])}" aria-label="Compartir «{esc(c['h3'])}»">{SHARE}Compartir</button></div></details>
          </div>
        </article>
'''


def otras_items(code):
    """Otras dolencias: el resto de zonas + dolor crónico + lesiones + «¿No encuentras tu dolor?»."""
    allz = [PIE] + Z
    items = []
    for o in allz:
        if o['code'] == code:
            continue
        items.append((o['slug'], o.get('otra_tag', 'Por zona'), o['otra'][0], o['otra'][1]))
    items.append((DC[0], 'Dolor que no se va', 'Dolor crónico', 'Llevas meses o años con dolor y quieres recuperar tu vida.'))
    items.append((LP[0], 'Lesiones y operaciones', 'Rehabilitación', 'Te has lesionado o te han operado y quieres volver a tu vida de antes.'))
    lis = ''.join(f'<li class="cor-c otra-c"><a href="{u}"><span class="cor-i" aria-hidden="true"></span><p class="cor-t">{t}</p><p class="cor-x">{x}</p><p class="otra-d">{d}</p><span class="otra-go">Ver más →</span></a></li>' for u, t, x, d in items)
    mas = '<li class="cor-c otra-c otra-mas"><span class="otra-plus" aria-hidden="true">+</span><p class="cor-x">¿No encuentras tu dolor?</p><p class="otra-d">Pregúntanos y te decimos con sinceridad si podemos ayudarte.</p><a class="btn btn-wa btn-sm" href="https://wa.me/34669992941?text=Hola%2C%20Marcos.%20Te%20escribo%20desde%20la%20web%3A%20no%20encuentro%20mi%20dolor%20en%20la%20lista%20y%20quiero%20preguntarte%20por%20mi%20caso." target="_blank" rel="noopener"><svg><use href="#wa"/></svg>Pregúntanos</a></li>'
    return lis + mas, len(items) + 1


def submenu():
    lis = [f'<li><a href="/{DC[0]}">{DC[1]}</a></li>', f'<li><a href="/{LP[0]}">{LP[1]}</a></li>']
    for o in [PIE] + Z:
        lis.append(f'<li><a href="/{o["slug"]}">{o["nav"]}</a></li>')
    return '<ul class="sub">' + ''.join(lis) + '</ul>'


SUB_RE = r'(<a href="/#zonas">Qué tratamos <span class="caret" aria-hidden="true">▾</span></a>)<ul class="sub">.*?</ul>'


def set_menu_and_otras(s, code):
    s = re.sub(SUB_RE, lambda m: m.group(1) + submenu(), s, count=1, flags=re.S)
    lis, n = otras_items(code)
    s = re.sub(r'(<ul class="cor-track" tabindex="0" aria-label="Otras dolencias que tratamos">).*?(</ul>\s*<div class="cor-bar" hidden><span aria-hidden="true"><i></i></span><em aria-hidden="true">)1 / \d+(</em>)',
               lambda m: m.group(1) + lis + m.group(2) + f'1 / {n}' + m.group(3), s, count=1, flags=re.S)
    return s


MNAV_LES = r'(<li class="m-sub"><a href="/rehabilitacion-lesiones-operaciones-san-agustin-del-guadalix\.html"[^>]*>Lesiones y operaciones</a></li>)'


def set_mnav(t, current=None):
    """Menú móvil (li.m-zonas / li.m-sub, del chat Página web): añade las landings que falten tras «Lesiones y operaciones»."""
    if 'class="m-zonas"' not in t:
        return t
    for o in [PIE] + Z:
        if f'href="/{o["slug"]}"' not in t.split('class="m-zonas"', 1)[1][:6000]:
            t = re.sub(MNAV_LES, lambda m: m.group(1) + f'<li class="m-sub"><a href="/{o["slug"]}">{o["nav"]}</a></li>', t, count=1)
    if current:
        head, tail = t.split('class="m-zonas"', 1)
        blk, rest = tail[:6000], tail[6000:]
        blk = re.sub(r'(<li class="m-sub"><a href="[^"]*") aria-current="page"', r'\1', blk)
        blk = blk.replace(f'<li class="m-sub"><a href="/{current}">', f'<li class="m-sub"><a href="/{current}" aria-current="page">', 1)
        t = head + 'class="m-zonas"' + blk + rest
    return t


def preso_primero(s):
    """Presoterapia: sus precios van primero dentro de #precios."""
    a = s.index('<h3 class="sub-h" id="precios-presoterapia">')
    c = s.index('<div class="preso-call">', a)
    depth, i = 0, c
    for m in re.finditer(r'<div\b|</div>', s[c:]):
        depth += 1 if m.group(0) != '</div>' else -1
        if depth == 0:
            i = c + m.end()
            break
    blk = s[a:i]
    s = s[:a] + s[i:]
    sec = s.index('id="precios"')
    k = s.index('<div class="menu">', sec)
    blk = blk.replace('<h3 class="sub-h" id="precios-presoterapia">', '<h3 class="sub-h" id="precios-presoterapia" style="margin-top:8px">', 1)
    s = s.replace('Desde <b>45 €/sesión</b>', 'Presoterapia desde <b>15 €/sesión</b> y fisioterapia desde <b>45 €/sesión</b>', 1)
    k = s.index('<div class="menu">', sec)
    return s[:k] + blk + '\n      <h3 class="sub-h" style="margin-top:56px">Fisioterapia</h3>\n      ' + s[k:]


def build(z, tpl):
    s = tpl
    code, slug, url = z['code'], z['slug'], BASE + z['slug']
    # ---- head
    s = s.replace(f'{BASE}{PIE["slug"]}', url)
    s = sub_once(s, r'<title>.*?</title>', f'<title>{z["title"]}</title>')
    old_desc = re.search(r'<meta name="description" content="([^"]*)">', s).group(1)
    s = s.replace(old_desc, esc(z['desc']))
    s = s.replace('content="Fisioterapia de pie y tobillo en San Agustín del Guadalix"', f'content="{z["title"]}"')
    s = s.replace('"name": "Fisioterapia de pie y tobillo en San Agustín del Guadalix"', json.dumps(z['title'], ensure_ascii=False).join(['"name": ', '']))
    s = s.replace('"name": "Pie y tobillo"', f'"name": {json.dumps(z["nav"], ensure_ascii=False)}')
    s = s.replace('img/hero-lp-d.webp', f'img/hero-{code}-d.webp').replace('img/hero-lp-m.webp', f'img/hero-{code}-m.webp')
    s = s.replace('hero-pt-', f'hero-{code}-').replace('h-pt', f'h-{code}')
    faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in z['faq']]}
    s = sub_once(s, r'<script type="application/ld\+json">\{"@context": "https://schema.org", "@type": "FAQPage".*?</script>',
                 '<script type="application/ld+json">' + json.dumps(faq_ld, ensure_ascii=False) + '</script>')
    # ---- hero
    s = re.sub(r'(<nav class="crumbs" aria-label="Ruta"><a href="/">Inicio</a><span aria-hidden="true">›</span><span>)Pie y tobillo(</span>)', lambda m: m.group(1) + z['nav'] + m.group(2), s, count=1)
    s = sub_once(s, r'<h1>Fisioterapia de pie y tobillo en San Agustín del Guadalix</h1>', f'<h1>{z["h1"]}</h1>')
    s = sub_once(s, r'<p class="title h-display"><span class="l">.*?</p>',
                 f'<p class="title h-display"><span class="l">{z["l1"]}</span><span class="l">{z["l2"]}</span></p>')
    if z['hsub']:
        s = sub_once(s, r'>Fisioterapeutas con formación avanzada en pie y tobillo\.</p>', f'>{z["hsub"]}</p>')
    else:
        s = sub_once(s, r'\n\s*<p class="h-sub"[^>]*>Fisioterapeutas con formación avanzada en pie y tobillo\.</p>', '')
    s = re.sub(r'(<p class="lead muted">)Fascitis plantar, esguinces.*?(</p>)', lambda m: m.group(1) + z['lead'] + m.group(2), s, count=1, flags=re.S)
    s = s.replace('<p class="support">Tu pie, con un plan.</p>', f'<p class="support">{z["tu"][0].upper() + z["tu"][1:]}, con un plan.</p>')
    # WhatsApp genéricos de la zona
    s = s.replace(PIE_WA, quote(f'Hola, Marcos. Te escribo desde la web: {z["wa"]} y quiero contarte mi caso.', safe=''))
    # ---- ¿Te suena?
    lis = ''.join(f'<li class="cor-c"><span class="cor-i" aria-hidden="true">“</span><p class="cor-t">{t}</p><p class="cor-x">{x}</p></li>' for t, x in z['suena'])
    s = re.sub(r'(<ul class="cor-track" tabindex="0" aria-label="Situaciones que quizá te suenan">).*?(</ul>\s*<div class="cor-bar" hidden><span aria-hidden="true"><i></i></span><em aria-hidden="true">)1 / \d+(</em>)',
               lambda m: m.group(1) + lis + m.group(2) + f'1 / {len(z["suena"])}' + m.group(3), s, count=1, flags=re.S)
    # ---- Qué tratamos
    s = s.replace('Lo que más tratamos en pie y tobillo', z.get('qt_h2') or f'Lo que más tratamos en {z["nav"].lower() if z["code"] != "cv" else "el cuello"}')
    jump = ''.join(f'<a href="#{c["id"]}">{JUMP[c["id"]]}</a>' for c in z['cards'])
    s = sub_once(s, r'<nav class="jump" aria-label="Ir a una tarjeta">.*?</nav>', f'<nav class="jump" aria-label="Ir a una tarjeta">{jump}</nav>')
    cards = ''.join(card(z, c) for c in z['cards'])
    s = re.sub(r'(<div class="lcards">\n).*?(      </div>\n    </div>\n  </section>\n\n  <section class="sand" id="fases">)', lambda m: m.group(1) + cards + m.group(2), s, count=1, flags=re.S)
    assert f'id="{z["cards"][0]["id"]}"' in s
    # ---- Cómo lo tratamos
    ph = ''.join(f'<li><h3>{h}</h3><p>{p}</p></li>' for h, p in [('Te escuchamos y medimos', z['paso1']), ('Calmamos el dolor', z['paso2']), ('Fuerza y movimiento' if code in ('lb', 'cv') else 'Fuerza y control' if code in ('hb', 'co', 'mm') else 'Fuerza y equilibrio', z['paso3']), ('Vuelves a tu actividad', z['paso4'])])
    if z.get('fases'):
        f = z['fases']
        ph = ''.join(f'<li><h3>{h}</h3><p>{p}</p></li>' for h, p in zip(f[1:], [z['paso1'], z['paso2'], z['paso3'], z['paso4']]))
        s = s.replace('<p class="eyebrow">Cómo lo tratamos</p>', f'<p class="eyebrow">{f[0]}</p>', 1)
        s = s.replace('>Del primer paso a volver a tu actividad, con el mismo fisio</h2>', '>Antes, durante y después de cada sesión</h2>', 1)
        s = s.replace('La fisioterapia no sustituye a tu médico o traumatólogo', 'La presoterapia no sustituye a tu médico', 1)
    s = sub_once(s, r'<ol class="phases">.*?</ol>', f'<ol class="phases">{ph}</ol>')
    # ---- CTA
    s = s.replace('Entiende qué le pasa a tu pie en tu primera sesión.', z.get('cta') or f'Entiende qué le pasa a {z["tu"]} en tu primera sesión.')
    # ---- FAQ
    s = s.replace('Preguntas frecuentes sobre fisioterapia de pie y tobillo', z.get('faq_h2') or ('Preguntas frecuentes sobre ' + z['title'][0].lower() + z['title'][1:].replace(' en San Agustín del Guadalix', '')))
    det = ''.join(f'<details id="{slugify(q)}"{" open" if i == 0 else ""}><summary>{q}</summary><div class="ans"><p>{a}</p></div></details>' for i, (q, a) in enumerate(z['faq']))
    s = re.sub(r'(<div class="faq">\s*).*?(\s*</div>\s*<div class="btns" style="margin-top:30px">)', lambda m: m.group(1) + det + m.group(2), s, count=1, flags=re.S)
    # ---- Cierre
    s = sub_once(s, r'<h2 class="h-display">Tu pie te lleva a todas partes\. <mark class="hl">Que no te frene\.</mark></h2>',
                 f'<h2 class="h-display">{z["cierre"]} <mark class="hl">{"Que no te frenen." if code == "mm" or z.get("plural") else "Que no te frene."}</mark></h2>')
    # ---- página
    s = sub_once(s, r'window\.HG_PAGE="pt";', f'window.HG_PAGE="{code}";')
    s = set_menu_and_otras(s, code)
    s = set_mnav(s, slug)
    if code == 'pr':
        s = preso_primero(s)
    s = s.replace('img/og-pt.jpg', f'img/og-{code}.jpg')
    left = [w for w in ('pie y tobillo', 'tu pie', 'Pie y tobillo') if w in re.sub(r'<ul class="sub">.*?</ul>|<ul class="cor-track" tabindex="0" aria-label="Otras dolencias que tratamos">.*?</ul>|<div class="pro-card">.*?</section>', '', s, flags=re.S)]
    if left:
        print(f'  aviso {code}: queda texto de pie →', left)
    return s


def main(only=None):
    tpl = TPL.read_text(encoding='utf-8')
    for z in Z:
        if only and z['code'] not in only:
            continue
        out = build(z, tpl)
        (ROOT / z['slug']).write_text(out, encoding='utf-8')
        print('ok', z['slug'])
    # zonas no regeneradas: solo menú, otras dolencias y menú móvil
    for z in Z:
        if only and z['code'] not in only:
            f = ROOT / z['slug']
            t = f.read_text(encoding='utf-8')
            t2 = set_mnav(set_menu_and_otras(t, z['code']), z['slug'])
            if t2 != t:
                f.write_text(t2, encoding='utf-8')
                print('menú', f.name)
    # pie y tobillo: menú y otras dolencias
    p = set_mnav(set_menu_and_otras(tpl, 'pt'), PIE['slug'])
    TPL.write_text(p, encoding='utf-8')
    # resto de páginas con el submenú «Qué tratamos»
    for f in ROOT.glob('*.html'):
        if f.name in [z['slug'] for z in Z] + [PIE['slug']]:
            continue
        t = f.read_text(encoding='utf-8')
        t2 = set_mnav(t)
        if re.search(SUB_RE, t2, flags=re.S):
            t2 = re.sub(SUB_RE, lambda m: m.group(1) + submenu(), t2, count=1, flags=re.S)
        if t2 != t:
            if True:
                f.write_text(t2, encoding='utf-8')
                print('menú', f.name)

    # portada: mismo submenú con enlaces relativos
    f = ROOT / 'index.html'
    t = f.read_text(encoding='utf-8')
    rel = submenu().replace('href="/', 'href="')
    t2 = re.sub(r'(<a href="#zonas">Qué tratamos <span class="caret" aria-hidden="true">▾</span></a>)<ul class="sub">.*?</ul>', lambda m: m.group(1) + rel, t, count=1, flags=re.S)
    if t2 != t:
        f.write_text(t2, encoding='utf-8')
        print('menú index.html')


if __name__ == '__main__':
    import sys
    main(set(sys.argv[1:]) or None)
