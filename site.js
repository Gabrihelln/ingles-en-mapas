{
const capas=[["mapa-3", "Mapa 3 · Saludos"], ["mapa-27", "Mapa 27 · Pronombres objeto"], ["mapa-48", "Mapa 48 · Pronunciación del -ED"], ["in-bono-1", "Bono 1 · Guía de Pronunciación"], ["mapa-77", "Mapa 77 · El verbo TAKE"], ["mapa-102", "Mapa 102 · What y which"], ["mapa-131", "Mapa 131 · Much, many, a lot of"], ["in-bono-3", "Bono 3 · 50 Falsos Amigos"], ["mapa-160", "Mapa 160 · La comida"], ["mapa-188", "Mapa 188 · El clima en detalle"], ["mapa-221", "Mapa 221 · Pedir en el restaurante"], ["mapa-245", "Mapa 245 · Assist vs attend"], ["in-bono-2", "Bono 2 · 100 Frases para Viajar"], ["in-bono-4", "Bono 4 · Respuestas del Cuaderno"]];
const ico={
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
  ear:'<path d="M7 10a5 5 0 1 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 10a2 2 0 1 1 4 0"/>',
  pic:'<path d="M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5"/><circle cx="15" cy="9" r="1.5"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  ex:'<path d="M9 4h6v3H9zM7 5H5v16h14V5h-2M8 12l2 2 4-4M8 17h8"/>',
  warn:'<path d="M12 3 2 20h20zM12 10v4M12 17v.5"/>'};
const feat=[
  ['map','Un tema por mapa','Cada mapa explica un solo tema, en una página, con el tema en el centro y cajas numeradas alrededor.'],
  ['ear','Pronunciación como suena','Las palabras y expresiones clave vienen con la pronunciación escrita con letras del español: “gud mórning”, “zénk iu”.'],
  ['pic','Dibujos que ayudan a recordar','Muchas ilustraciones en cada página para que la palabra quede asociada a una imagen.'],
  ['chat','Ejemplos de la vida real','Frases que vas a usar en el trabajo, en viajes y en conversaciones, con su traducción.'],
  ['ex','“Practica ahora”','4 ejercicios cortos al final de cada mapa para fijar el tema en el momento.'],
  ['warn','Los errores del hispanohablante','Las trampas que el español nos pone, avisadas en cada mapa y en un bloque solo para ellas.']];
const benef=[
  ['Entiende la gramática de un vistazo','sin leer páginas y páginas de teoría.'],
  ['Pronuncia sin miedo','leyendo cada palabra como suena, aunque nunca hayas tenido clases.'],
  ['Aprende el vocabulario por temas','comida, trabajo, viajes, casa, salud y más, siempre con dibujos.'],
  ['Arma frases y preguntas completas','con los verbos, los tiempos y las palabras que más se usan.'],
  ['Deja de cometer los errores típicos','que delatan al hispanohablante, como “I have 25 years”.'],
  ['Estudia a tu ritmo, 10 minutos al día','un mapa por vez, en el celular o impreso.']];
const ideal=[
  ['Empezó inglés varias veces y siempre lo dejó','Quiere un camino visual y corto, un tema por página, para no abandonar otra vez.'],
  ['Entiende algo, pero le da vergüenza hablar','Quiere saber cómo suena cada palabra antes de abrir la boca.'],
  ['Necesita inglés para el trabajo','Quiere las frases y el vocabulario que se usan en correos, reuniones y entrevistas.'],
  ['Va a viajar pronto','Quiere pedir comida, hacer check-in y pedir ayuda sin depender del traductor.'],
  ['Aprende mejor con imágenes','Recuerda más lo que ve en un mapa con dibujos que lo que lee en una lista.'],
  ['Ayuda a sus hijos con las tareas','Quiere un material claro para repasar juntos, en español y con ejemplos.']];
const receber=[
  ['250 Mapas Visuales en PDF','Un tema por página, en formato horizontal, con dibujos, cajas de colores y conectores.'],
  ['10 Bloques en Orden','Primeros pasos, to be y to have, tiempos verbales, verbos, preguntas, preposiciones, adjetivos, vocabulario, conversaciones y errores típicos.'],
  ['Pronunciación Como Suena','Las palabras y expresiones clave escritas como se pronuncian, con letras del español.'],
  ['Ejemplos con Traducción','Frases de la vida real para usar en el trabajo, en viajes y en el día a día.'],
  ['1.000 Ejercicios “Practica ahora”','Cuatro ejercicios al final de cada mapa para fijar el tema.'],
  ['En el Celular o Impreso','PDF para leer en el celular, la tableta o la computadora, o imprimir.']];
const base=['250 mapas visuales en PDF','10 bloques del inicio al intermedio','Pronunciación escrita como suena en español','Dibujos, ejemplos y traducción en cada mapa','1.000 ejercicios “Practica ahora”','PDF para el celular, la tableta o la computadora','Acceso inmediato en tu correo','Pago único, sin mensualidades'];
const bonus=[
  {img:'bono-1',t:'Guía de Pronunciación para Hispanohablantes',short:'Guía de Pronunciación',v:'US$ 9',
   d:'Los 18 sonidos del inglés que no existen en español, explicados paso a paso: cómo poner la boca, cómo se escriben como suenan y las palabras para practicar cada uno.',
   c:['18 sonidos difíciles, uno por página','La TH, la V y la B, las vocales cortas y largas','Plan de práctica de pronunciación']},
  {img:'bono-2',t:'100 Frases para Viajar',short:'100 Frases para Viajar',v:'US$ 7',
   d:'Todo lo que necesitas decir en el aeropuerto, el hotel, el restaurante, las compras y la calle, con la pronunciación como suena y una tarjeta para llevar en el viaje.',
   c:['100 frases en 10 situaciones','Pronunciación y traducción en cada frase','Tarjeta de bolsillo para imprimir']},
  {img:'bono-3',t:'50 Falsos Amigos Español-Inglés',short:'50 Falsos Amigos',v:'US$ 5',
   d:'Palabras que parecen español pero significan otra cosa. Cada una con el dibujo del error tachado y el dibujo correcto al lado, para que no lo olvides nunca.',
   c:['50 falsos amigos, 2 por página','Error y significado real lado a lado','Test final de 20 preguntas']},
  {img:'bono-4',t:'Cuaderno de Ejercicios con Respuestas',short:'Cuaderno de Ejercicios con Respuestas',v:'US$ 7',
   d:'Las respuestas de los 1.000 ejercicios “Practica ahora” de los mapas, más 120 ejercicios extra de repaso por bloque, con su respuesta, para corregirte solo.',
   c:['Respuestas de los 1.000 ejercicios','120 ejercicios extra de repaso','Registro de progreso por bloque']}
];
const faq=[
  ['¿Necesito saber algo de inglés para empezar?','No. Los mapas empiezan desde el alfabeto y los saludos, y todo está explicado en español. Si ya sabes algo, puedes ir directo al bloque que necesites.'],
  ['¿El material es físico o digital? ¿Puedo verlo en el celular?','Es 100% digital. Son PDF en formato horizontal para ver en el celular, la tableta o la computadora, y también puedes imprimir los mapas que quieras.'],
  ['¿Cómo funciona la pronunciación “como suena”?','Al lado de las palabras y expresiones clave en inglés está escrito cómo se dice con letras del español, por ejemplo “thank you” = “zénk iu”. Así lees en voz alta sin adivinar.'],
  ['¿Cuál es la diferencia entre el Plan Básico y el Plan Completo?','El Plan Básico tiene los 250 mapas visuales. El Plan Completo tiene los 250 mapas y además 4 bonos: Guía de Pronunciación, 100 Frases para Viajar, 50 Falsos Amigos y el Cuaderno con las respuestas de los ejercicios, por solo US$ 4 más.'],
  ['¿Cómo recibo el material?','Apenas se confirma el pago, el acceso llega al correo que indiques en la compra.'],
  ['¿Puedo comprar desde mi país?','Sí. El precio está en dólares y funciona desde cualquier país de América Latina. Tu banco hace la conversión a tu moneda local.'],
  ['¿Cómo funciona la garantía?','Tienes 7 días para conocer el material. Si no te gusta, pide el reembolso dentro de ese plazo y te devolvemos todo el valor.']];

const $=s=>document.querySelector(s);
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ico[k]}</svg>`;
const fig=(f,a,h)=>`<figure${h?' aria-hidden="true"':''}><img src="assets/${f}-560.webp" alt="${h?'':'Página: '+a}" loading="lazy"><figcaption class="cap">${a}</figcaption></figure>`;
$('#rail').innerHTML='<div class="rail-track">'+capas.map(([f,a])=>fig(f,a)).join('')+capas.map(([f,a])=>fig(f,a,1)).join('')+'</div>';
$('#feat').innerHTML=feat.map(([i,t,d])=>`<div class="card">${svg(i)}<h3>${t}</h3><p>${d}</p></div>`).join('');
$('#benef').innerHTML=benef.map(([b,t])=>`<li><b>${b}</b> ${t}</li>`).join('');
$('#ideal').innerHTML=ideal.map(([t,d])=>`<div><i>✓</i><h3>${t}</h3><p>${d}</p></div>`).join('');
$('#receber').innerHTML=receber.map(([b,t])=>`<li><b>${b}</b><br>${t}</li>`).join('');
$('#bonus').innerHTML=bonus.map((b,n)=>`<article class="b"><span class="num">Bono 0${n+1}</span><img class="cover" src="assets/${b.img}-480.webp" alt="${b.t}"><h3>${b.t}</h3><p>${b.d}</p><ul class="checks">${b.c.map(x=>`<li>${x}</li>`).join('')}</ul><footer><span class="old">De <s>${b.v}</s> gratis en el</span><b>Plan completo</b></footer></article>`).join('');
document.querySelectorAll('[data-list=base]').forEach(u=>u.innerHTML=base.map(x=>`<li>${x}</li>`).join(''));
$('#semBonus').innerHTML=bonus.map(b=>`<li>${b.short}</li>`).join('');
$('#comBonus').innerHTML=bonus.map((b,n)=>`<li><b>Bono 0${n+1}:</b> ${b.short}</li>`).join('');
$('#faq').innerHTML=faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('');
}

// Links del checkout. Pega aquí los links cuando los tengas.
const CHECKOUT = {
  basico: "https://pay.kiwify.com/BbmMLlx",   // Plan Básico · US$ 5
  completo: "https://pay.kiwify.com/P2EquUD"  // Plan Completo · US$ 9
};

// Pasa al checkout los parámetros que vinieron del anuncio (UTM, fbclid, etc.) para no perder el rastreo.
function linkCheckout(base) {
  const url = new URL(base);
  new URLSearchParams(location.search).forEach((valor, chave) => {
    if (!url.searchParams.has(chave)) url.searchParams.append(chave, valor);
  });
  return url.href;
}

document.querySelectorAll("a[data-checkout]").forEach(link => {
  const plano = link.dataset.checkout;
  if (CHECKOUT[plano] && CHECKOUT[plano].startsWith("https://")) link.href = linkCheckout(CHECKOUT[plano]);
  // Cuenta en Meta quién hizo clic para ir al checkout. Evento propio para no duplicar el InitiateCheckout del checkout.
  link.addEventListener("click", () => {
    if (typeof fbq === "function") fbq("trackCustom", "CliqueCheckout", { plano });
  });
});
