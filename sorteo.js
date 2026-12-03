/* ===========================================================================
   SORTEO
   ---------------------------------------------------------------------------
   Se corre una sola vez, desde la terminal, parada en esta carpeta:

       node sorteo.js

   Lee los nombres de config.js, sortea, y escribe datos.js.
   A propósito NO muestra en pantalla a quién le tocó quién: así la que
   corre el sorteo también puede jugar sin enterarse de nada.

   Si lo corrés de nuevo, el sorteo cambia entero. No lo corras después
   de haberles pasado el link, porque a todas les va a cambiar su amiga.
   =========================================================================== */
'use strict';

const fs = require('fs');
const path = require('path');

/* --- 1. leer los nombres de config.js ------------------------------------ */
function leerConfig() {
  const texto = fs.readFileSync(path.join(__dirname, 'config.js'), 'utf8');
  const ventana = {};
  new Function('window', texto)(ventana);
  if (!ventana.CONFIG || !Array.isArray(ventana.CONFIG.nombres)) {
    throw new Error('No encontré la lista de nombres en config.js');
  }
  return ventana.CONFIG.nombres.map(n => String(n).trim()).filter(Boolean);
}

/* --- 2. sortear sin que nadie se toque a sí misma ------------------------- */
function sortear(nombres) {
  const n = nombres.length;
  if (n < 3) throw new Error('Hacen falta al menos 3 participantes');

  for (let intento = 0; intento < 500; intento++) {
    const mezcla = nombres.slice();
    for (let i = mezcla.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [mezcla[i], mezcla[j]] = [mezcla[j], mezcla[i]];
    }
    // válido solo si a nadie le tocó su propio nombre
    if (mezcla.every((quien, i) => quien !== nombres[i])) {
      return nombres.map((quien, i) => ({ quien, leToca: mezcla[i] }));
    }
  }
  throw new Error('No salió un sorteo válido. Probá de nuevo.');
}

/* --- 3. mismo ofuscado que js/cripto.js ---------------------------------- */
function clave(nombre, sal) {
  const base = sal + '|' + nombre.toLowerCase() + '|amigo-invisible';
  const out = [];
  let h = 5381;
  for (let i = 0; i < 64; i++) {
    h = ((h * 33) ^ base.charCodeAt(i % base.length) ^ (i * 131)) >>> 0;
    out.push(h & 0xff);
  }
  return out;
}

function guardar(nombre, sal, valor) {
  const k = clave(nombre, sal);
  const bytes = Array.from(Buffer.from(valor, 'utf8'));
  const mezclado = bytes.map((b, i) => b ^ k[i % k.length]);
  return Buffer.from(mezclado).toString('base64');
}

function sal() {
  const abc = 'abcdefghijkmnpqrstuvwxyz23456789';
  let s = '';
  for (let i = 0; i < 10; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return s;
}

/* --- 4. escribir datos.js ------------------------------------------------- */
function escribir(resultado) {
  const filas = resultado.map(r => {
    const s = sal();
    return '    { n: ' + JSON.stringify(r.quien) +
           ', s: ' + JSON.stringify(s) +
           ', d: ' + JSON.stringify(guardar(r.quien, s, r.leToca)) + ' }';
  });

  const archivo =
`/* ===========================================================================
   RESULTADO DEL SORTEO
   ---------------------------------------------------------------------------
   Generado por sorteo.js el ${new Date().toLocaleDateString('es-AR')}.
   No hace falta tocar nada acá. Si cambiás los nombres en config.js,
   volvé a correr: node sorteo.js
   =========================================================================== */
window.DATOS = {
  version: 1,
  sorteo: [
${filas.join(',\n')}
  ]
};
`;

  fs.writeFileSync(path.join(__dirname, 'datos.js'), archivo, 'utf8');
}

/* --- correr --------------------------------------------------------------- */
try {
  const nombres = leerConfig();
  const resultado = sortear(nombres);
  escribir(resultado);

  console.log('');
  console.log('  Sorteo hecho con ' + nombres.length + ' participantes.');
  console.log('  Se escribió datos.js');
  console.log('');
  console.log('  No se muestra a quién le tocó quién, a propósito.');
  console.log('  Ya podés abrir index.html');
  console.log('');
} catch (e) {
  console.error('');
  console.error('  No se pudo hacer el sorteo: ' + e.message);
  console.error('');
  process.exit(1);
}
