/* Umami Cloud (región UE, sin cookies ni datos personales): visitas y clics de todas las personas */
(function(){if(document.querySelector('script[data-website-id]'))return;var u=document.createElement('script');u.defer=true;u.src='https://cloud.umami.is/script.js';u.setAttribute('data-website-id','1a3ce751-ede5-4faa-b7d6-b4509397177c');u.setAttribute('data-domains','www.hingabefisioterapia.com,hingabefisioterapia.com');document.head.appendChild(u);})();
/* Aviso de cookies: Aceptar / Rechazar / Configurar al mismo nivel. Estadísticas: pon aquí el ID de Google Analytics cuando lo tengas */
(function(){var GA_ID='G-8MNS6BZWEE';var K='hg-consent';
function get(){try{return JSON.parse(localStorage.getItem(K)||'null');}catch(e){return null;}}
function save(c){c.t=new Date().toISOString();try{localStorage.setItem(K,JSON.stringify(c));}catch(e){}apply(c);hide();}
function apply(c){if(c&&c.stats&&GA_ID&&!window.__hgGA){window.__hgGA=1;var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config',GA_ID,{anonymize_ip:true});}}
var st=document.createElement('style');st.textContent='.ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:300;max-width:560px;margin:0 auto;background:#EDE8D8;color:#083B3F;border:1px solid rgba(8,59,63,.18);border-radius:16px;box-shadow:0 18px 40px rgba(8,59,63,.25);padding:16px 18px;font:15px/1.5 "DM Sans",Arial,sans-serif}.ck p{margin:0 0 12px}.ck a{color:inherit}.ck-b{display:flex;flex-wrap:wrap;gap:8px}.ck-b button{flex:1 1 30%;min-height:44px;border-radius:999px;border:1.5px solid #083B3F;background:#EDE8D8;color:#083B3F;font:inherit;font-weight:700;cursor:pointer}.ck-cfg label{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;font-size:14px}.ck-cfg input{margin-top:4px;width:18px;height:18px}.ck[hidden]{display:none}@media (max-width:900px){.ck{bottom:84px}}';document.head.appendChild(st);
var d=document.createElement('div');d.className='ck';d.setAttribute('role','dialog');d.setAttribute('aria-label','Aviso de cookies');d.hidden=true;
d.innerHTML='<p>Usamos cookies técnicas necesarias y, solo si nos dejas, cookies de estadística para saber cómo se usa la web y las de Google Maps para mostrarte el mapa. <a href="cookies.html">Más información</a></p><div class="ck-cfg" hidden><label><input type="checkbox" disabled checked> <span><b>Técnicas</b> · necesarias para que la web funcione.</span></label><label><input type="checkbox" class="ck-st"> <span><b>Estadística</b> · visitas y uso de la web, sin identificarte.</span></label><label><input type="checkbox" class="ck-mp"> <span><b>Mapas</b> · Google Maps en «Dónde estamos».</span></label></div><div class="ck-b"><button type="button" class="ck-no">Rechazar</button><button type="button" class="ck-set">Configurar</button><button type="button" class="ck-ok">Aceptar</button></div>';
function hide(){d.hidden=true;}
function show(){var c=get()||{};d.querySelector('.ck-st').checked=!!c.stats;d.querySelector('.ck-mp').checked=!!c.maps;d.hidden=false;}
function init(){document.body.appendChild(d);
d.querySelector('.ck-no').onclick=function(){save({stats:false,maps:false});};
d.querySelector('.ck-ok').onclick=function(){var cfg=d.querySelector('.ck-cfg');if(!cfg.hidden){save({stats:d.querySelector('.ck-st').checked,maps:d.querySelector('.ck-mp').checked});}else save({stats:true,maps:true});};
d.querySelector('.ck-set').onclick=function(){var cfg=d.querySelector('.ck-cfg');cfg.hidden=false;this.textContent='Guardar selección';this.onclick=function(){save({stats:d.querySelector('.ck-st').checked,maps:d.querySelector('.ck-mp').checked});};};
var f=document.querySelector('footer .wrap')||document.querySelector('footer');if(f){var b=document.createElement('button');b.type='button';b.textContent='Configurar cookies';b.style.cssText='background:none;border:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;padding:5px 0';b.onclick=show;f.appendChild(b);}
var c=get();if(c)apply(c);else show();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();

/* Medición en Google Analytics: estándar de toda la web y de las landings.
   - Eventos de botones (mismos nombres y parámetros que /apertura): whatsapp_cita, whatsapp_regalo, llamada, reserva_online, como_llegar.
   - Parámetros: landing (página) y zona (sección del botón).
   - Extra: desplegable_abierto (preguntas frecuentes y tarjetas), share y search (desde el buscador).
   Solo envía datos si la persona ha aceptado las cookies de estadística (GA cargado).
   Para una landing nueva: <script src="hg-ga.js" defer></script> antes de </body>. */
(function(){
  var P = window.HG_PAGE || 'home';
  var LAND = (location.pathname === '/' || location.pathname === '/index.html') ? 'home' : ((location.pathname.split('/').pop() || '').replace(/\.html$/,'') || P);
  function zone(el){
    var s = el.closest('section[id],.banner,footer,.abar,.nav,header,.fab,.sbox');
    if(!s) return 'otro';
    if(s.id && s.tagName === 'SECTION') return s.id;
    if(s.classList.contains('banner')) return 'banner-'+(Array.prototype.indexOf.call(document.querySelectorAll('.banner'),s)+1);
    if(s.classList.contains('abar')) return 'barra-movil';
    if(s.classList.contains('sbox')) return 'buscador';
    if(s.tagName === 'FOOTER') return 'pie';
    if(s.tagName === 'HEADER' || s.classList.contains('nav')) return 'menu';
    return 'whatsapp-flotante';
  }
  window.hgEvent = function(name, params, el){
    var p = {landing: LAND}; if(el) p.zona = zone(el);
    for(var k in (params||{})) p[k] = params[k];
    // Umami (sin cookies): cuenta a todas las visitas, acepten o no el aviso
    try{ if(window.umami){ var u = {}; for(var j in p) if(j !== 'transport_type') u[j] = p[j]; window.umami.track(name, u); } }catch(e){}
    if(!window.gtag) return;
    try{ window.gtag('event', name, p); }catch(e){}
  };
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a'); if(!a) return;
    var h = a.getAttribute('href') || '', n = null;
    if(h.indexOf('fisioos') > -1 || a.classList.contains('js-res')) n = 'reserva_online';
    else if(h.indexOf('wa.me') > -1) n = /regalar/.test(decodeURIComponent(h)) ? 'whatsapp_regalo' : 'whatsapp_cita';
    else if(h.indexOf('tel:') === 0) n = 'llamada';
    else if(h.indexOf('google.com/maps') > -1) n = 'como_llegar';
    if(n) window.hgEvent(n, {transport_type: 'beacon'}, a);
  }, true);
  document.addEventListener('toggle', function(e){
    var d = e.target; if(!d || d.tagName !== 'DETAILS' || !d.open) return;
    var s = d.querySelector('summary'); var h = s && (s.querySelector('h2,h3,h4,b,strong') || s); var t = h ? h.textContent.replace(/\s+/g,' ').trim().slice(0,100) : '';
    window.hgEvent('desplegable_abierto', {titulo: t}, d);
  }, true);
})();
