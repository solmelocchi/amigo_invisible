/* ===========================================================================
   AMIGO INVISIBLE · la página
   =========================================================================== */
(function (AI) {
  'use strict';

  var dom = AI.dom;
  var LLAVE = 'amigo-invisible.mi-nombre';

  var cfg, textos, elegida = null, abriendo = null;

  /* El navegador rechaza vibrar si todavía no hubo un toque de verdad. */
  var huboToque = false;
  document.addEventListener('pointerdown', function (ev) {
    if (ev.isTrusted) huboToque = true;
  }, true);

  function vibrar(patron) {
    if (!huboToque || !navigator.vibrate) return;
    try { navigator.vibrate(patron); } catch (e) { /* sin vibración */ }
  }

  /* ------------------------------------------------------------- memoria --- */
  function recordada() {
    if (!cfg.ajustes.unaPorTelefono) return null;
    var guardado;
    try { guardado = window.localStorage.getItem(LLAVE); } catch (e) { return null; }

    if (guardado && cfg.nombres.indexOf(guardado) < 0) {
      // quedó de una lista anterior: lo descartamos
      try { window.localStorage.removeItem(LLAVE); } catch (e) { /* nada */ }
      return null;
    }
    return guardado;
  }

  function recordar(nombre) {
    if (!cfg.ajustes.unaPorTelefono) return;
    try { window.localStorage.setItem(LLAVE, nombre); } catch (e) { /* sin memoria */ }
  }

  /* --------------------------------------------------------------- datos --- */
  function tocadoDe(nombre) {
    var fila = (window.DATOS && window.DATOS.sorteo || []).filter(function (f) {
      return f.n === nombre;
    })[0];
    if (!fila) return null;
    return AI.cripto.abrir(fila.n, fila.s, fila.d);
  }

  /* --------------------------------------------------------------- textos -- */
  function pintarTextos() {
    dom.qs('#cinta').textContent = (cfg.nombres.length + ' amigas');

    var t1 = dom.qs('#titulo-1'), t2 = dom.qs('#titulo-2');
    t1.textContent = textos.titulo;
    t1.setAttribute('data-texto', textos.titulo);
    t2.textContent = textos.tituloDestacado;
    t2.setAttribute('data-texto', textos.tituloDestacado);

    dom.qs('#bajada').textContent = textos.bajada;

    var aviso = dom.qs('#aviso');
    var hayAviso = cfg.ajustes.unaPorTelefono && textos.aviso && textos.aviso.trim();
    if (hayAviso) aviso.textContent = textos.aviso;
    else aviso.hidden = true;

    dom.qs('#abrir').textContent = textos.abrir;
    dom.qs('#cerrar').textContent = textos.cerrar;
    dom.qs('#ver-de-nuevo').textContent = textos.verDeNuevo;
  }

  /* ------------------------------------------------------------ etiquetas -- */
  function pintarNombres() {
    var cont = dom.qs('#nombres');
    elegida = recordada();

    cont.innerHTML = cfg.nombres.map(function (nombre, i) {
      var mia = elegida === nombre;
      var bloqueada = !!elegida && !mia;

      return '<button class="etiqueta" type="button"' +
             ' data-nombre="' + dom.esc(nombre) + '"' +
             ' data-mia="' + mia + '"' +
             ' data-bloqueada="' + bloqueada + '"' +
             ' style="--demora:' + (i * 0.045).toFixed(3) + 's">' +
             dom.esc(nombre) +
             '</button>';
    }).join('');

    dom.qs('#ver-de-nuevo').hidden = !elegida;
  }

  /* -------------------------------------------------------------- mensaje -- */
  var mensajeTimer = null;
  function avisar(titulo, detalle) {
    var caja = dom.qs('#mensaje');
    dom.qs('#mensaje-titulo').textContent = titulo;
    dom.qs('#mensaje-detalle').textContent = detalle || '';
    caja.hidden = false;
    caja.style.animation = 'none';
    void caja.offsetWidth;
    caja.style.animation = '';

    clearTimeout(mensajeTimer);
    mensajeTimer = setTimeout(function () { caja.hidden = true; }, 3400);
  }

  /* --------------------------------------------------------------- confeti - */
  var TINTAS = ['var(--coral)', 'var(--ocre)', 'var(--pino)', 'var(--tinta)'];

  function confeti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var caja = dom.qs('#confeti');
    var piezas = '';
    for (var i = 0; i < 34; i++) {
      var redondo = Math.random() > .62;
      piezas += '<i style="' +
        'left:' + (Math.random() * 100).toFixed(1) + '%;' +
        'background:' + TINTAS[i % TINTAS.length] + ';' +
        (redondo ? 'border-radius:50%;width:8px;height:8px;' : '') +
        '--dura:' + (2.1 + Math.random() * 1.9).toFixed(2) + 's;' +
        '--retraso:' + (Math.random() * .5).toFixed(2) + 's;' +
        '--vuelta:' + Math.round(360 + Math.random() * 720) + 'deg' +
        '"></i>';
    }
    caja.innerHTML = piezas;
    setTimeout(function () { caja.innerHTML = ''; }, 4600);
  }

  /* ---------------------------------------------------------------- sobre -- */
  function datosEvento() {
    var e = cfg.evento || {};
    var filas = [
      ['Cuándo', e.fecha],
      ['Dónde', e.lugar],
      ['Monto', e.monto]
    ].filter(function (f) { return f[1] && String(f[1]).trim(); });

    return filas.map(function (f) {
      return '<div><dt>' + dom.esc(f[0]) + '</dt><dd>' + dom.esc(f[1]) + '</dd></div>';
    }).join('');
  }

  function abrirSobre(nombre, yaAbierto) {
    var tocado = tocadoDe(nombre);
    if (!tocado) {
      avisar('Falta el sorteo', 'Todavía no se cargaron los resultados.');
      return;
    }

    abriendo = nombre;

    dom.qs('#tarjeta-encabezado').textContent = textos.tarjetaEncabezado;
    dom.qs('#tarjeta-nombre').textContent = tocado;
    dom.qs('#tarjeta-pie').textContent = textos.tarjetaPie;
    dom.qs('#tarjeta-datos').innerHTML = datosEvento();
    dom.qs('#sobre-titulo').textContent = yaAbierto ? textos.volviste : ('Para ' + nombre);

    var sobre = dom.qs('#sobre');
    var botonAbrir = dom.qs('#abrir');
    var botonCerrar = dom.qs('#cerrar');

    sobre.setAttribute('data-abierto', yaAbierto ? 'true' : 'false');
    botonAbrir.hidden = !!yaAbierto;
    botonCerrar.hidden = false;
    // Mientras no lo abrió, el botón es una salida: todavía no se guardó nada.
    botonCerrar.textContent = yaAbierto ? textos.cerrar : textos.noSoyYo;

    dom.qs('#telon').hidden = false;
    document.body.setAttribute('data-quieto', 'true');

    if (yaAbierto) botonCerrar.focus();
    else botonAbrir.focus();
  }

  function destapar() {
    dom.qs('#sobre').setAttribute('data-abierto', 'true');
    dom.qs('#abrir').hidden = true;

    var cerrar = dom.qs('#cerrar');
    cerrar.hidden = true;
    setTimeout(function () {
      cerrar.textContent = textos.cerrar;
      cerrar.hidden = false;
      cerrar.focus();
    }, 900);

    setTimeout(confeti, 520);
    vibrar([14, 50, 22]);

    if (abriendo) {
      recordar(abriendo);
      pintarNombres();
    }
  }

  function cerrarSobre() {
    dom.qs('#telon').hidden = true;
    document.body.removeAttribute('data-quieto');
    abriendo = null;
  }

  /* ------------------------------------------------------------- escuchas -- */
  function cablear() {
    dom.qs('#nombres').addEventListener('click', function (ev) {
      var btn = ev.target.closest('.etiqueta');
      if (!btn) return;

      var nombre = btn.getAttribute('data-nombre');

      if (btn.getAttribute('data-bloqueada') === 'true') {
        btn.setAttribute('data-sacude', 'true');
        setTimeout(function () { btn.removeAttribute('data-sacude'); }, 500);
        avisar(textos.bloqueado, textos.bloqueadoDetalle);
        vibrar(45);
        return;
      }

      abrirSobre(nombre, btn.getAttribute('data-mia') === 'true');
    });

    dom.qs('#abrir').addEventListener('click', destapar);
    dom.qs('#cerrar').addEventListener('click', cerrarSobre);
    dom.qs('#telon-fondo').addEventListener('click', cerrarSobre);

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && !dom.qs('#telon').hidden) cerrarSobre();
    });

    dom.qs('#ver-de-nuevo').addEventListener('click', function () {
      if (elegida) abrirSobre(elegida, true);
    });
  }

  /* --------------------------------------------------------------- inicio -- */
  function inicio() {
    cfg = window.CONFIG;
    textos = cfg.textos;

    pintarTextos();
    pintarNombres();
    cablear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicio);
  } else {
    inicio();
  }
})(window.AI);
