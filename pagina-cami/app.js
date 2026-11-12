/* ============================================================
   APP.JS: lo que se mueve en la página.
   Lo primero (CONFIG) es lo que más voy a cambiar yo:
   nombre, fecha, razones, saludos y fotos. Lo de abajo es la lógica.
   ============================================================ */

/* ---------- 1. LO QUE PUEDO EDITAR ---------- */
var CONFIG = {
  nombre: "Cami",

  /* MÚSICA: 3 formas (se pueden usar juntas).
     1) Archivo mp3 propio: guardo el archivo en la carpeta "musica" y escribo la ruta. Suena con el botón Música.
        Ejemplo: musica: "musica/cancion.mp3"   (si queda vacío, suena la cajita musical de siempre)
     2) Spotify: pego el link de una canción o playlist. Ejemplo: "https://open.spotify.com/track/xxxx"
     3) YouTube: pego el link del video. Ejemplo: "https://www.youtube.com/watch?v=xxxx"
     Spotify y YouTube aparecen en una sección "Nuestra canción" con su reproductor. */
  musica: "",
  spotify: "",
  youtube: "",

  /* Imagen de la portada: va al centro, arriba del título. Ejemplo: "fotos/portada.jpg"
     Si la dejo vacía, se ve el pudín dibujado */
  imagenPortada: "fotos/portada.png",

  /* GIFs a los lados de la página (solo se ven en pantallas de más de 900px de ancho).
     Cada lado puede tener varios GIFs: van cambiando solos cada pocos segundos.
     Los GIFs están en la carpeta "fotos/gif_bordes". Si dejo la lista vacía ([]), ese lado no se muestra */
  gifsIzquierda: [
    "fotos/gif_bordes/sanrio-pom.gif",
    "fotos/gif_bordes/purin-sanrio.gif",
    "fotos/gif_bordes/sanrio-napoli.gif",
    "fotos/gif_bordes/emoji-sanrio.gif",
    "fotos/gif_bordes/love-love-this.gif"
  ],
  gifsDerecha: [
    "fotos/gif_bordes/sanrio-pom-pom-purin.gif",
    "fotos/gif_bordes/sanrio-emoji.gif",
    "fotos/gif_bordes/emoji-sanrio-2.gif",
    "fotos/gif_bordes/emoji-sanrio-3.gif"
  ],
  segundosPorGif: 7,

  /* Fecha en que empezamos, en formato AAAA-MM-DD */
  desde: "2025-12-07",

  /* Datos de la invitación. Cuando se sepa, los cambio aquí */
  fecha: "Pronto",    /* ejemplo: "Sábado 21 de noviembre" */
  hora: "Te aviso",   /* ejemplo: "20:00 h" */
  lugar: "Sorpresa",  /* ejemplo: "Mi casa" */

  /* "Feliz cumpleaños" que va cambiando de idioma en la portada: [frase, idioma].
     Cada una es de un idioma distinto. Para agregar otra, copio una línea y cambio los textos */
  saludos: [
    ["Happy birthday", "inglés"], ["Joyeux anniversaire", "francés"], ["Buon compleanno", "italiano"],
    ["Feliz aniversário", "portugués"], ["Alles Gute zum Geburtstag", "alemán"],
    ["Gelukkige verjaardag", "neerlandés"], ["Grattis på födelsedagen", "sueco"],
    ["Wszystkiego najlepszego", "polaco"], ["La mulți ani", "rumano"],
    ["Doğum günün kutlu olsun", "turco"], ["Χρόνια πολλά", "griego"],
    ["С днём рождения", "ruso"], ["お誕生日おめでとう", "japonés"],
    ["생일 축하해", "coreano"], ["生日快乐", "chino"], ["عيد ميلاد سعيد", "árabe"],
    ["जन्मदिन मुबारक", "hindi"], ["Maligayang kaarawan", "filipino"],
    ["Heri ya siku ya kuzaliwa", "swahili"], ["Hauʻoli lā hānau", "hawaiano"],
    ["Felix dies natalis", "latín"]
  ],

  /* Las 99 razones. Puedo cambiar el texto de cualquiera, pero tienen que ser 99 para que el título calce */
  razones: [
    "Porque contigo cualquier día normal se siente especial.",
    "Porque tu risa me arregla hasta los días malos.",
    "Porque me haces sentir que puedo ser yo sin disfraz.",
    "Porque me escuchas aunque esté hablando de puras cosas raras.",
    "Porque contigo hasta esperar se siente tranquilo.",
    "Porque eres mi persona favorita para no hacer nada.",
    "Porque me das ganas de ser mejor sin pedírmelo.",
    "Porque me gusta cómo dices mi nombre.",
    "Porque eres lo primero que quiero contar cuando pasa algo bueno.",
    "Porque tu abrazo es mi lugar favorito del mundo.",
    "Porque me haces reír en los momentos menos esperados.",
    "Porque me cuidas incluso cuando no me doy cuenta.",
    "Porque contigo lo más simple se vuelve un buen plan.",
    "Porque tu sonrisa me hace olvidar el cansancio.",
    "Porque eres paciente conmigo cuando me equivoco.",
    "Porque me acuerdo de ti en las cosas más pequeñas del día.",
    "Porque me animas cuando me quiero rendir.",
    "Porque eres tierna sin esforzarte.",
    "Porque contigo los silencios son cómodos.",
    "Porque me haces sentir elegido todos los días.",
    "Porque me encanta cuando te ríes de tus propios chistes.",
    "Porque eres valiente aunque a veces no lo creas.",
    "Porque tienes una forma única de ver las cosas.",
    "Porque contigo aprendí que querer también es cuidar.",
    "Porque me gusta cómo te emocionas con lo que te gusta.",
    "Porque tus mensajes me cambian el día.",
    "Porque contigo me siento en casa, estemos donde estemos.",
    "Porque me haces querer planear el futuro.",
    "Porque me das calma cuando todo es un caos.",
    "Porque comer contigo sabe mejor.",
    "Porque me gusta cómo me miras.",
    "Porque eres real conmigo, siempre.",
    "Porque contigo hago mejor equipo que con cualquiera.",
    "Porque hasta tus enojos tiernos me parecen lindos.",
    "Porque confías en mí.",
    "Porque me das fuerza para intentar cosas nuevas.",
    "Porque me encanta llegar a ti después de un día largo.",
    "Porque eres divertida incluso cuando estás cansada.",
    "Porque tienes un corazón enorme.",
    "Porque me haces sentir que todo va a estar bien.",
    "Porque no necesito fingir contigo.",
    "Porque me encantan nuestras conversaciones largas.",
    "Porque eres especial en todo lo que haces.",
    "Porque me hace sentir orgulloso estar a tu lado.",
    "Porque tu presencia le baja el volumen al estrés.",
    "Porque contigo cualquier lugar se vuelve mi lugar favorito.",
    "Porque recuerdas los detalles que a mí se me pasan.",
    "Porque me haces sonreír como tonto mirando el celular.",
    "Porque eres tú, y eso ya es suficiente razón.",
    "Porque cada día contigo me gusta más que el anterior.",
    "Porque me haces querer cuidarte.",
    "Porque me encanta cómo hablas cuando algo te importa.",
    "Porque eres la mejor parte de mi semana.",
    "Porque me hiciste creer en las casualidades lindas.",
    "Porque tu cariño se nota en los detalles.",
    "Porque contigo todo plan improvisado sale bien.",
    "Porque me enseñaste a disfrutar más las cosas simples.",
    "Porque eres mi persona de confianza.",
    "Porque me haces reír con tus ocurrencias.",
    "Porque eres dulce como un pudín.",
    "Porque eres mi pausa favorita del día.",
    "Porque me quedo corto de palabras cuando hablo de ti.",
    "Porque me dan ganas de abrazarte a cada rato.",
    "Porque contigo la rutina no aburre.",
    "Porque me apoyas en mis proyectos aunque no los entiendas del todo.",
    "Porque eres la razón de muchas de mis sonrisas.",
    "Porque tu voz me calma.",
    "Porque me haces sentir querido sin tener que pedirlo.",
    "Porque me encanta dormirme pensando en ti.",
    "Porque no te rindes fácil.",
    "Porque eres mi cómplice en todo.",
    "Porque hasta los días de lluvia son lindos a tu lado.",
    "Porque me haces sentir con mucha suerte.",
    "Porque me gusta que seas tan tú.",
    "Porque cada vez que te veo me alegro de nuevo.",
    "Porque contigo reír es fácil.",
    "Porque me ayudas a ver lo bueno cuando yo no lo veo.",
    "Porque das cariño sin pedir nada a cambio.",
    "Porque contigo todo se siente más ligero.",
    "Porque me haces falta cuando no estás.",
    "Porque quiero compartirte mis cosas favoritas.",
    "Porque eres el mejor \"buenos días\" y la mejor \"buenas noches\".",
    "Porque me encanta descubrir cosas nuevas de ti.",
    "Porque me das paz.",
    "Porque contigo me río mejor de mí mismo.",
    "Porque contigo aprendí a ser más paciente.",
    "Porque tu felicidad me contagia.",
    "Porque me haces sentir que soy suficiente.",
    "Porque me gustas por fuera, pero mucho más por dentro.",
    "Porque haces que lo cotidiano se sienta como una aventura.",
    "Porque me dan ganas de bailar sin música.",
    "Porque eres mi lugar seguro.",
    "Porque contigo un domingo cualquiera es un gran día.",
    "Porque eres pareja, amiga y compañera a la vez.",
    "Porque me haces querer volver a casa temprano.",
    "Porque eres la razón por la que espero los fines de semana.",
    "Porque todavía me quedan muchísimas cosas por descubrir de ti.",
    "Porque me haces feliz, de forma simple y de verdad.",
    "Y porque, aunque pasen mil razones más, siempre te voy a elegir a ti."
  ],

  /* Fotos: pongo los archivos dentro de la carpeta "fotos" y los anoto aquí.
     Ejemplo: { src: "fotos/foto1.jpg", pie: "Nuestra primera salida" }
     Si la lista está vacía, la sección de fotos no aparece. */
  fotos: [],

  /* Mis propias imágenes (por ejemplo, de Pompompurin) que flotan de fondo.
     Las guardo en la carpeta "fotos" y las anoto así: ["fotos/pudin1.png", "fotos/pudin2.png"] */
  stickers: [],

  /* Una imagen para todo el fondo de la página (opcional). Ejemplo: "fotos/fondo.jpg" */
  fondoImagen: ""
};

/* ---------- 2. LÓGICA (no necesito tocarla para cambiar textos) ---------- */
(function () {
  /* Atajo: en vez de escribir document.getElementById cada vez, uso $("id") */
  var $ = function (id) { return document.getElementById(id); };
  var colores = ["#ffe08a", "#ffc4cf", "#e9b57f", "#fff0b8"];
  /* Si la persona pidió menos animaciones en su celular, las respeto */
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Transición suave: cada sección aparece al llegar a ella (si el navegador no lo soporta, todo se ve igual) */
  var revs = document.querySelectorAll(".rev");
  if (!reduce && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    var vigia = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visto"); vigia.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revs.forEach(function (el) { vigia.observe(el); });
  }

  /* Primero relleno los textos simples con lo que puse en CONFIG */
  $("nombre").textContent = CONFIG.nombre;
  $("d-fecha").textContent = CONFIG.fecha;
  $("d-hora").textContent = CONFIG.hora;
  $("d-lugar").textContent = CONFIG.lugar;

  /* --- GIFs laterales: cada lado cambia de GIF solo, con un desvanecido suave --- */
  [["gif-izq", CONFIG.gifsIzquierda], ["gif-der", CONFIG.gifsDerecha]].forEach(function (par) {
    var caja = $(par[0]), img = $(par[0] + "-img"), lista = par[1] || [], pos = 0;
    if (!caja || !img || !lista.length) return;
    img.src = lista[0]; caja.hidden = false;
    if (lista.length < 2) return;
    setInterval(function () {
      pos = (pos + 1) % lista.length;
      var siguiente = new Image();           /* cargo el siguiente antes de mostrarlo, así no se corta */
      siguiente.onload = function () {
        img.style.opacity = "0";
        setTimeout(function () { img.src = lista[pos]; img.style.opacity = "1"; }, 450);
      };
      siguiente.src = lista[pos];
    }, (CONFIG.segundosPorGif || 7) * 1000);
  });

  /* --- Imagen de la portada: si puse una, la muestro y escondo el pudín dibujado --- */
  if (CONFIG.imagenPortada) {
    var pImg = $("portada-img");
    var pudinDibujo = document.querySelector(".pudin");
    pImg.onerror = function () {          /* si la ruta está mal, vuelvo a mostrar el pudín */
      pImg.hidden = true;
      pudinDibujo.style.display = "";
    };
    pImg.src = CONFIG.imagenPortada;
    pImg.hidden = false;
    pudinDibujo.style.display = "none";
  }

  /* --- "Feliz cumpleaños" en un idioma distinto cada 2,6 segundos --- */
  var ai = 0;
  var saludoCaja = $("saludo-txt").parentNode;
  function mostrarSaludo() {
    $("saludo-txt").textContent = CONFIG.saludos[ai][0];
    $("saludo-idioma").textContent = CONFIG.saludos[ai][1];
  }
  mostrarSaludo();
  if (!reduce) {
    setInterval(function () {
      saludoCaja.style.opacity = "0";             /* primero se desvanece */
      setTimeout(function () {
        ai = (ai + 1) % CONFIG.saludos.length;    /* paso al siguiente y vuelvo al 0 al final */
        mostrarSaludo();
        saludoCaja.style.opacity = "1";           /* y aparece de nuevo */
      }, 300);
    }, 2600);
  }

  /* --- Contador de días --- */
  /* Resto la fecha de hoy menos la fecha de inicio. Un día tiene 86400000 milisegundos */
  var inicio = new Date(CONFIG.desde + "T00:00:00");
  if (!isNaN(inicio)) {
    var hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    var dias = Math.max(0, Math.round((hoy - inicio) / 86400000));
    $("dias").textContent = dias.toLocaleString("es-CL");
    $("contador").hidden = false;
  }

  /* --- Las 99 razones --- */
  /* Lista completa: recorro el arreglo y creo un <li> por cada razón */
  CONFIG.razones.forEach(function (txt, i) {
    var li = document.createElement("li");
    var num = document.createElement("b");
    num.textContent = String(i + 1);
    li.appendChild(num);
    li.appendChild(document.createTextNode(txt));
    $("r-lista").appendChild(li);
  });

  /* Botón "Sácame una razón": armo un mazo mezclado para que no se repitan hasta salir todas */
  var mazo = [];
  function barajar() {
    mazo = CONFIG.razones.map(function (_, i) { return i; });
    for (var i = mazo.length - 1; i > 0; i--) {       /* mezcla tipo Fisher-Yates */
      var j = Math.floor(Math.random() * (i + 1));
      var t = mazo[i]; mazo[i] = mazo[j]; mazo[j] = t;
    }
  }
  $("r-btn").addEventListener("click", function () {
    if (!mazo.length) { barajar(); }
    var n = mazo.pop();
    $("r-num").textContent = "Razón " + (n + 1) + " de " + CONFIG.razones.length;
    $("r-txt").textContent = CONFIG.razones[n];
    $("r-btn").textContent = "Otra razón";
  });

  /* --- Fotos: solo aparece la sección si hay fotos en CONFIG.fotos --- */
  if (CONFIG.fotos.length) {
    CONFIG.fotos.forEach(function (ft) {
      var fig = document.createElement("figure");
      fig.className = "polaroid";
      var img = document.createElement("img");
      img.src = ft.src;
      img.alt = ft.pie || "Foto de nosotros";
      img.loading = "lazy";
      fig.appendChild(img);
      if (ft.pie) {
        var cap = document.createElement("figcaption");
        cap.textContent = ft.pie;
        fig.appendChild(cap);
      }
      $("fotos-lista").appendChild(fig);
    });
    $("momentos").hidden = false;
  }

  /* --- Fondo de Pompompurin: cositas que flotan suavecito detrás de todo --- */
  /* Cada forma es un dibujo SVG guardado como texto. Las creo en un ciclo y les doy posición al azar */
  var SVG_PUDIN = '<svg viewBox="0 0 160 170"><ellipse cx="80" cy="152" rx="70" ry="13" fill="#e9b57f"/><ellipse cx="80" cy="148" rx="64" ry="10" fill="#fffdf4"/><path d="M32 144 L44 70 Q80 54 116 70 L128 144 Q80 156 32 144Z" fill="#ffe08a"/><path d="M44 70 Q80 54 116 70 Q118 82 108 84 Q104 98 96 86 Q88 80 80 90 Q76 100 68 86 Q58 92 52 84 Q42 84 44 70Z" fill="#a85a22"/><ellipse cx="80" cy="68" rx="37" ry="10" fill="#c27a3a"/><circle cx="80" cy="50" r="11" fill="#d94f5f"/></svg>';
  var SVG_ESTRELLA = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l3 7.5 8 .7-6.1 5.3 1.9 7.8L12 18l-6.8 4.3 1.9-7.8L1 9.2l8-.7z"/></svg>';
  var SVG_HUELLA = '<svg viewBox="0 0 64 64" fill="currentColor"><ellipse cx="32" cy="42" rx="14" ry="12"/><circle cx="14" cy="26" r="6"/><circle cx="26" cy="15" r="6"/><circle cx="38" cy="15" r="6"/><circle cx="50" cy="26" r="6"/></svg>';
  var SVG_CORAZON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21C5 15.5 2 12.5 2 8.800A5 5 0 0 1 12 7a5 5 0 0 1 10 1.800c0 3.7-3 6.7-10 12.200z"/></svg>';
  var SVG_FLOR = '<svg viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="9" r="7"/><circle cx="31" cy="17" r="7"/><circle cx="27" cy="30" r="7"/><circle cx="13" cy="30" r="7"/><circle cx="9" cy="17" r="7"/><circle cx="20" cy="20" r="6" fill="#FFE8A3"/></svg>';
  var SVG_BRILLO = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z"/></svg>';
  var formas = [["f-corazon", SVG_CORAZON], ["f-flor", SVG_FLOR], ["f-brillo", SVG_BRILLO], ["f-pudin", SVG_PUDIN], ["f-estrella", SVG_ESTRELLA], ["f-huella", SVG_HUELLA],
                ["f-estrella", SVG_ESTRELLA], ["f-pudin", SVG_PUDIN], ["f-huella", SVG_HUELLA]];
  function ponerFlotante(el, clase) {
    el.className = "flota " + clase;
    el.style.left = (Math.random() * 90) + "%";
    el.style.top = (Math.random() * 90) + "%";
    el.style.animationDelay = (-Math.random() * 6) + "s";      /* delay negativo = cada una arranca en un punto distinto */
    el.style.animationDuration = (5 + Math.random() * 4) + "s";
    $("fondo").appendChild(el);
  }
  for (var k = 0; k < 20; k++) {
    var forma = formas[k % formas.length];
    var caja = document.createElement("div");
    caja.innerHTML = forma[1];
    ponerFlotante(caja, forma[0]);
  }
  /* Mis imágenes propias (si puse alguna en CONFIG.stickers) */
  CONFIG.stickers.forEach(function (ruta) {
    var im = document.createElement("img");
    im.src = ruta;
    im.alt = "";
    ponerFlotante(im, "f-sticker");
  });
  /* Imagen de fondo completa: le pongo encima un velo crema para que el texto se siga leyendo */
  if (CONFIG.fondoImagen) {
    document.body.style.backgroundImage =
      "linear-gradient(rgba(255,246,218,.82), rgba(255,246,218,.82)), url(" + CONFIG.fondoImagen + ")";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundAttachment = "fixed";
  }

  /* --- Chispas que siguen el dedo o el mouse --- */
  var ultimaChispa = 0;
  if (!reduce) {
    addEventListener("pointermove", function (e) {
      var ahora = Date.now();
      if (ahora - ultimaChispa < 70) return;    /* una chispa cada 70 ms como máximo, para que no pese */
      ultimaChispa = ahora;
      var ch = document.createElement("span");
      ch.className = "chispa";
      ch.style.left = e.clientX + "px";
      ch.style.top = e.clientY + "px";
      document.body.appendChild(ch);
      setTimeout(function () { ch.remove(); }, 700);   /* la borro cuando termina la animación */
    });
  }

  /* --- Botón "No" que se escapa --- */
  var no = $("no"), arena = $("arena"), intentos = 0;
  var textos = ["No puedo", "¿Segura?", "Piénsalo, bebé", "Casi", "Ni lo intentes", "Rendirse es lindo"];
  function huir() {
    intentos++;
    /* calculo cuánto espacio libre tiene el botón dentro de la caja y lo muevo a un punto al azar */
    var w = arena.clientWidth - no.offsetWidth;
    var h = arena.clientHeight - no.offsetHeight;
    no.style.left = Math.max(0, Math.random() * w) + "px";
    no.style.top = (no.offsetHeight / 2 + Math.random() * h) + "px";
    no.textContent = textos[Math.min(intentos, textos.length - 1)];
  }
  no.addEventListener("pointerenter", huir);   /* cuando el mouse se acerca */
  no.addEventListener("touchstart", function (e) { e.preventDefault(); huir(); }, { passive: false }); /* en celular */
  no.addEventListener("click", huir);

  /* --- Confeti (se dibuja en un canvas que cubre toda la pantalla) --- */
  var cv = $("confetti"), cx = cv.getContext("2d"), piezas = [], corriendo = false;
  function ajustar() { cv.width = innerWidth; cv.height = innerHeight; }
  addEventListener("resize", ajustar);
  ajustar();
  function lanzar() {
    var pal = ["#FFE8A3", "#FFC4D2", "#A85A26", "#FFFCF3", "#633B25", "#F6A9BD"];
    for (var i = 0; i < 140; i++) {
      piezas.push({
        x: innerWidth / 2, y: innerHeight * 0.6,
        vx: (Math.random() - .5) * 14, vy: -Math.random() * 15 - 4,   /* velocidad en x e y */
        s: 6 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .4,
        c: pal[i % pal.length]
      });
    }
    if (!corriendo) { corriendo = true; requestAnimationFrame(animar); }
  }
  function animar() {
    cx.clearRect(0, 0, cv.width, cv.height);
    piezas = piezas.filter(function (p) { return p.y < cv.height + 30; });  /* saco las que ya cayeron */
    piezas.forEach(function (p) {
      p.vy += .35;               /* gravedad */
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r);
      cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      cx.restore();
    });
    if (piezas.length) { requestAnimationFrame(animar); }
    else { corriendo = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  /* Cuando dice que sí: escondo los botones, muestro el mensaje y lanzo confeti */
  $("yes").addEventListener("click", function () {
    arena.hidden = true;
    $("thanks").hidden = false;
    $("inv-sub").textContent = "Confirmado. Anótalo en tu calendario.";
    if (!reduce) { lanzar(); }
  });


  /* --- Sorpresas: carta y regalo se despliegan al tocarlos --- */
  function alternarRevelacion(botonId, contenidoId, textoAbierto, textoCerrado) {
    var boton = $(botonId), contenido = $(contenidoId);
    boton.addEventListener("click", function () {
      var abrir = contenido.hidden; contenido.hidden = !abrir;
      boton.setAttribute("aria-expanded", abrir ? "true" : "false");
      boton.textContent = abrir ? textoAbierto : textoCerrado;
      if (abrir && !reduce) { lanzar(); }
    });
  }
  alternarRevelacion("abrir-carta", "carta-contenido", "Cerrar carta ♡", "Abrir carta ♡");
  alternarRevelacion("abrir-regalo", "regalo-contenido", "Cerrar regalo ♡", "Abrir regalo ♡");
  $("soplar-velas").addEventListener("click", function () {
    var pastel = document.querySelector(".pastel"); pastel.classList.add("apagado");
    pastel.setAttribute("aria-label", "Pastel con las velitas apagadas");
    $("deseo").hidden = false; $("soplar-velas").textContent = "¡Deseo pedido! ♡";
    $("soplar-velas").disabled = true; if (!reduce) { lanzar(); }
  });

  /* --- Reproductor de Spotify / YouTube (solo aparece si puse un link en CONFIG) --- */
  var embed = "";
  var sp = /open\.spotify\.com\/(track|playlist|album|episode)\/([A-Za-z0-9]+)/.exec(CONFIG.spotify || "");
  var yt = /(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/.exec(CONFIG.youtube || "");
  if (sp) { embed = "https://open.spotify.com/embed/" + sp[1] + "/" + sp[2] + "?theme=0"; }
  else if (yt) { embed = "https://www.youtube.com/embed/" + yt[1]; }
  if (embed) {
    var fr = document.createElement("iframe");
    fr.src = embed;
    fr.title = "Reproductor de música";
    fr.loading = "lazy";
    fr.allow = "autoplay; encrypted-media; clipboard-write; fullscreen; picture-in-picture";
    fr.className = sp ? "reproductor spotify" : "reproductor youtube";
    $("cancion-player").appendChild(fr);
    $("cancion").hidden = false;
  }

  /* --- Cajita musical --- */
  /* Uso la Web Audio API: genero los sonidos con código, sin archivo de música.
     Cada nota es una frecuencia en Hz. Los navegadores solo dejan sonar después de un clic. */
  var NOTAS = { G4: 392, A4: 440, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5 };
  /* 0 significa silencio. Esta melodía la inventé yo, así que la puedo cambiar libremente */
  var MELODIA = ["E5","G5","A5","G5","E5","D5","C5",0, "D5","E5","G5","E5","D5","C5","A4",0,
                 "E5","G5","A5","C6","A5","G5","E5",0, "D5","E5","D5","C5","A4","C5","C5",0];
  var ctx = null, sonando = false, paso = 0, timer = null, btn = $("music");

  function nota(freq, t) {
    /* dos ondas (una suave y otra más aguda) para que suene a campanita */
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle"; o.frequency.value = freq;
    o2.type = "sine"; o2.frequency.value = freq * 2;
    /* el volumen sube rápido y baja despacio, como una cajita musical */
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
    o.connect(g); o2.connect(g); g.connect(ctx.destination);
    o.start(t); o2.start(t); o.stop(t + 1.2); o2.stop(t + 1.2);
  }
  function tocar() {
    if (!sonando) return;
    var n = MELODIA[paso % MELODIA.length];
    if (n) nota(NOTAS[n], ctx.currentTime + 0.02);
    paso++;
    timer = setTimeout(tocar, 420);   /* 420 ms entre notas: más número = más lento */
  }
  function actualizarBoton() {
    btn.setAttribute("aria-pressed", sonando ? "true" : "false");
    btn.setAttribute("aria-label", sonando ? "Pausar música" : "Tocar música");
    $("music-txt").textContent = sonando ? "Pausar" : "Música";
  }
  var audio = null;
  if (CONFIG.musica) {
    audio = new Audio(CONFIG.musica);
    audio.loop = true;
    audio.addEventListener("error", function () { audio = null; });   /* si la ruta está mal, uso la cajita */
  }
  btn.addEventListener("click", function () {
    if (audio) {
      if (audio.paused) {
        audio.play().then(function () { sonando = true; actualizarBoton(); })
          .catch(function () { audio = null; btn.click(); });
      } else { audio.pause(); sonando = false; actualizarBoton(); }
      return;
    }
    try {
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      if (ctx.state === "suspended") { ctx.resume(); }
      sonando = !sonando;
      clearTimeout(timer);
      if (sonando) { tocar(); }
      actualizarBoton();
    } catch (e) {
      sonando = false;
      actualizarBoton();
    }
  });
})();
