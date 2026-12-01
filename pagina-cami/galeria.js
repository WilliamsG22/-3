/* ============================================================
   GALERIA.JS: Museo Digital CAMI.
   Conserva todas las obras reales, subida con IndexedDB,
   personalización de marcos, buscador, favoritos y música lofi.
   ============================================================ */

/* ---------- 1. LO QUE PUEDO EDITAR ---------- */
var CONFIG_GALERIA = {
  nombre: "Cami",
  instagram: "https://www.instagram.com/gwmie2",
  usuarioInstagram: "@gwmie2",

  maximoCuadros: 50,

  marcos: {
    rosa: "Rosa pastel",
    lila: "Lila mágico",
    celeste: "Celeste cielo",
    menta: "Verde menta",
    dorado: "Dorado luz",
    coral: "Coral cálido",
    melocoton: "Melocotón",
    blanco: "Blanco perla",
    cafe: "Madera café",
    negro: "Noche violeta"
  },
  grosores: { fino: "Fino", medio: "Medio", grueso: "Grueso" },
  formas: { rect: "Rectangular", redondo: "Esquinas redondas", oval: "Ovalado" },

  tamanos: ["g", "c", "m", "p", "m", "g", "c", "p", "m"],

  /* Obras reales de la galería con marcos de colores variados */
  obras: [
    { src: "arte/osita-rosa.jpg",      titulo: "Osita rosa",           fecha: "", marco: "rosa",    grosor: "medio",  forma: "rect" },
    { src: "arte/payasitas.jpg",       titulo: "Payasitas",            fecha: "", marco: "lila",    grosor: "grueso", forma: "rect" },
    { src: "arte/dante-pizza.jpg",     titulo: "Dante y su pizza",     fecha: "", marco: "coral",   grosor: "medio",  forma: "rect" },
    { src: "arte/esqueleto-agua.jpg",  titulo: "Esqueleto en el agua", fecha: "", marco: "celeste", grosor: "fino",   forma: "rect" },
    { src: "arte/manos-de-tijera.jpg", titulo: "Manos de Tijera",      fecha: "", marco: "menta",   grosor: "grueso", forma: "rect" }
  ],

  musica: [
    { titulo: "Tarde de pinceles", src: "" },
    { titulo: "Té y acuarelas", src: "" },
    { titulo: "Lluvia en el taller", src: "" }
  ]
};

/* ---------- 2. LÓGICA ---------- */
(function () {
  var C = CONFIG_GALERIA;
  var $ = function (id) { return document.getElementById(id); };
  var CLAVE = "galeria-cami-v1";
  var estado = { slots: {} };
  var urls = {};
  var idb = null;
  var cuadroActual = -1;
  var cuadroPendiente = -1;
  var filtroBusqueda = "";
  var limiteDestacadas = 4;

  /* Textos fijos desde CONFIG */
  if ($("g-nombre")) $("g-nombre").textContent = C.nombre;
  if ($("g-nombre-sobre")) $("g-nombre-sobre").textContent = C.nombre;
  if ($("g-insta")) $("g-insta").href = C.instagram;
  if ($("g-insta-nav")) $("g-insta-nav").href = C.instagram;
  if ($("g-insta-usuario")) $("g-insta-usuario").textContent = C.usuarioInstagram;

  /* ---------- Guardado ---------- */
  function cargarEstado() {
    try {
      var t = localStorage.getItem(CLAVE);
      if (t) {
        var o = JSON.parse(t);
        if (o && o.slots) estado.slots = o.slots;
        if (o && o.favs) estado.favs = o.favs;
      }
    } catch (e) {}
  }
  function guardarEstado() {
    try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) {}
  }
  function abrirIDB() {
    return new Promise(function (ok) {
      try {
        var r = indexedDB.open("galeria-cami", 1);
        r.onupgradeneeded = function () { r.result.createObjectStore("imgs"); };
        r.onsuccess = function () { idb = r.result; ok(true); };
        r.onerror = function () { ok(false); };
      } catch (e) { ok(false); }
    });
  }
  function idbPoner(i, blob) {
    return new Promise(function (ok) {
      if (!idb) return ok(false);
      try {
        var tx = idb.transaction("imgs", "readwrite");
        tx.objectStore("imgs").put(blob, String(i));
        tx.oncomplete = function () { ok(true); };
        tx.onerror = function () { ok(false); };
      } catch (e) { ok(false); }
    });
  }
  function idbBorrar(i) {
    return new Promise(function (ok) {
      if (!idb) return ok();
      try {
        var tx = idb.transaction("imgs", "readwrite");
        tx.objectStore("imgs").delete(String(i));
        tx.oncomplete = tx.onerror = function () { ok(); };
      } catch (e) { ok(); }
    });
  }
  function idbLeerTodo() {
    return new Promise(function (ok) {
      if (!idb) return ok();
      try {
        var tx = idb.transaction("imgs", "readonly");
        var req = tx.objectStore("imgs").openCursor();
        req.onsuccess = function () {
          var cur = req.result;
          if (cur) { urls[cur.key] = URL.createObjectURL(cur.value); cur.continue(); }
        };
        tx.oncomplete = tx.onerror = function () { ok(); };
      } catch (e) { ok(); }
    });
  }

  /* ---------- Datos de cada cuadro ---------- */
  var MARCOS_AUTO = Object.keys(C.marcos);
  var MAXIMO = Math.max(1, C.maximoCuadros | 0);
  var ratioPorSrc = {};

  function tieneImagen(i) {
    if (urls[i]) return true;
    var s = estado.slots[i] || {};
    return !!(C.obras[i] && C.obras[i].src && !s.quitada);
  }
  function maxId() {
    var m = C.obras.length - 1;
    Object.keys(urls).forEach(function (k) { m = Math.max(m, +k); });
    return m;
  }
  function idsVisibles() {
    var r = [], m = maxId();
    for (var i = 0; i <= m; i++) {
      if (tieneImagen(i)) r.push(i);
    }
    return r;
  }
  var LUCES_MARCO = {
    rosa:      ["rgba(255, 148, 196, .82)", "rgba(255, 148, 196, .30)"],
    lila:      ["rgba(196, 152, 255, .82)", "rgba(196, 152, 255, .30)"],
    celeste:   ["rgba(120, 218, 255, .82)", "rgba(120, 218, 255, .30)"],
    menta:     ["rgba(128, 236, 176, .80)", "rgba(128, 236, 176, .28)"],
    dorado:    ["rgba(255, 224, 130, .82)", "rgba(255, 224, 130, .30)"],
    coral:     ["rgba(255, 146, 116, .80)", "rgba(255, 146, 116, .28)"],
    melocoton: ["rgba(255, 192, 122, .80)", "rgba(255, 192, 122, .28)"],
    blanco:    ["rgba(255, 252, 242, .90)", "rgba(255, 252, 242, .36)"],
    cafe:      ["rgba(228, 162, 104, .74)", "rgba(228, 162, 104, .26)"],
    negro:     ["rgba(202, 158, 222, .68)", "rgba(202, 158, 222, .24)"]
  };

  function datos(i) {
    var base = C.obras[i] || {};
    var s = estado.slots[i] || {};
    var d = {
      titulo: s.titulo !== undefined ? s.titulo : (base.titulo || ""),
      fecha: s.fecha !== undefined ? s.fecha : (base.fecha || ""),
      marco: s.marco || base.marco || MARCOS_AUTO[i % MARCOS_AUTO.length],
      grosor: s.grosor || base.grosor || ["medio", "fino", "grueso"][i % 3],
      forma: s.forma || base.forma || "rect",
      src: ""
    };
    if (urls[i]) d.src = urls[i];
    else if (!s.quitada && base.src) d.src = base.src;
    return d;
  }
  function cambiar(i, campos) {
    estado.slots[i] = Object.assign(estado.slots[i] || {}, campos);
    guardarEstado();
  }
  function claseMarco(d) {
    return "g-marco marco-" + d.marco + " grosor-" + d.grosor + " forma-" + d.forma;
  }

  /* ---------- Dibujitos SVG ---------- */
  var SVG = {
    corazon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21C5 15.5 2 12.5 2 8.8A5 5 0 0 1 12 7a5 5 0 0 1 10 1.8c0 3.7-3 6.7-10 12.2z"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l3 7.5 8 .7-6.1 5.3 1.9 7.8L12 18l-6.8 4.3 1.9-7.8L1 9.2l8-.7z"/></svg>',
    flor: '<svg viewBox="0 0 40 40" fill="currentColor"><circle cx="20" cy="9" r="7"/><circle cx="31" cy="17" r="7"/><circle cx="27" cy="30" r="7"/><circle cx="13" cy="30" r="7"/><circle cx="9" cy="17" r="7"/><circle cx="20" cy="20" r="6" fill="#FFE8A3"/></svg>',
    brillo: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z"/></svg>',
    hoja: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 20C3 10 9 3 21 3c0 12-6 18-14 17 3-4 6-7 10-10-4 2-8 5-13 10z"/></svg>',
    lazo: '<svg viewBox="0 0 40 26" fill="currentColor"><path d="M20 13C12 2 2 2 3 13c-1 11 9 11 17 0zM20 13c8-11 18-11 17 0 1 11-9 11-17 0z"/><circle cx="20" cy="13" r="4.6" fill="#fff" fill-opacity=".85"/></svg>'
  };
  var ADORNOS = ["flor", "corazon", "estrella", "hoja", "brillo", "lazo"];

  /* ---------- Pared de la sala ---------- */
  var pared = $("g-pared");
  var BASE = { g: 340, m: 280, c: 235, p: 195 };
  function ajustar(slot, pp, tam, r) {
    pp.style.aspectRatio = String(r);
    slot.style.width = Math.round((BASE[tam] || 280) * Math.sqrt(r) * (r > 1.3 ? 1.05 : 1)) + "px";
  }

  function filtrarIds(ids) {
    if (!filtroBusqueda) return ids;
    var q = filtroBusqueda.toLowerCase();
    return ids.filter(function (i) {
      var d = datos(i);
      return (d.titulo && d.titulo.toLowerCase().indexOf(q) !== -1) ||
             (d.fecha && d.fecha.toLowerCase().indexOf(q) !== -1);
    });
  }

  function pintarPared() {
    pared.innerHTML = "";
    var todos = idsVisibles();
    var ids = filtrarIds(todos);

    ids.forEach(function (i, pos) {
      var d = datos(i);
      var tam = C.tamanos[pos % C.tamanos.length] || "m";
      var b = document.createElement("button");
      b.type = "button";
      b.className = "g-slot t-" + tam;
      var luz = LUCES_MARCO[d.marco] || LUCES_MARCO.dorado;
      b.style.setProperty("--giro", (((pos * 37) % 7) - 3) * 0.3 + "deg");
      b.style.setProperty("--halo", luz[0]);
      b.style.setProperty("--halo-suave", luz[1]);
      b.setAttribute("aria-label", "Ver y editar: " + (d.titulo || "obra sin título"));

      var marco = document.createElement("div");
      marco.className = claseMarco(d);
      var pp = document.createElement("div");
      pp.className = "g-passpartout";
      ajustar(b, pp, tam, ratioPorSrc[d.src] || 0.8);
      var im = document.createElement("img");
      im.alt = d.titulo || "Obra de arte";
      im.draggable = false;
      im.onload = function () {
        var r = Math.min(3, Math.max(0.33, im.naturalWidth / im.naturalHeight));
        ratioPorSrc[d.src] = r;
        ajustar(b, pp, tam, r);
      };
      im.src = d.src;
      pp.appendChild(im);
      marco.appendChild(pp);
      b.appendChild(marco);

      if (pos % 3 !== 2) {
        var st = document.createElement("span");
        st.className = "g-adorno ad-" + (pos % 4) + (pos % 2 ? " ad-der" : " ad-izq");
        st.innerHTML = SVG[ADORNOS[(pos * 5 + 1) % ADORNOS.length]];
        b.appendChild(st);
      }

      if (d.titulo || d.fecha) {
        var et = document.createElement("span");
        et.className = "g-etiqueta";
        et.innerHTML = "<b></b><small></small>";
        et.querySelector("b").textContent = d.titulo;
        et.querySelector("small").textContent = d.fecha;
        if (!d.titulo) et.querySelector("b").remove();
        if (!d.fecha) et.querySelector("small").remove();
        b.appendChild(et);
      }
      b.addEventListener("click", function () { abrirVisor(i); });
      pared.appendChild(b);
    });

    var vacio = $("g-vacio-msg");
    vacio.hidden = ids.length > 0;
    if (filtroBusqueda && todos.length > 0 && ids.length === 0) {
      $("g-vacio-texto").textContent = 'No encontramos obras que coincidan con "' + filtroBusqueda + '" ♡';
      $("g-vacio-subir").hidden = true;
    } else {
      $("g-vacio-texto").textContent = "La pared está esperando su primer cuadro ♡";
      $("g-vacio-subir").hidden = false;
    }

    $("g-contador").textContent = ids.length
      ? (ids.length === 1 ? "1 cuadro exhibido en sala ♡" : ids.length + " cuadros exhibidos en sala ♡")
      : "";

    pintarDestacadas();
    actualizarStats();
  }

  /* ---------- Sección Obras Destacadas ---------- */
  function pintarDestacadas() {
    var grid = $("cam-destacadas-grid");
    if (!grid) return;
    grid.innerHTML = "";

    var todos = filtrarIds(idsVisibles());
    var visibles = todos.slice(0, limiteDestacadas);

    visibles.forEach(function (i) {
      var d = datos(i);
      var card = document.createElement("article");
      card.className = "cam-card-obra";

      var marco = document.createElement("div");
      marco.className = "cam-card-marco marco-" + d.marco;
      var img = document.createElement("img");
      img.src = d.src;
      img.alt = d.titulo || "Obra destacada";
      img.loading = "lazy";
      marco.appendChild(img);
      marco.addEventListener("click", function () { abrirVisor(i); });

      var info = document.createElement("div");
      info.className = "cam-card-info";

      var h3 = document.createElement("h3");
      h3.textContent = d.titulo || "Obra sin título";

      var artista = document.createElement("p");
      artista.className = "cam-card-artista";
      artista.textContent = "Por " + C.nombre + (d.fecha ? " · " + d.fecha : "");

      var pie = document.createElement("div");
      pie.className = "cam-card-pie";

      var verBtn = document.createElement("button");
      verBtn.type = "button";
      verBtn.className = "cam-card-ver";
      verBtn.textContent = "Personalizar marco ✎";
      verBtn.addEventListener("click", function () { abrirVisor(i); });

      pie.appendChild(verBtn);

      info.appendChild(h3);
      info.appendChild(artista);
      info.appendChild(pie);

      card.appendChild(marco);
      card.appendChild(info);
      grid.appendChild(card);
    });

    var btnMas = $("cam-ver-mas");
    var contCtrl = btnMas ? btnMas.parentNode : null;
    if (contCtrl) {
      contCtrl.hidden = todos.length <= limiteDestacadas;
    }
  }

  if ($("cam-ver-mas")) {
    $("cam-ver-mas").addEventListener("click", function () {
      limiteDestacadas += 4;
      pintarDestacadas();
    });
  }

  function actualizarStats() {
    var ids = idsVisibles();
    if ($("stat-obras")) $("stat-obras").textContent = ids.length;
  }

  /* Buscador en barra flotante */
  if ($("cam-buscador")) {
    $("cam-buscador").addEventListener("input", function (e) {
      filtroBusqueda = e.target.value.trim();
      pintarPared();
    });
  }

  /* ---------- Imágenes: subida y compresión ---------- */
  function procesarImagen(file) {
    return new Promise(function (ok, fallo) {
      var url = URL.createObjectURL(file);
      var im = new Image();
      im.onload = function () {
        var max = 1600, w = im.naturalWidth, h = im.naturalHeight;
        var k = Math.min(1, max / Math.max(w, h));
        var cv = document.createElement("canvas");
        cv.width = Math.round(w * k); cv.height = Math.round(h * k);
        var cx = cv.getContext("2d");
        cx.fillStyle = "#fffaf0"; cx.fillRect(0, 0, cv.width, cv.height);
        cx.drawImage(im, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(url);
        cv.toBlob(function (blob) { blob ? ok(blob) : fallo(); }, "image/jpeg", 0.88);
      };
      im.onerror = function () { URL.revokeObjectURL(url); fallo(); };
      im.src = url;
    });
  }
  function ponerImagen(i, file, nuevo) {
    return procesarImagen(file).then(function (blob) {
      if (urls[i]) URL.revokeObjectURL(urls[i]);
      urls[i] = URL.createObjectURL(blob);
      if (nuevo) delete estado.slots[i];
      cambiar(i, { quitada: false });
      return idbPoner(i, blob).then(function (guardada) {
        if (!guardada) avisar("Tu navegador no deja guardar la imagen: se verá ahora, pero no al volver a abrir la página.");
      });
    });
  }
  var avisoTimer = null;
  function avisar(t) {
    var a = $("g-aviso");
    a.textContent = t; a.hidden = false;
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(function () { a.hidden = true; }, 6000);
  }

  function abrirSelector() { $("g-file-multi").click(); }
  $("g-subir").addEventListener("click", abrirSelector);
  $("g-vacio-subir").addEventListener("click", abrirSelector);
  $("g-file-multi").addEventListener("change", function (e) {
    var archivos = Array.prototype.slice.call(e.target.files || []);
    e.target.value = "";
    if (!archivos.length) return;
    var ultimo = -1, sinSitio = 0, fallos = 0;
    var cadena = Promise.resolve();
    archivos.forEach(function (f) {
      cadena = cadena.then(function () {
        if (idsVisibles().length >= MAXIMO) { sinSitio++; return; }
        var id = maxId() + 1;
        return ponerImagen(id, f, true).then(function () { ultimo = id; }, function () { fallos++; });
      });
    });
    cadena.then(function () {
      pintarPared();
      if (sinSitio) avisar("Llegaste al máximo de " + MAXIMO + " cuadros.");
      else if (fallos) avisar("No pude leer " + (fallos === 1 ? "una de las imágenes." : fallos + " de las imágenes."));
      if (ultimo >= 0 && archivos.length === 1 && !fallos) {
        abrirVisor(ultimo);
      }
    });
  });

  $("g-file-slot").addEventListener("change", function (e) {
    var f = e.target.files && e.target.files[0];
    e.target.value = "";
    var n = cuadroPendiente;
    cuadroPendiente = -1;
    if (!f || n < 0) return;
    ponerImagen(n, f, false).then(function () {
      pintarPared();
      if (cuadroActual === n) refrescarVisor();
    }, function () {
      avisar("No pude leer esa imagen.");
    });
  });

  /* ---------- Visor y editor ---------- */
  var visor = $("g-visor");
  function grupoOpciones(contenedorId, lista, campo, conMuestra) {
    var cont = $(contenedorId);
    cont.innerHTML = "";
    Object.keys(lista).forEach(function (clave) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "g-op"; b.setAttribute("role", "radio"); b.dataset.valor = clave;
      if (conMuestra) {
        var m = document.createElement("span");
        m.className = "g-muestra marco-" + clave;
        b.appendChild(m);
      }
      b.appendChild(document.createTextNode(lista[clave]));
      b.addEventListener("click", function () {
        var c = {}; c[campo] = clave;
        cambiar(cuadroActual, c);
        refrescarVisor();
        pintarPared();
      });
      cont.appendChild(b);
    });
  }
  grupoOpciones("g-v-colores", C.marcos, "marco", true);
  grupoOpciones("g-v-grosores", C.grosores, "grosor", false);
  grupoOpciones("g-v-formas", C.formas, "forma", false);

  function marcarOpciones(contenedorId, valor) {
    Array.prototype.forEach.call($(contenedorId).children, function (b) {
      b.setAttribute("aria-checked", b.dataset.valor === valor ? "true" : "false");
    });
  }
  function refrescarVisor() {
    var d = datos(cuadroActual);
    $("g-v-marco").className = claseMarco(d) + " g-v-marco";
    var im = $("g-v-img");
    if (d.src) { im.src = d.src; im.hidden = false; } else { im.removeAttribute("src"); im.hidden = true; }
    im.alt = d.titulo || "Obra de arte";
    var vm = $("g-v-marco"), r0 = ratioPorSrc[d.src] || 0.8;
    function ratioVisor(r) { vm.style.setProperty("--r", r); $("g-v-img").parentNode.style.aspectRatio = String(r); }
    ratioVisor(r0);
    im.onload = function () {
      var r = Math.min(3, Math.max(0.33, im.naturalWidth / im.naturalHeight));
      ratioPorSrc[d.src] = r;
      ratioVisor(r);
    };
    $("g-v-placa").textContent = d.titulo + (d.titulo && d.fecha ? " · " : "") + d.fecha;
    marcarOpciones("g-v-colores", d.marco);
    marcarOpciones("g-v-grosores", d.grosor);
    marcarOpciones("g-v-formas", d.forma);
    $("g-v-quitar").disabled = !d.src;
  }
  function abrirVisor(i) {
    cuadroActual = i;
    var d = datos(i);
    $("g-v-titulo").value = d.titulo;
    $("g-v-fecha").value = d.fecha;
    $("g-v-nota").textContent = "Lo que cambies se guarda solo en este navegador.";
    refrescarVisor();
    visor.hidden = false;
    document.body.style.overflow = "hidden";
    $("g-v-cerrar").focus();
  }
  function cerrarVisor() {
    visor.hidden = true;
    document.body.style.overflow = "";
    cuadroActual = -1;
    pintarPared();
  }
  $("g-v-cerrar").addEventListener("click", cerrarVisor);
  $("g-visor-fondo").addEventListener("click", cerrarVisor);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !visor.hidden) cerrarVisor(); });

  $("g-v-titulo").addEventListener("input", function (e) {
    cambiar(cuadroActual, { titulo: e.target.value });
    $("g-v-placa").textContent = e.target.value + (e.target.value && $("g-v-fecha").value ? " · " : "") + $("g-v-fecha").value;
  });
  $("g-v-fecha").addEventListener("input", function (e) {
    cambiar(cuadroActual, { fecha: e.target.value });
    $("g-v-placa").textContent = $("g-v-titulo").value + ($("g-v-titulo").value && e.target.value ? " · " : "") + e.target.value;
  });
  $("g-v-cambiar").addEventListener("click", function () {
    cuadroPendiente = cuadroActual;
    $("g-file-slot").click();
  });
  $("g-v-quitar").addEventListener("click", function () {
    if (!window.confirm("¿Quitar este cuadro de la galería?")) return;
    var i = cuadroActual;
    if (urls[i]) { URL.revokeObjectURL(urls[i]); delete urls[i]; }
    idbBorrar(i);
    if (C.obras[i]) estado.slots[i] = { quitada: true }; else delete estado.slots[i];
    guardarEstado();
    cerrarVisor();
  });

  /* ============================================================
     MÚSICA LOFI
     ============================================================ */
  var pistas = (C.musica && C.musica.length) ? C.musica.slice() : [{ titulo: "Lofi", src: "" }];
  var iPista = 0, sonando = false;
  var audio = new Audio();
  audio.volume = 0.6;
  var ctx = null, master = null, filtro = null, ruido = null, ruidoNodo = null, temporizador = null, proximo = 0;
  var PROGRESIONES = [
    { bpm: 72, acordes: [[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]] },
    { bpm: 66, acordes: [[57,60,64,67],[53,57,60,64],[48,52,55,59],[55,59,62,65]] },
    { bpm: 76, acordes: [[50,53,57,60],[55,58,62,65],[48,52,55,59],[53,57,60,64]] }
  ];
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function prepararAudio() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.6;
      filtro = ctx.createBiquadFilter();
      filtro.type = "lowpass"; filtro.frequency.value = 1600;
      master.connect(filtro); filtro.connect(ctx.destination);
      var largo = ctx.sampleRate * 2;
      ruido = ctx.createBuffer(1, largo, ctx.sampleRate);
      var datosR = ruido.getChannelData(0);
      for (var k = 0; k < largo; k++) datosR[k] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") ctx.resume();
  }
  function acorde(notas, t, dur) {
    notas.forEach(function (m, k) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = k % 2 ? "triangle" : "sine";
      o.frequency.value = mtof(m);
      o.detune.value = (Math.random() - 0.5) * 10;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.06, t + 0.4);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(master);
      o.start(t); o.stop(t + dur + 0.05);
    });
    var bajo = ctx.createOscillator(), gb = ctx.createGain();
    bajo.type = "sine"; bajo.frequency.value = mtof(notas[0] - 12);
    gb.gain.setValueAtTime(0.0001, t);
    gb.gain.linearRampToValueAtTime(0.16, t + 0.05);
    gb.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.9);
    bajo.connect(gb); gb.connect(master);
    bajo.start(t); bajo.stop(t + dur);
  }
  function bombo(t) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    g.gain.setValueAtTime(0.22, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.3);
  }
  function platillo(t, fuerza) {
    var s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = ruido; f.type = "highpass"; f.frequency.value = 6500;
    g.gain.setValueAtTime(fuerza, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + 0.1);
  }
  function compas(t, prog) {
    var beat = 60 / prog.bpm, dur = beat * 4;
    var n = Math.floor(t / dur) % prog.acordes.length;
    acorde(prog.acordes[n], t, dur + 0.4);
    bombo(t); bombo(t + beat * 2.5);
    for (var b = 0; b < 8; b++) platillo(t + b * beat / 2 + (b % 2 ? beat * 0.06 : 0), b % 2 ? 0.05 : 0.025);
    if (Math.random() < 0.8) {
      var ac = prog.acordes[n], nota = ac[Math.floor(Math.random() * ac.length)] + 12;
      var o = ctx.createOscillator(), g = ctx.createGain(), tn = t + beat * (1 + Math.floor(Math.random() * 3)) + 0.02;
      o.type = "triangle"; o.frequency.value = mtof(nota);
      g.gain.setValueAtTime(0.0001, tn); g.gain.linearRampToValueAtTime(0.05, tn + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, tn + 1.2);
      o.connect(g); g.connect(master); o.start(tn); o.stop(tn + 1.3);
    }
  }
  function iniciarGenerado() {
    prepararAudio();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(audio.volume, ctx.currentTime + 0.4);
    var prog = PROGRESIONES[iPista % PROGRESIONES.length];
    var dur = (60 / prog.bpm) * 4;
    proximo = Math.ceil(ctx.currentTime / dur) * dur + 0.05;
    ruidoNodo = ctx.createBufferSource();
    var fb = ctx.createBiquadFilter(), gr = ctx.createGain();
    ruidoNodo.buffer = ruido; ruidoNodo.loop = true;
    fb.type = "bandpass"; fb.frequency.value = 2800;
    gr.gain.value = 0.006;
    ruidoNodo.connect(fb); fb.connect(gr); gr.connect(master); ruidoNodo.start();
    clearInterval(temporizador);
    temporizador = setInterval(function () {
      while (proximo < ctx.currentTime + 1.5) { compas(proximo, prog); proximo += dur; }
    }, 400);
    while (proximo < ctx.currentTime + 1.5) { compas(proximo, prog); proximo += dur; }
  }
  function detenerGenerado() {
    clearInterval(temporizador);
    if (ruidoNodo) { try { ruidoNodo.stop(); } catch (e) {} ruidoNodo = null; }
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    }
  }

  function pintarMusica() {
    $("g-m-titulo").textContent = pistas[iPista].titulo || "Lofi";
    $("g-m-play").textContent = sonando ? "❚❚" : "▶";
    $("g-m-play").setAttribute("aria-pressed", sonando ? "true" : "false");
    $("g-disco").classList.toggle("girando", sonando);
  }
  function parar() {
    if (!audio.paused) audio.pause();
    detenerGenerado();
    sonando = false;
  }
  function tocar() {
    var p = pistas[iPista];
    if (p.src) {
      if (audio.getAttribute("data-src") !== p.src) { audio.src = p.src; audio.setAttribute("data-src", p.src); }
      audio.play().then(function () { sonando = true; pintarMusica(); }, function () {
        p.src = "";
        tocar();
      });
      return;
    }
    try { iniciarGenerado(); sonando = true; } catch (e) { sonando = false; }
    pintarMusica();
  }
  function cambiarPista(n, seguir) {
    parar();
    iPista = (n + pistas.length) % pistas.length;
    if (seguir) tocar(); else pintarMusica();
  }
  audio.addEventListener("ended", function () { cambiarPista(iPista + 1, true); });
  audio.addEventListener("error", function () {
    if (pistas[iPista] && pistas[iPista].src && sonando) { pistas[iPista].src = ""; tocar(); }
  });
  $("g-m-play").addEventListener("click", function () { if (sonando) { parar(); pintarMusica(); } else tocar(); });
  $("g-m-prev").addEventListener("click", function () { cambiarPista(iPista - 1, sonando); });
  $("g-m-next").addEventListener("click", function () { cambiarPista(iPista + 1, sonando); });
  $("g-m-vol").addEventListener("input", function (e) {
    audio.volume = e.target.value / 100;
    if (ctx && master && sonando && !pistas[iPista].src) master.gain.value = audio.volume;
  });

  /* ---------- Partículas flotantes suaves ---------- */
  (function decorar() {
    var fondo = $("fondo");
    if (!fondo) return;
    var formas = [["f-corazon", "corazon"], ["f-flor", "flor"], ["f-brillo", "brillo"], ["f-hoja", "hoja"], ["f-estrella", "estrella"]];
    for (var k = 0; k < 18; k++) {
      var f = formas[k % formas.length];
      var el = document.createElement("div");
      el.innerHTML = SVG[f[1]];
      el.className = "flota " + f[0];
      el.style.left = (Math.random() * 92) + "%";
      el.style.top = (Math.random() * 92) + "%";
      el.style.animationDelay = (-Math.random() * 6) + "s";
      el.style.animationDuration = (6 + Math.random() * 4) + "s";
      fondo.appendChild(el);
    }
  })();

  /* ---------- Inicio ---------- */
  cargarEstado();
  pintarMusica();
  pintarPared();
  abrirIDB().then(idbLeerTodo).then(pintarPared);
})();
