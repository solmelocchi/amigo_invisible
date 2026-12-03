/* ===========================================================================
   Ayudas mínimas. Sin dependencias.
   =========================================================================== */
window.AI = window.AI || {};

(function (AI) {
  'use strict';

  var ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(v) {
    if (v === null || v === undefined) return '';
    return String(v).replace(/[&<>"']/g, function (c) { return ESCAPES[c]; });
  }

  function qs(sel, scope) { return (scope || document).querySelector(sel); }
  function qsa(sel, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(sel));
  }

  AI.dom = { esc: esc, qs: qs, qsa: qsa };
})(window.AI);
