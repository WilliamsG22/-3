/* ============================================================
   APP.JS: lo que se mueve en la página.
   Lo primero (CONFIG) es lo que más voy a cambiar yo:
   nombre, fecha, razones, saludos y fotos. Lo de abajo es la lógica.
   ============================================================ */

/* ---------- 1. LO QUE PUEDO EDITAR ---------- */
var CONFIG = {
  nombre: "Cami",

  /* MÚSICA Y PLAYLIST:
     1) Playlist propia (mp3): pongo los archivos en la carpeta "musica" y los agrego aquí abajo.
        Ejemplo: { titulo: "Nuestra canción", artista: "Artista", src: "musica/cancion1.mp3" }
        Si src queda vacío (""), suena una melodía de cajita musical para que siempre funcione.
     2) Spotify: pego el link de una playlist o canción. Ejemplo: "https://open.spotify.com/playlist/xxxx"
     3) YouTube: pego el link de un video o playlist. Ejemplo: "https://www.youtube.com/playlist?list=xxxx" */
  playlist: [
    { titulo: "Virtual Diva", artista: "Don Omar", src: "musica/virtual-diva.mp3" },
    { titulo: "One Dance (Latin Remix)", artista: "DJ Lobo, Ozuna, Ñengo Flow, Zion & Lennox", src: "musica/one-dance-remix.mp3" },
    { titulo: "Y Si Peleamos", artista: "Easykid ft. Kali Uchis", src: "musica/y-si-peleamos.mp3" },
    { titulo: "Me Gustas Tanto", artista: "Miranda!", src: "musica/me-gustas-tanto.mp3" },
    { titulo: "Sweet Thing", artista: "", src: "musica/sweet-thing.mp3" }
  ],
  musica: "",
  spotify: "",
  youtube: "",

  /* MÚSICA DEL INDEX (la página principal): aquí va la música de cumpleaños.
     La playlist de arriba (la de la disco) suena SOLO en playlist.html (la Party).
     Pongo mi mp3 en musica/cumpleanos.mp3. Si ese archivo no está, suena "Cumpleaños feliz" en versión suave y tranquila (hecha por la propia página). */
  playlistCumple: [
    { titulo: "Cumpleaños feliz", artista: "Para Cami ♡", src: "musica/cumpleanos.mp3", melodia: "cumple" }
  ],
  /* true = intenta sonar apenas se entra. Los navegadores a veces piden un primer toque en la pantalla */
  musicaAlEntrar: true,

  /* Pista de baile (videos en playlist.html): pon tus .mp4 en la carpeta "videos" y anótalos aquí.
     Ejemplo: { titulo: "Nuestro baile", src: "videos/baile1.mp4" } (también acepta links de YouTube) */
  videosBaile: [
    { titulo: "Nuestro baile", src: "videos/nuestro-baile.mp4" }
  ],

  /* Imagen de la portada: va al centro, arriba del título. Ejemplo: "fotos/portada.jpg"
     Si la dejo vacía, se ve el pudín dibujado */
  imagenPortada: "fotos/logos/portada.png",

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
  desde: "2024-12-07",

  /* Datos de la invitación. Cuando se sepa, los cambio aquí */
  fecha: "Martes 29 de diciembre de 2026",    /* ejemplo: "Sábado 21 de noviembre" */
  hora: "18:30 h",   /* ejemplo: "20:00 h" */
  lugar: "Mi casa",  /* ejemplo: "Mi casa" */

  /* "Feliz cumpleaños" que va cambiando de idioma en la portada: [frase, idioma].
     Alterna cumpleaños y "te amo" en cada idioma. Para agregar otra, copio una línea y cambio los textos */
  saludos: [
    ["Happy birthday", "inglés"], ["I love you ♡", "inglés"],
    ["Joyeux anniversaire", "francés"], ["Je t’aime ♡", "francés"],
    ["Buon compleanno", "italiano"], ["Ti amo ♡", "italiano"],
    ["Feliz aniversário", "portugués"], ["Eu te amo ♡", "portugués"],
    ["Alles Gute zum Geburtstag", "alemán"], ["Ich liebe dich ♡", "alemán"],
    ["Gelukkige verjaardag", "neerlandés"], ["Ik hou van je ♡", "neerlandés"],
    ["Grattis på födelsedagen", "sueco"], ["Jag älskar dig ♡", "sueco"],
    ["Wszystkiego najlepszego", "polaco"], ["Kocham cię ♡", "polaco"],
    ["La mulți ani", "rumano"], ["Te iubesc ♡", "rumano"],
    ["Doğum günün kutlu olsun", "turco"], ["Seni seviyorum ♡", "turco"],
    ["Χρόνια πολλά", "griego"], ["Σ’ αγαπώ ♡", "griego"],
    ["С днём рождения", "ruso"], ["Я тебя люблю ♡", "ruso"],
    ["お誕生日おめでとう", "japonés"], ["愛してる ♡", "japonés"],
    ["생일 축하해", "coreano"], ["사랑해 ♡", "coreano"],
    ["生日快乐", "chino"], ["我爱你 ♡", "chino"],
    ["عيد ميلاد سعيد", "árabe"], ["أحبك ♡", "árabe"],
    ["जन्मदिन मुबारक", "hindi"], ["मैं तुमसे प्यार करता हूँ ♡", "hindi"],
    ["Maligayang kaarawan", "filipino"], ["Mahal kita ♡", "filipino"],
    ["Heri ya siku ya kuzaliwa", "swahili"], ["Nakupenda ♡", "swahili"],
    ["Hauʻoli lā hānau", "hawaiano"], ["Aloha wau iā ʻoe ♡", "hawaiano"],
    ["Felix dies natalis", "latín"], ["Te amo ♡", "latín"]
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

  /* Primero relleno los textos simples con lo que puse en CONFIG (si existen en esta página) */
  if ($("nombre")) $("nombre").textContent = CONFIG.nombre;
  if ($("d-fecha")) $("d-fecha").textContent = CONFIG.fecha;
  if ($("d-hora")) $("d-hora").textContent = CONFIG.hora;
  if ($("d-lugar")) $("d-lugar").textContent = CONFIG.lugar;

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
  if (CONFIG.imagenPortada && $("portada-img")) {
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
  if ($("saludo-txt")) {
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

  }

  /* --- Contador de años, meses y días --- */
  var inicio = new Date(CONFIG.desde + "T00:00:00");
  if (!isNaN(inicio) && $("anios") && $("meses") && $("dias") && $("contador")) {
    var hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    var anios = 0, meses = 0, dias = 0;
    if (hoy > inicio) {
      anios = hoy.getFullYear() - inicio.getFullYear();
      meses = hoy.getMonth() - inicio.getMonth();
      dias = hoy.getDate() - inicio.getDate();
      if (dias < 0) {
        meses--;
        var diasMesAnterior = new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate();
        dias += diasMesAnterior;
      }
      if (meses < 0) {
        anios--;
        meses += 12;
      }
    }
    $("anios").textContent = anios;
    $("meses").textContent = meses;
    $("dias").textContent = dias;
    if ($("lbl-anios")) $("lbl-anios").textContent = anios === 1 ? "año" : "años";
    if ($("lbl-meses")) $("lbl-meses").textContent = meses === 1 ? "mes" : "meses";
    if ($("lbl-dias")) $("lbl-dias").textContent = dias === 1 ? "día" : "días";
    $("contador").hidden = false;
  }

  /* --- Cambiar color de pelo del dibujo al hacer click --- */
  var dibujo = $("dedicatoria-dibujo");
  if (dibujo) {
    var pelos = [
      "fotos/dibujo-pareja.webp",
      "fotos/dibujo-pareja-rosa.webp",
      "fotos/dibujo-pareja-morado.webp",
      "fotos/dibujo-pareja-rojo.webp",
      "fotos/dibujo-pareja-rubio.webp",
      "fotos/dibujo-pareja-menta.webp"
    ];
    pelos.slice(1).forEach(function (src) { var im = new Image(); im.src = src; });
    var peloIdx = 0;
    dibujo.addEventListener("click", function () {
      peloIdx = (peloIdx + 1) % pelos.length;
      dibujo.src = pelos[peloIdx];
    });
  }

  /* --- Las 99 razones --- */
  if ($("r-lista") && $("r-btn")) {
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

  }

  /* --- Fotos: solo aparece la sección si hay fotos en CONFIG.fotos --- */
  if (CONFIG.fotos.length && $("fotos-lista") && $("momentos")) {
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

  /* --- Chispas que siguen el dedo o el mouse + mini destello al hacer clic --- */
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
    var esDisco = document.body.classList.contains("modo-disco");
    var simbolosClick = esDisco ? ["♪", "♫", "✦"] : ["♡", "✦", "🐾"];
    var coloresClick = esDisco ? ["#54f5ff", "#ff6be6", "#FFE8A3"] : ["#f08aa5", "#f0b24a"];
    var totalChispas = esDisco ? 3 : 4;
    addEventListener("pointerdown", function (e) {
      for (var i = 0; i < totalChispas; i++) {
        var el = document.createElement("span");
        el.className = "chispa-click" + (esDisco ? " disco-nota" : "");
        el.textContent = simbolosClick[i % simbolosClick.length];
        el.style.color = coloresClick[i % coloresClick.length];
        el.style.left = e.clientX + "px";
        el.style.top = e.clientY + "px";
        var ang = (Math.PI * 2 * i) / totalChispas + (Math.random() - 0.5) * 0.6;
        var dist = 20 + Math.random() * 18;
        el.style.setProperty("--dx", Math.round(Math.cos(ang) * dist) + "px");
        el.style.setProperty("--dy", Math.round(Math.sin(ang) * dist - 10) + "px");
        el.style.setProperty("--rot", Math.round((Math.random() - 0.5) * 50) + "deg");
        document.body.appendChild(el);
        setTimeout((function (node) { return function () { node.remove(); }; })(el), 650);
      }
    });
  }

  /* --- Botón "No" que se escapa --- */
  if ($("no") && $("arena")) {
  var no = $("no"), arena = $("arena"), intentos = 0;
  var textos = ["No puedo", "¿Segura?", "Piénsalo, bebé", "Casi", "Ni lo intentes", "Rendirse es lindo"];
  /* Explota en pedacitos y desaparece */
  function explotar() {
    var caja = no.getBoundingClientRect();
    var x = caja.left + caja.width / 2, y = caja.top + caja.height / 2;
    no.remove();
    if (reduce) return;
    var cosas = ["✦", "♡", "●", "■", "★", "💥"];
    var colores = ["#FFE8A3", "#FFC4D2", "#A85A26", "#F6A9BD", "#633B25"];
    for (var i = 0; i < 36; i++) {
      var p = document.createElement("span");
      p.textContent = i === 0 ? "💥" : cosas[i % (cosas.length - 1)];
      p.setAttribute("aria-hidden", "true");
      p.style.cssText = "position:fixed;z-index:999;pointer-events:none;left:" + x + "px;top:" + y + "px;" +
        "font-size:" + (i === 0 ? 80 : 14 + Math.random() * 18) + "px;color:" + colores[i % colores.length];
      document.body.appendChild(p);
      var ang = Math.random() * Math.PI * 2, lejos = i === 0 ? 0 : 60 + Math.random() * 160;
      p.animate([
        { transform: "translate(-50%,-50%) scale(" + (i === 0 ? 0.3 : 1) + ")", opacity: 1 },
        { transform: "translate(calc(-50% + " + Math.cos(ang) * lejos + "px), calc(-50% + " + (Math.sin(ang) * lejos + 40) + "px)) rotate(" + (i === 0 ? 0 : 360) + "deg) scale(" + (i === 0 ? 1.6 : 0.3) + ")", opacity: 0 }
      ], { duration: 900, easing: "cubic-bezier(.15,.7,.4,1)", fill: "forwards" });
      setTimeout(function (n) { n.remove(); }, 950, p);
    }
  }
  function huir() {
    if (!no.isConnected) return;
    intentos++;
    if (intentos >= textos.length) { explotar(); return; }   /* después de varios intentos, chao botón */
    /* calculo cuánto espacio libre tiene el botón dentro de la caja y lo muevo a un punto al azar */
    var w = arena.clientWidth - no.offsetWidth;
    var h = arena.clientHeight - no.offsetHeight;
    no.style.left = Math.max(0, Math.random() * w) + "px";
    no.style.top = (no.offsetHeight / 2 + Math.random() * h) + "px";
    no.textContent = textos[intentos];
  }
  no.addEventListener("pointerenter", huir);   /* cuando el mouse se acerca */
  no.addEventListener("touchstart", function (e) { e.preventDefault(); huir(); }, { passive: false }); /* en celular */
  no.addEventListener("click", huir);

  }

  /* --- Confeti (se dibuja en un canvas que cubre toda la pantalla) --- */
  var cv = $("confetti"), cx = cv ? cv.getContext("2d") : null, piezas = [], corriendo = false;
  if (cv && cx) {
  function ajustar() { cv.width = innerWidth; cv.height = innerHeight; }
  addEventListener("resize", ajustar);
  ajustar();
  function lanzar(opts) {
    opts = opts || {};
    var modoFiesta = document.body.classList.contains("modo-disco") || opts.party;
    var pal = modoFiesta
      ? ["#FFE8A3", "#ff6be6", "#54f5ff", "#c89bff", "#ff85b3", "#ffffff"]
      : ["#FFE8A3", "#FFC4D2", "#A85A26", "#FFFCF3", "#633B25", "#F6A9BD"];
    var total = opts.cantidad || (modoFiesta ? 150 : 140);
    var ox = typeof opts.x === "number" ? opts.x : innerWidth / 2;
    var oy = typeof opts.y === "number" ? opts.y : (modoFiesta ? innerHeight * 0.28 : innerHeight * 0.6);
    var formasParty = ["rect", "star", "note", "rect", "star"];
    var notasParty = ["♫", "♪", "✦"];
    for (var i = 0; i < total; i++) {
      var forma = modoFiesta ? formasParty[i % formasParty.length] : "rect";
      var spreadX = opts.suave ? 10 : 15;
      var impulsoY = opts.suave ? (-Math.random() * 6 - 1.5) : (-Math.random() * 14 - 4);
      piezas.push({
        x: ox + (Math.random() - .5) * (opts.suave ? 60 : 24),
        y: oy,
        vx: (Math.random() - .5) * spreadX,
        vy: impulsoY,
        grav: opts.suave ? .18 : .33,
        s: (opts.suave ? 7 : 6) + Math.random() * 7,
        r: Math.random() * 6,
        vr: (Math.random() - .5) * .35,
        c: pal[i % pal.length],
        forma: forma,
        simbolo: notasParty[i % notasParty.length],
        brillo: modoFiesta
      });
    }
    if (!corriendo) { corriendo = true; requestAnimationFrame(animar); }
  }
  function dibujarEstrella(ctx2d, radio) {
    ctx2d.beginPath();
    for (var k = 0; k < 8; k++) {
      var rad = k % 2 === 0 ? radio : radio * 0.38;
      var a = (k * Math.PI) / 4;
      if (k === 0) ctx2d.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx2d.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }
  function animar() {
    cx.clearRect(0, 0, cv.width, cv.height);
    piezas = piezas.filter(function (p) { return p.y < cv.height + 35; });
    piezas.forEach(function (p) {
      p.vy += p.grav || .35;
      p.vx *= .992;
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.r);
      cx.fillStyle = p.c;
      if (p.brillo) {
        cx.shadowColor = p.c;
        cx.shadowBlur = 6;
      }
      if (p.forma === "star") {
        dibujarEstrella(cx, p.s * 0.72);
      } else if (p.forma === "note") {
        cx.font = "800 " + Math.round(p.s * 1.45) + "px sans-serif";
        cx.textAlign = "center";
        cx.textBaseline = "middle";
        cx.fillText(p.simbolo, 0, 0);
      } else {
        cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      }
      cx.restore();
    });
    if (piezas.length) { requestAnimationFrame(animar); }
    else { corriendo = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }

  }
  /* Cuando dice que sí: escondo los botones, muestro el mensaje y lanzo confeti */
  if ($("yes")) {
  $("yes").addEventListener("click", function () {
    arena.hidden = true;
    $("thanks").hidden = false;
    $("inv-sub").textContent = "Confirmado. Anótalo en tu calendario.";
    if (!reduce) { lanzar(); }
  });


  }

  /* --- Sorpresas: carta y regalo se despliegan al tocarlos --- */
  function alternarRevelacion(botonId, contenidoId, textoAbierto, textoCerrado) {
    var boton = $(botonId), contenido = $(contenidoId);
    if (!boton || !contenido) return;
    boton.addEventListener("click", function () {
      var abrir = contenido.hidden; contenido.hidden = !abrir;
      boton.setAttribute("aria-expanded", abrir ? "true" : "false");
      boton.textContent = abrir ? textoAbierto : textoCerrado;
      if (abrir && !reduce) { lanzar(); }
    });
  }
  alternarRevelacion("abrir-carta", "carta-contenido", "Cerrar carta ♡", "Abrir carta ♡");
  alternarRevelacion("abrir-regalo", "regalo-contenido", "Cerrar regalo ♡", "Abrir regalo ♡");
  if ($("soplar-velas")) {
  $("soplar-velas").addEventListener("click", function () {
    var pastel = document.querySelector(".pastel"); pastel.classList.add("apagado");
    pastel.setAttribute("aria-label", "Pastel con las velitas apagadas");
    $("deseo").hidden = false; $("soplar-velas").textContent = "¡Deseo pedido! ♡";
    $("soplar-velas").disabled = true; if (!reduce) { lanzar(); }
  });

  }

  /* --- Reproductor de Spotify / YouTube (playlist o canción en CONFIG) --- */
  var embed = "";
  var sp = /open\.spotify\.com\/(track|playlist|album|episode)\/([A-Za-z0-9]+)/.exec(CONFIG.spotify || "");
  var ytList = /[?&]list=([A-Za-z0-9_-]+)/.exec(CONFIG.youtube || "");
  var ytVid = /(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/.exec(CONFIG.youtube || "");
  if (sp) { embed = "https://open.spotify.com/embed/" + sp[1] + "/" + sp[2] + "?theme=0"; }
  else if (ytList) { embed = "https://www.youtube.com/embed/videoseries?list=" + ytList[1]; }
  else if (ytVid) { embed = "https://www.youtube.com/embed/" + ytVid[1]; }
  if (embed && $("cancion-player")) {
    var fr = document.createElement("iframe");
    fr.src = embed;
    fr.title = "Reproductor de playlist";
    fr.loading = "lazy";
    fr.allow = "autoplay; encrypted-media; clipboard-write; fullscreen; picture-in-picture";
    fr.className = sp ? "reproductor spotify" : "reproductor youtube";
    $("cancion-player").appendChild(fr);
    $("cancion-player").hidden = false;
  }

  /* --- Playlist interactiva + Cajita musical --- */
  var NOTAS = { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, C6: 1046.5 };
  var MELODIAS = [
    ["E5","G5","A5","G5","E5","D5","C5",0, "D5","E5","G5","E5","D5","C5","A4",0, "E5","G5","A5","C6","A5","G5","E5",0, "D5","E5","D5","C5","A4","C5","C5",0],
    ["C5","E5","G5","C6","G5","E5","F5","D5", 0,"D5","F5","A5","G5","E5","C5",0, "E5","G5","C6","A5","G5","F5","E5","D5", "C5","E5","G5","E5","C5",0],
    ["G4","C5","E5","G5","E5","C5","A4","C5", "D5","F5","A5","G5","E5","D5","C5",0, "G4","C5","E5","A5","G5","E5","D5","F5", "E5","D5","C5",0]
  ];
  var esPaginaParty = !!($("pl-lista") || document.body.classList.contains("modo-disco"));
  var listaBase = (!esPaginaParty && CONFIG.playlistCumple && CONFIG.playlistCumple.length)
    ? CONFIG.playlistCumple : CONFIG.playlist;
  /* "Cumpleaños feliz": [nota, tiempos que dura] */
  var CUMPLE = [
    ["G4",.75],["G4",.25],["A4",1],["G4",1],["C5",1],["B4",2],
    ["G4",.75],["G4",.25],["A4",1],["G4",1],["D5",1],["C5",2],
    ["G4",.75],["G4",.25],["G5",1],["E5",1],["C5",1],["B4",1],["A4",2],
    ["F5",.75],["F5",.25],["E5",1],["C5",1],["D5",1],["C5",2]
  ];
  var canciones = (listaBase && listaBase.length)
    ? listaBase.map(function (c) { return Object.assign({}, c); })
    : [{ titulo: "Cajita de Pompompurin", artista: "Melodía dulce", src: CONFIG.musica || "" }];
  if (CONFIG.musica && canciones[0] && !canciones[0].src) {
    canciones[0] = { titulo: "Nuestra canción", artista: "Música especial", src: CONFIG.musica };
  }

  var indice = 0, ctx = null, sonando = false, paso = 0, timer = null;
  var audio = new Audio();
  var btn = $("music"), plPlay = $("pl-play"), plDisco = $("pl-disco"), plBarra = $("pl-barra"), plWrap = $("pl-barra-wrap");

  function fmtTiempo(s) {
    if (!isFinite(s) || s < 0) return "0:00";
    var m = Math.floor(s / 60), seg = Math.floor(s % 60);
    return m + ":" + (seg < 10 ? "0" : "") + seg;
  }
  function nota(freq, t) {
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle"; o.frequency.value = freq;
    o2.type = "sine"; o2.frequency.value = freq * 2;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
    o.connect(g); o2.connect(g); g.connect(ctx.destination);
    o.start(t); o2.start(t); o.stop(t + 1.2); o2.stop(t + 1.2);
  }
  /* ---------- Versión lofi de "Cumpleaños feliz": suave, cálida y nostálgica (sin tristeza) ---------- */
  var NOTA_MIDI = { G4: 67, A4: 69, B4: 71, C5: 72, D5: 74, E5: 76, F5: 77, G5: 79 };
  var LOFI_SEG = 0.85;      /* segundos por tiempo (más grande = más lento) */
  var LOFI_TIEMPOS = 31;    /* largo de cada vuelta, en tiempos */
  var ACORDES = {
    CM7: [48, 55, 59, 64], G7: [47, 53, 55, 62], AM7: [45, 52, 55, 60], FM7: [53, 57, 60, 64]
  };
  var LOFI_CAMBIOS = [[0, "CM7"], [6, "G7"], [10, "CM7"], [15.5, "AM7"], [19, "FM7"], [23, "CM7"]];
  var lofi = null;
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function lofiEventos() {
    var ev = [], b = 0, i;
    for (i = 0; i < CUMPLE.length; i++) {
      ev.push({ b: b, tipo: "mel", m: NOTA_MIDI[CUMPLE[i][0]], d: CUMPLE[i][1] });
      b += CUMPLE[i][1];
    }
    ev.sort(function (x, y) { return x.b - y.b; });
    return ev;
  }
  function lofiRuido(seg, esparcido) {
    var n = Math.floor(ctx.sampleRate * seg), buf = ctx.createBuffer(1, n, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) {
      d[i] = esparcido ? (Math.random() < 0.0009 ? (Math.random() * 2 - 1) : (Math.random() * 2 - 1) * 0.02) : (Math.random() * 2 - 1);
    }
    return buf;
  }
  function lofiIniciar() {
    lofiParar();
    var master = ctx.createGain(), filtro = ctx.createBiquadFilter();
    master.gain.value = 0.55;
    filtro.type = "lowpass"; filtro.frequency.value = 2000; filtro.Q.value = 0.3;
    master.connect(filtro); filtro.connect(ctx.destination);
    var t0 = ctx.currentTime + 0.3;
    /* Primero suena "Cumpleaños feliz" una vez; casi al terminar entra la música ambiente */
    lofi = { master: master, ev: lofiEventos(), pos: 0, t0: t0, sigAmb: t0 + 24 * LOFI_SEG, iAmb: 0 };
  }
  function lofiParar() {
    if (!lofi) return;
    var l = lofi; lofi = null;
    try {
      l.master.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
      setTimeout(function () { try { l.master.disconnect(); } catch (e) {} }, 500);
    } catch (e) {}
  }
  function lofiPiano(f, t, d, v) {
    var g = ctx.createGain(), o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g2 = ctx.createGain(), det = (Math.random() - 0.5) * 8;
    o1.type = "sine"; o1.frequency.value = f; o1.detune.value = det;
    o2.type = "sine"; o2.frequency.value = f * 2; o2.detune.value = det;
    g2.gain.setValueAtTime(0.35, t); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(1.3, d * LOFI_SEG * 1.5));
    o1.connect(g); o2.connect(g2); g2.connect(g); g.connect(lofi.master);
    o1.start(t); o2.start(t); o1.stop(t + 2.6); o2.stop(t + 2.6);
  }
  function lofiColchon(f, t, d, v, ataque) {
    ataque = ataque || 0.35;
    var g = ctx.createGain(), o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), dur = d * LOFI_SEG;
    o1.type = "triangle"; o1.frequency.value = f; o1.detune.value = -5;
    o2.type = "sine"; o2.frequency.value = f; o2.detune.value = 6;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + ataque);
    g.gain.setValueAtTime(v, t + Math.max(ataque + 0.05, dur - 0.1));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + (ataque > 1 ? 3 : 0.9));
    o1.connect(g); o2.connect(g); g.connect(lofi.master);
    o1.start(t); o2.start(t); o1.stop(t + dur + 3.5); o2.stop(t + dur + 3.5);
  }
  function lofiHat(t, fuerte) {
    var src = ctx.createBufferSource(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    src.buffer = lofi.hatBuf;
    f.type = "highpass"; f.frequency.value = 6500;
    g.gain.setValueAtTime(fuerte ? 0.05 : 0.025, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    src.connect(f); f.connect(g); g.connect(lofi.master);
    src.start(t);
  }
  function lofiSonar(e, t) {
    if (e.tipo === "mel") { lofiPiano(mtof(e.m), t, e.d, 0.16); }

  }
  /* Música ambiente: acordes suaves que cambian despacito y de vez en cuando una notita de campanita */
  var AMB_ORDEN = ["CM7", "AM7", "FM7", "G7"];
  var AMB_NOTAS = [72, 74, 76, 79, 81];   /* do, re, mi, sol, la (siempre suenan bonito juntas) */
  function lofiAmbiente() {
    var t = lofi.sigAmb, ac = ACORDES[AMB_ORDEN[lofi.iAmb % AMB_ORDEN.length]];
    ac.forEach(function (m, k) { lofiColchon(mtof(m), t + k * 0.05, 9.5 / LOFI_SEG, 0.03, 2.5); });
    var cuantas = 2 + Math.floor(Math.random() * 2);
    for (var k = 0; k < cuantas; k++) {
      var m = AMB_NOTAS[Math.floor(Math.random() * AMB_NOTAS.length)];
      lofiPiano(mtof(m), t + 1.8 + k * 2.4 + Math.random() * 0.8, 1, 0.05);
    }
    lofi.iAmb++;
    lofi.sigAmb += 8;
  }
  function lofiTick() {
    if (!sonando || !lofi) return;
    var limite = ctx.currentTime + 0.7 - lofi.t0;
    while (lofi.pos < lofi.ev.length && lofi.ev[lofi.pos].b * LOFI_SEG <= limite) {
      var e = lofi.ev[lofi.pos++];
      lofiSonar(e, Math.max(ctx.currentTime, lofi.t0 + e.b * LOFI_SEG + (Math.random() - 0.5) * 0.03));
    }
    if (lofi.pos >= lofi.ev.length) {
      while (lofi.sigAmb < ctx.currentTime + 0.7) { lofiAmbiente(); }
    }
    timer = setTimeout(lofiTick, 200);
  }

  function tocarMelodia() {
    if (!sonando || canciones[indice].src) return;
    if (canciones[indice].melodia === "cumple") {
      lofiIniciar();
      lofiTick();
      return;
    }
    var mel = MELODIAS[indice % MELODIAS.length];
    var n = mel[paso % mel.length];
    if (n && NOTAS[n]) nota(NOTAS[n], ctx.currentTime + 0.02);
    paso++;
    timer = setTimeout(tocarMelodia, 420);
  }
  function renderLista() {
    var ul = $("pl-lista");
    if (!ul) return;
    ul.innerHTML = "";
    canciones.forEach(function (c, i) {
      var li = document.createElement("li");
      var b = document.createElement("button");
      b.type = "button";
      b.className = "pl-item" + (i === indice ? " activa" : "");
      b.innerHTML = '<span class="pl-num">' + (i + 1) + '</span>'
        + '<span class="pl-txt"><b></b><span></span></span>'
        + '<span class="pl-estado">' + (i === indice && sonando ? "♫ Sonando" : "▶") + '</span>';
      b.querySelector("b").textContent = c.titulo || ("Canción " + (i + 1));
      b.querySelector("span.pl-txt span").textContent = c.artista || (c.src ? "Archivo MP3" : "Cajita musical");
      b.addEventListener("click", function () {
        if (i === indice) { alternarPlay(); }
        else { seleccionar(i, true); }
      });
      li.appendChild(b);
      ul.appendChild(li);
    });
  }

  /* --- Ritmo de la música (visualizador + luces + Pompompurin + gatitos) --- */
  var viz = $("disco-viz"), vizBars = viz ? viz.querySelectorAll("span") : [];
  var analyser = null, freqData = null, fuenteAudioConectada = false, ritmoRaf = null;
  var faseBalanceo = 0, ultimoTsRitmo = 0;

  function conectarAnalizador() {
    if (ctx && ctx.state === "suspended") ctx.resume();
    if (fuenteAudioConectada || location.protocol === "file:") return;
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
      var srcNode = ctx.createMediaElementSource(audio);
      analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      srcNode.connect(analyser);
      analyser.connect(ctx.destination);
      freqData = new Uint8Array(analyser.frequencyBinCount);
      fuenteAudioConectada = true;
    } catch (e) { analyser = null; }
  }

  function loopRitmo(ts) {
    if (!sonando) {
      document.body.classList.remove("en-ritmo");
      document.body.style.setProperty("--beat", "0");
      document.body.style.setProperty("--beat-high", "0");
      document.body.style.setProperty("--sway", "0");
      for (var k = 0; k < vizBars.length; k++) vizBars[k].style.height = "6px";
      ritmoRaf = null;
      ultimoTsRitmo = 0;
      return;
    }
    document.body.classList.add("en-ritmo");
    var dt = ultimoTsRitmo ? Math.min(0.05, (ts - ultimoTsRitmo) / 1000) : 0.016;
    ultimoTsRitmo = ts;
    var beat = 0, high = 0;
    if (analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      var bass = (freqData[0] + freqData[1] + freqData[2]) / (3 * 255);
      var treble = (freqData[6] + freqData[8] + freqData[10]) / (3 * 255);
      beat = Math.min(1, bass * 1.38);
      high = Math.min(1, treble * 1.45);
      for (var i = 0; i < vizBars.length; i++) {
        var val = freqData[i % freqData.length] / 255;
        vizBars[i].style.height = Math.round(6 + val * 30) + "px";
      }
    } else {
      // Sincronizado a 122 BPM cuando se abre local como archivo
      var t = (ts % 492) / 492;
      beat = Math.pow(1 - t, 2.1);
      high = 0.5 + 0.5 * Math.sin(ts * 0.013);
      for (var j = 0; j < vizBars.length; j++) {
        var wave = 0.35 + 0.65 * Math.abs(Math.sin(ts * 0.008 + j * 0.55));
        var h = 6 + (beat * 0.65 + wave * 0.35) * 28;
        vizBars[j].style.height = Math.round(h) + "px";
      }
    }
    faseBalanceo += dt * (4.2 + beat * 3.4);
    var sway = Math.sin(faseBalanceo) * (0.45 + beat * 0.55);
    document.body.style.setProperty("--beat", beat.toFixed(3));
    document.body.style.setProperty("--beat-high", high.toFixed(3));
    document.body.style.setProperty("--sway", sway.toFixed(3));
    ritmoRaf = requestAnimationFrame(loopRitmo);
  }

  var ultimaRafagaDisco = 0;
  function rafagaBolaDisco() {
    if (reduce || typeof lanzar !== "function") return;
    if (!document.body.classList.contains("modo-disco")) return;
    var ahora = Date.now();
    if (ahora - ultimaRafagaDisco < 900) return;
    ultimaRafagaDisco = ahora;
    var bola = document.querySelector(".bola-disco");
    var rect = bola ? bola.getBoundingClientRect() : null;
    var bx = rect ? (rect.left + rect.width / 2) : innerWidth / 2;
    var by = rect ? (rect.top + rect.height * 0.75) : innerHeight * 0.22;
    lanzar({ x: bx, y: by, cantidad: 38, suave: true, party: true });
  }

  function actualizarUI() {
    var actual = canciones[indice] || {};
    if ($("pl-titulo")) $("pl-titulo").textContent = actual.titulo || "Nuestra música";
    if ($("pl-artista")) $("pl-artista").textContent = actual.artista || (actual.src ? "Archivo MP3" : "Cajita musical");
    if (plPlay) {
      plPlay.textContent = sonando ? "❚❚" : "▶";
      plPlay.setAttribute("aria-pressed", sonando ? "true" : "false");
    }
    if (plDisco) plDisco.classList.toggle("girando", sonando);
    if ($("pl-eq")) $("pl-eq").classList.toggle("activo", sonando);
    if (plWrap) plWrap.hidden = !actual.src;
    if (btn) {
      btn.setAttribute("aria-pressed", sonando ? "true" : "false");
      btn.setAttribute("aria-label", sonando ? "Pausar música" : "Tocar música");
    }
    if ($("music-txt")) $("music-txt").textContent = sonando ? "Pausar" : "Música";
    renderLista();
    if (sonando && !ritmoRaf) ritmoRaf = requestAnimationFrame(loopRitmo);
  }
  function detenerTodo() {
    clearTimeout(timer);
    lofiParar();
    if (!audio.paused) audio.pause();
    sonando = false;
  }
  var esperandoToque = false, pausaManual = false;
  function esperarToque() {
    if (esperandoToque) return;
    esperandoToque = true;
    var evs = ["pointerup", "touchend", "click", "keydown"];
    function quitar() {
      esperandoToque = false;
      evs.forEach(function (ev) { document.removeEventListener(ev, ir, true); });
    }
    function ir(e) {
      quitar();
      if (e && e.target && e.target.closest && e.target.closest("#music")) return;
      if (!sonando && !pausaManual) iniciarActual();
    }
    evs.forEach(function (ev) { document.addEventListener(ev, ir, true); });
  }
  function iniciarActual() {
    var actual = canciones[indice];
    if (actual.src) {
      if (audio.getAttribute("data-src") !== actual.src) {
        audio.src = actual.src;
        audio.setAttribute("data-src", actual.src);
      }
      conectarAnalizador();
      audio.play().then(function () {
        sonando = true;
        actualizarUI();

      }).catch(function (err) {
        if (err && err.name === "AbortError") return;
        if (err && err.name === "NotAllowedError") {
          sonando = false;
          actualizarUI();
          esperarToque();
          return;
        }
        actual.src = "";
        iniciarActual();
      });
      return;
    }
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) {
      sonando = false;
      actualizarUI();
      esperarToque();
      return;
    }
    try {
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      if (ctx.state === "suspended") { ctx.resume(); }
      sonando = true;
      paso = 0;
      clearTimeout(timer);
      tocarMelodia();
      actualizarUI();
    } catch (e) {
      sonando = false;
      actualizarUI();
    }
  }
  function seleccionar(i, autoPlay) {
    detenerTodo();
    indice = (i + canciones.length) % canciones.length;
    if (plBarra) plBarra.value = 0;
    if ($("pl-tiempo-act")) $("pl-tiempo-act").textContent = "0:00";
    if ($("pl-tiempo-tot")) $("pl-tiempo-tot").textContent = "0:00";
    if (autoPlay) {
      iniciarActual();
      rafagaBolaDisco();
    } else {
      actualizarUI();
    }
  }
  function alternarPlay() {
    if (sonando) {
      pausaManual = true;
      detenerTodo();
      actualizarUI();
    } else {
      pausaManual = false;
      iniciarActual();
      rafagaBolaDisco();
    }
  }

  audio.addEventListener("timeupdate", function () {
    if (!audio.duration) return;
    if (plBarra) plBarra.value = Math.round((audio.currentTime / audio.duration) * 100);
    if ($("pl-tiempo-act")) $("pl-tiempo-act").textContent = fmtTiempo(audio.currentTime);
    if ($("pl-tiempo-tot")) $("pl-tiempo-tot").textContent = fmtTiempo(audio.duration);
  });
  audio.addEventListener("ended", function () { seleccionar(indice + 1, true); });
  audio.addEventListener("error", function () {
    if (canciones[indice] && canciones[indice].src) {
      canciones[indice].src = "";
      if (sonando) iniciarActual();
      else actualizarUI();
    }
  });
  if (plBarra) plBarra.addEventListener("input", function () {
    if (audio.duration) audio.currentTime = (plBarra.value / 100) * audio.duration;
  });

  if (plPlay) plPlay.addEventListener("click", alternarPlay);
  if (btn) btn.addEventListener("click", alternarPlay);
  if ($("pl-prev")) $("pl-prev").addEventListener("click", function () { seleccionar(indice - 1, sonando); });
  if ($("pl-next")) $("pl-next").addEventListener("click", function () { seleccionar(indice + 1, sonando); });
  var boomBtn = $("party-boom");
  if (boomBtn) {
    boomBtn.addEventListener("click", function () {
      boomBtn.classList.remove("boom-disparo");
      void boomBtn.offsetWidth;
      boomBtn.classList.add("boom-disparo");
      if (!reduce && typeof lanzar === "function") {
        var r = boomBtn.getBoundingClientRect();
        lanzar({
          x: r.left + r.width / 2,
          y: r.top + r.height / 2,
          cantidad: 110,
          party: true
        });
        setTimeout(function () {
          lanzar({
            x: innerWidth / 2,
            y: innerHeight * 0.24,
            cantidad: 65,
            suave: true,
            party: true
          });
        }, 140);
      }
    });
  }
  /* --- Cambio sorpresa de baile de Pompompurin en la pista --- */
  var pomBailarin = $("pom-bailarin");
  if (pomBailarin) {
    var baile1 = "videos/nuestro-baile.webp";
    var baile2 = "videos/pompompurin-baile2.webp";
    var pre2 = new Image();
    pre2.src = baile2;
    function cicloBaile() {
      setTimeout(function () {
        pomBailarin.src = baile2;
        setTimeout(function () {
          pomBailarin.src = baile1;
          cicloBaile();
        }, 4000);
      }, 8000);
    }
    cicloBaile();
  }


  /* --- Pista de Baile (videos bailando en playlist.html) --- */
  if ($("pista-grid")) {
    var pGrid = $("pista-grid"), pVacio = $("pista-vacio"), pInput = $("pista-file");
    function agregarVideoPista(titulo, src) {
      if (!src) return;
      var card = document.createElement("article");
      card.className = "pista-video-card";
      var ytV = /(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/.exec(src);
      if (ytV) {
        var ifr = document.createElement("iframe");
        ifr.src = "https://www.youtube.com/embed/" + ytV[1];
        ifr.title = titulo || "Video de baile";
        ifr.loading = "lazy";
        ifr.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
        card.appendChild(ifr);
      } else {
        var vid = document.createElement("video");
        vid.src = src;
        vid.controls = true;
        vid.playsInline = true;
        vid.loop = true;
        card.appendChild(vid);
      }
      var cap = document.createElement("p");
      cap.textContent = titulo || "Bailando ♫";
      card.appendChild(cap);
      pGrid.appendChild(card);
      if (pVacio) pVacio.hidden = true;
    }
    (CONFIG.videosBaile || []).forEach(function (v) {
      agregarVideoPista(v.titulo, v.src);
    });
    if (pInput) {
      pInput.addEventListener("change", function () {
        Array.prototype.slice.call(pInput.files || []).forEach(function (file) {
          var url = URL.createObjectURL(file);
          agregarVideoPista(file.name.replace(/\.[^.]+$/, ""), url);
        });
      });
    }
  }


  actualizarUI();
  if (!esPaginaParty && CONFIG.musicaAlEntrar !== false) { iniciarActual(); }
})();

/* ============================================================
   MENÚ de arriba (index): abrir/cerrar en celular y marcar la sección donde estoy
   ============================================================ */
(function () {
  var menu = document.getElementById("menu");
  if (!menu) return;
  var toggle = document.getElementById("menu-toggle");
  var enlaces = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]'));
  var secciones = [];

  /* Si una sección está escondida (por ejemplo "Momentos" sin fotos), su enlace no se muestra */
  enlaces.forEach(function (a) {
    var s = document.querySelector(a.getAttribute("href"));
    if (!s || s.hidden) { a.parentNode.hidden = true; }
    else { secciones.push({ a: a, s: s }); }
  });

  function cerrar() {
    menu.classList.remove("abierto");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
  }
  toggle.addEventListener("click", function () {
    var abierto = menu.classList.toggle("abierto");
    toggle.setAttribute("aria-expanded", abierto ? "true" : "false");
    toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  });
  menu.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest("a")) cerrar();
  });
  document.addEventListener("click", function (e) {
    if (!menu.contains(e.target)) cerrar();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") cerrar();
  });

  /* Marca en el menú la sección que se está viendo */
  function marcar(a) {
    enlaces.forEach(function (x) { x.classList.toggle("activo", x === a); if (x === a) { x.setAttribute("aria-current", "true"); } else { x.removeAttribute("aria-current"); } });
  }
  if (secciones.length) marcar(secciones[0].a);
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        for (var i = 0; i < secciones.length; i++) {
          if (secciones[i].s === en.target) { marcar(secciones[i].a); break; }
        }
      });
    }, { rootMargin: "-35% 0px -60% 0px", threshold: 0 });
    secciones.forEach(function (x) { io.observe(x.s); });
  }
})();

/* ---------- Soniditos al tocar (solo en el index) ---------- */
(function () {
  var dibujo = document.getElementById("dedicatoria-dibujo");
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!dibujo || !AC) return;
  var ctx = null, ultimaMelodia = 0;

  /* Una notita corta y suave: sube de "desde" a "hasta" (en Hz) */
  function tono(desde, hasta, espera, dur, vol) {
    var t = ctx.currentTime + espera;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(desde, t);
    o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.18, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }

  /* Saltito gelatinoso, como un pudín */
  function saltar(el) {
    if (!el.animate) return;
    el.animate([
      { translate: "0 0", scale: "1 1", rotate: "0deg" },
      { translate: "0 4px", scale: "1.15 0.82", rotate: "0deg", offset: 0.15 },
      { translate: "0 -28px", scale: "0.9 1.12", rotate: "-6deg", offset: 0.42 },
      { translate: "0 0", scale: "1.1 0.9", rotate: "5deg", offset: 0.68 },
      { translate: "0 -6px", scale: "0.96 1.04", rotate: "-2deg", offset: 0.84 },
      { translate: "0 0", scale: "1 1", rotate: "0deg" }
    ], { duration: 750, easing: "ease-out" });
  }
  document.querySelectorAll(".pudin, #portada-img").forEach(function (el) { el.style.cursor = "pointer"; });

  document.addEventListener("click", function (e) {
    var el = e.target.closest("button, .chip, .btn, summary, .menu a, #dedicatoria-dibujo, .pudin, #portada-img");
    if (!el) return;
    try {
      if (!ctx) ctx = new AC();
      if (ctx.state === "suspended") ctx.resume();
      if (el === dibujo) {           /* cambio de pelo: melodía romántica tipo cajita musical */
        if (ctx.currentTime < ultimaMelodia) return;   /* no se enciman si toca muy seguido */
        ultimaMelodia = ctx.currentTime + 3.2;
        /* acordes suaves de fondo: Fa mayor 7 y después Do mayor */
        [175, 262, 330, 440].forEach(function (f) { tono(f, f, 0, 1.7, 0.045); });
        [131, 262, 330, 392].forEach(function (f) { tono(f, f, 1.5, 2, 0.045); });
        /* melodía lenta: [nota en Hz, cuándo empieza, cuánto dura] */
        [[880, 0, 0.7], [1047, 0.35, 0.7], [1319, 0.7, 1], [1175, 1.15, 0.6], [1047, 1.5, 2]].forEach(function (n) {
          tono(n[0], n[0], n[1], n[2], 0.11);
          tono(n[0] * 2, n[0] * 2, n[1], n[2] * 0.6, 0.018);   /* brillo de cajita */
        });
      } else if (el.matches(".pudin, #portada-img")) {   /* Pompompurin: "pu-rín" y saltito */
        tono(520, 880, 0, 0.14);
        tono(988, 1568, 0.16, 0.18);
        tono(2093, 2093, 0.34, 0.35, 0.07);
        saltar(el);
      } else {                       /* botones: un "pop" piola */
        tono(420, 720, 0, 0.11);
      }
    } catch (err) {}
  }, true);
})();
