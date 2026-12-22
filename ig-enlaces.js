/* Enlaces de la bio de Instagram (/ig).
   Una línea por publicación. La MÁS NUEVA, ARRIBA del todo.
   - codigo: el mismo que pones en el texto del post («Enlace en la bio: P003»). Sale en Analytics y Umami.
   - titulo: corto, lo que verá la persona en el botón.
   - img: miniatura cuadrada en img/ig/ (opcional; si no hay, sale el símbolo de Hingabe).
   - destino: una página de la web ('/', '/#precios', '/tecnicas-e-instalaciones.html'...)
     o un WhatsApp con texto ya escrito: 'wa:Hola, Marcos. Vengo de Instagram y...'
   Ejemplos de prueba: cámbialos por los reales. */
var IG_ENLACES = [
  { codigo: 'P002', titulo: 'Qué pasa en tu primera sesión', img: 'img/card-lumbar.webp', destino: '/#faq' },
  { codigo: 'P001', titulo: 'Cuéntanos tu caso por WhatsApp', img: '', destino: 'wa:Hola, Marcos. Vengo de Instagram y me gustaría contarte mi caso.' }
];
