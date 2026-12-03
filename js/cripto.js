/* ===========================================================================
   Ofuscado del sorteo.
   ---------------------------------------------------------------------------
   IMPORTANTE, para que quede claro qué es y qué no es:
   esto NO es seguridad. Sirve para que abrir el archivo datos.js no muestre
   los resultados a simple vista. Como la página tiene que poder descifrarlos
   sola, alguien que sepa programar y se ponga a mirar el código puede sacarlos.
   Lo que de verdad protege el sorteo es que cada teléfono abre un solo nombre.
   Si hiciera falta algo más fuerte, habría que darle una clave propia a cada una.
   =========================================================================== */
(function (AI) {
  'use strict';

  function clave(nombre, sal) {
    var base = sal + '|' + nombre.toLowerCase() + '|amigo-invisible';
    var out = [];
    var h = 5381;
    for (var i = 0; i < 64; i++) {
      h = ((h * 33) ^ base.charCodeAt(i % base.length) ^ (i * 131)) >>> 0;
      out.push(h & 0xff);
    }
    return out;
  }

  function aBytes(texto) {
    return Array.prototype.slice.call(new TextEncoder().encode(texto));
  }

  function deBytes(bytes) {
    return new TextDecoder().decode(new Uint8Array(bytes));
  }

  function mezclar(bytes, k) {
    return bytes.map(function (b, i) { return b ^ k[i % k.length]; });
  }

  function aBase64(bytes) {
    var s = '';
    for (var i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }

  function deBase64(txt) {
    var s = atob(txt), out = [];
    for (var i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    return out;
  }

  function guardar(nombre, sal, valor) {
    return aBase64(mezclar(aBytes(valor), clave(nombre, sal)));
  }

  function abrir(nombre, sal, guardado) {
    try {
      return deBytes(mezclar(deBase64(guardado), clave(nombre, sal)));
    } catch (e) {
      return null;
    }
  }

  AI.cripto = { guardar: guardar, abrir: abrir };
})(window.AI);
