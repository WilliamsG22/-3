/* ============================================================
   GALERIA.JS: Museo Digital CAMI.
   Conserva todas las obras reales, subida con IndexedDB,
   personalización de marcos, fichas de obra, buscador y música lofi de fondo.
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
    { src: "arte/osita-rosa.jpg",      titulo: "Osita rosa",           fecha: "", info: "", tecnica: "", marco: "rosa",    grosor: "medio",  forma: "rect" },
    { src: "arte/payasitas.jpg",       titulo: "Payasitas",            fecha: "", info: "", tecnica: "", marco: "lila",    grosor: "grueso", forma: "rect" },
    { src: "arte/dante-pizza.jpg",     titulo: "Dante y su pizza",     fecha: "", info: "", tecnica: "", marco: "coral",   grosor: "medio",  forma: "rect" },
    { src: "arte/esqueleto-agua.jpg",  titulo: "Esqueleto en el agua", fecha: "", info: "", tecnica: "", marco: "celeste", grosor: "fino",   forma: "rect" },
    { src: "arte/manos-de-tijera.jpg", titulo: "Manos de Tijera",      fecha: "", info: "", tecnica: "", marco: "menta",   grosor: "grueso", forma: "rect" }
  ],

  /* Un solo tema lofi que suena al abrir la página (sin reproductor).
     Para usar otra canción, reemplaza el archivo o cambia el nombre aquí. */
  musica: { src: "musica_galeria/lofi-galeria.mp3", volumen: 0.45 }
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
      info: s.info !== undefined ? s.info : (base.info || ""),
      tecnica: s.tecnica !== undefined ? s.tecnica : (base.tecnica || ""),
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
  function agregarBloque(cont, titulo, texto) {
    var bloque = document.createElement("div");
    bloque.className = "cam-card-bloque";
    var b = document.createElement("b");
    b.textContent = titulo;
    var p = document.createElement("p");
    p.textContent = texto;
    bloque.appendChild(b);
    bloque.appendChild(p);
    cont.appendChild(bloque);
  }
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

      var ficha = document.createElement("div");
      ficha.className = "cam-card-ficha";
      if (d.info || d.tecnica) {
        if (d.info) agregarBloque(ficha, "Sobre esta obra", d.info);
        if (d.tecnica) agregarBloque(ficha, "Cómo se hizo", d.tecnica);
      } else {
        var vacia = document.createElement("p");
        vacia.className = "cam-card-vacia";
        vacia.textContent = "Aún sin historia: ábrela para contar de qué trata y cómo la hiciste ✎";
        ficha.appendChild(vacia);
      }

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
      info.appendChild(ficha);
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
  function pintarFicha(info, tecnica) {
    $("g-ficha-info").textContent = info;
    $("g-ficha-tecnica").textContent = tecnica;
    $("g-ficha-info-bloque").hidden = !info.trim();
    $("g-ficha-tecnica-bloque").hidden = !tecnica.trim();
    $("g-v-ficha").hidden = !info.trim() && !tecnica.trim();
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
    pintarFicha(d.info, d.tecnica);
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
    $("g-v-info").value = d.info;
    $("g-v-tecnica").value = d.tecnica;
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
  $("g-v-info").addEventListener("input", function (e) {
    cambiar(cuadroActual, { info: e.target.value });
    pintarFicha(e.target.value, $("g-v-tecnica").value);
  });
  $("g-v-tecnica").addEventListener("input", function (e) {
    cambiar(cuadroActual, { tecnica: e.target.value });
    pintarFicha($("g-v-info").value, e.target.value);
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
     MÚSICA LOFI DE FONDO
     Un solo tema en bucle, sin reproductor. Intenta sonar apenas
     abre la página; si el navegador lo bloquea (pasa mucho hasta
     que la persona toca algo), arranca en el primer toque o tecla.
     ============================================================ */
  (function musicaDeFondo() {
    if (!C.musica || !C.musica.src) return;
    var meta = C.musica.volumen > 0 ? Math.min(1, C.musica.volumen) : 0.45;
    var tema = new Audio(C.musica.src);
    tema.loop = true;
    tema.preload = "auto";
    tema.volume = 0;
    var EVENTOS = ["pointerdown", "pointerup", "touchend", "click", "keydown"];
    var CLAVE_SILENCIO = "galeria-cami-silencio";
    var boton = $("g-silencio");
    var fundido = null;
    var silenciada = false;
    try { silenciada = localStorage.getItem(CLAVE_SILENCIO) === "1"; } catch (e) {}

    function pintarBoton() {
      if (!boton) return;
      boton.setAttribute("aria-pressed", silenciada ? "true" : "false");
      var t = silenciada ? "Activar música" : "Silenciar música";
      boton.setAttribute("aria-label", t);
      boton.title = t;
    }
    function subirVolumen() {
      clearInterval(fundido);
      fundido = setInterval(function () {
        var v = Math.min(meta, tema.volume + meta / 40);
        tema.volume = v;
        if (v >= meta) clearInterval(fundido);
      }, 50);
    }
    function dejarDeEscuchar() {
      EVENTOS.forEach(function (ev) { document.removeEventListener(ev, intentar, true); });
    }
    function intentar(e) {
      if (silenciada) return;
      if (e && boton && boton.contains(e.target)) return;
      var p = tema.play();
      if (p && p.then) {
        p.then(function () {
          if (silenciada) { tema.pause(); return; }
          dejarDeEscuchar(); subirVolumen();
        }, function () {});
      }
    }
    function alternar() {
      silenciada = !silenciada;
      try { localStorage.setItem(CLAVE_SILENCIO, silenciada ? "1" : "0"); } catch (e) {}
      pintarBoton();
      clearInterval(fundido);
      if (silenciada) {
        tema.pause();
      } else {
        tema.volume = 0;
        EVENTOS.forEach(function (ev) { document.addEventListener(ev, intentar, true); });
        intentar();
      }
    }
    if (boton) boton.addEventListener("click", alternar);

    /* Baja la música de fondo un ratito cuando suena la guitarra */
    var volver = null;
    document.addEventListener("cami-bajar-musica", function (e) {
      if (silenciada || tema.paused) return;
      clearInterval(fundido); clearTimeout(volver);
      tema.volume = meta * 0.2;
      volver = setTimeout(function () { if (!silenciada) subirVolumen(); }, e.detail);
    });

    pintarBoton();
    if (!silenciada) {
      EVENTOS.forEach(function (ev) { document.addEventListener(ev, intentar, true); });
      intentar();
    }
  })();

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
  pintarPared();
  abrirIDB().then(idbLeerTodo).then(pintarPared);
})();

/* ---------- Sonidos al tocar: gato, Pompompurin y Willito ---------- */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  var ctx = null, guitarra = null, genero = 0;

  function audio() {
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }
  function volumen(valor, destino) {
    var g = ctx.createGain(); g.gain.value = valor; g.connect(destino || ctx.destination); return g;
  }
  function envolvente(t, dur, pico, destino) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(pico, t + Math.min(0.06, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(destino || ctx.destination);
    return g;
  }

  /* Maullido: sube y baja, con un filtro que hace el "mi-au" */
  function maullar() {
    var t = ctx.currentTime + 0.02;
    var o = ctx.createOscillator(), f = ctx.createBiquadFilter();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(520, t);
    o.frequency.linearRampToValueAtTime(820, t + 0.18);
    o.frequency.linearRampToValueAtTime(430, t + 0.75);
    f.type = "bandpass"; f.Q.value = 4;
    f.frequency.setValueAtTime(900, t);
    f.frequency.linearRampToValueAtTime(2200, t + 0.2);
    f.frequency.linearRampToValueAtTime(800, t + 0.75);
    o.connect(f); f.connect(envolvente(t, 0.8, 0.5));
    o.start(t); o.stop(t + 0.85);
  }

  /* Arte: dos pinceladas y un brillito de "obra terminada" */
  function pintar() {
    var t = ctx.currentTime + 0.02;
    var buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.3), ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    [0, 0.26].forEach(function (espera, k) {
      var src = ctx.createBufferSource(), f = ctx.createBiquadFilter();
      src.buffer = buf; f.type = "bandpass"; f.Q.value = 1.5;
      f.frequency.setValueAtTime(k ? 3500 : 900, t + espera);
      f.frequency.exponentialRampToValueAtTime(k ? 900 : 3500, t + espera + 0.25);
      src.connect(f); f.connect(envolvente(t + espera, 0.28, 0.3));
      src.start(t + espera);
    });
    [1047, 1319, 1568, 2093].forEach(function (hz, i) {
      var o = ctx.createOscillator(), ini = t + 0.55 + i * 0.08;
      o.frequency.value = hz;
      o.connect(envolvente(ini, 0.4, 0.1));
      o.start(ini); o.stop(ini + 0.45);
    });
  }

  /* ---------- Metal de Willito: 5 temas originales (guitarra, bajo y batería) ---------- */
  function hz(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }

  function banda() {
    var comp = ctx.createDynamicsCompressor(), salida = volumen(0.8);
    salida.connect(comp); comp.connect(ctx.destination);
    var dist = ctx.createWaveShaper(), curva = new Float32Array(2048);
    for (var i = 0; i < 2048; i++) curva[i] = Math.tanh((i / 1024 - 1) * 4);
    dist.curve = curva; dist.oversample = "4x";
    var alto = ctx.createBiquadFilter(), medio = ctx.createBiquadFilter(), bajo = ctx.createBiquadFilter();
    alto.type = "highpass"; alto.frequency.value = 90;
    medio.type = "peaking"; medio.frequency.value = 1400; medio.gain.value = 4;
    bajo.type = "lowpass"; bajo.frequency.value = 3600;          /* como un parlante de amplificador */
    dist.connect(alto); alto.connect(medio); medio.connect(bajo); bajo.connect(volumen(0.22, salida));
    return { salida: salida, guitarra: dist };
  }
  function osc(tipo, frec, t, dur, pico, destino, desafine) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo; o.frequency.value = frec; o.detune.value = desafine || 0;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(pico, t + 0.008);
    g.gain.setTargetAtTime(pico * 0.7, t + 0.01, dur / 3);
    g.gain.setTargetAtTime(0.0001, t + dur * 0.85, 0.02);
    o.connect(g); g.connect(destino);
    o.start(t); o.stop(t + dur + 0.1);
  }
  function golpe(t, desde, hasta, dur, pico, destino) {
    var o = ctx.createOscillator();
    o.frequency.setValueAtTime(desde, t);
    o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    o.connect(envolvente(t, dur, pico, destino));
    o.start(t); o.stop(t + dur + 0.05);
  }
  function platillo(t, dur, frec, pico, destino) {
    var buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    var src = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    src.buffer = buf; f.type = "highpass"; f.frequency.value = frec;
    var g = ctx.createGain();
    g.gain.setValueAtTime(pico, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(destino);
    src.start(t);
  }

  /* riff: una nota por casilla. 0 = silencio/sigue sonando; en "largas" se indica cuántas casillas dura.
     bombo y caja: casillas (de 16) donde suenan en cada compás */
  var TEMAS = [
    { bpm: 118, vueltas: 2, bombo: [0, 8, 10], caja: [4, 12],          /* heavy clásico */
      riff: [[0,40,2],[2,40,1],[3,40,1],[4,43,3],[8,45,2],[10,40,1],[11,40,1],[12,46,2],[14,45,2]] },
    { bpm: 160, vueltas: 3, bombo: [0, 2, 6, 8, 10, 14], caja: [4, 12], /* thrash rápido */
      riff: [[0,40,1],[1,40,1],[2,40,1],[3,40,1],[4,41,2],[6,40,1],[7,40,1],[8,40,1],[9,40,1],[10,43,2],[12,40,1],[13,40,1],[14,42,1],[15,41,1]] },
    { bpm: 132, vueltas: 2, bombo: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15], caja: [4, 12], /* galope */
      riff: [[0,40,2],[2,40,1],[3,40,1],[4,40,2],[6,40,1],[7,40,1],[8,48,2],[10,48,1],[11,48,1],[12,50,2],[14,50,1],[15,50,1]] },
    { bpm: 88, vueltas: 2, bombo: [0, 8], caja: [4, 12], limpia: true,  /* power balada */
      riff: [[0,45,8],[8,41,8]] },
    { bpm: 76, vueltas: 2, bombo: [0, 6, 8], caja: [4, 12],             /* doom pesado */
      riff: [[0,38,6],[6,41,2],[8,44,4],[12,43,4]] }
  ];

  function tocarTema(tema, b, espera) {
    var paso = 60 / tema.bpm / 4, inicio = ctx.currentTime + 0.06 + (espera || 0), g = b.guitarra, sal = b.salida;
    for (var v = 0; v < tema.vueltas; v++) {
      var t0 = inicio + v * 16 * paso;
      tema.riff.forEach(function (n) {
        var t = t0 + n[0] * paso, dur = n[2] * paso * 0.95, m = n[1];
        [-9, 9].forEach(function (des) {                /* dos guitarras, como en disco */
          osc("sawtooth", hz(m), t, dur, 0.3, g, des);
          osc("sawtooth", hz(m + 7), t, dur, 0.22, g, des);
        });
        osc("triangle", hz(m - 12), t, dur, 0.3, sal);   /* bajo */
        if (tema.limpia) {                              /* melodía que canta encima */
          [12, 19, 24, 19, 27, 24, 19, 24].forEach(function (s, i) {
            osc("triangle", hz(m + s), t + i * paso, paso * 2.5, 0.12, sal);
          });
        }
      });
      tema.bombo.forEach(function (c) { golpe(t0 + c * paso, 150, 45, 0.16, 0.9, sal); });
      tema.caja.forEach(function (c) { golpe(t0 + c * paso, 230, 140, 0.1, 0.4, sal); platillo(t0 + c * paso, 0.16, 1500, 0.4, sal); });
      for (var h = 0; h < 16; h += 2) platillo(t0 + h * paso, 0.05, 7000, 0.14, sal);
    }
    var fin = inicio + tema.vueltas * 16 * paso, raiz = tema.riff[0][1];   /* cierre */
    [raiz, raiz + 7, raiz + 12].forEach(function (m) { osc("sawtooth", hz(m), fin, 1.2, 0.25, g); });
    golpe(fin, 150, 45, 0.25, 0.9, sal); platillo(fin, 1.3, 5000, 0.3, sal);
    return (fin - ctx.currentTime + 1.4) * 1000;       /* cuánto dura, en ms */
  }

  function animar(el, cuadros, ms) {
    if (el && el.animate) el.animate(cuadros, { duration: ms, easing: "ease-in-out" });
  }
  function tocable(el, accion) {
    if (!el) return;
    el.style.cursor = "pointer";
    el.style.pointerEvents = "auto";   /* el CSS le bloqueaba los toques al monito */
    el.addEventListener("click", function () { try { audio(); accion(el); } catch (e) {} });
  }

  /* Nota simple que puede deslizarse de "desde" a "hasta" */
  function nota(desde, hasta, espera, dur, pico, tipo) {
    var t = ctx.currentTime + 0.02 + espera, o = ctx.createOscillator();
    o.type = tipo || "sine";
    o.frequency.setValueAtTime(desde, t);
    o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    o.connect(envolvente(t, dur, pico));
    o.start(t); o.stop(t + dur + 0.05);
  }
  /* Ruido filtrado: sirve para lápiz y spray */
  function ruido(espera, dur, hz, pico) {
    var t = ctx.currentTime + 0.02 + espera;
    var buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    var src = ctx.createBufferSource(), f = ctx.createBiquadFilter();
    src.buffer = buf; f.type = "bandpass"; f.frequency.value = hz; f.Q.value = 2;
    src.connect(f); f.connect(envolvente(t, dur, pico));
    src.start(t);
  }
  /* Maullido configurable: tono inicial, más alto, final, duración y cuándo */
  function miau(ini, alto, fin, dur, espera) {
    var t = ctx.currentTime + 0.02 + espera;
    var o = ctx.createOscillator(), f = ctx.createBiquadFilter();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(ini, t);
    o.frequency.linearRampToValueAtTime(alto, t + dur * 0.25);
    o.frequency.linearRampToValueAtTime(fin, t + dur);
    f.type = "bandpass"; f.Q.value = 4;
    f.frequency.setValueAtTime(900, t);
    f.frequency.linearRampToValueAtTime(2200, t + dur * 0.3);
    f.frequency.linearRampToValueAtTime(800, t + dur);
    o.connect(f); f.connect(envolvente(t, dur, 0.5));
    o.start(t); o.stop(t + dur + 0.05);
  }

  var GATO = [
    ["Miau", maullar],
    ["Gatito bebé", function () { miau(900, 1350, 1000, 0.3, 0); miau(950, 1450, 1050, 0.3, 0.38); }],
    ["Miau regalón", function () { miau(380, 560, 300, 1.4, 0); }],
    ["Prrr-miu", function () { for (var i = 0; i < 6; i++) nota(500 + i * 40, 620 + i * 40, i * 0.05, 0.05, 0.2, "triangle"); miau(700, 1100, 900, 0.3, 0.34); }],
    ["Ronroneo", function () { for (var i = 0; i < 34; i++) nota(90, 70, i * 0.05 + (i > 16 ? 0.15 : 0), 0.045, 0.6, "triangle"); }]
  ];

  var ARTE = [
    ["Pinceladas", pintar],
    ["Lápiz", function () { [0, 0.16, 0.32, 0.5, 0.62, 0.74, 0.95].forEach(function (t, i) { ruido(t, i % 2 ? 0.09 : 0.14, 3800 + (i % 3) * 600, 0.35); }); }],
    ["Gotitas de pintura", function () { [500, 700, 420, 850, 620].forEach(function (hz, i) { nota(hz, hz * 2.4, i * 0.17, 0.1, 0.3); }); }],
    ["Spray", function () { ruido(0, 0.45, 6000, 0.3); ruido(0.55, 0.25, 6000, 0.3); ruido(0.9, 0.6, 5000, 0.3); }],
    ["¡Obra maestra!", function () { [523, 659, 784].forEach(function (hz, i) { nota(hz, hz, i * 0.13, 0.18, 0.15, "triangle"); }); [523, 659, 784, 1047].forEach(function (hz) { nota(hz, hz, 0.42, 1.1, 0.09, "triangle"); }); }]
  ];
  var turnoGato = 0, turnoArte = 0;
  var REACCIONES = {
    "Miau": { texto: "miau! ♡", ms: 600, cuadros: [{ translate: "0 0" }, { translate: "0 -22px" }, { translate: "0 0" }] },
    "Gatito bebé": { texto: "mi! mi!", ms: 750, cuadros: [{ translate: "0 0", scale: "1" }, { translate: "0 -12px", scale: "0.75" }, { translate: "0 0", scale: "0.75" }, { translate: "0 -12px", scale: "0.75" }, { translate: "0 0", scale: "1" }] },
    "Miau regalón": { texto: "miaaaau ♡", ms: 1400, cuadros: [{ scale: "1 1" }, { scale: "1.45 0.75", offset: 0.35 }, { scale: "1.45 0.75", offset: 0.65 }, { scale: "1 1" }] },
    "Prrr-miu": { texto: "prrr-miu!", ms: 800, cuadros: [{ translate: "0 0", rotate: "0deg" }, { translate: "0 -34px", rotate: "180deg" }, { translate: "0 0", rotate: "360deg" }] },
    "Ronroneo": { texto: "prrr... zzz", ms: 2000, cuadros: [{ rotate: "0deg", scale: "1" }, { rotate: "-10deg", scale: "1.06" }, { rotate: "-12deg", scale: "0.98" }, { rotate: "-10deg", scale: "1.06" }, { rotate: "-12deg", scale: "0.98" }, { rotate: "0deg", scale: "1" }] }
  };

  /* ---------- Pintura, fuego y cursores ---------- */
  var COLORES = ["#ff5d8f", "#ffc43d", "#4cc9f0", "#80d66c", "#a66cff", "#ff8c42"];
  function azar(a, b) { return a + Math.random() * (b - a); }
  function color() { return COLORES[Math.floor(Math.random() * COLORES.length)]; }

  /* Crea un pedacito sobre la página, lo anima y lo borra (no bloquea los clics) */
  function particula(estilo, cuadros, ms, espera, texto) {
    var d = document.createElement("div");
    if (!d.animate) return;
    d.setAttribute("aria-hidden", "true");
    d.style.cssText = "position:fixed;pointer-events:none;z-index:60;" + estilo;
    if (texto) d.textContent = texto;
    document.body.appendChild(d);
    d.animate(cuadros, { duration: ms, delay: espera || 0, easing: "ease-out", fill: "both" })
      .onfinish = function () { d.remove(); };
  }
  function mancha(x, y, tam, c, espera) {
    particula("left:" + (x - tam / 2) + "px;top:" + (y - tam / 2) + "px;width:" + tam + "px;height:" + tam + "px;background:" + c +
      ";border-radius:" + azar(40, 60) + "% " + azar(40, 60) + "% " + azar(40, 60) + "% " + azar(40, 60) + "%",
      [{ scale: "0", opacity: 0.9 }, { scale: "1.15", opacity: 0.85, offset: 0.08 }, { scale: "1", opacity: 0.8, offset: 0.75 }, { scale: "1", opacity: 0 }], 2800, espera);
  }
  var PINTURAS = {
    "Pinceladas": function () {          /* brochazos que cruzan la pantalla */
      for (var i = 0; i < 6; i++) particula("left:" + azar(-5, 40) + "vw;top:" + (8 + i * 15) + "vh;width:" + azar(45, 65) + "vw;height:" + azar(22, 40) + "px;border-radius:40px;transform-origin:left;rotate:" + azar(-9, 9) + "deg;background:" + COLORES[i],
        [{ scale: "0 1", opacity: 0.8 }, { scale: "1 1", opacity: 0.8, offset: 0.25 }, { scale: "1 1", opacity: 0 }], 2400, i * 110);
    },
    "Lápiz": function () {               /* rayitas de colores */
      for (var i = 0; i < 45; i++) particula("left:" + azar(2, 92) + "vw;top:" + azar(5, 92) + "vh;width:" + azar(30, 90) + "px;height:4px;border-radius:4px;rotate:" + azar(-70, 70) + "deg;background:" + color(),
        [{ scale: "0 1" }, { scale: "1 1", offset: 0.2 }, { scale: "1 1", opacity: 0 }], 1900, i * 22);
    },
    "Gotitas de pintura": function () {  /* caen chorreando desde arriba */
      for (var i = 0; i < 18; i++) particula("top:0;left:" + (i * 5.6 + azar(0, 3)) + "vw;width:" + azar(10, 24) + "px;height:" + azar(80, 230) + "px;border-radius:0 0 30px 30px;transform-origin:top;background:" + color(),
        [{ scale: "1 0", opacity: 0.85 }, { scale: "1 1", opacity: 0.85, offset: 0.65 }, { scale: "1 1", opacity: 0 }], 2600, azar(0, 500));
    },
    "Spray": function () {               /* nubes de puntitos */
      for (var n = 0; n < 4; n++) {
        var cx = azar(15, 85) * innerWidth / 100, cy = azar(15, 85) * innerHeight / 100, c = COLORES[(n * 2) % COLORES.length];
        for (var i = 0; i < 35; i++) mancha(cx + azar(-70, 70), cy + azar(-70, 70), azar(4, 13), c, n * 250 + i * 4);
      }
    },
    "¡Obra maestra!": function (cx, cy) { /* explosión desde Pompompurin */
      for (var i = 0; i < 50; i++) {
        var ang = azar(0, 6.28), lejos = azar(90, Math.max(innerWidth, 500) * 0.55), tam = azar(12, 46);
        particula("left:" + (cx - tam / 2) + "px;top:" + (cy - tam / 2) + "px;width:" + tam + "px;height:" + tam + "px;border-radius:50% 45% 55% 50%;background:" + color(),
          [{ translate: "0 0", scale: "0.3" }, { translate: Math.cos(ang) * lejos + "px " + Math.sin(ang) * lejos + "px", scale: "1.2", offset: 0.35 }, { translate: Math.cos(ang) * lejos + "px " + (Math.sin(ang) * lejos + 30) + "px", opacity: 0 }], 2500, azar(0, 120));
      }
    }
  };
  function salpicar(nombre, el) {
    var r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    for (var i = 0; i < 9; i++) mancha(x + azar(-110, 110), y + azar(-100, 100), azar(14, 50), color(), i * 40);
    PINTURAS[nombre](x, y);
  }
  var BAILES = {                          /* una animación distinta de Pompompurin por sonido */
    "Pinceladas": [{ translate: "0 0", rotate: "0deg" }, { translate: "-30px 0", rotate: "-18deg" }, { translate: "30px 0", rotate: "18deg" }, { translate: "-20px 0", rotate: "-12deg" }, { translate: "0 0", rotate: "0deg" }],
    "Lápiz": [{ translate: "0 0" }, { translate: "-7px 3px" }, { translate: "7px -3px" }, { translate: "-7px -3px" }, { translate: "7px 3px" }, { translate: "-7px 3px" }, { translate: "0 0" }],
    "Gotitas de pintura": [{ translate: "0 0", scale: "1 1" }, { translate: "0 24px", scale: "1.18 0.7" }, { translate: "0 -30px", scale: "0.9 1.12" }, { translate: "0 14px", scale: "1.1 0.85" }, { translate: "0 0", scale: "1 1" }],
    "Spray": [{ rotate: "0deg", scale: "1" }, { rotate: "360deg", scale: "0.8" }, { rotate: "720deg", scale: "1" }],
    "¡Obra maestra!": [{ translate: "0 0", scale: "1" }, { translate: "0 20px", scale: "0.85", offset: 0.2 }, { translate: "0 -45px", scale: "1.35", offset: 0.5 }, { translate: "0 -45px", scale: "1.35", rotate: "8deg", offset: 0.65 }, { translate: "0 0", scale: "1" }]
  };

  /* Cursores: pincel en toda la galería, paleta en botones, huellita y guitarra */
  function dibujoCursor(emoji) {
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32'><text x='0' y='26' font-size='26'>" + emoji + "</text></svg>";
    return "url(\"data:image/svg+xml," + encodeURIComponent(svg) + "\")";
  }
  var estilo = document.createElement("style");
  estilo.textContent =
    "html body.galeria, html body.galeria * { cursor: " + dibujoCursor("🖌️") + " 4 26, auto !important; }" +
    "html body.galeria :is(a, button, label, a *, button *, .g-pared img) { cursor: " + dibujoCursor("🎨") + " 14 14, pointer !important; }" +
    "html body.galeria .cam-mascota, html body.galeria .cam-mascota * { cursor: " + dibujoCursor("🐾") + " 14 14, pointer !important; }" +
    "html body.galeria .g-ded-personaje { cursor: " + dibujoCursor("🎸") + " 14 14, pointer !important; }" +
    "html body.galeria :is(input[type=text], input[type=search], textarea) { cursor: text !important; }";
  document.head.appendChild(estilo);

  /* Pompompurin artista: se agacha y da un brinco, como pintando */
  tocable(document.querySelector(".cam-pompom img"), function (el) {
    var sonido = ARTE[turnoArte];
    turnoArte = (turnoArte + 1) % ARTE.length;
    sonido[1]();
    animar(el, BAILES[sonido[0]], 1200);
    salpicar(sonido[0], el);
  });

  /* Willito: abre un Guitar Hero que se toca solo, a pantalla completa.
     Si pongo mis canciones en musica_galeria/metal1.mp3 ... metal5.mp3, suenan esas */
  var bandaActual = null, mp3 = null, turnoMetal = 0, hero = null, raf = 0;
  var NOMBRES = ["Heavy clásico", "Thrash", "Galope", "Power balada", "Doom"];
  var CARRILES = ["#3ddc84", "#ff4d5e", "#ffd23f", "#4cc9f0"], TECLAS = ["D", "F", "J", "K"];
  var CAIDA = 1.3;                       /* segundos que tarda una nota en bajar */
  function bajarFondo(ms) { document.dispatchEvent(new CustomEvent("cami-bajar-musica", { detail: ms })); }

  function pararMusica() {
    if (bandaActual) { bandaActual.salida.disconnect(); bandaActual = null; }
    if (mp3) { mp3.pause(); mp3 = null; }
  }
  function cerrarHero() {
    pararMusica(); cancelAnimationFrame(raf);
    if (hero) { hero.remove(); hero = null; bajarFondo(100); }
  }
  addEventListener("keydown", function (e) { if (e.key === "Escape" && hero) cerrarHero(); });

  function notasDe(tema) {
    var paso = 60 / tema.bpm / 4, lista = [];
    for (var v = 0; v < tema.vueltas; v++) {
      tema.riff.forEach(function (n, i) { lista.push({ t: CAIDA + (v * 16 + n[0]) * paso, c: (n[1] + i) % 4, largo: n[2] * paso }); });
      tema.caja.forEach(function (c) { lista.push({ t: CAIDA + (v * 16 + c) * paso, c: 3, largo: 0 }); });
    }
    return lista.sort(function (a, b) { return a.t - b.t; });
  }

  function abrirHero(nombre, notas, sinFin) {
    hero = document.createElement("div");
    hero.setAttribute("role", "dialog");
    hero.setAttribute("aria-label", "Minijuego de guitarra");
    hero.style.cssText = "position:fixed;z-index:300;left:50%;top:50%;translate:-50% -50%;width:min(360px,92vw);height:min(520px,78vh);overflow:hidden;border-radius:24px;border:4px solid #ffd23f;background:#12070f;box-shadow:0 18px 50px rgba(40,10,20,.45)";
    var cv = document.createElement("canvas");
    cv.style.cssText = "width:100%;height:100%;display:block";
    hero.appendChild(cv);
    [["✕ Salir", "right:10px", cerrarHero], ["Otra canción ▶", "left:10px", function () { document.querySelector(".g-ded-personaje").dispatchEvent(new MouseEvent("click")); }]].forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = d[0]; b.onclick = d[2];
      b.style.cssText = "position:absolute;top:10px;" + d[1] + ";border:0;border-radius:999px;padding:6px 12px;font-size:13px;font-weight:800;background:#fff7df;color:#633b25";
      hero.appendChild(b);
    });
    document.body.appendChild(hero);

    var g = cv.getContext("2d"), t0 = performance.now(), combo = 0, puntos = 0, i = 0;
    var brillo = [0, 0, 0, 0], chispas = [], extra = CAIDA;
    function estrella(x, y, r, giro) {
      g.beginPath();
      for (var k = 0; k < 10; k++) {
        var a = giro + k * Math.PI / 5 - Math.PI / 2, d = k % 2 ? r * 0.48 : r;
        g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d);
      }
      g.closePath(); g.fill();
    }
    function cuadro() {
      var W = cv.width = cv.clientWidth, H = cv.height = cv.clientHeight, t = (performance.now() - t0) / 1000;
      var ancho = Math.min(W * 0.96, 560), x0 = (W - ancho) / 2, col = ancho / 4, meta = H - 60, rad = Math.min(col * 0.34, 36);
      while (sinFin && extra < t + CAIDA + 0.5) { notas.push({ t: extra, c: Math.floor(azar(0, 4)), largo: 0 }); extra += 0.3; }

      var fondo = g.createLinearGradient(0, 0, 0, H);
      fondo.addColorStop(0, "#12070f"); fondo.addColorStop(1, "#4a1210");
      g.fillStyle = fondo; g.fillRect(0, 0, W, H);
      g.fillStyle = "rgba(0,0,0,.55)"; g.fillRect(x0, 0, ancho, H);
      g.strokeStyle = "rgba(255,255,255,.22)"; g.lineWidth = 2;
      for (var k = 0; k <= 4; k++) { g.beginPath(); g.moveTo(x0 + k * col, 0); g.lineTo(x0 + k * col, H); g.stroke(); }
      for (var y = (t * meta / CAIDA) % 90; y < H; y += 90) { g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + ancho, y); g.stroke(); }

      while (i < notas.length && notas[i].t <= t) {     /* "toca" sola cada nota al llegar abajo */
        var c = notas[i].c; i++; combo++; puntos += 50; brillo[c] = 1;
        for (var f = 0; f < 14; f++) chispas.push({ x: x0 + c * col + col / 2 + azar(-rad, rad), y: meta, vx: azar(-1.5, 1.5), vy: azar(-7, -2), v: 1 });
      }
      notas.forEach(function (n) {
        var y = meta - (n.t - t) / CAIDA * meta, x = x0 + n.c * col + col / 2;
        if (n.t <= t || y < -200) return;
        g.fillStyle = CARRILES[n.c];
        if (n.largo > 0.25) { g.globalAlpha = 0.5; g.fillRect(x - 7, y - n.largo / CAIDA * meta, 14, n.largo / CAIDA * meta); g.globalAlpha = 1; }
        estrella(x, y, rad * 0.9, (n.t - t) * 3);
        g.fillStyle = "#fff"; estrella(x, y, rad * 0.38, (n.t - t) * 3);
      });
      for (var j = 0; j < 4; j++) {                      /* las teclas */
        var cx = x0 + j * col + col / 2;
        g.lineWidth = 5; g.strokeStyle = CARRILES[j]; g.fillStyle = brillo[j] > 0.2 ? CARRILES[j] : "#1c1018";
        g.beginPath(); g.ellipse(cx, meta, rad + 4 + brillo[j] * 6, rad * 0.68 + brillo[j] * 4, 0, 0, 7); g.fill(); g.stroke();
        g.fillStyle = "#fff"; g.font = "bold 20px sans-serif"; g.textAlign = "center"; g.fillText(TECLAS[j], cx, meta + 7);
        brillo[j] *= 0.86;
      }
      chispas = chispas.filter(function (p) {            /* fuego */
        p.x += p.vx; p.y += p.vy; p.v -= 0.03;
        if (p.v <= 0) return false;
        g.globalAlpha = p.v; g.fillStyle = p.v > 0.65 ? "#fff6a0" : p.v > 0.35 ? "#ff9e1f" : "#f0361d";
        g.beginPath(); g.arc(p.x, p.y, 2 + p.v * 7, 0, 7); g.fill(); g.globalAlpha = 1;
        return true;
      });
      g.fillStyle = "#fff"; g.textAlign = "center";
      g.font = "bold 22px sans-serif"; g.fillText("🎸 " + nombre, W / 2, 78);
      g.font = "bold 18px sans-serif"; g.fillText("Puntos " + puntos, W / 2, 104);
      if (combo) { g.fillStyle = "#ffd23f"; g.font = "bold 30px sans-serif"; g.fillText("¡PERFECTO! x" + combo, W / 2, 144); }
      if (!sinFin && i >= notas.length && t > notas[notas.length - 1].t + 1.8) { cerrarHero(); return; }
      raf = requestAnimationFrame(cuadro);
    }
    raf = requestAnimationFrame(cuadro);
  }

  tocable(document.querySelector(".g-ded-personaje"), function () {
    cerrarHero();
    var n = turnoMetal;
    turnoMetal = (turnoMetal + 1) % TEMAS.length;
    var mia = new Audio("musica_galeria/metal" + (n + 1) + ".mp3");
    mp3 = mia;
    mia.onended = cerrarHero;
    bajarFondo(600000);
    mia.play().then(function () { if (mp3 === mia) abrirHero(NOMBRES[n], [], true); }, function (err) {
      if (mp3 !== mia || err.name === "AbortError") return;
      mp3 = null;
      bandaActual = banda();
      tocarTema(TEMAS[n], bandaActual, CAIDA);
      abrirHero(NOMBRES[n], notasDe(TEMAS[n]), false);
    });
  });

  /* Gato: al tocarlo se hace zoom y se ve cómo come, juega o lo miman (van turnándose) */
  (function () {
    var gato = document.querySelector(".cam-mascota");
    if (!gato) return;
    var turno = 0, zoom = null, reloj = [];

    function cerrar() {
      reloj.forEach(clearTimeout); reloj = [];
      if (zoom) { zoom.remove(); zoom = null; }
    }
    function cosa(padre, texto, css) {
      var d = document.createElement("div");
      d.textContent = texto;
      d.style.cssText = "position:absolute;line-height:1;" + css;
      padre.appendChild(d);
      return d;
    }
    function mover(el, cuadros, ms, espera, veces) {
      if (el.animate) el.animate(cuadros, { duration: ms, delay: espera || 0, iterations: veces || 1, easing: "ease-in-out", fill: "both" });
    }
    function luego(ms, fn) { reloj.push(setTimeout(fn, ms)); }

    var ESCENAS = [
      function comer(caja, michi, texto) {
        texto.textContent = "ñam ñam ♡";
        cosa(caja, "🥣", "left:50%;bottom:44px;font-size:74px;translate:-50% 0;z-index:2");
        var comida = cosa(caja, "🐟", "left:50%;bottom:92px;font-size:44px;translate:-50% 0;z-index:3");
        mover(comida, [{ transform: "translateY(-220px)", scale: "1" }, { transform: "translateY(0)", scale: "1", offset: 0.25 }, { scale: "0.7", offset: 0.55 }, { scale: "0.4", offset: 0.8 }, { scale: "0", transform: "translateY(12px)" }], 3200);
        mover(michi, [{ translate: "0 0", scale: "1 1" }, { translate: "0 26px", scale: "1.08 0.9" }, { translate: "0 0", scale: "1 1" }], 420, 700, 6);
        [800, 1220, 1640, 2060, 2480, 2900].forEach(function (ms) {
          luego(ms, function () {
            ruido(0, 0.09, 1200, 0.5);
            var miga = cosa(caja, "•", "left:" + azar(38, 60) + "%;bottom:100px;font-size:22px;color:#e6a84d;z-index:3");
            mover(miga, [{ translate: "0 0", opacity: 1 }, { translate: azar(-60, 60) + "px 50px", opacity: 0 }], 600);
          });
        });
        luego(3300, function () { miau(600, 900, 750, 0.4, 0); });
      },
      function jugar(caja, michi, texto) {
        texto.textContent = "¡miu miu!";
        var ovillo = cosa(caja, "🧶", "left:50%;bottom:44px;font-size:56px;translate:-50% 0;z-index:3");
        mover(ovillo, [
          { transform: "translate(70px,-260px)", rotate: "0deg" }, { transform: "translate(70px,0)", rotate: "180deg", offset: 0.2 },
          { transform: "translate(20px,-80px)", rotate: "260deg", offset: 0.32 }, { transform: "translate(-40px,0)", rotate: "360deg", offset: 0.45 },
          { transform: "translate(-95px,-60px)", rotate: "180deg", offset: 0.62 }, { transform: "translate(40px,0)", rotate: "600deg", offset: 0.82 },
          { transform: "translate(80px,0)", rotate: "720deg" }], 3600);
        mover(michi, [
          { translate: "0 0", rotate: "0deg" }, { translate: "0 0", offset: 0.18 }, { translate: "45px -35px", rotate: "18deg", offset: 0.3 },
          { translate: "-10px 0", rotate: "0deg", offset: 0.45 }, { translate: "-55px -40px", rotate: "-22deg", offset: 0.6 },
          { translate: "20px 0", rotate: "10deg", offset: 0.82 }, { translate: "0 0", rotate: "0deg" }], 3600);
        [720, 1600, 2950].forEach(function (ms, i) { luego(ms, function () { nota(350 + i * 90, 900 + i * 90, 0, 0.14, 0.3, "triangle"); }); });
        luego(2200, function () { miau(800, 1300, 950, 0.3, 0); });
      },
      function mimar(caja, michi, texto) {
        texto.textContent = "prrr ♡";
        var mano = cosa(caja, "🤚", "left:50%;top:14px;font-size:58px;translate:-50% 0;rotate:180deg;z-index:3");
        mover(mano, [{ transform: "translateX(-55px)" }, { transform: "translate(0,-14px)" }, { transform: "translateX(55px)" }, { transform: "translate(0,-14px)" }, { transform: "translateX(-55px)" }], 1600, 0, 2);
        mover(michi, [{ scale: "1 1", rotate: "0deg" }, { scale: "1.07 0.93", rotate: "-6deg" }, { scale: "1 1", rotate: "0deg" }, { scale: "1.07 0.93", rotate: "6deg" }, { scale: "1 1", rotate: "0deg" }], 1600, 0, 2);
        GATO[4][1]();
        for (var i = 0; i < 14; i++) {
          var c = cosa(caja, i % 3 ? "💗" : "✨", "left:" + azar(12, 80) + "%;bottom:70px;font-size:" + azar(18, 30) + "px;z-index:3");
          mover(c, [{ translate: "0 0", opacity: 0 }, { opacity: 1, offset: 0.2 }, { translate: azar(-20, 20) + "px -190px", opacity: 0 }], 1500, i * 200);
        }
      }
    ];

    gato.addEventListener("click", function () {
      cerrar();
      try { audio(); } catch (e) {}
      zoom = document.createElement("div");
      zoom.setAttribute("role", "dialog");
      zoom.setAttribute("aria-label", "Gatito");
      zoom.title = "Toca para cerrar";
      zoom.style.cssText = "position:fixed;z-index:300;left:50%;top:50%;translate:-50% -50%;width:min(320px,88vw);height:320px;overflow:hidden;border-radius:50% 50% 32px 32px;border:5px solid #f2a9bb;background:linear-gradient(#ffe3ec 70%,#e9b57f 70%);box-shadow:0 18px 50px rgba(99,59,37,.35)";
      zoom.onclick = function (e) { e.stopPropagation(); cerrar(); };
      var michi = document.createElement("div");
      michi.style.cssText = "position:absolute;left:calc(50% - 90px);bottom:68px;width:180px;height:180px;transform-origin:50% 100%";
      var dibujo = gato.querySelector("svg").cloneNode(true);
      dibujo.style.cssText = "width:100%;height:100%";
      michi.appendChild(dibujo);
      zoom.appendChild(michi);
      var texto = cosa(zoom, "", "left:0;right:0;bottom:12px;text-align:center;font-weight:800;font-size:20px;color:#633b25;z-index:4");
      document.body.appendChild(zoom);
      mover(zoom, [{ scale: "0.2", opacity: 0 }, { scale: "1.05", opacity: 1 }, { scale: "1", opacity: 1 }], 350);
      ESCENAS[turno](zoom, michi, texto);
      turno = (turno + 1) % ESCENAS.length;
      luego(4200, cerrar);
    });
  })();
})();
