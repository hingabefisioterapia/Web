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
/* Efecto de portada (parallax suave, sin salir de la portada) */
(function(){try{if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;}catch(e){}
var hs=[].slice.call(document.querySelectorAll('.hero-full'));if(!hs.length)return;var t=false;
function u(){t=false;var vh=window.innerHeight;hs.forEach(function(h){var r=h.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var y=Math.max(0,-r.top);var k=window.innerWidth<901?0.5:0.3;y=Math.min(y,r.height);h.style.setProperty('--py',(y*k).toFixed(1)+'px');});}
window.addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(u);}},{passive:true});window.addEventListener('resize',u);u();})();
/* Al cambiar de página con un enlace sin ancla, empezar siempre arriba */
(function(){try{if('scrollRestoration' in history)history.scrollRestoration='manual';}catch(e){}
document.addEventListener('click',function(ev){var a=ev.target&&ev.target.closest?ev.target.closest('a[href]'):null;if(!a)return;var h=a.getAttribute('href')||'';if(/^(https?:|mailto:|tel:|#|javascript:)/i.test(h)||h.indexOf('#')>-1)return;try{sessionStorage.setItem('hg-top','1');}catch(e){}},true);
var go=false;try{go=sessionStorage.getItem('hg-top')==='1';sessionStorage.removeItem('hg-top');}catch(e){}
if(go&&!location.hash){var up=function(){window.scrollTo(0,0);if(document.scrollingElement)document.scrollingElement.scrollTop=0;};up();[60,250,700,1300].forEach(function(t){setTimeout(up,t);});window.addEventListener('load',up);}
})();
/* Buscador de Hingabe · sin servidor, sin cookies, no guarda nada de lo que se escribe */
(function(){
  var IDX = [{"t":"Precios y bonos","d":"Sesión 55 €. Bono de 5: 47 €/sesión (235 €). Bono de 10: 45 €/sesión (450 €). Los bonos incluyen presoterapia cuando está indicada.","g":[["home","precios","Precios"]],"k":["precio","precios","cuanto cuesta","cuanto vale","cuanto cobrais","cuanto cobras","cuanto es","coste","costes","costo","tarifa","tarifas","importe","euros","dinero","presupuesto","caro","barato","economico","asequible","valor de la sesion","precio sesion","precio de la consulta","precio primera sesion","cuanto cuesta la primera sesion","sesion suelta","sesion individual","consulta","oferta","ofertas","descuento","descuentos","promocion","promociones","pack","packs","paquete","paquete de sesiones","bono","bonos","bono 5","bono 10","bono de 5 sesiones","bono de 10 sesiones","200 euros","370 euros","iva","sin iva","exento de iva","lista de precios","precio final","55","55 euros","47","45 euros por sesion","235","450","desde 45","ahorro","ahorrar"]},{"t":"¿Cuánto cuesta una sesión de fisioterapia en San Agustín del Guadalix?","d":"Sesión suelta 55 €; con bono, 47 € (bono 5) o 45 € (bono 10). Precio final, sin suplementos.","g":[["home","p-cuanto-cuesta-una-sesion","Preguntas frecuentes"]],"k":["cuanto cuesta","precio","precio sesion","cuanto vale","tarifa","coste","precio fisioterapia"]},{"t":"¿Cómo funcionan los bonos?","d":"Bono 5 (235 €, válido 6 meses) y bono 10 (450 €, válido 12 meses), desde la compra. Incluyen presoterapia cuando está indicada y son compartibles.","g":[["home","p-como-funcionan-los-bonos","Preguntas frecuentes"]],"k":["bono","bonos","como funcionan los bonos","caducidad","caduca","caducan","cuando caduca el bono","validez","vigencia","duracion del bono","transferible","transferibles","compartir bono","compartir el bono","regalar","regalar sesiones","regalo","tarjeta regalo","bono regalo","bono para mi familia","bono para un amigo","usar el bono otra persona","sesiones sobrantes","descontar primera sesion","primera sesion bono","bono con presoterapia"]},{"t":"¿Cobráis aparte la punción, la neuromodulación o los aparatos?","d":"No. En cada sesión de fisioterapia usamos lo que necesites según tu valoración, sin suplementos.","g":[["home","p-cobrais-aparte-la-puncion-la-neuromodulacion-o-los-aparatos","Preguntas frecuentes"]],"k":["suplemento","suplementos","cobrais aparte","cobras aparte","coste extra","extra","pagar aparte","aparte","puncion","puncion seca","neuromodulacion","aparatos","maquinas","incluido","incluye","que incluye la sesion","sin sorpresas"]},{"t":"¿Cómo puedo pagar?","d":"Tarjeta, efectivo, Bizum o transferencia. Siempre con factura.","g":[["home","p-como-puedo-pagar","Preguntas frecuentes"]],"k":["pago","pagos","pagar","como pago","como se paga","formas de pago","metodos de pago","medios de pago","tarjeta","tarjeta de credito","tarjeta de debito","datafono","efectivo","metalico","en mano","bizum","transferencia","transferencia bancaria","stripe","pago online","pago por adelantado","pagar al reservar","se paga antes","factura","facturas","recibo","justificante","ticket"]},{"t":"¿Trabajáis con mutuas o seguros?","d":"No trabajamos con mutuas ni seguros, pero te damos factura de cada sesión, por si tu seguro te reembolsa.","g":[["home","p-trabajais-con-mutuas-o-seguros","Preguntas frecuentes"]],"k":["mutua","mutuas","seguro","seguros","seguro medico","seguro privado","aseguradora","aseguradoras","compania de seguros","poliza","sanitas","adeslas","asisa","dkv","mapfre","axa","caser","cigna","generali","allianz","muface","isfas","reembolso","reembolsar","me lo cubre","cubre el seguro","cobertura","seguridad social","publica","gratis","gratuito","factura para el seguro","factura para la mutua","accidente de trafico","accidente laboral"]},{"t":"¿Cómo reservo cita?",/*res:ImQiOiJPbmxpbmUgZW4gdW4gbWludXRvIG8gcG9yIFdoYXRzQXBwLiI=*/"d":"Por WhatsApp o por teléfono (669 99 29 41)."/*/res*/,"g":[["home","p-como-reservo","Preguntas frecuentes"]],"k":["reservar","reserva","reservas","como reservo","como reservar","pedir cita","pido cita","coger cita","sacar cita","cita","citas","cita previa","agendar","agenda","apuntarme","apuntarse","quiero ir","quiero una cita","disponibilidad","huecos","hueco","hay hueco","cuando hay hueco","cuando me podeis atender","para cuando","esta semana","hoy","mañana","lo antes posible","reserva online","cita online","calendario","primera cita"]},{"t":"¿Y si no puedo ir a mi cita?","d":"Avisando con 24 horas la cambiamos sin coste.","g":[["home","p-y-si-no-puedo-ir-a-mi-cita","Preguntas frecuentes"]],"k":["cancelar","cancelacion","cancelaciones","anular","anular cita","cambiar cita","cambiar la cita","cambiar de hora","cambiar de dia","mover la cita","aplazar","retrasar","no puedo ir","no voy a poder ir","faltar","falto","avisar","aviso","24 horas","penalizacion","me cobrais si no voy","llego tarde","retraso","politica de cancelacion"]},{"t":"Condiciones de reserva, cancelación y bonos","d":"Todas las condiciones por escrito: reservas, cambios, cancelaciones, bonos y devoluciones.","g":[["cond","","Condiciones de reserva y bonos"]],"k":["condiciones","condiciones de reserva","condiciones de cancelacion","normas","normativa","terminos","terminos y condiciones","letra pequeña","politica de cancelacion","condiciones de los bonos","devoluciones","no presentarse","devolucion","devolver","devolveis","me devolveis el dinero","devolucion del dinero","devolucion del bono","reembolso del bono","recuperar el dinero","no hay devoluciones","hay devoluciones","se devuelve"]},{"t":"Dónde estamos y cómo llegar","d":"Urb. Los Pórticos, C. de la Soledad, 7, Loc 7, San Agustín del Guadalix, Madrid.","g":[["home","donde","Dónde estamos y horario"]],"k":["donde","donde estais","donde esta","donde os encuentro","direccion","ubicacion","localizacion","situacion","como llegar","llegar","mapa","google maps","maps","gps","calle","pedrezuela","el molar","molar","san agustin","san agustin del guadalix","guadalix","sierra norte","madrid norte","cerca de mi","cerca","zona","pueblo","codigo postal","local","consulta","centro","clinica","calle de la soledad","soledad 7","los porticos","urbanizacion los porticos","28750","colmenar viejo","colmenar"]},{"t":"Horario","d":"Lunes, miércoles y viernes de 15:00 a 21:00; miércoles y jueves de 10:00 a 14:00.","g":[["home","donde","Dónde estamos y horario"]],"k":["horario","horarios","hora","horas","a que hora","a que hora abris","a que hora cerrais","abris","abierto","cerrado","cuando abris","cuando atendeis","dias","que dias","lunes","martes","miercoles","jueves","viernes","sabado","sabados","domingo","domingos","fin de semana","por la mañana","por la tarde","mañanas","tardes","mediodia","festivos","vacaciones","agosto","horario de verano"]},{"t":"Aparcamiento y autobús","d":"Aparcamiento gratuito del polideportivo y parada de autobús (Av. Madrid – Parque Príncipe Felipe), a menos de 5 minutos andando.","g":[["home","donde","Dónde estamos y horario"]],"k":["aparcar","aparcamiento","parking","parquin","aparcar gratis","donde aparco","coche","en coche","plaza de aparcamiento","autobus","bus","buses","parada","transporte","transporte publico","como ir sin coche","andando","accesible","accesibilidad","silla de ruedas","muletas","escaleras","rampa","polideportivo","parque principe felipe","parada del parque"]},{"t":"Teléfono, WhatsApp y correo","d":"Llámanos o escríbenos al 669 99 29 41, o a hingabefisio@gmail.com.","g":[["home","contacto","Pie de página · Contacto"],["home","donde","Dónde estamos y horario"]],"k":["telefono","tlf","tfno","numero","numero de telefono","movil","llamar","llamada","llamaros","os llamo","contacto","contactar","contactaros","como contacto","hablar","hablar con alguien","whatsapp","wasap","guasap","wassap","mensaje","escribir","escribiros","email","e-mail","mail","correo","correo electronico","gmail","redes sociales","instagram","facebook","669 99 29 41","669992941"]},{"t":"¿Qué pasa en la primera sesión?","d":"Valoración completa, exploración, te explicamos qué te pasa y empezamos el tratamiento.","g":[["home","p-que-pasa-en-la-primera-sesion","Preguntas frecuentes"],["dc","p-que-pasa-en-la-primera-sesion","Preguntas frecuentes"],["lp","p-que-pasa-en-la-primera-sesion","Preguntas frecuentes"]],"k":["primera sesion","primera vez","primera cita","primera consulta","primer dia","primera visita","que pasa en la primera sesion","como es la primera sesion","que haceis el primer dia","que me vais a hacer","valoracion","valoracion inicial","evaluacion","exploracion","revision","diagnostico","consulta inicial","entrevista","nunca he ido al fisio","es mi primera vez"]},{"t":"Cómo trabajamos","d":"Te escuchamos, te valoramos, te explicamos qué te pasa y te damos un plan con ejercicios para casa.","g":[["home","como","Cómo trabajamos"],["dc","como","Cómo trabajamos"]],"k":["como trabajais","como trabajas","como trabajamos","metodo","metodologia","forma de trabajar","manera de trabajar","proceso","pasos","enfoque","filosofia","que haceis","en que consiste","como es el tratamiento","plan","plan de tratamiento","objetivo","explicacion","sin tecnicismos","herramientas","autonomia","que hacer si vuelve el dolor"]},{"t":"¿Cuántas sesiones voy a necesitar?","d":"Depende de tu caso: en la primera sesión te damos una estimación honesta.","g":[["home","p-cuantas-sesiones-voy-a-necesitar","Preguntas frecuentes"],["dc","p-cuantas-sesiones-voy-a-necesitar","Preguntas frecuentes"]],"k":["cuantas sesiones","numero de sesiones","cuantas veces","cuantas veces tengo que ir","cada cuanto","frecuencia","cuantas semanas","cuanto tiempo de tratamiento","duracion del tratamiento","cuanto tiempo voy a tardar","cuantas citas"]},{"t":"¿Qué tengo que llevar a la primera sesión?","d":"Ropa cómoda y los informes o pruebas que tengas.","g":[["lp","que-traer","Qué traer a tu primera sesión"],["home","p-que-tengo-que-llevar-a-la-primera-sesion","Preguntas frecuentes"]],"k":["que llevar","que llevo","que traer","que tengo que llevar","que tengo que traer","ropa","ropa comoda","que ropa","que me pongo","pantalon corto","chandal","informes","informe","pruebas","resonancia","radiografia","ecografia","documentacion","papeles","muletas","ferula","cabestrillo","toalla"]},{"t":"¿Necesito que me mande el médico?","d":"No. Puedes venir directamente; si tienes informes o pruebas, tráelos.","g":[["home","p-necesito-que-me-mande-el-medico","Preguntas frecuentes"],["dc","p-necesito-pruebas-o-que-me-mande-el-medico","Preguntas frecuentes"],["lp","p-necesito-un-informe-medico-para-venir","Preguntas frecuentes"]],"k":["medico","me tiene que mandar el medico","derivacion","derivado","volante","receta","prescripcion","orden medica","informe medico","necesito informe","necesito pruebas","sin medico","ir directamente","sin cita medica","traumatologo","medico de cabecera","especialista"]},{"t":"Ya fui al fisio y no me funcionó","d":"Qué haremos distinto: valoración completa, explicación y un plan para el problema de fondo.","g":[["home","p-ya-fui-al-fisio-y-no-me-funciono-por-que-iba-a","Preguntas frecuentes"],["dc","p-ya-fui-al-fisio-y-no-me-funciono-por-que-iba-a","Preguntas frecuentes"]],"k":["no me funciono","no funciono","ya fui al fisio","ya he ido al fisio","otro fisio","otros fisios","no mejore","no mejoro","no me ha servido","no sirve","desconfio","desconfianza","por que vosotros","por que elegiros","que os diferencia","diferente","distinto","que teneis de especial","garantia","garantias"]},{"t":"Lo que quizá has vivido y cómo lo hacemos aquí","d":"Comparativa entre lo de siempre y nuestra forma de trabajar.","g":[["dc","diferencia","Lo que quizá has vivido"]],"k":["diferencia","diferencias","comparativa","comparacion","que os hace diferentes","ventajas","por que elegiros","mejor que otros","otras clinicas","fisio de siempre","maquinas y te dejan solo","sesiones de 20 minutos"]},{"t":"¿Atendéis a domicilio?","d":"Sí. El precio varía según la ubicación: escríbenos por WhatsApp y cuéntanos tu caso.","g":[["home","p-atendeis-a-domicilio","Preguntas frecuentes"]],"k":["domicilio","domicilios","a domicilio","fisioterapia a domicilio","fisio a domicilio","en casa","en mi casa","a casa","a mi casa","venis a casa","venis a mi casa","vienes a casa","venir a casa","visita a domicilio","visitas a domicilio","atencion domiciliaria","domiciliaria","desplazamiento","os desplazais","te desplazas","no puedo moverme","no puedo salir de casa","encamado","persona mayor en casa","sin salir de casa"]},{"t":"¿Hay algo que no tratéis?","d":"Lo que no tratamos: suelo pélvico, cardiorrespiratoria, pediatría neurológica y terapias sin evidencia.","g":[["home","p-hay-algo-que-no-trateis","Preguntas frecuentes"]],"k":["que no tratais","no tratais","hay algo que no tratais","tratais todo","suelo pelvico","incontinencia","embarazo","embarazada","posparto","diastasis","respiratoria","cardiorrespiratoria","fisioterapia respiratoria","pediatria","niños","bebes","infantil","neurologico","neurologia","ictus","parkinson","esclerosis","personas mayores","mayores","ancianos","tercera edad","geriatria","acupuntura","medicina china","medicina tradicional china","homeopatia","reiki","terapias alternativas","osteopatia","quiropractico","quiropractica"]},{"t":"Tu fisioterapeuta: Marcos González","d":"Colegiado n.º 019914, formación, experiencia y publicaciones.","g":[["home","fisio","Tu fisioterapeuta"],["dc","fisio","Tu fisioterapeuta"],["lp","fisio","Tu fisioterapeuta"]],"k":["quien","quien eres","quienes sois","quien me atiende","quien me va a tratar","fisioterapeuta","fisio","marcos","marcos gonzalez","sobre nosotros","sobre mi","equipo","profesional","experiencia","años de experiencia","formacion","estudios","curriculum","cv","titulo","titulacion","universidad","comillas","colegiado","numero de colegiado","colegio de fisioterapeutas","019914","atletico de madrid","la paz","hospital","publicaciones","libro","libros","springer","capitulo","especialista","especialidad","joven","edad","cualificado","club deportivo pedrezuela","hingabe"]},{"t":"Opiniones de pacientes","d":"Valoración de 4,9 en Google y reseñas reales sin editar.","g":[["home","opiniones","Opiniones"],["dc","opiniones","Opiniones"],["lp","opiniones","Opiniones"]],"k":["opiniones","opinion","reseñas","reseña","resenas","valoraciones","valoracion en google","comentarios","testimonios","estrellas","puntuacion","nota","google","que dicen","que opinan","recomendaciones","recomendado","experiencias","es bueno","son buenos","fiable","confianza","pacientes"]},{"t":"Instalaciones","d":"Sala de fisioterapia con material para la rehabilitación y la tecnología del centro.","g":[["tec","","Técnicas e instalaciones"]],"k":["instalaciones","centro","clinica","local","sala","sala de tratamiento","camilla","gimnasio","gym","material","aparatos","maquinas","maquinaria","aparatologia","equipamiento","equipos","tecnologia","medios","fotos","fotos del centro","como es el centro","privado","intimidad","sirona"]},{"t":"Técnicas y tratamientos","d":"Terapia manual, ejercicio terapéutico, ecografía, neuromodulación y más.","g":[["tec","","Técnicas e instalaciones"]],"k":["tecnicas","tecnica","tratamientos","tratamiento","terapias","terapia","con que trabajais","que tecnicas usais","que usais","servicios","que ofreceis","especialidades","fisioterapia deportiva","fisioterapia traumatologica","rehabilitacion","readaptacion"]},{"t":"Terapia manual","d":"Masaje y técnicas manuales para aliviar el dolor y preparar el movimiento.","g":[["tec","t-manual","Técnicas e instalaciones"]],"k":["terapia manual","masaje","masajes","masaje deportivo","masaje descontracturante","masoterapia","quiromasaje","manos","manual","movilizaciones","movilizacion","manipulacion","manipulaciones","estiramientos pasivos","descarga","descargar","descarga muscular","liberacion miofascial","miofascial","drenaje","tecnicas manuales"]},{"t":"Ejercicio terapéutico","d":"Fuerza, movilidad y confianza: la base de casi todos los tratamientos.","g":[["tec","t-ejercicio","Técnicas e instalaciones"]],"k":["ejercicio","ejercicios","ejercicio terapeutico","ejercicios terapeuticos","fortalecer","fortalecimiento","fuerza","potenciacion","musculacion","entrenamiento","entrenar","rutina","rutina de ejercicios","movilidad","estiramientos","readaptacion","gimnasio","propiocepcion","equilibrio","estabilidad","core"]},{"t":"Ejercicios para casa","d":"Sí: pocos, bien elegidos y adaptados a tu día a día.","g":[["dc","p-tendre-que-hacer-ejercicios-en-casa","Preguntas frecuentes"],["home","como","Cómo trabajamos"]],"k":["ejercicios en casa","ejercicios para casa","deberes","tarea","tareas","rutina en casa","tengo que hacer ejercicios","hacer ejercicios en casa","plan de ejercicios","ejercicios para hacer solo"]},{"t":"Ecografía musculoesquelética","d":"Ver la lesión por dentro para afinar el tratamiento y ver cómo evoluciona.","g":[["tec","t-eco","Técnicas e instalaciones"]],"k":["ecografia","ecografias","ecografo","eco","ecografia musculoesqueletica","ecografia muscular","ver la lesion","ver por dentro","imagen","diagnostico por imagen","prueba de imagen","ecoguiado","ecoguiada"]},{"t":"Presoterapia","d":"Sesiones solo de presoterapia: 20 €, o bono de 10 por 150 €. Se reservan por WhatsApp o teléfono.","g":[["tec","presoterapia","Técnicas e instalaciones"],["home","precios-presoterapia","Precios"]],"k":["presoterapia","preso","botas de presoterapia","botas de compresion","compresion","piernas cansadas","piernas pesadas","retencion de liquidos","hinchazon","inflamacion de piernas","recuperacion deportiva","circulacion","precio presoterapia","bono presoterapia","cita presoterapia","solo presoterapia","sesion de presoterapia","presoterapia precio"]},{"t":"Electroterapia","d":"Corrientes terapéuticas para aliviar el dolor y activar el músculo.","g":[["tec","","Técnicas e instalaciones"]],"k":["electroterapia","electro","corrientes","corriente","tens","electroestimulacion","electro estimulacion","estimulacion electrica","parches electricos","compex"]},{"t":"Punción seca y fisioterapia invasiva","d":"Punción seca y neuromodulación percutánea, guiadas con ecógrafo.","g":[["tec","t-invasiva","Técnicas e instalaciones"]],"k":["puncion seca","puncion","agujas","aguja","pinchar","pinchazos","fisioterapia invasiva","invasiva","epi","electrolisis","electrolisis percutanea","neuromodulacion","neuromodulacion percutanea","npe","ecoguiada","intramuscular"]},{"t":"¿Te sientes identificado? Qué tratamos","d":"Las zonas y lesiones que más tratamos.","g":[["home","zonas","¿Te sientes identificado?"]],"k":["que tratais","que tratamos","que tratas","que tratamientos haceis","que lesiones tratais","lesiones","lesion","patologias","patologia","dolencias","problemas","dolores","zonas","partes del cuerpo","tratais mi caso","podeis ayudarme","mi caso","me podeis tratar","especialidades","servicios"]},{"t":"Dolor de cuello y dolor de cabeza tensional","d":"Cervicalgia y cefalea tensional, también por horas frente a la pantalla.","g":[["dc","cuello","Dolores que tratamos"],["home","z-dolor-de-cuello","¿Te sientes identificado?"]],"k":["cuello","dolor de cuello","cervical","cervicales","cervicalgia","nuca","dolor de cabeza","cefalea","cefalea tensional","cefaleas","jaqueca","migraña","migrañas","tension","tension en el cuello","contractura","contracturas","trapecio","trapecios","hombros cargados","carga","torticolis","latigazo","latigazo cervical","mareo","mareos","rigidez","ordenador","pantalla","oficina","postura","mala postura","teletrabajo","mandibula","bruxismo"]},{"t":"Dolor lumbar, ciática y hernias discales","d":"Lumbalgia, ciática, hernia o protrusión discal.","g":[["dc","lumbar","Dolores que tratamos"],["home","z-dolor-lumbar","¿Te sientes identificado?"]],"k":["lumbar","lumbares","dolor lumbar","lumbalgia","lumbago","espalda","dolor de espalda","espalda baja","parte baja de la espalda","riñones","dolor de riñones","ciatica","ciatico","nervio ciatico","dolor que baja por la pierna","hormigueo en la pierna","hernia","hernias","hernia discal","protrusion","protrusiones","disco","discopatia","columna","columna vertebral","vertebras","dorsal","dorsales","dorsalgia","escoliosis","sacro","sacroiliaca","coxis","se me ha cogido la espalda","me he quedado enganchado","bloqueo"]},{"t":"Dolor de hombro","d":"Tendinopatías y hombro doloroso: al vestirte, al dormir o al jugar al pádel.","g":[["dc","hombro","Dolores que tratamos"],["home","z-dolor-de-hombro","¿Te sientes identificado?"]],"k":["hombro","hombros","dolor de hombro","tendinitis de hombro","tendinopatia de hombro","hombro doloroso","hombro congelado","capsulitis","capsulitis adhesiva","bursitis","bursitis de hombro","pinzamiento","pinzamiento subacromial","levantar el brazo","no puedo levantar el brazo","dormir sobre el hombro","brazo"]},{"t":"Tendinopatía del manguito rotador","d":"Supraespinoso y tendones del hombro.","g":[["lp","manguito","Lesiones que tratamos"]],"k":["manguito","manguito rotador","rotadores","supraespinoso","infraespinoso","rotura del manguito","rotura de manguito","rotura parcial","tendon del hombro","tendinitis del supraespinoso","impingement","subacromial"]},{"t":"Luxación de hombro","d":"Cuando el hombro se ha salido: recuperar movilidad, fuerza y confianza.","g":[["lp","luxacion","Lesiones que tratamos"]],"k":["luxacion","luxacion de hombro","hombro luxado","hombro dislocado","dislocacion","se me salio el hombro","se me ha salido el hombro","subluxacion","inestabilidad de hombro","hombro inestable","cabestrillo","bankart"]},{"t":"Dolor de rodilla","d":"Al subir escaleras, agacharte o correr.","g":[["dc","rodilla","Dolores que tratamos"],["home","z-dolor-de-rodilla","¿Te sientes identificado?"]],"k":["rodilla","rodillas","dolor de rodilla","rotula","dolor de rotula","condromalacia","condromalacia rotuliana","femoropatelar","tendinitis rotuliana","tendon rotuliano","rodilla del saltador","rodilla del corredor","cintilla","cintilla iliotibial","menisco","meniscos","ligamento","ligamentos","escaleras","agacharme","ponerme de cuclillas","crujido","rodilla hinchada","derrame"]},{"t":"Artrosis","d":"De rodilla, cadera, manos o columna: se puede vivir con menos dolor.","g":[["dc","artrosis","Dolores que tratamos"]],"k":["artrosis","osteoartritis","osteoartrosis","artritis","desgaste","desgaste de rodilla","desgaste de cadera","cartilago","artrosis de rodilla","artrosis de cadera","artrosis de manos","artrosis cervical","artrosis lumbar","cadera","dolor de cadera","manos","dedos","rigidez matutina","edad","mayores"]},{"t":"Tendinopatías que vuelven y fascitis plantar","d":"Aquiles, rotuliano, codo y fasciopatía plantar.","g":[["dc","tendinopatias","Dolores que tratamos"],["home","z-padel-y-tenis","¿Te sientes identificado?"]],"k":["tendinitis","tendinopatia","tendinopatias","tendinosis","tendon","tendones","aquiles","tendon de aquiles","aquilea","rotuliano","codo","codo de tenista","epicondilitis","epicondilo","codo de golfista","epitrocleitis","gluteo","tendinopatia glutea","trocanter","trocanteritis","pata de ganso","isquiotibial","fascitis","fascia","fasciopatia"]},{"t":"Fascitis plantar","d":"Dolor en la planta o el talón en los primeros pasos de la mañana.","g":[["lp","fascitis","Lesiones que tratamos"],["home","z-dolor-en-pie-y-tobillo","¿Te sientes identificado?"]],"k":["fascitis","fascitis plantar","fasciitis","fasciopatia","fasciopatia plantar","fascia plantar","planta del pie","talon","dolor de talon","talalgia","espolon","espolon calcaneo","primeros pasos","pie","pies","dolor de pie"]},{"t":"Esguince de tobillo","d":"Esguince reciente o tobillo que se tuerce a menudo.","g":[["lp","esguince","Lesiones que tratamos"],["home","z-dolor-en-pie-y-tobillo","¿Te sientes identificado?"]],"k":["esguince","esguinces","esguince de tobillo","tobillo","tobillos","torcedura","torcido","tobillo torcido","me he torcido el tobillo","me torci el tobillo","dobla","doblado","se me dobla el tobillo","ligamento del tobillo","ligamento peroneo","inestabilidad","tobillo inestable","tobillo debil","esguinces de repeticion","hinchazon de tobillo","pie y tobillo"]},{"t":"Dolor en pie y tobillo","d":"Planta del pie, talón o un tobillo del que ya no te fías.","g":[["home","z-dolor-en-pie-y-tobillo","¿Te sientes identificado?"]],"k":["pie","pies","dolor de pie","dolor en el pie","pie y tobillo","juanete","juanetes","hallux valgus","metatarsalgia","metatarsos","dedos del pie","pie plano","pie cavo","planta","empeine","neuroma de morton","morton","pisada","especialista en pie"]},{"t":"Pádel y tenis","d":"Codo, muñeca o rodilla tocados tras el partido del fin de semana.","g":[["home","z-padel-y-tenis","¿Te sientes identificado?"]],"k":["padel","tenis","raqueta","pala","partido","pista","codo de tenista","epicondilitis","codo","muñeca","muñecas","gemelo","tennis leg","pickleball","squash","badminton"]},{"t":"Lesiones deportivas y rotura muscular","d":"Rotura fibrilar, tirón o sobrecarga; volver a entrenar sin miedo.","g":[["lp","muscular","Lesiones que tratamos"],["home","z-lesiones-deportivas","¿Te sientes identificado?"]],"k":["deporte","deportes","deportista","deportistas","lesion deportiva","lesiones deportivas","fisioterapia deportiva","fisio deportivo","rotura","rotura fibrilar","rotura muscular","roturas","fibrilar","tiron","desgarro","distension","elongacion","sobrecarga","sobrecargas","contractura","calambre","isquios","isquiotibiales","gemelo","gemelos","cuadriceps","aductor","aductores","pubalgia","ingle","futbol","futbolista","baloncesto","voleibol","voley","balonmano","rugby","running","correr","corredor","corredores","runner","trail","maraton","ciclismo","bici","crossfit","gimnasio","pesas","atleta","competicion"]},{"t":"Cirugías, postoperatorios y fracturas","d":"Rehabilitación antes y después de operarte, siempre con las pautas de tu cirujano.","g":[["lp","cirugias","Lesiones que tratamos"],["home","z-pre-y-postoperatorios","¿Te sientes identificado?"]],"k":["operacion","operaciones","operado","operada","me han operado","cirugia","cirugias","intervencion","postoperatorio","postoperatorios","post operatorio","preoperatorio","pre y post","rehabilitacion despues de operacion","protesis","protesis de rodilla","protesis de cadera","cadera","rodilla operada","ligamento cruzado","cruzado","lca","cruzado anterior","plastia","menisco","meniscectomia","artroscopia","fractura","fracturas","rotura de hueso","hueso roto","escayola","yeso","inmovilizacion","ferula","placa","tornillos","clavos","osteosintesis","juanete operado","hallux valgus operado","tendon de aquiles operado","cirujano","traumatologo","traumatologia","rehabilitacion"]},{"t":"Rehabilitación de lesiones y operaciones","d":"Te acompañamos fase a fase hasta que vuelves a tu actividad.","g":[["lp","","Lesiones y operaciones"]],"k":["rehabilitacion","rehabilitar","rehab","recuperacion","recuperarme","recuperar","lesion reciente","me he lesionado","me lesione","me acabo de lesionar","lesionado","accidente","caida","me he caido","golpe","traumatismo","volver a mi vida","volver a estar como antes"]},{"t":"Fisioterapia para el dolor crónico","d":"Dolor que dura meses o años y no termina de irse.","g":[["dc","","Dolor crónico"]],"k":["dolor cronico","cronico","dolor persistente","dolor de hace tiempo","dolor de años","llevo años con dolor","llevo meses con dolor","dolor que no se va","no se me quita","no se me pasa","siempre me duele","dolor constante","dolor continuo","fibromialgia","dolor de todo el cuerpo","sensibilizacion central"]},{"t":"Lo que nos diferencia","d":"Valoración completa con medición objetiva (dinamometría, My Jump Lab y ecografía), siempre el mismo fisio y sesiones individuales.","g":[["home","ventajas","Lo que nos diferencia"],["dc","ventajas","Dolor crónico · Lo que nos diferencia"],["lp","ventajas","Lesiones · Lo que nos diferencia"]],"k":["diferencia","diferencias","por que vosotros","por que elegiros","elegir","ventajas","valoracion","valoracion completa","evaluacion","medicion","medicion objetiva","medir","datos","dinamometria","dinamometro","fuerza","my jump","my jump lab","salto","app","ecografia","ecografo","mismo fisio","mismo fisioterapeuta","individual","sesion individual","personalizado"]},{"t":"¿Por qué persiste el dolor?","d":"¿Por qué el dolor no termina de irse? sistema nervioso, movimiento y parches.","g":[["dc","por-que","¿Por qué persiste el dolor?"]],"k":["por que me duele","por que me sigue doliendo","por que no se va","por que no se me quita","por que persiste el dolor","sistema nervioso","sensibilizacion","sensibilidad","alarma","circulo del dolor","miedo a moverme","miedo al movimiento","kinesiofobia","dolor y emociones","estres","parches","pastillas","analgesicos","antiinflamatorios","reposo"]},{"t":"¿Tiene solución un dolor que llevo años arrastrando?","d":"En la mayoría de los casos se puede mejorar mucho.","g":[["dc","p-tiene-solucion-un-dolor-que-llevo-anos-arrastr","Preguntas frecuentes"]],"k":["tiene solucion","tiene arreglo","tiene cura","se cura","se puede curar","curar","cura","curacion","solucion","para siempre","llevo años","me voy a curar","hay esperanza","se me quitara"]},{"t":"¿Cuándo empezaré a notar mejoría?","d":"Depende de cada caso; te damos una estimación honesta.","g":[["dc","p-cuando-empezare-a-notar-mejoria","Preguntas frecuentes"]],"k":["cuando notare mejoria","cuando voy a notar","mejoria","mejorar","resultados","cuando hay resultados","cuanto tarda en hacer efecto","efecto","notar cambios","cuando me encontrare mejor"]},{"t":"Tu recuperación, fase a fase","d":"Proteger, recuperar movimiento, ganar fuerza y volver a tu vida.","g":[["lp","fases","Fases de la recuperación"]],"k":["fases","fase","etapas","pasos de la recuperacion","proceso de recuperacion","como es la rehabilitacion","plan de rehabilitacion","proteger","movilidad","fuerza","readaptacion","readaptacion deportiva","vuelta al deporte","alta","alta deportiva","pruebas de fuerza","dinamometria","dinamometro","salto","equilibrio","recaer","recaida","miedo a recaer","volver a lesionarme"]},{"t":"Me acaban de operar. ¿Cuándo puedo empezar?","d":"Cuanto antes, siguiendo siempre las pautas de tu cirujano.","g":[["lp","p-me-acaban-de-operar-cuando-puedo-empezar","Preguntas frecuentes"],["home","p-me-acaban-de-operar-cuando-puedo-empezar","Preguntas frecuentes"]],"k":["me acaban de operar","recien operado","recien operada","cuando puedo empezar","cuando empiezo la rehabilitacion","cuando empezar","despues de la operacion","tras la operacion","puntos","grapas","cicatriz","herida","cuanto esperar"]},{"t":"¿Debo empezar la rehabilitación antes de operarme?","d":"Sí, siempre que sea posible y de acuerdo con tu cirujano.","g":[["lp","p-debo-empezar-la-rehabilitacion-antes-de-operar","Preguntas frecuentes"]],"k":["antes de operarme","antes de la operacion","antes de la cirugia","prehabilitacion","preoperatorio","prepararme para la operacion","me van a operar","me operan","lista de espera","voy a operarme"]},{"t":"¿Cuánto dura la rehabilitación?","d":"Depende de la lesión y de cómo responda tu cuerpo; te damos una estimación por fases.","g":[["lp","p-cuanto-dura-la-rehabilitacion","Preguntas frecuentes"]],"k":["cuanto dura la rehabilitacion","cuanto tarda","cuanto tardare","cuanto tiempo tardare","tiempo de recuperacion","cuanto se tarda en recuperar","plazos","semanas","meses","cuando estare bien","cuando me dan el alta"]},{"t":"¿Cómo sabremos que puedo volver a correr o a trabajar?","d":"Con pruebas adaptadas a lo que necesitas hacer, como la dinamometría isométrica.","g":[["lp","p-como-sabremos-que-puedo-volver-a-correr-o-a-tr","Preguntas frecuentes"]],"k":["volver a correr","volver a trabajar","cuando puedo volver","cuando vuelvo","alta deportiva","alta laboral","baja laboral","reincorporarme","reincorporacion","volver al trabajo","volver al gimnasio","pruebas de fuerza","dinamometria","dinamometro","test de fuerza","medir la fuerza","estoy preparado","luz verde"]},{"t":"¿Podré volver a hacer deporte?","d":"Es el objetivo con el que trabajamos en la última fase.","g":[["lp","p-podre-volver-a-hacer-deporte","Preguntas frecuentes"],["lp","fases","Fases de la recuperación"]],"k":["volver a hacer deporte","volver al deporte","volver a correr","volver a jugar","volver a entrenar","volver a competir","podre correr","podre jugar","hacer deporte","retomar el deporte","vuelta al deporte"]},{"t":"¿Duele la rehabilitación?","d":"Puede haber alguna molestia, siempre dentro de lo tolerable.","g":[["lp","p-duele-la-rehabilitacion","Preguntas frecuentes"]],"k":["duele","va a doler","dolera","es doloroso","doloroso","molesta","molestias","miedo al dolor","me hara daño","hace daño","duele la rehabilitacion","duele el tratamiento","duele la fisioterapia"]},{"t":"¿Escribes por un familiar?","d":"Si buscas rehabilitación para tu padre, tu madre u otro familiar, cuéntanos su caso.","g":[["lp","familiar","¿Escribes por un familiar?"]],"k":["familiar","familiares","mi padre","mi madre","mis padres","padre","madre","abuelo","abuela","abuelos","hijo","hija","marido","mujer","pareja","otra persona","escribo por otra persona","para un familiar","para mi padre","para mi madre","persona mayor operada"]},{"t":"Guía gratuita: 5 ejercicios para el dolor de la oficina","d":"Te la enviamos gratis por WhatsApp.","g":[["home","guia","Guía gratuita"],["dc","guia","Guía gratuita"]],"k":["guia","guia gratis","guia gratuita","gratis","gratuito","regalo","ejercicios gratis","pdf","descargar","descarga","recurso","recursos","ejercicios de oficina","ejercicios para la oficina","ejercicios de cuello","ejercicios para el cuello","ejercicios de espalda","ejercicios para la espalda","ejercicios en el trabajo","estiramientos oficina","teletrabajo"]},{"t":"Blog","d":"Artículos con respuestas a las dudas más habituales sobre dolor y lesiones.","g":[["blog","","Blog"]],"k":["blog","articulos","articulo","consejos","consejo","lecturas","leer","noticias","recursos","informacion","aprender","dudas","post","posts","entradas","novedades"]},{"t":"Dolor de cuello por el ordenador: lo que sí funciona","d":"Artículo del blog: postura, pausas, fuerza y cuándo consultar.","g":[["b-cuello","","Blog"]],"k":["articulo cuello","cuello ordenador","dolor de cuello por el ordenador","postura","postura correcta","postura perfecta","ergonomia","silla","pantalla","altura de la pantalla","pausas","pausas activas","teletrabajo","oficina","ejercicios para el cuello","dolor de cabeza por el ordenador","tension en los hombros"]},{"t":"Lumbalgia: ¿reposo o movimiento?","d":"Artículo del blog: qué hacer los primeros días y cuándo ir al médico.","g":[["b-lumbar","","Blog"]],"k":["articulo lumbalgia","reposo","reposo o movimiento","guardar reposo","cama","me quedo en la cama","me quedo quieto","que hago si me duele la espalda","me ha dado un tiron","lumbago que hacer","primeros dias","calor","hielo","resonancia","hernia en la resonancia","desgaste en la resonancia"]},{"t":"Esguince de tobillo: cuándo volver a correr","d":"Artículo del blog: qué recuperar antes de volver y señales de alarma.","g":[["b-esguince","","Blog"]],"k":["articulo esguince","volver a correr","cuando vuelvo a correr","cuando puedo correr","cuando puedo jugar","vuelta al deporte","esguince que hago","primeros dias esguince","hielo","apoyar el pie","puedo apoyar","recaida","volver a torcerme","fractura tobillo","no puedo apoyar"]},{"t":"Fascitis plantar: por qué duele al levantarte","d":"Artículo del blog: qué la empeora, qué hacer y cuándo consultar.","g":[["b-fascitis","","Blog"]],"k":["articulo fascitis","dolor al levantarte","dolor por la mañana en el pie","primeros pasos","talon por la mañana","zapatillas","calzado","cambio de calzado","minimalistas","descalzo","plantillas"]},{"t":"Aviso legal","d":"Titular de la web, datos de contacto, colegio profesional y hojas de reclamaciones.","g":[["aviso","","Aviso legal"]],"k":["aviso legal","legal","titular","propietario","empresa","razon social","nif","cif","datos fiscales","colegio profesional","profesion regulada","hojas de reclamaciones","hoja de reclamaciones","reclamacion","reclamaciones","queja","quejas","denuncia"]},{"t":"Política de privacidad","d":"Qué datos tratamos, para qué, cuánto tiempo y tus derechos.","g":[["priv","","Política de privacidad"]],"k":["privacidad","politica de privacidad","datos","datos personales","mis datos","proteccion de datos","rgpd","gdpr","lopd","lopdgdd","borrar mis datos","derechos","derecho de acceso","historia clinica","confidencialidad","secreto profesional"]},{"t":"Política de cookies","d":"Esta web no instala cookies que necesiten tu permiso.","g":[["cook","","Política de cookies"]],"k":["cookies","cookie","galletas","rastreo","seguimiento","analitica","publicidad"]},{"t":"Registro sanitario","d":"N.º de registro sanitario del centro (Comunidad de Madrid): CS14561.","g":[["home","contacto","Pie de página · Contacto"]],"k":["registro sanitario","numero de registro","autorizacion sanitaria","centro autorizado","licencia","legal","homologado"]},{"t":"Readaptación de lesiones","d":"La última parte de tu recuperación: volver a correr, saltar, jugar o bajar escaleras con seguridad. Se reserva como una sesión de fisioterapia.","g":[["lp","readaptacion","Rehabilitación de lesiones"]],"k":["readaptacion","readaptacion deportiva","readaptacion de lesiones","readaptacion de rodilla","readaptacion de tobillo","volver a correr","volver a entrenar","volver a jugar","volver al deporte","vuelta al deporte","retorno deportivo","despues de una lesion","alta deportiva","saltar","cambios de direccion","pesas","kettlebell","gimnasio","ejercicio","fuerza","my jump","dinamometria","prevenir recaidas","recaida"]}];          // entradas: t título, d descripción, g destinos [página,id,apartado], k palabras clave
  var PAGES = {"home":["/","Página principal"],"tec":["tecnicas-e-instalaciones.html","Técnicas e instalaciones"],"dc":["fisioterapia-dolor-cronico-san-agustin-del-guadalix.html","Dolor crónico"],"lp":["rehabilitacion-lesiones-operaciones-san-agustin-del-guadalix.html","Lesiones y operaciones"],"aviso":["aviso-legal.html","Aviso legal"],"priv":["privacidad.html","Política de privacidad"],"cook":["cookies.html","Política de cookies"],"cond":["condiciones.html","Condiciones de reserva y bonos"],"blog":["blog.html","Blog"],"b-cuello":["blog-dolor-de-cuello-ordenador.html","Blog"],"b-lumbar":["blog-lumbalgia-reposo-o-movimiento.html","Blog"],"b-esguince":["blog-esguince-tobillo-volver-a-correr.html","Blog"],"b-fascitis":["blog-fascitis-plantar-dolor-al-levantarte.html","Blog"]};        // página -> [archivo, nombre]
  var HERE = window.HG_PAGE || 'home';
  var WA = 'https://wa.me/34669992941?text=';
  var STOP = ('de del la las el los lo un una unos unas y e o u a al en con por para se me mi mis te tu tus su sus es son '+
    'le les hay si mas muy ya yo os nos vosotros vosotras eso esto este esta estos estas ese esa hola buenas quiero quisiera '+
    'saber puedo puede podeis tengo tiene teneis algo alguna algun sobre the cual cuales ser estar soy estoy '+
    'ha he has han hemos habeis duele duelen molesta molestan pasa ocurre favor gracias necesito fisio fisioterapia fisioterapeuta fisioterapeutas').split(' ');
  var STOPS = {}; STOP.forEach(function(w){STOPS[w]=1;});

  function norm(s){
    return (s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')
      .replace(/ñ/g,'n').replace(/[^a-z0-9]+/g,' ').trim();
  }
  function toks(s){ var t = norm(s).split(' ').filter(Boolean); var f = t.filter(function(w){return !STOPS[w];}); return f.length ? f : t; }
  function stem(w){ return w.length > 4 ? w.replace(/(es|s)$/,'') : w; }
  // distancia de Damerau-Levenshtein (versión OSA), con corte rápido
  function dist(a,b,max){
    if (Math.abs(a.length-b.length) > max) return max+1;
    var d=[], i, j;
    for (i=0;i<=a.length;i++){ d[i]=[i]; }
    for (j=0;j<=b.length;j++){ d[0][j]=j; }
    for (i=1;i<=a.length;i++){
      var rowMin = 99;
      for (j=1;j<=b.length;j++){
        var c = a[i-1]===b[j-1] ? 0 : 1;
        d[i][j] = Math.min(d[i-1][j]+1, d[i][j-1]+1, d[i-1][j-1]+c);
        if (i>1 && j>1 && a[i-1]===b[j-2] && a[i-2]===b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2]+1);
        if (d[i][j] < rowMin) rowMin = d[i][j];
      }
      if (rowMin > max) return max+1;
    }
    return d[a.length][b.length];
  }

  // preparar índice
  var DF = {}, N = IDX.length;
  IDX.forEach(function(e){
    var set = {};
    e.ph = e.k.map(function(k){ return toks(k).join(' '); });
    e.ph.concat([toks(e.t).join(' ')]).forEach(function(p){ p.split(' ').forEach(function(w){ if (w) set[w]=1; }); });
    e.tk = Object.keys(set);
    e.tk.forEach(function(w){ DF[w] = (DF[w]||0) + 1; });
  });
  function idf(w){ return Math.log(1 + N/(DF[w]||1)); }

  function tokScore(q, w){
    if (q === w) return 1;
    if (stem(q) === stem(w)) return 0.95;
    if (q.length >= 3 && w.indexOf(q) === 0) return 0.8;              // escribiendo: «preci» -> precios
    var max = q.length <= 3 ? 0 : (q.length <= 5 ? 1 : 2);
    if (!max) return 0;
    var d = dist(q, w, max);
    if (d <= max) return d === 1 ? 0.75 : 0.55;
    return 0;
  }
  function search(query){
    var qt = toks(query); if (!qt.length) return [];
    var qj = qt.join(' ');
    var res = [];
    IDX.forEach(function(e){
      var score = 0, hit = 0;
      qt.forEach(function(q){
        var best = 0;
        for (var i=0;i<e.tk.length;i++){
          var s = tokScore(q, e.tk[i]);
          if (s) { s *= idf(e.tk[i]); if (s > best) best = s; }
        }
        if (best) { hit++; score += best; }
      });
      if (!hit) return;
      e.ph.forEach(function(p){
        if (!p) return;
        if (p === qj) score += 4;
        else if (p.indexOf(' ') > 0 && (' '+qj+' ').indexOf(' '+p+' ') > -1) score += 2;
        else if (qj.length >= 4 && p.indexOf(qj) === 0) score += 1;
      });
      var cov = hit / qt.length;
      score = score * (0.4 + 0.6*cov) / Math.sqrt(qt.length);
      if (e.g.some(function(g){ return g[0] === HERE; })) score *= 1.08;
      res.push({e:e, s:score});
    });
    res.sort(function(a,b){ return b.s - a.s; });
    if (!res.length || res[0].s < 1.1) return [];
    var top = res[0].s;
    return res.filter(function(r){ return r.s >= top*0.45; }).slice(0, 6);
  }

  // destino preferido: el de esta misma página si existe
  function target(e){
    var g = e.g.filter(function(x){ return x[0] === HERE; })[0] || e.g[0];
    var file = PAGES[g[0]][0];
    var same = g[0] === HERE;
    return { href: (same ? '' : file) + (g[1] ? '#'+g[1] : (same ? '#inicio' : '')), same: same, id: g[1], where: g[2], page: PAGES[g[0]][1] };
  }

  // abrir el desplegable al que se llega y marcarlo un momento
  function reveal(id){
    if (!id) return;
    var el = document.getElementById(id); if (!el) return;
    if (el.tagName === 'DETAILS') el.open = true;
    var p = el.parentElement;
    while (p) { if (p.tagName === 'DETAILS') p.open = true; p = p.parentElement; }
    var inner = el.querySelector && el.classList.contains('lcard') ? el.querySelector('details') : null;
    if (inner) inner.open = true;
    el.classList.remove('s-flash'); void el.offsetWidth; el.classList.add('s-flash');
  }
  function onHash(){ var id = decodeURIComponent(location.hash.slice(1)); if (id) reveal(id); }
  window.addEventListener('hashchange', onHash);
  if (location.hash) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', onHash); else onHash(); }

  window.hgSearch = search;

  // ---------------- Compartir una tarjeta (sin salir de la página)
  var SHARE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
  var pop = null;
  var popBtn = null;
  function closePop(back){ if (pop) { pop.remove(); pop = null; if (popBtn) { popBtn.setAttribute('aria-expanded','false'); if (back) popBtn.focus(); } } }
  document.addEventListener('click', function(e){
    var b = e.target.closest('.js-share');
    if (!b) { if (pop && !e.target.closest('.sh-pop')) closePop(); return; }
    e.preventDefault(); e.stopPropagation();
    var url = new URL(b.getAttribute('data-url'), location.href).href;
    var title = b.getAttribute('data-title');
    var text = 'Mira esto, creo que te puede interesar: ' + title + ' · Hingabe Fisioterapia (San Agustín del Guadalix)';
    track('compartir');
    if (navigator.share && matchMedia('(pointer:coarse)').matches) {
      // si el navegador no deja usar el menú de compartir (p. ej. dentro de una vista previa), se muestra el desplegable propio
      try {
        navigator.share({ title: title + ' · Hingabe Fisioterapia', text: text, url: url })
          .catch(function(err){ if (!err || err.name !== 'AbortError') showPop(b, url, title, text); });
        return;
      } catch (x) {}
    }
    showPop(b, url, title, text);
  });
  function showPop(b, url, title, text){
    closePop();
    pop = document.createElement('div'); pop.className = 'sh-pop'; popBtn = b; b.setAttribute('aria-expanded','true');
    pop.innerHTML = '<a target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(text+' '+url)+'">WhatsApp</a>'+
      '<button type="button" class="sh-copy">Copiar enlace</button>'+
      '<a href="mailto:?subject='+encodeURIComponent(title+' · Hingabe Fisioterapia')+'&body='+encodeURIComponent(text+'\n\n'+url)+'">Correo</a>';
    b.parentNode.insertBefore(pop, b.nextSibling);
    pop.querySelector('.sh-copy').addEventListener('click', function(ev){
      ev.stopPropagation(); var btn = this;
      function ok(){ btn.textContent = '¡Enlace copiado!'; btn.setAttribute('aria-live','polite'); setTimeout(function(){ closePop(true); }, 1400); }
      function manual(){   // sin acceso al portapapeles: mostrar el enlace seleccionado para copiarlo a mano
        var i = document.createElement('input'); i.type = 'text'; i.readOnly = true; i.value = url; i.className = 'sh-url'; i.setAttribute('aria-label','Enlace para copiar');
        btn.replaceWith(i); i.focus(); i.select();
      }
      try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(ok, manual); else manual(); } catch (x) { manual(); }
    });
    pop.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setTimeout(closePop, 0); }); });
    var first = pop.querySelector('a'); if (first) first.focus();
  }
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') { if (pop) closePop(true); if (mpop) closeMap(true); } });

  // ---------------- «Cómo llegar»: elegir app de mapas en el móvil
  var ADDR = 'Urb. Los Pórticos, C. de la Soledad, 7, Loc 7, 28750 San Agustín del Guadalix, Madrid';
  var LL = '40.6793036,-3.616294';
  var ADDR_Q = ADDR;
  var mpop = null, mBtn = null;
  function isIOS(){ return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
  function isAndroid(){ return /Android/i.test(navigator.userAgent); }
  function closeMap(back){ if (mpop) { mpop.remove(); mpop = null; if (mBtn) { mBtn.setAttribute('aria-expanded','false'); if (back) mBtn.focus(); } } }
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href*="google.com/maps/search"],a[href*="google.com/maps/dir"]');
    if (!a) { if (mpop && !e.target.closest('.mp-pop')) closeMap(); return; }
    if (!matchMedia('(pointer:coarse)').matches) return;          // en ordenador: Google Maps directamente
    e.preventDefault(); e.stopPropagation();
    if (mpop && mBtn === a) { closeMap(true); return; }
    closeMap(); mBtn = a; a.setAttribute('aria-expanded','true');
    var q = encodeURIComponent(ADDR_Q);
    var items = [['Google Maps','https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(LL)],
                 ['Waze','https://waze.com/ul?ll='+encodeURIComponent(LL)+'&navigate=yes']];
    if (isIOS()) items.push(['Apple Maps','https://maps.apple.com/?daddr='+encodeURIComponent(LL)+'&q='+encodeURIComponent('Hingabe Fisioterapia')]);
    if (isAndroid()) items.push(['Otra app de mapas','geo:'+LL+'?q='+encodeURIComponent(LL+'(Hingabe Fisioterapia)')]);
    mpop = document.createElement('div'); mpop.className = 'sh-pop mp-pop';
    mpop.innerHTML = '<span class="mp-t">Abrir en:</span>' + items.map(function(it){
      return '<a href="'+it[1]+'"'+(it[1].indexOf('geo:')===0?'':' target="_blank" rel="noopener"')+'>'+it[0]+'</a>'; }).join('');
    a.parentNode.insertBefore(mpop, a.nextSibling);
    mpop.querySelectorAll('a').forEach(function(x){ x.addEventListener('click', function(){ setTimeout(function(){ closeMap(); }, 0); }); });
    mpop.querySelector('a').focus();
  }, true);

  // ---------------- Flechas atrás / adelante dentro de la web (móvil)
  (function(){
    var KEY = 'hg-nav', mem = null;
    function load(){ try { var v = sessionStorage.getItem(KEY); return v ? JSON.parse(v) : mem; } catch (e) { return mem; } }
    function save(o){ mem = o; try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
    function here(){ return location.pathname + location.search + location.hash; }
    var st = load() || { s: [], i: -1, go: null };
    var host = document.querySelector('header.nav') || document.querySelector('header');
    var box = null, bBack, bFwd;
    if (host) {
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      box = document.createElement('div'); box.className = 'hg-arrows';
      box.innerHTML = '<button type="button" class="hg-a" aria-label="Volver atrás">‹</button><button type="button" class="hg-a" aria-label="Ir adelante">›</button>';
      host.insertBefore(box, host.firstChild);
      bBack = box.children[0]; bFwd = box.children[1];
      bBack.addEventListener('click', function(){ if (st.i > 0) go(st.i - 1); });
      bFwd.addEventListener('click', function(){ if (st.i < st.s.length - 1) go(st.i + 1); });
    }
    function paint(){
      if (!box) return;
      bBack.disabled = !(st.i > 0);
      bFwd.disabled = !(st.i < st.s.length - 1);
      box.classList.toggle('off', bBack.disabled && bFwd.disabled);   // al entrar en la web no se muestran
    }
    function record(){
      var h = here();
      if (st.go != null) {                       // llegada mediante nuestras flechas
        st.i = st.go; st.go = null;
        if (st.s[st.i] !== h) { st.s = st.s.slice(0, st.i); st.s.push(h); st.i = st.s.length - 1; }
        else if (st.y && st.y[st.i] != null && !location.hash) { var yy = st.y[st.i]; var sc = function(){ window.scrollTo(0, yy); }; if (document.readyState === 'complete') sc(); else window.addEventListener('load', function(){ setTimeout(sc, 0); }); }
      } else if (st.s[st.i] !== h) {            // salto nuevo dentro de la web
        if (st.y) for (var kk in st.y) if (+kk > st.i) delete st.y[kk];
        st.s = st.s.slice(0, st.i + 1); st.s.push(h); st.i = st.s.length - 1;
      }
      if (st.s.length > 60) { var cut = st.s.length - 60; st.s = st.s.slice(cut); st.i -= cut; }
      save(st); paint();
    }
    function go(idx){
      var t = st.s[idx]; if (!t) return;
      st.y = st.y || {}; st.y[st.i] = Math.round(window.scrollY);
      st.go = idx; save(st);
      var k = t.indexOf('#'), tp = k > -1 ? t.slice(0, k) : t, th = k > -1 ? t.slice(k) : '';
      if (tp === location.pathname + location.search) {
        if (th) {
          if (location.hash === th) { record(); var el = document.getElementById(th.slice(1)); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
          else location.hash = th.slice(1);
        } else { history.pushState(null, '', tp); window.scrollTo({ top: 0, behavior: 'smooth' }); record(); }
      } else location.href = t;
    }
    window.addEventListener('hashchange', record);
    window.addEventListener('pagehide', function(){ st.y = st.y || {}; st.y[st.i] = Math.round(window.scrollY); save(st); });
    record();
  })();
  // interfaz
  var box = document.getElementById('sbox'); if (!box) return;
  var inp = document.getElementById('s-in'), list = document.getElementById('s-res'),
      none = document.getElementById('s-none'), acts = document.getElementById('s-acts'),
      hint = document.getElementById('s-hint'), nwa = document.getElementById('s-nwa'), lastFocus = null;
  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function open(){
    lastFocus = document.activeElement;
    var mn = document.getElementById('mnav'), mb = document.getElementById('menu-btn');
    if (mn && mn.classList.contains('open')) { mn.classList.remove('open'); if (mb) mb.setAttribute('aria-expanded','false'); }
    box.hidden = false; document.documentElement.classList.add('s-lock');
    [].forEach.call(document.body.children, function(c){ if (c !== box && c.tagName !== 'SCRIPT') { c.setAttribute('inert',''); c.dataset.hgInert = '1'; } });
    setTimeout(function(){ inp.focus(); }, 30); render();
  }
  function close(){ box.hidden = true; document.documentElement.classList.remove('s-lock');
    [].forEach.call(document.querySelectorAll('[data-hg-inert]'), function(c){ c.removeAttribute('inert'); delete c.dataset.hgInert; }); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  document.querySelectorAll('.js-search').forEach(function(b){ b.addEventListener('click', function(e){ e.preventDefault(); open(); }); });
  box.addEventListener('click', function(e){ if (e.target === box || e.target.closest('.s-x')) close(); });
  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape' && !box.hidden) close();
    if (e.key === 'Tab' && !box.hidden) {
      var f = [].filter.call(box.querySelectorAll('a[href],button:not([disabled]),input,[tabindex]:not([tabindex="-1"])'), function(x){ return x.offsetParent !== null; });
      if (f.length) { var fi = f[0], la = f[f.length-1];
        if (e.shiftKey && document.activeElement === fi) { e.preventDefault(); la.focus(); }
        else if (!e.shiftKey && document.activeElement === la) { e.preventDefault(); fi.focus(); } }
    }
    if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !/input|textarea/i.test((e.target.tagName||'')))) { if (box.hidden) { e.preventDefault(); open(); } }
  });
  var t;
  inp.addEventListener('input', function(){ clearTimeout(t); t = setTimeout(render, 90); });
  inp.addEventListener('keydown', function(e){
    if (e.key === 'Enter') { var a = list.querySelector('a'); if (a) { e.preventDefault(); a.click(); } }
    if (e.key === 'ArrowDown') { var a2 = list.querySelector('a'); if (a2) { e.preventDefault(); a2.focus(); } }
  });
  list.addEventListener('keydown', function(e){
    var as = [].slice.call(list.querySelectorAll('a')), i = as.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && i < as.length-1) { e.preventDefault(); as[i+1].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); if (i > 0) as[i-1].focus(); else inp.focus(); }
  });
  box.querySelectorAll('.s-btns a').forEach(function(a){ a.addEventListener('click', function(){ setTimeout(close, 0); }); });
  box.querySelectorAll('.s-sug button').forEach(function(b){ b.addEventListener('click', function(){ inp.value = b.textContent; render(); inp.focus(); }); });

  function render(){
    var q = inp.value.trim();
    if (q.length < 2) { list.innerHTML = ''; none.hidden = true; acts.hidden = true; hint.hidden = false; return; }
    hint.hidden = true;
    var r = search(q);
    if (!r.length) {
      list.innerHTML = ''; acts.hidden = true; none.hidden = false;
      document.getElementById('s-q').textContent = q;
      nwa.href = WA + encodeURIComponent('Hola, estaba buscando en la web «' + q + '» y no lo he encontrado. ¿Me podéis ayudar?');
      track('buscador-sin-resultado');
      return;
    }
    none.hidden = true; acts.hidden = false;
    list.innerHTML = r.map(function(x){
      var g = target(x.e);
      return '<li><a href="'+esc(g.href)+'" data-id="'+esc(g.id||'')+'" data-same="'+(g.same?1:0)+'">'+
        '<b>'+esc(x.e.t)+'</b><span class="s-w">'+esc(g.where)+(g.same ? '' : ' · '+esc(g.page))+'</span>'+
        '<span class="s-d">'+esc(x.e.d)+'</span></a></li>';
    }).join('');
  }
  list.addEventListener('click', function(e){
    var a = e.target.closest('a'); if (!a) return;
    track('buscador-resultado');
    if (a.getAttribute('data-same') === '1') {
      e.preventDefault(); close();
      var id = a.getAttribute('data-id') || 'inicio';
      if (location.hash === '#'+id) { var el = document.getElementById(id); if (el) el.scrollIntoView({behavior:'smooth', block:'start'}); reveal(id); }
      else location.hash = id;
    }
  });
  function track(n){ try { if (window.plausible) window.plausible(n); else if (window.umami) window.umami.track(n); } catch(e){} }
})();

/* Medición de botones en Google Analytics (mismos eventos y parámetros que /apertura: landing y zona).
   Solo envía si GA está cargado, es decir, si la persona ha aceptado las cookies de estadística. */
(function(){
  var P = window.HG_PAGE || 'home';
  var LAND = P === 'home' ? 'home' : ((location.pathname.split('/').pop() || '').replace(/\.html$/,'') || P);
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
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a'); if(!a || !window.gtag) return;
    var h = a.getAttribute('href') || '', n = null;
    if(h.indexOf('fisioos') > -1 || a.classList.contains('js-res')) n = 'reserva_online';
    else if(h.indexOf('wa.me') > -1) n = /regalar/.test(decodeURIComponent(h)) ? 'whatsapp_regalo' : 'whatsapp_cita';
    else if(h.indexOf('tel:') === 0) n = 'llamada';
    else if(h.indexOf('google.com/maps') > -1) n = 'como_llegar';
    if(n) try{ window.gtag('event', n, {landing: LAND, zona: zone(a), transport_type: 'beacon'}); }catch(err){}
  }, true);
})();
