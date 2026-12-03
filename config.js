/* ===========================================================================
   AMIGO INVISIBLE  ·  ARCHIVO DE CONTENIDO
   ---------------------------------------------------------------------------
   Acá va todo lo que se puede cambiar sin tocar el resto del código.
   =========================================================================== */

window.CONFIG = {

  /* --- LAS PARTICIPANTES --------------------------------------------------
     Poné los nombres tal como querés que se vean en pantalla.
     Si agregás o sacás a alguien, hay que hacer el sorteo de nuevo.
     ----------------------------------------------------------------------- */
  nombres: [
    "Sol",
    "Sofía",
    "Pipe",
    "Delfi",
    "Mechi",
    "José Vila",
    "José Puche",
    "José Avena",
    "Juana",
    "Julia"
  ],

  /* --- TEXTOS ------------------------------------------------------------- */
  textos: {
    titulo: "Amigo",
    tituloDestacado: "Invisible",
    bajada: "Tocá tu nombre para saber a quién le regalás.",
    aviso: "",   // dejalo vacío si no querés que aparezca ningún aviso

    // Lo que dice la tarjeta cuando se abre
    tarjetaEncabezado: "Te tocó",
    tarjetaPie: "No se lo digas a nadie.",

    // Cuando ya abrió su nombre y vuelve a entrar
    volviste: "Ya abriste tu tarjeta",

    // Cuando intenta abrir otro nombre
    bloqueado: "Ese no es tuyo",
    bloqueadoDetalle: "Ya abriste tu tarjeta desde este teléfono.",

    // Botones
    abrir: "Abrir",
    cerrar: "Listo",
    noSoyYo: "No soy yo",
    verDeNuevo: "Ver mi tarjeta"
  },

  /* --- DATOS DEL EVENTO ---------------------------------------------------
     Lo que quede vacío ("") no se muestra.
     ----------------------------------------------------------------------- */
  evento: {
    fecha: "",      // ej: "Sábado 20 de diciembre"
    lugar: "",      // ej: "Casa de Sol"
    monto: ""       // ej: "Hasta $20.000"
  },

  /* --- AJUSTES ------------------------------------------------------------ */
  ajustes: {
    // Si está en true, cada teléfono puede abrir un solo nombre.
    // Ponelo en false solo para probar la página vos misma.
    unaPorTelefono: true
  }
};
