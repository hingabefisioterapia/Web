/* Hingabe · movimiento común (pautas aprobadas 22-dic)
   - Aparición suave al bajar (una vez, 0,08 s entre tarjetas). Sin JS o con
     «reducir movimiento», todo se ve tal cual.
   - WhatsApp verde como máximo una vez por pantalla: si hay un botón verde a la
     vista, el de la barra inferior del móvil pasa a contorno. */
(function () {
  var d = document, root = d.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  // ---------- Aparición al bajar
  if (hasIO && !reduce) {
    var SEL = [
      'main section .eyebrow', 'main section h2', 'main section .h-sub', 'main section .h-pre',
      '.zones .zone-card', '.motivo', '.rev', '.difs li', '#precios .row', '.preso', '.why', '.lcard',
      '.goodbox', '.bring', '.family', '.endcta', '.plist a', '.guide', '.box', '.cmp-wrap', '.pro-card',
      '.paso', '.tq', '.lc', '.banner .wrap > *', 'main section .btns'
    ].join(',');
    var els = Array.prototype.slice.call(d.querySelectorAll(SEL));
    var vh = window.innerHeight || 800;
    els = els.filter(function (el) {
      if (el.closest('.hero, .hero-full, .pa, header, footer, .spanel')) return false;
      return el.getBoundingClientRect().top > vh * 0.9;      // lo que ya se ve al entrar no se anima
    });
    if (els.length) {
      root.classList.add('hg-rv');
      els.forEach(function (el) {
        el.classList.add('rv');
        var p = el.parentElement, i = 0;
        if (p) { var sib = Array.prototype.filter.call(p.children, function (c) { return c.classList.contains('rv'); }); i = sib.indexOf(el); }
        if (i > 0) el.style.setProperty('--d', Math.min(i, 5) * 0.08 + 's');
      });
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });
      els.forEach(function (el) { io.observe(el); });
      // seguridad: si algo no llega a entrar (impresión, saltos), mostrarlo
      window.addEventListener('beforeprint', function () { els.forEach(function (el) { el.classList.add('in'); }); });
    }
  }

  // ---------- Un solo WhatsApp verde por pantalla (móvil)
  var bar = d.querySelector('.abar'), fab = d.querySelector('.fab');
  if ((bar || fab) && hasIO) {
    var greens = d.querySelectorAll('main .btn-wa');
    var seen = new Set();
    var io2 = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      if (bar) bar.classList.toggle('wa-dim', seen.size > 0);
      if (fab) fab.classList.toggle('wa-dim', seen.size > 0);
    });
    Array.prototype.forEach.call(greens, function (g) { io2.observe(g); });
  }

  // ---------- Correderos: flechas, barra de avance y contador
  Array.prototype.forEach.call(d.querySelectorAll('[data-cor]'), function (c) {
    var tr = c.querySelector('.cor-track'), bar = c.querySelector('.cor-bar'), n = tr.children.length;
    var fill = bar.querySelector('i'), lab = bar.querySelector('em'), bt = bar.querySelectorAll('button');
    function step() { return tr.children[1].offsetLeft - tr.children[0].offsetLeft; }
    function prog() {
      var max = tr.scrollWidth - tr.clientWidth, r = max > 0 ? Math.min(1, Math.max(0, tr.scrollLeft / max)) : 0;
      bar.hidden = max < 4;
      var last = Math.min(n, Math.max(1, Math.floor((tr.scrollLeft + tr.clientWidth + 40) / step())));  // última tarjeta entera a la vista
      fill.style.width = (tr.scrollLeft + tr.clientWidth) / tr.scrollWidth * 100 + '%';
      lab.textContent = last + ' / ' + n;
      bt[0].disabled = r < 0.01; bt[1].disabled = r > 0.99;
    }
    Array.prototype.forEach.call(bt, function (b) {
      b.addEventListener('click', function () { tr.scrollBy({ left: b.getAttribute('data-d') * step(), behavior: reduce ? 'auto' : 'smooth' }); });
    });
    tr.addEventListener('scroll', prog, { passive: true });
    window.addEventListener('resize', prog);
    prog();
  });

  // ---------- Flecha de portada (móvil): del final de la frase al centro del botón (o entre los dos, si hay dos)
  Array.prototype.forEach.call(d.querySelectorAll('.cta-group'), function (g) {
    var sv = g.querySelector('.arrow-m'), sup = g.querySelector('.support');
    if (!sv || !sup) return;
    var p = sv.querySelectorAll('path');
    function draw() {
      if (getComputedStyle(sv).display === 'none') return;
      var o = sv.parentNode.getBoundingClientRect(), G = g.getBoundingClientRect(), rg = d.createRange();
      rg.selectNodeContents(sup);
      var ls = rg.getClientRects(), t = ls[ls.length - 1];
      var bs = Array.prototype.filter.call(g.querySelectorAll('.btns .btn'), function (b) { return b.offsetWidth; });
      if (!t || !bs.length) return;
      var b0 = bs[0].getBoundingClientRect(), b1 = bs[bs.length - 1].getBoundingClientRect();
      var sx = t.right + 10 - o.left, sy = (t.top + t.bottom) / 2 - o.top;             // sale tras la última palabra
      var ex = Math.max(b0.right, b1.right) + 7 - o.left, ey = (b0.top + b1.bottom) / 2 - o.top;  // llega al centro del botón
      var X = Math.min(G.right - 6 - o.left, ex + 52), my = (sy + ey) / 2;
      p[0].setAttribute('d', 'M' + sx + ' ' + sy + 'C' + (sx + (X - sx) * 0.6) + ' ' + (sy - 5) + ' ' + X + ' ' + (sy - 4) + ' ' + X + ' ' + my + 'C' + X + ' ' + (ey - 6) + ' ' + (ex + 32) + ' ' + ey + ' ' + (ex + 1) + ' ' + ey);
      p[1].setAttribute('d', 'M' + (ex + 13) + ' ' + (ey - 10) + 'L' + ex + ' ' + ey + 'L' + (ex + 13) + ' ' + (ey + 10));
      sv.classList.add('ok');
    }
    sv.removeAttribute('viewBox');
    draw();
    window.addEventListener('resize', draw);
    window.addEventListener('load', draw);
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(draw);
    if ('ResizeObserver' in window) new ResizeObserver(draw).observe(g);
  });
})();
