/* ============================================================
   RECUERDOS.JS: momentos icónicos en 16-bit.
   Lo primero (RECUERDOS) es lo único que voy a editar yo.
   Cada recuerdo es un cuadro en la pantalla de inicio. Al tocarlo se abre
   su escena: la imagen grande, sus dos personajes y su música.
   Con las flechas (o deslizando el dedo) paso al recuerdo del lado,
   y la música cambia sola.
   ============================================================ */

/* ---------- 1. LO QUE PUEDO EDITAR ---------- */

/* Cada recuerdo tiene:
   titulo     → el nombre del recuerdo
   fecha      → (opcional) texto libre, por ejemplo "7 de diciembre de 2025"
   texto      → lo que quiero contar de ese momento (se usa solo si no hay "dialogos")
   dialogos   → (opcional) lo que se va diciendo, una frase tras otra, letra por letra y con sonido.
                Cada frase es { quien: 0, texto: "..." }.  quien: 0 = el personaje de la izquierda (Willy),
                1 = el de la derecha (Cami). El que habla salta mientras escribe y, al terminar,
                pasa solo a la siguiente frase (o toco el cuadro para adelantar).
   imagen     → la foto o dibujo. La guardo en la carpeta "fotos/recuerdos".
                Si la dejo vacía o el archivo no está todavía, se ve un marquito esperando la imagen.
   musica     → el mp3 de ese recuerdo. Lo guardo en la carpeta "musica".
                Si lo dejo vacío o el archivo no está, suena una melodía de 8 bits para que nunca quede en silencio.
   cancion    → el nombre de la canción que se muestra abajo
   personajes → los dos personajes de la escena (siempre dos).
                  nombre → lo que dice debajo de cada uno
                  src    → su imagen (mejor PNG o GIF sin fondo), en la carpeta "fotos/personajes".
                           Si queda vacío, se ve un muñequito pixel de ejemplo.
                  srcHabla → (opcional) su animación de cuando habla (GIF). Mientras dice una frase se ve
                           esta animación y, al terminar, vuelve a su animación de siempre (src).
                  escalaHabla → (opcional) si su animación de hablar trae dibujitos alrededor y está en un lienzo más
                           grande, con este número (por ejemplo 1.15) el personaje se ve del mismo tamaño que el normal
                  espejo → true para que mire hacia el otro lado (opcional)
   En una frase de "dialogos" puedo poner animar: false para que el personaje siga con su animación normal mientras habla.

   Para agregar un recuerdo nuevo: copio un bloque { ... } completo, le pongo una coma
   y cambio los textos. La pantalla de inicio se acomoda sola. */
var RECUERDOS = [
  {
    titulo: "Nuestra primera cita",
    fecha: "",
    texto: "Aquí cuento qué pasó este día y por qué es tan especial para nosotros.",
    dialogos: [
      { quien: 0, texto: "Este recuerdo... ¿cómo empezar? Empezó muy genial." },
      { quien: 0, texto: "No me arrepiento de haberte conocido, y realmente fue nuestra primera cita." },
      { quien: 0, texto: "En serio, te veía realmente muy bonita con ese vestido. Me encanta, de verdad." },
      { quien: 0, texto: "Te amo, mi Cami. Gracias por esperarme y tenerme paciencia." }
    ],
    imagen: "fotos/recuerdos/recuerdo1.jpg",
    musica: "musica/recuerdo1.mp3",
    cancion: "The Cure - Lullaby (8 bits)",
    personajes: [
      { nombre: "Willy", src: "fotos/personajes/willy.webp", srcHabla: "fotos/personajes/willy-habla.webp" },
      { nombre: "Cami", src: "fotos/personajes/cami.webp" }
    ]
  },
  {
    titulo: "Tu sonrisa en video",
    fecha: "",
    texto: "Otro momento que no se nos va a olvidar nunca.",
    dialogos: [
      { quien: 0, texto: "...", animar: false },
      { quien: 0, texto: "Oh... ¡sales de verdad! Sales muy hermosa." },
      { quien: 0, texto: "Me encanta, te amo, me encanta." },
      { quien: 0, texto: "Me gusta tu sonrisa, me encanta." },
      { quien: 0, texto: "Te amo, en serio. Sales muy linda en el video." }
    ],
    imagen: "fotos/recuerdos/recuerdo2.webp", imagen16: "fotos/recuerdos/recuerdo2-16bit.webp",   /* es un video corto sin sonido, en loop como un gif */
    animada: true,                              /* true = no la pixelo, para que se vea moverse */
    musica: "musica/recuerdo2.mp3",
    cancion: "Hall & Oates - Out of Touch (Sega Genesis Remix)",
    personajes: [
      { nombre: "Willy", src: "fotos/personajes/willy.webp", srcHabla: "fotos/personajes/willy-impresionado.webp", escalaHabla: 1.15 },
      { nombre: "Cami", src: "fotos/personajes/cami.webp" }
    ]
  },
  {
    titulo: "Empapados en el tsunami",
    fecha: "",
    texto: "Y otro más, de los que dan risa y ternura al mismo tiempo.",
    dialogos: [
      { quien: 0, texto: "Este recuerdo... realmente me encanta, porque quedamos todos empapados." },
      { quien: 0, texto: "La pasé muy bien. Fue como nuestra cita más cara, entre comillas." },
      { quien: 0, texto: "Pero la pasamos muy bien, y fuiste la mejor compañía." },
      { quien: 0, texto: "Te amo. Es un recuerdo que amo y me encanta, en serio, me encanta." },
      { quien: 0, texto: "Subirnos, mojarnos en el tsunami y todo eso... ¡Ojalá se siga repitiendo!" }
    ],
    imagen: "fotos/recuerdos/recuerdo3.webp", imagen16: "fotos/recuerdos/recuerdo3-16bit.webp",   /* es un video corto sin sonido, en loop como un gif */
    animada: true,                              /* true = no la pixelo, para que se vea moverse */
    musica: "musica/recuerdo3.mp3",
    cancion: "Ween - Ocean Man (8 bits)",
    personajes: [
      { nombre: "Willy", src: "fotos/personajes/willy-recuerdo3.webp", srcHabla: "fotos/personajes/willy-recuerdo3-habla.webp" },
      { nombre: "Cami", src: "fotos/personajes/cami-recuerdo3.webp" }
    ]
  },
  {
    titulo: "El lugar que me mostraste",
    fecha: "",
    texto: "Aquí va lo que quiero contar de este recuerdo.",
    dialogos: [
      { quien: 0, texto: "Me encanta esta foto, realmente. Bueno, como todas, en realidad... me gusta todo." },
      { quien: 0, texto: "Con razón esta cosa se llama, no sé, «recuerdos». Pero bueno, Cami..." },
      { quien: 0, texto: "Me gusta porque te ves muy hermosa. De verdad, esta vez te esforzaste en mostrarme el lugar." },
      { quien: 0, texto: "Y de esta foto me gusta tu sonrisa. Bueno, siempre me ha gustado tu sonrisa." },
      { quien: 0, texto: "Pucha, ojalá alcance a terminar los recuerdos. Si no alcanzo y hay menos de 4..." },
      { quien: 0, texto: "Lo intenté, en serio me esforcé. Te amo mucho." },
      { quien: 0, texto: "Y creo que este mensaje se está haciendo largo, así que eso." }
    ],
    imagen: "fotos/recuerdos/recuerdo4.webp", imagen16: "fotos/recuerdos/recuerdo4-16bit.webp", animada: true,   /* 5 fotos cada 5 segundos y después el video */
    musica: "musica/recuerdo4.mp3",
    cancion: "Her - The American Dawn (8 bits)",
    personajes: [
      { nombre: "Willy", src: "fotos/personajes/willy-recuerdo4.webp", srcHabla: "fotos/personajes/willy-recuerdo4-habla.webp" },
      { nombre: "Cami", src: "fotos/personajes/cami-recuerdo4.webp" }
    ]
  },
  {
    titulo: "Entre peces en el acuario",
    fecha: "",
    texto: "Aquí va lo que quiero contar de este recuerdo.",
    dialogos: [
      { quien: 0, texto: "Hola, amor." },
      { quien: 0, texto: "Sé que algunas veces te dices que eres fea y que sales fea en las fotos, pero para mí sales realmente hermosa. Y lo eres." },
      { quien: 0, texto: "Sé que a lo mejor aquí están las peores fotos, ¿no? Pero a mí me gustan igual." },
      { quien: 0, texto: "Da igual cómo salgas, para mí siempre vas a ser hermosa." },
      { quien: 0, texto: "Me encanta tu sonrisa, nuevamente lo repito. Te veías feliz." },
      { quien: 0, texto: "Me encantó ver los peces contigo. Sé que te gustan las medusas, ¿no? Y si no, pues me equivoqué." },
      { quien: 0, texto: "Pero te amo. Este diálogo se está haciendo largo, y supongo que tengo que seguir con varios." },
      { quien: 0, texto: "Te amo, en serio. La pasé muy bien también, antes que se me olvide." }
    ],
    imagen: "fotos/recuerdos/recuerdo5.webp", imagen16: "fotos/recuerdos/recuerdo5-16bit.webp", animada: true,   /* 4 fotos que cambian cada 5 segundos */
    musica: "musica/recuerdo5.mp3",
    cancion: "Leverfall - Waiting (8 bits)",
    personajes: [
      { nombre: "Willy", src: "fotos/personajes/willy-recuerdo5.webp", srcHabla: "fotos/personajes/willy-recuerdo5-habla.webp" },
      { nombre: "Cami", src: "fotos/personajes/cami-recuerdo5.webp" }
    ]
  },
  {
    titulo: "Mi cumpleaños en secreto",
    fecha: "",
    texto: "Aquí va lo que quiero contar de este recuerdo.",
    dialogos: [
      { quien: 0, texto: "Realmente agradezco ese momento en que también me hiciste mi cumpleaños." },
      { quien: 0, texto: "Me celebraste el cumpleaños en secreto, y lo aprecio harto." },
      { quien: 0, texto: "Realmente no esperaba que lo hicieras conmigo. Me emocioné y me gustó." },
      { quien: 0, texto: "Realmente me encantó que te hayas dado el tiempo." },
      { quien: 0, texto: "Sé que a lo mejor yo no puedo hacer lo mismo, pero lo intentaré." },
      { quien: 0, texto: "Ahora ya me estaba quedando tarde para hacerte esto. De verdad, ojalá lo aprecies." },
      { quien: 0, texto: "Lo pasé muy bien. Reuniste a todos mis compañeros y gastaste mucho para hacerme mi cumpleaños." },
      { quien: 0, texto: "Te amo." }
    ],
    imagen: "fotos/recuerdos/recuerdo6.webp", imagen16: "fotos/recuerdos/recuerdo6-16bit.webp", animada: true,   /* video sin sonido, en loop */
    musica: "musica/recuerdo6.mp3",
    cancion: "Iron Maiden - Wasting Love (8 bits)",
    personajes: [
      { nombre: "Willy", src: "fotos/personajes/willy-recuerdo6.webp", srcHabla: "fotos/personajes/willy-recuerdo6-habla.webp" },
      { nombre: "Cami", src: "fotos/personajes/cami-recuerdo6.webp" }
    ]
  },
  {
    titulo: "14 de febrero",
    fecha: "",
    texto: "Aquí va lo que quiero contar de este recuerdo.",
    dialogos: [
      { quien: 0, texto: "14 de febrero..." },
      { quien: 0, texto: "¿Quién iba a decir que iba a pasar un 14 de febrero?" },
      { quien: 0, texto: "Realmente no esperaba pasar un momento contigo en esa fecha. Me sorprendió que duramos." },
      { quien: 0, texto: "Me alegra haber sido esa persona que realmente pasó ese 14 contigo." },
      { quien: 0, texto: "Realmente soy un afortunado de tenerte. Y espero que te guste este mensaje." },
      { quien: 0, texto: "Igual ya me estoy quedando sin ideas, de estar poniéndole un mensaje a cada cosa, pero te amo." },
      { quien: 0, texto: "Y lo vuelvo a decir..." },
      { quien: 0, texto: "Te amo.", pausa: 500 },
      { quien: 0, texto: "Te amo.", pausa: 500 },
      { quien: 0, texto: "Te amo.", pausa: 500 },
      { quien: 0, texto: "Te amo.", pausa: 500 },
      { quien: 0, texto: "Te amo.", pausa: 500 },
      { quien: 0, texto: "Te amo.", pausa: 500 },
      { quien: 0, texto: "Te amo.", pausa: 500 },
      { quien: 0, texto: "Te amo.", pausa: 500 },
      { quien: 0, texto: "Te amo.", pausa: 500 },
      { quien: 0, texto: "TE AMO.", corazones: true }
    ],
    imagen: "fotos/recuerdos/recuerdo7.webp", imagen16: "fotos/recuerdos/recuerdo7-16bit.webp", animada: true,   /* 2 fotos que cambian cada 5 segundos */
    musica: "musica/recuerdo7.mp3",
    cancion: "La Dolce Vita (8 bits)",
    personajes: [
      { nombre: "Willy", src: "fotos/personajes/willy-recuerdo5.webp", srcHabla: "fotos/personajes/willy-recuerdo5-habla.webp" },
      { nombre: "Cami", src: "fotos/personajes/cami-recuerdo7.webp" }
    ]
  },
  {
    titulo: "Como niños en Minecraft",
    efectos: ["musica/cerdo1.mp3", "musica/cerdo2.mp3"],   /* oinks que suenan de repente */
    tema: "bloques",                            /* ambiente de bloques, solo este recuerdo */
    fecha: "",
    texto: "Aquí va lo que quiero contar de este recuerdo.",
    dialogos: [
      { quien: 0, texto: "Sí, ahora somos de Minecraft. Un recuerdo especial, bastante especial." },
      { quien: 0, texto: "Oye, realmente te pasaste con las entradas." },
      { quien: 0, texto: "Tenemos las capas exclusivas y la pasamos bien. Sé que de repente peleamos y lo solucionamos, pero la pasamos bien." },
      { quien: 0, texto: "Lo agradezco. De verdad me sentía como un niño muy feliz." },
      { quien: 0, texto: "Además, igual me da risa que yo no me mueva diciendo este diálogo XD, porque los otros sí se movían, bla, bla, bla." },
      { quien: 0, texto: "Pero para serte sincero, son las 5 de la mañana. Y fíjate que mi personaje no tiene boca, bla, bla, bla." },
      { quien: 0, texto: "Ya. En total, gracias. De verdad, me la pasé bien." },
      { quien: 0, texto: "Y tú también, te veías muy feliz tocando el panel de música del árbol rosa. En ese momento la pasé tan bien." },
      { quien: 0, texto: "Ojalá fueran así todos los momentos. Y lo son... contigo." },
      { quien: 0, texto: "Te amo. Te veías como una niña feliz. Y yo también, compartiendo algo juntos." },
      { quien: 0, texto: "Realmente no sé qué decir. Que la pasamos realmente felices." },
      { quien: 0, texto: "Te amo, y me encanta solucionar los problemas contigo y seguir estando contigo. Te amo." },
      { quien: 0, texto: "Y reciclé la animación, porque me daba flojera seguir haciendo otra. Así que ahora va a estar quieto y saltando diciendo este diálogo." },
      { quien: 0, texto: "Y literalmente está quieto." },
      { quien: 0, texto: "Te amo, BB. Eso me da experiencia por amarte. Este es el penúltimo recuerdo; el último no será la gran cosa, solo espero que te guste.", experiencia: true }
    ],
    imagen: "fotos/recuerdos/recuerdo8.webp", imagen16: "fotos/recuerdos/recuerdo8-16bit.webp", animada: true,   /* 5 fotos cada 4 segundos y después los 2 videos */
    musica: "musica/recuerdo8.mp3",
    cancion: "C418 - Dry Hands",
    personajes: [
      { nombre: "Willy", src: "fotos/personajes/willy-recuerdo8.webp" },
      { nombre: "Cami", src: "fotos/personajes/cami-recuerdo8-v2.webp" }
    ]
  },
  {
    titulo: "2 años",
    fecha: "",
    texto: "Dos años juntos ♡",
    dialogos: [
      { quien: 0, texto: "No sabes lo feliz que me hace poder cumplir otro año a tu lado." },
      { quien: 0, texto: "Gracias por cada momento, cada sonrisa, cada abrazo y por todo el amor que me entregas." },
      { quien: 0, texto: "Sé que no todo ha sido perfecto, pero a pesar de cualquier dificultad, seguimos aquí, eligiéndonos y construyendo nuestra historia juntos." },
      { quien: 0, texto: "Quiero que sepas que eres una persona muy especial para mí y que no cambiaría todo lo que hemos vivido." },
      { quien: 0, texto: "Espero que sean muchos años más, llenos de amor, aventuras, risas y sueños por cumplir juntos." },
      { quien: 0, texto: "Te amo muchísimo, mi niña. Gracias por estos dos años tan bonitos.", abrazo: true }
    ],
    imagen: "fotos/recuerdos/recuerdo9.webp", imagen16: "fotos/recuerdos/recuerdo9-16bit.webp", animada: true,   /* 4 videos seguidos, sin sonido */
    musica: "musica/recuerdo9.mp3",
    cancion: "Men I Trust - Show Me How",
    personajes: [
      { nombre: "Willy", src: "fotos/personajes/willy-recuerdo5.webp", srcHabla: "fotos/personajes/willy-recuerdo5-habla.webp" },
      { nombre: "Cami", src: "fotos/personajes/cami-recuerdo9.webp" }
    ]
  }
];

/* ---------- 2. LOS SPRITES (dibujos pixel art de 12 x 12) ----------
   Cada letra es un color y cada "." es transparente.
   Para dibujar uno nuevo: copio uno, cambio las letras y listo. */
var PALETA = {
  k: "#2b1a3d", w: "#fffcf3", y: "#ffd45e", Y: "#e8a02c",
  r: "#ff6f9c", R: "#c93a6e", n: "#a9aec4", c: "#6ec8ff", C: "#3a86d8",
  s: "#ffd9b8", h: "#7a4a2b", t: "#ff9ec2", g: "#5ac26b"
};
var SPRITES = {
  corazon: [
    "............",
    ".kkkk..kkkk.",
    "krrrrkkrrrrk",
    "krwwrrrrrrRk",
    "krwrrrrrrrRk",
    "krrrrrrrrrRk",
    ".krrrrrrrRk.",
    "..krrrrrRk..",
    "...krrrRk...",
    "....krRk....",
    ".....kk.....",
    "............"
  ],
  estrella: [
    "............",
    ".....kk.....",
    "....kyyk....",
    "...kywyYk...",
    "kkkkyyyyYkkk",
    "kyyyyyyyyyYk",
    ".kyyyyyyyYk.",
    "..kyyyyyYk..",
    "..kyyk.kyYk.",
    ".kyyk...kyYk",
    ".kkk.....kkk",
    "............"
  ],
  camara: [
    "............",
    "..kkkkkk....",
    "kkkkkkkkkkkk",
    "knnnnnnnnyyk",
    "knnnkkkknnnk",
    "knkccwcccknk",
    "knkcccccCknk",
    "knnkccCCknnk",
    "knnnkkkknnnk",
    "kkkkkkkkkkkk",
    "............",
    "............"
  ],
  nota: [
    "............",
    "....kkkkkk..",
    "....kyyyyk..",
    "....kkkkyk..",
    "....k..kyk..",
    "....k..kyk..",
    "..kkk..kkk..",
    ".kyyk.kyyk..",
    ".kyyk.kyyk..",
    "..kk...kk...",
    "............",
    "............"
  ],
  /* El muñequito de ejemplo: h = pelo, t = ropa. Las letras h y t cambian por personaje (ver PERSONAJES_COLOR) */
  persona: [
    "...kkkkkk...",
    "..khhhhhhk..",
    ".khhhhhhhhk.",
    ".ksssssssssk",
    ".kskssssksk.",
    ".ksssrrsssk.",
    "..kkssssskk.",
    "..ktttttttk.",
    ".ktttttttttk",
    "..ktttttttk.",
    "..kkk..kkk..",
    "............"
  ],
  cassette: [
    "............",
    "............",
    "kkkkkkkkkkkk",
    "kyyyyyyyyyyk",
    "kywwwwwwwwyk",
    "kywkkwwkkwyk",
    "kywkkwwkkwyk",
    "kywwwwwwwwyk",
    "kyykkkkkkyyk",
    "kkkkkkkkkkkk",
    "............",
    "............"
  ],
  nube: [
    "............",
    "............",
    "............",
    "....kkkk....",
    "...kwwwwk...",
    ".kkkwwwwwkk.",
    "kwwwwwwwwwwk",
    "kwwwwwwwwwnk",
    ".kkkkkkkkkk.",
    "............",
    "............",
    "............"
  ]
};
/* Colores de pelo (h) y ropa (t) de los dos muñequitos de ejemplo */
var PERSONAJES_COLOR = [
  { h: "#6b3a1f", t: "#6ec8ff" },
  { h: "#ff9ec2", t: "#ffd45e" }
];

/* ---------- 3. LA LÓGICA (de aquí para abajo no hace falta tocar) ---------- */
(function () {
  var SVGNS = "http://www.w3.org/2000/svg";
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function dos(n) { return (n < 10 ? "0" : "") + n; }
  function el(tag, clase, texto) {
    var e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  }

  /* --- Dibujo un sprite como SVG de cuadraditos (sin suavizar nada) ---
     tam = tamaño en pantalla (px). colores = para cambiar letras de la paleta (opcional) */
  function sprite(nombre, tam, colores) {
    var filas = (SPRITES[nombre] || SPRITES.corazon).slice();
    while (filas.length < 12) filas.push("............");
    var svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", "0 0 12 12");
    if (tam) { svg.setAttribute("width", tam); svg.setAttribute("height", tam); }
    svg.setAttribute("shape-rendering", "crispEdges");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", "sprite");
    filas.forEach(function (fila, y) {
      var x = 0;
      while (x < 12) {
        var c = fila.charAt(x);
        var color = colores && colores[c] ? colores[c] : PALETA[c];
        if (c === "." || !color) { x++; continue; }
        var ini = x;
        while (x < 12 && fila.charAt(x) === c) x++;
        var r = document.createElementNS(SVGNS, "rect");
        r.setAttribute("x", ini); r.setAttribute("y", y);
        r.setAttribute("width", x - ini); r.setAttribute("height", 1);
        r.setAttribute("fill", color);
        svg.appendChild(r);
      }
    });
    return svg;
  }
  /* Cualquier cosa con data-sprite="nombre" recibe su dibujito */
  Array.prototype.forEach.call(document.querySelectorAll("[data-sprite]"), function (n) {
    n.appendChild(sprite(n.getAttribute("data-sprite"), +n.getAttribute("data-tam") || 40));
  });

  /* --- Fondo: estrellitas y nubes pixel art (de noche) --- */
  function lluvia(n, colores) {
    var s = [];
    for (var i = 0; i < n; i++) {
      s.push((Math.floor(Math.random() * 98) + 1) + "vw " + (Math.floor(Math.random() * 86) + 1) + "vh 0 0 " + colores[i % colores.length]);
    }
    return s.join(",");
  }
  function crearFondo() {
    var fondo = el("div", "rec-fondo");
    fondo.setAttribute("aria-hidden", "true");
    var e1 = el("i", "est est-a"); e1.style.boxShadow = lluvia(46, ["#fffcf3", "#ffd45e", "#b79bff"]);
    var e2 = el("i", "est est-b"); e2.style.boxShadow = lluvia(26, ["#fffcf3", "#ffc4d2"]);
    fondo.appendChild(e1); fondo.appendChild(e2);
    return fondo;
  }
  var fondoPagina = crearFondo();
  [[8, 16, 130, 70], [32, 46, 100, 95], [62, 28, 150, 80]].forEach(function (c, i) {
    var n = el("span", "nube n" + (i + 1));
    n.style.top = c[0] + "vh"; n.style.animationDelay = "-" + c[1] + "s"; n.style.animationDuration = c[3] + "s";
    n.appendChild(sprite("nube", c[2]));
    fondoPagina.appendChild(n);
  });
  document.body.insertBefore(fondoPagina, document.body.firstChild);
  $("escena").insertBefore(crearFondo(), $("escena").firstChild);

  /* --- Menú del celular (el botón de las 3 rayitas) --- */
  var menu = $("menu"), toggle = $("menu-toggle");
  if (menu && toggle) {
    toggle.addEventListener("click", function () {
      var abierto = menu.classList.toggle("abierto");
      toggle.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!menu.contains(e.target)) { menu.classList.remove("abierto"); toggle.setAttribute("aria-expanded", "false"); }
    });
  }

  /* --- Fotos en modo 16-bit (se pixelan y bajan de colores) --- */
  var btn16 = $("btn-16bit");
  btn16.addEventListener("click", function () {
    var on = document.body.classList.toggle("pix-fotos");
    btn16.setAttribute("aria-pressed", on ? "true" : "false");
    btn16.textContent = "FOTOS 16-BIT: " + (on ? "SÍ" : "NO");
    botonesCart.forEach(function (b, i) {
      var im = b.querySelector(".cart-foto img");
      if (im && RECUERDOS[i].imagen16) im.src = fuente(RECUERDOS[i]);
    });
  });
  /* Las animadas no se pueden pixelar en vivo (el canvas solo toma el primer cuadro),
     así que en modo 16-bit uso su copia ya pixelada (imagen16) */
  function fuente(r) {
    return (r.imagen16 && document.body.classList.contains("pix-fotos")) ? r.imagen16 : r.imagen;
  }
  /* Dibuja la imagen chiquita en el canvas (W x H). cubrir = recorta al centro como object-fit: cover */
  function pixelar(img, cv, cubrir) {
    try {
      var sw = img.naturalWidth, sh = img.naturalHeight;
      if (!sw || !sh) return;
      var W, H;
      if (cubrir) { W = 64; H = 48; }
      else { W = 160; H = Math.max(16, Math.round(160 * sh / sw)); }
      cv.width = W; cv.height = H;
      var ctx = cv.getContext("2d");
      var meta = W / H, sx = 0, sy = 0, cw = sw, ch = sh;
      if (cubrir) {
        if (sw / sh > meta) { cw = sh * meta; sx = (sw - cw) / 2; } else { ch = sw / meta; sy = (sh - ch) / 2; }
      }
      ctx.drawImage(img, sx, sy, cw, ch, 0, 0, W, H);
      try {                      /* bajo los colores a unos pocos tonos (si el navegador lo permite) */
        var im = ctx.getImageData(0, 0, W, H), px = im.data;
        for (var i = 0; i < px.length; i += 4) {
          px[i] = Math.round(px[i] / 51) * 51;
          px[i + 1] = Math.round(px[i + 1] / 51) * 51;
          px[i + 2] = Math.round(px[i + 2] / 51) * 51;
        }
        ctx.putImageData(im, 0, 0);
      } catch (e) { /* si no se puede, queda solo pixelada */ }
    } catch (e) { /* nada */ }
  }

  /* ============================================================
     PANTALLA DE INICIO: los cuadros de cada recuerdo
     ============================================================ */
  var cont = $("cartuchos");
  var botonesCart = [];
  RECUERDOS.forEach(function (r, i) {
    var b = el("button", "cart c" + (i % 3));
    b.type = "button";
    if (r.tema === "bloques") b.classList.add("tema-bloques");
    b.setAttribute("aria-label", "Abrir " + r.titulo);
    b.appendChild(el("span", "cart-num", "RECUERDO " + dos(i + 1)));

    var foto = el("span", "cart-foto");
    function vacia() {
      foto.classList.add("vacia");
      foto.innerHTML = "";
      foto.appendChild(sprite("camara", 56));
      foto.appendChild(el("small", "", "AQUÍ VA LA IMAGEN"));
    }
    if (r.imagen) {
      var img = document.createElement("img");
      var cv = el("canvas", "px-canvas");
      cv.width = 64; cv.height = 48;
      cv.setAttribute("aria-hidden", "true");
      img.alt = "";
      if (r.animada) foto.classList.add("animada");
      img.addEventListener("load", function () { pixelar(img, cv, true); });
      img.addEventListener("error", function () {
        /* si falta la copia 16-bit, muestro la imagen normal en vez del marco vacío */
        if (r.imagen16 && img.getAttribute("src") === r.imagen16) { r.imagen16 = ""; img.src = r.imagen; }
        else vacia();
      });
      img.src = fuente(r);
      foto.appendChild(img);
      foto.appendChild(cv);
    } else { vacia(); }
    b.appendChild(foto);

    b.appendChild(el("span", "cart-titulo", r.titulo));
    var mus = el("span", "cart-musica");
    var ico = el("i"); ico.appendChild(sprite("cassette", 24));
    mus.appendChild(ico);
    mus.appendChild(document.createTextNode(" " + (r.cancion || "Música")));
    b.appendChild(mus);
    b.appendChild(el("span", "cart-ver", "ENTRAR"));

    b.addEventListener("click", function () { abrir(i, b); });
    cont.appendChild(b);
    botonesCart.push(b);
  });

  /* ============================================================
     ESCENA de un recuerdo
     ============================================================ */
  var escena = $("escena"), centro = $("esc-centro"), marco = $("esc-marco");
  var escImg = $("esc-img"), escCv = $("esc-cv");
  var actual = -1, vuelveA = null;

  /* puntitos de abajo: uno por recuerdo */
  var puntos = $("esc-puntos");
  RECUERDOS.forEach(function () { puntos.appendChild(el("i")); });

  /* --- Personajes: su imagen, o un muñequito pixel si no hay imagen --- */
  function pintarPersonaje(nodo, datos, num) {
    nodo.innerHTML = "";
    var caja = el("div", "pj-sprite");
    function ejemplo() {
      caja.innerHTML = "";
      caja.appendChild(sprite("persona", 0, PERSONAJES_COLOR[num % 2]));
    }
    if (datos && datos.src) {
      var im = document.createElement("img");
      im.alt = datos.nombre || "Personaje";
      im.addEventListener("load", function () { nodo.classList.add("propio"); });   /* ya tiene su propia animación: no lo hago saltar */
      im.addEventListener("error", function () {
        /* si falta la animación de hablar, se queda con la normal en vez del muñequito */
        if (datos.srcHabla && im.getAttribute("src") === datos.srcHabla) { nodo._srcHabla = ""; im.src = datos.src; }
        else ejemplo();
      });
      im.src = datos.src;
      caja.appendChild(im);
    } else { ejemplo(); }
    nodo.classList.remove("propio");
    nodo._src = datos && datos.src;
    nodo._srcHabla = datos && datos.srcHabla;
    nodo._escalaHabla = datos && datos.escalaHabla;
    nodo.classList.toggle("con-gif", !!(datos && datos.src && datos.srcHabla));
    if (nodo._srcHabla) { var pre = new Image(); pre.src = nodo._srcHabla; }      /* la dejo cargada para que no parpadee */
    nodo.classList.toggle("espejo", !!(datos && datos.espejo));
    nodo.appendChild(caja);
    nodo.appendChild(el("span", "pj-nombre", (datos && datos.nombre) || ("PERSONAJE " + (num + 1))));
  }

  /* --- Diálogos: se escriben letra por letra, con un sonidito por letra, y habla un personaje a la vez --- */
  var escribiendo = null, esperaSig = null;
  var dlgFicha = 0, dlgIdx = 0, dlgLista = [], dlgTerminado = true, terminarLinea = null;
  var vozCtx = null;

  function prepararVoz() {
    try {
      if (!vozCtx) vozCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (vozCtx.state === "suspended") vozCtx.resume();
    } catch (e) {}
  }
  /* El sonidito de cada letra (onda cuadrada cortita). Willy suena más grave, Cami más agudo */
  var letrasBloques = 0;
  /* Voz de aldeano de bloques: un "hmm" nasal hecho aquí mismo, cada varias letras */
  function hmm() {
    try {
      prepararVoz();
      var t = vozCtx.currentTime, o = vozCtx.createOscillator(), f = vozCtx.createBiquadFilter(), g = vozCtx.createGain();
      var base = 125 + Math.random() * 55;
      o.type = "sawtooth";
      o.frequency.setValueAtTime(base, t);
      o.frequency.linearRampToValueAtTime(base * (Math.random() < 0.5 ? 1.35 : 0.75), t + 0.2);
      f.type = "bandpass"; f.Q.value = 3;
      f.frequency.setValueAtTime(420, t);
      f.frequency.linearRampToValueAtTime(850, t + 0.2);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(f); f.connect(g); g.connect(vozCtx.destination);
      o.start(t); o.stop(t + 0.24);
    } catch (e) {}
  }
  /* Experiencia: campanitas agudas y orbes verdes que suben */
  var SONIDO_XP = "musica/experiencia.mp3";
  function experiencia() {
    var a = sonido(SONIDO_XP);
    a.muted = false; a.volume = 1; a.currentTime = 0;
    var p = a.play();
    if (p && p.catch) p.catch(campanitas);      /* si falta el mp3, suenan las campanitas de antes */
    orbes();
  }
  function campanitas() {
    try {
      prepararVoz();
      for (var i = 0; i < 14; i++) {
        var t = vozCtx.currentTime + i * 0.11, o = vozCtx.createOscillator(), g = vozCtx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(900 + Math.random() * 900 + i * 40, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.14, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g); g.connect(vozCtx.destination);
        o.start(t); o.stop(t + 0.2);
      }
    } catch (e) {}
  }
  function orbes() {
    if (reduce) return;
    for (var k = 0; k < 40; k++) {
      var orbe = el("span", ""), tam = 10 + Math.round(Math.random() * 14);
      orbe.setAttribute("aria-hidden", "true");
      orbe.style.cssText = "position:fixed;pointer-events:none;z-index:200;bottom:-30px;border-radius:50%;background:#b8ff3d;" +
        "box-shadow:0 0 12px 4px #4caf20;width:" + tam + "px;height:" + tam + "px;left:" + Math.random() * 100 + "%";
      $("escena").appendChild(orbe);
      if (!orbe.animate) { orbe.remove(); continue; }
      orbe.animate([{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-" + (40 + Math.random() * 60) + "vh)", opacity: 0 }],
                   { duration: 1400 + Math.random() * 1200, delay: Math.random() * 900, fill: "both" })
        .onfinish = (function (n) { return function () { n.remove(); }; })(orbe);
    }
  }
  function blip(quien) {
    if (reduce) return;
    if ($("escena").classList.contains("tema-bloques")) {
      if (letrasBloques++ % 7 === 0) hmm();
      return;
    }
    try {
      prepararVoz();
      var t = vozCtx.currentTime, o = vozCtx.createOscillator(), g = vozCtx.createGain();
      var base = quien === 1 ? 330 : quien === 0 ? 210 : 260;
      o.type = "square";
      o.frequency.setValueAtTime(base * (0.9 + Math.random() * 0.35), t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.07, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      o.connect(g); g.connect(vozCtx.destination);
      o.start(t); o.stop(t + 0.09);
    } catch (e) {}
  }
  /* Quién habla: salta mientras escribe; el otro se oscurece un poquito */
  function hablante(quien, hablando, animar, mantener) {
    [$("esc-p1"), $("esc-p2")].forEach(function (n, k) {
      n.classList.toggle("habla", !!hablando && k === quien);
      n.classList.toggle("calla", quien >= 0 && k !== quien);
      var im = n.querySelector(".pj-sprite img");        /* si tiene animación de habla (GIF), se la pongo mientras habla */
      if (im && n._srcHabla && n._src) {
        var quiero = (!!hablando && k === quien && animar !== false) ? n._srcHabla : n._src;
        if (mantener && k === quien && im.getAttribute("src") === n._srcHabla) quiero = n._srcHabla;   /* entre frases seguidas no vuelvo a la normal */
        if (im.getAttribute("src") !== quiero) im.src = quiero;     /* cambiar el src hace que el GIF empiece de cero */
        im.style.transformOrigin = "50% 100%";
        im.style.transform = (quiero === n._srcHabla && n._escalaHabla) ? "scale(" + n._escalaHabla + ")" : "";
      }
    });
  }
  function lineasDe(r) {
    if (r.dialogos && r.dialogos.length) {
      return r.dialogos.map(function (d) {
        return typeof d === "string" ? { quien: 0, texto: d } : { quien: d.quien === 1 ? 1 : 0, texto: d.texto || "", animar: d.animar, pausa: d.pausa, corazones: d.corazones, experiencia: d.experiencia, abrazo: d.abrazo };
      });
    }
    return [{ quien: -1, texto: r.texto || "" }];
  }
  /* --- La pantalla se llena de corazones (frases con corazones: true) --- */
  var capaCorazones = null;
  function quitarCorazones() {
    if (capaCorazones) { capaCorazones.remove(); capaCorazones = null; }
  }
  function lluviaCorazones() {
    quitarCorazones();
    var capa = capaCorazones = el("div", "");
    capa.setAttribute("aria-hidden", "true");
    capa.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;overflow:hidden;pointer-events:none;z-index:200";
    var COLS = 12, FILAS = 8;                 /* una grilla desordenada, para que cubra toda la pantalla */
    for (var i = 0; i < COLS * FILAS; i++) {
      var c = el("span", ""), tam = 36 + Math.round(Math.random() * 56);
      c.appendChild(sprite("corazon", tam));
      c.style.cssText = "position:absolute;transform:translate(-50%,-50%);line-height:0;" +
        "left:" + ((i % COLS + Math.random()) * 100 / COLS) + "%;" +
        "top:" + ((Math.floor(i / COLS) + Math.random()) * 100 / FILAS) + "%";
      capa.appendChild(c);
      if (!reduce && c.animate) {
        c.animate([{ opacity: 0, transform: "translate(-50%,-50%) scale(0)" },
                   { opacity: 1, transform: "translate(-50%,-50%) scale(1.3)", offset: 0.7 },
                   { opacity: 1, transform: "translate(-50%,-50%) scale(1)" }],
                  { duration: 500, delay: Math.random() * 1400, fill: "both" });
      }
    }
    $("escena").appendChild(capa);
    setTimeout(function () {                  /* a los 6 segundos se van solos */
      if (capaCorazones === capa) quitarCorazones();
    }, 6000);
  }
  function detenerDialogos() {
    quitarCorazones();
    dlgFicha++;
    clearTimeout(escribiendo);
    clearTimeout(esperaSig);
    terminarLinea = null;
    dlgTerminado = true;
    hablante(-1, false);
  }
  function decir(idx, mia) {
    if (mia !== dlgFicha) return;
    clearTimeout(escribiendo);
    clearTimeout(esperaSig);
    dlgIdx = idx;
    dlgTerminado = false;
    var l = dlgLista[idx], nodo = $("esc-texto");
    quitarCorazones();
    hablante(l.quien, true, l.animar);

    function fin() {
      clearTimeout(escribiendo);
      nodo.textContent = l.texto;
      if (l.corazones) lluviaCorazones();
      if (l.experiencia && !dlgTerminado) experiencia();
      if (l.abrazo) abrazo();
      dlgTerminado = true;
      terminarLinea = null;
      var sig = dlgLista[idx + 1];
      hablante(l.quien, false, l.animar, !!sig && sig.quien === l.quien && sig.animar !== false && l.animar !== false);
      if (idx < dlgLista.length - 1) {            /* después de un ratito, cambia a la siguiente frase */
        esperaSig = setTimeout(function () { decir(idx + 1, mia); }, l.pausa || 1300 + l.texto.length * 22);
      }
    }
    terminarLinea = fin;
    if (reduce || !l.texto) { fin(); return; }

    var n = 0;
    letrasBloques = 0;
    nodo.textContent = "";
    (function tic() {
      if (mia !== dlgFicha) return;
      n++;
      nodo.textContent = l.texto.slice(0, n);
      var c = l.texto.charAt(n - 1);
      if (/[^\s.,;:¿?¡!…\-—]/.test(c)) blip(l.quien);          /* suena en cada letra (no en espacios ni signos) */
      if (n >= l.texto.length) { fin(); return; }
      escribiendo = setTimeout(tic, /[.,;:?!…]/.test(c) ? 240 : 42);   /* una pausita en las comas y puntos */
    })();
  }
  function iniciarDialogos(r) {
    detenerDialogos();
    dlgLista = lineasDe(r);
    decir(0, dlgFicha);
  }
  /* Tocar el cuadro: termina la frase, o pasa a la siguiente (en la última, vuelve a empezar) */
  $("esc-dialogo").addEventListener("click", function () {
    if (actual < 0) return;
    if (!dlgTerminado) { if (terminarLinea) terminarLinea(); return; }
    clearTimeout(esperaSig);
    decir(dlgIdx < dlgLista.length - 1 ? dlgIdx + 1 : 0, dlgFicha);
  });

  /* --- Mostrar un recuerdo en la escena --- */
  /* --- Efectos que suenan de repente (el cerdo del recuerdo 8) --- */
  var sonidos = {}, esperaEfecto = null;
  function sonido(src) { return sonidos[src] || (sonidos[src] = new Audio(src)); }
  function prepararEfectos() {          /* al tocar el cuadro, para que el celular los deje sonar después */
    RECUERDOS.forEach(function (r) {
      var lista = (r.efectos || []).slice();
      if ((r.dialogos || []).some(function (d) { return d.experiencia; })) lista.push(SONIDO_XP);
      lista.forEach(function (src) {
        var a = sonido(src);
        a.muted = true;
        var p = a.play();
        if (p && p.then) p.then(function () { a.pause(); a.currentTime = 0; a.muted = false; }, function () { a.muted = false; });
      });
    });
  }
  function programarEfecto(ms) {
    clearTimeout(esperaEfecto);
    var lista = actual >= 0 && RECUERDOS[actual].efectos;
    if (!lista) return;
    esperaEfecto = setTimeout(function () {
      if (musicaOn && !document.hidden) {       /* con PAUSA o STOP el cerdo también se calla */
        var a = sonido(lista[Math.floor(Math.random() * lista.length)]);
        a.muted = false; a.volume = 0.7; a.currentTime = 0;
        var p = a.play();
        if (p && p.catch) p.catch(function () {});
      }
      programarEfecto(12000 + Math.random() * 14000);   /* entre 12 y 26 segundos */
    }, ms);
  }

  /* --- Corazones alrededor de los dos al terminar el mensaje --- */
  var relojAbrazo = null;
  function pararAbrazo() {
    clearInterval(relojAbrazo); relojAbrazo = null;
    Array.prototype.forEach.call(document.querySelectorAll(".cor-abrazo"), function (n) { n.remove(); });
  }
  function corazonAlrededor(nodo) {
    var r = nodo.getBoundingClientRect(), c = el("span", "cor-abrazo");
    var ang = Math.random() * Math.PI * 2, tam = 18 + Math.random() * 18;
    var x = r.left + r.width / 2 + Math.cos(ang) * r.width * 0.65;
    var y = r.top + r.height / 2 + Math.sin(ang) * r.height * 0.52;
    c.textContent = "\u2665";
    c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:fixed;pointer-events:none;z-index:200;line-height:1;color:" +
      (Math.random() < 0.5 ? "#ff3d7f" : "#ff8ab8") + ";text-shadow:2px 2px 0 #3b1c32;font-size:" + tam + "px;left:" +
      (x - tam / 2) + "px;top:" + (y - tam / 2) + "px";
    $("escena").appendChild(c);
    if (!c.animate) { setTimeout(function () { c.remove(); }, 2000); return; }
    c.animate([{ transform: "translateY(8px) scale(.3)", opacity: 0 }, { transform: "translateY(-6px) scale(1.1)", opacity: 1, offset: 0.3 },
               { transform: "translateY(-34px) scale(1)", opacity: 0 }], { duration: 2000, fill: "both" })
      .onfinish = function () { c.remove(); };
  }
  function abrazo() {
    pararAbrazo();
    function tanda() { corazonAlrededor($("esc-p1")); corazonAlrededor($("esc-p2")); }
    for (var i = 0; i < 12; i++) tanda();
    if (!reduce) relojAbrazo = setInterval(tanda, 180);
  }

  /* --- Música de la portada: suena al entrar a Recuerdos y se calla dentro de cada uno --- */
  var portada = new Audio("musica/portada.mp3");
  portada.loop = true;
  portada.volume = 0.6;
  function tocarPortada() {
    if (!$("escena").hidden || document.hidden || !portada.paused) return;
    var p = portada.play();
    if (p && p.catch) p.catch(function () {});   /* si el navegador no deja todavía, parte al primer toque */
  }
  ["pointerdown", "keydown", "touchend", "click"].forEach(function (ev) { document.addEventListener(ev, tocarPortada); });
  document.addEventListener("visibilitychange", function () { if (document.hidden) portada.pause(); else tocarPortada(); });
  setTimeout(tocarPortada, 0);

  function mostrar(i, dir) {
    pararAbrazo();
    actual = i;
    var r = RECUERDOS[i];
    escena.classList.toggle("tema-bloques", r.tema === "bloques");
    $("esc-num").textContent = "RECUERDO " + dos(i + 1) + "/" + dos(RECUERDOS.length);
    Array.prototype.forEach.call(puntos.children, function (p, k) { p.className = k === i ? "on" : ""; });
    $("esc-fecha").textContent = r.fecha || "";
    $("esc-fecha").hidden = !r.fecha;
    $("esc-titulo").textContent = r.titulo || "";
    $("esc-cancion").textContent = r.cancion || "Música";

    /* la imagen */
    marco.classList.remove("vacia");
    marco.classList.toggle("animada", !!r.animada);
    var viejo = marco.querySelector(".esc-vacia");
    if (viejo) viejo.remove();
    escImg.onload = function () { pixelar(escImg, escCv, false); };
    escImg.onerror = function () {
      if (r.imagen16 && escImg.getAttribute("src") === r.imagen16) { r.imagen16 = ""; escImg.src = r.imagen; return; }
      marco.classList.add("vacia");
      var v = el("div", "esc-vacia");
      v.appendChild(sprite("camara", 72));
      v.appendChild(el("small", "", "AQUÍ VA LA IMAGEN"));
      marco.appendChild(v);
    };
    if (r.imagen) { escImg.alt = r.titulo || ""; escImg.src = fuente(r); }
    else { escImg.removeAttribute("src"); escImg.onerror(); }

    /* los dos personajes */
    var ps = r.personajes || [];
    pintarPersonaje($("esc-p1"), ps[0], 0);
    pintarPersonaje($("esc-p2"), ps[1], 1);
    iniciarDialogos(r);          /* los dialogos empiezan cuando los personajes ya están puestos (así el primero también habla) */

    /* pequeña animación de entrada, según para dónde voy */
    centro.classList.remove("entra-izq", "entra-der", "entra-abre");
    void centro.offsetWidth;
    centro.classList.add(dir > 0 ? "entra-der" : dir < 0 ? "entra-izq" : "entra-abre");

    $("esc-ant").hidden = $("esc-sig").hidden = RECUERDOS.length < 2;
    iniciarMusica(i);
    programarEfecto(4000);
  }
  function abrir(i, desde) {
    vuelveA = desde || null;
    escena.hidden = false;
    prepararVoz();
    prepararEfectos();
    portada.pause();
    document.body.style.overflow = "hidden";
    mostrar(i, 0);
    $("esc-cerrar").focus();
  }
  function cerrar() {
    pararAbrazo();
    clearTimeout(esperaEfecto);
    pararMusica();
    detenerDialogos();
    escena.hidden = true;
    document.body.style.overflow = "";
    actual = -1;
    if (vuelveA) vuelveA.focus();
    tocarPortada();
  }
  function ir(paso) {
    var n = RECUERDOS.length;
    if (n < 2) return;
    mostrar((actual + paso + n) % n, paso);
  }
  $("esc-cerrar").addEventListener("click", cerrar);
  $("esc-ant").addEventListener("click", function () { ir(-1); });
  $("esc-sig").addEventListener("click", function () { ir(1); });
  document.addEventListener("keydown", function (e) {
    if (escena.hidden) return;
    if (e.key === "Escape") cerrar();
    if (e.key === "ArrowLeft") ir(-1);
    if (e.key === "ArrowRight") ir(1);
  });
  /* en el celular: deslizar el dedo hacia el lado */
  var toqueX = null;
  escena.addEventListener("touchstart", function (e) { toqueX = e.changedTouches[0].clientX; }, { passive: true });
  escena.addEventListener("touchend", function (e) {
    if (toqueX === null) return;
    var dx = e.changedTouches[0].clientX - toqueX;
    toqueX = null;
    if (Math.abs(dx) > 60) ir(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ============================================================
     MÚSICA: el mp3 de cada recuerdo. Si no está, suena una melodía de 8 bits
     ============================================================ */
  var audio = new Audio();
  audio.loop = true;
  audio.preload = "auto";
  var ficha = 0;               /* cada vez que cambia la música, sube. Así ignoro avisos viejos */
  var musicaOn = true;         /* si la pongo en pausa, queda en pausa al cambiar de recuerdo */
  var fundido = null;

  /* Melodía de 8 bits (onda cuadrada), una distinta por recuerdo. Los números son notas MIDI */
  var MELODIAS = [
    [72, 76, 79, 84, 79, 76, 74, 77, 81, 86, 81, 77, 71, 74, 79, 83, 79, 74, 72, 76, 79, 84, 88, 84, 79, 76],
    [69, 72, 76, 81, 76, 72, 67, 71, 74, 79, 74, 71, 65, 69, 72, 77, 72, 69, 67, 71, 74, 79, 83, 79, 74, 71],
    [74, 78, 81, 86, 81, 78, 72, 76, 79, 84, 79, 76, 71, 74, 78, 83, 78, 74, 69, 73, 76, 81, 85, 81, 76, 73]
  ];
  var chip = { ctx: null, timer: null, paso: 0, ind: 0 };
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function chipNota(freq, tipo, vol, dur) {
    var t = chip.ctx.currentTime, o = chip.ctx.createOscillator(), g = chip.ctx.createGain();
    o.type = tipo; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(chip.ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }
  function chipParar() { clearTimeout(chip.timer); chip.timer = null; }
  function chipIniciar(i) {
    chipParar();
    try {
      if (!chip.ctx) chip.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (chip.ctx.state === "suspended") chip.ctx.resume();
    } catch (e) { return; }
    chip.paso = 0; chip.ind = i % MELODIAS.length;
    (function tic() {
      var mel = MELODIAS[chip.ind], m = mel[chip.paso % mel.length];
      chipNota(mtof(m), "square", 0.045, 0.22);
      if (chip.paso % 4 === 0) chipNota(mtof(m - 24), "triangle", 0.08, 0.5);
      chip.paso++;
      chip.timer = setTimeout(tic, 190);
    })();
  }

  var mp3Puesto = -1;          /* qué cassette (mp3) está metido, para seguir desde donde lo pausé */

  function pararMusica() {
    ficha++;
    clearInterval(fundido);
    chipParar();
    audio.onerror = null;
    try { audio.pause(); } catch (e) {}
    $("esc-musica").classList.remove("suena");
  }
  function iniciarMusica(i) {
    pararMusica();
    var mia = ficha, r = RECUERDOS[i];
    mp3Puesto = -1;
    pintarBotonMusica();
    if (!musicaOn) return;
    function sonar8bits() {
      if (mia !== ficha) return;
      chipIniciar(i);
      $("esc-musica").classList.add("suena");
    }
    if (!r.musica) { sonar8bits(); return; }
    audio.onerror = sonar8bits;          /* si el mp3 no está, suena la melodía de 8 bits */
    audio.src = r.musica;
    audio.volume = 0;
    var p = audio.play();
    function subir() {
      if (mia !== ficha) return;
      mp3Puesto = i;
      $("esc-musica").classList.add("suena");
      clearInterval(fundido);
      fundido = setInterval(function () {
        audio.volume = Math.min(0.8, audio.volume + 0.05);
        if (audio.volume >= 0.8) clearInterval(fundido);
      }, 50);
    }
    if (p && p.then) p.then(subir, sonar8bits);
    else subir();
  }
  /* Las teclas del cassette: la que está "apretada" se ve hundida */
  function pintarBotonMusica() {
    $("esc-play").setAttribute("aria-pressed", musicaOn ? "true" : "false");
    $("esc-pausa").setAttribute("aria-pressed", musicaOn ? "false" : "true");
  }
  function reproducir() {
    if (musicaOn) return;
    musicaOn = true;
    if (mp3Puesto !== actual) { iniciarMusica(actual); return; }
    pintarBotonMusica();                      /* sigue desde donde quedó */
    audio.volume = 0.8;
    var p = audio.play();
    if (p && p.catch) p.catch(function () {});
    $("esc-musica").classList.add("suena");
  }
  function pausar() {
    musicaOn = false;
    pararMusica();
    pintarBotonMusica();
  }
  $("esc-play").addEventListener("click", reproducir);
  $("esc-pausa").addEventListener("click", pausar);
  $("esc-stop").addEventListener("click", function () {     /* para y rebobina */
    pausar();
    if (mp3Puesto === actual) audio.currentTime = 0;
  });
  $("esc-rew").addEventListener("click", function () {      /* vuelve al principio y suena */
    musicaOn = true;
    iniciarMusica(actual);
  });
})();
