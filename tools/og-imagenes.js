// Genera las imágenes para compartir (1200x630) de cada landing: node tools/og-imagenes.js con la web servida en localhost:8765 (python3 -m http.server 8765). Añade una fila a L para cada landing nueva y enlázala en su og:image. Para generar solo algunas: node tools/og-imagenes.js pr cv. Borra _og.html al terminar.
const {chromium}=require('playwright');
const ROOT='http://localhost:8765/';
const L=[
['pt','fisioterapia-pie-tobillo-san-agustin-del-guadalix.html','hero-pt-d.webp','Pie y tobillo','Fascitis, esguinces, Aquiles y operaciones'],
['rd','fisioterapia-rodilla-san-agustin-del-guadalix.html','hero-rd-d.webp','Rodilla','Menisco, ligamentos, rótula y artrosis'],
['cd','fisioterapia-cadera-san-agustin-del-guadalix.html','hero-cd-d.webp','Cadera','Artrosis, dolor lateral, ingle y prótesis'],
['lb','fisioterapia-dolor-lumbar-san-agustin-del-guadalix.html','hero-lb-d.webp','Dolor lumbar y ciática','Lumbago, hernias, ciática y estenosis'],
['cv','fisioterapia-cervical-san-agustin-del-guadalix.html','hero-cv-d.webp','Cuello (cervical)','Cervicalgia, rigidez, cefalea y latigazo'],
['hb','fisioterapia-hombro-san-agustin-del-guadalix.html','hero-hb-d.webp','Hombro','Manguito, hombro congelado y operaciones'],
['co','fisioterapia-codo-san-agustin-del-guadalix.html','hero-co-d.webp','Codo','Codo de tenista, de golfista y fracturas'],
['mm','fisioterapia-muneca-mano-san-agustin-del-guadalix.html','hero-mm-d.webp','Muñeca y mano','Túnel carpiano, De Quervain y rizartrosis'],
['dc','fisioterapia-dolor-cronico-san-agustin-del-guadalix.html','hero-dc-d.webp','Dolor crónico','Cuando el dolor dura meses, hay un plan'],
['lp','rehabilitacion-lesiones-operaciones-san-agustin-del-guadalix.html','hero-lp-d.webp','Lesiones y operaciones','Tu plan para volver a tu día a día'],
['pr','presoterapia-san-agustin-del-guadalix.html','hero-pr-d.webp','Presoterapia','Piernas cansadas, hinchazón y recuperación'],
['home','index.html','hero-portada-d.webp','Fisioterapia 1 a 1','Con el mismo fisio de principio a fin'],
];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});
const ONLY=process.argv.slice(2);
for(const [k,f,img,t,sub] of L){if(ONLY.length&&!ONLY.includes(k))continue;
const html=`<!doctype html><html><head><meta charset="utf-8"><base href="${ROOT}"><style>
@font-face{font-family:D;font-weight:500;src:url(fonts/dm-sans-latin-500-normal.woff2)}@font-face{font-family:D;font-weight:700;src:url(fonts/dm-sans-latin-700-normal.woff2)}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;font-family:D;background:#083B3F;position:relative;overflow:hidden}
.ph{position:absolute;right:0;top:0;width:560px;height:630px;background:url(img/${img}) center/cover}
.ph:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#083B3F 0,rgba(8,59,63,.35) 28%,rgba(8,59,63,0) 60%)}
.tx{position:absolute;left:72px;top:64px;width:640px;height:502px;display:flex;flex-direction:column;color:#EDE8D8}
.logo{height:62px;width:auto;align-self:flex-start}
.ey{margin-top:auto;font-size:20px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#C8A77F}
h1{font-size:${t.length>16?60:(t.length>11?70:78)}px;line-height:1.02;font-weight:700;margin-top:14px}
.s{font-size:27px;font-weight:500;margin-top:18px;color:rgba(237,232,216,.9)}
.bar{margin-top:30px;width:88px;height:4px;background:#C8A77F;border-radius:4px}
</style></head><body><div class="ph"></div><div class="tx"><img class="logo" src="img/logo-horizontal-crema.svg"><p class="ey">Fisioterapia · San Agustín del Guadalix</p><h1>${t}</h1><p class="s">${sub}</p><div class="bar"></div></div></body></html>`;
require('fs').writeFileSync(__dirname+'/../_og.html',html);await p.goto(ROOT+'_og.html?'+k,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);await p.screenshot({path:__dirname+`/../img/og-${k}.jpg`,type:'jpeg',quality:84});console.log(k);}
await b.close();})();
