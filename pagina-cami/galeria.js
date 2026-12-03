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
