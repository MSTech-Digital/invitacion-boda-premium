/* =====================================================================
   CONFIGURACIÓN DE LA INVITACIÓN — BODA PREMIUM
   ---------------------------------------------------------------------
   Edita SOLO este archivo para crear una nueva invitación.
   · Textos: cambia el contenido entre comillas.
   · Fotos: usa rutas locales (ej. "assets/img/hero.webp") o URLs.
   · Si dejas un bloque vacío ([] o ""), esa sección se oculta sola.
   Diseñado y desarrollado por MSTech Digital · https://mstech-digital.com
   ===================================================================== */

window.INVITACION = {
  /* Muestra la etiqueta de "demostración" en el pie y en la confirmación */
  demo: true,

  meta: {
    titulo: "Andrea & Alejandro · Nuestra boda",
    descripcion: "Acompáñanos a celebrar nuestra boda el 15 de mayo de 2027.",
  },

  novios: {
    ella: "Andrea",
    el: "Alejandro",
    iniciales: "A&A", // aparece en el sello de cera
  },

  /* Fecha y hora del evento principal (formato ISO con zona horaria).
     México (CDMX/Guadalajara/Monterrey) = -06:00 */
  fecha: "2027-05-15T17:00:00-06:00",
  fechaTexto: "Sábado 15 de mayo de 2027",
  fechaCorta: "15 · 05 · 2027",

  /* Paleta. Cambia aquí y se actualiza todo el diseño */
  colores: {
    marfil: "#F8F4EC",
    papel: "#FCFAF5",
    beige: "#EADFCB",
    arena: "#D6C5A4",
    dorado: "#A9844C",
    doradoClaro: "#D2B47C",
    olivo: "#5E6A3E",
    olivoOscuro: "#363E22",
    tinta: "#2D2920",
    suave: "#776D5D",
    cera: ["#8D9864", "#5E6A3E", "#353D20"], // degradado del sello
  },

  portada: {
    antetitulo: "Nos casamos",
    foto: "https://images.unsplash.com/photo-1519741497674-611481863552",
    fotoPosicion: "50% 30%", // encuadre de la foto (CSS object-position)
  },

  frase: {
    texto:
      "Hay caminos que no se cruzan: se encuentran y se vuelven uno solo. Hoy elegimos andarlo juntos, todos los días que nos queden.",
    autor: "Andrea & Alejandro",
  },

  historia: {
    titulo: "Nuestra historia",
    capitulos: [
      {
        anio: "2018",
        titulo: "Un café que no terminó",
        texto:
          "Nos conocimos en una cafetería del centro, compartiendo la última mesa libre. La conversación duró más que el café y, sin saberlo, empezó todo.",
        foto: "https://images.unsplash.com/photo-1520854221256-17451cc331bf",
      },
      {
        anio: "2021",
        titulo: "Caminos que se unen",
        texto:
          "Viajes, mudanzas y muchos domingos lentos. Aprendimos que el hogar no es un lugar, sino la persona con la que regresas.",
        foto: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74",
      },
      {
        anio: "2026",
        titulo: "La pregunta",
        texto:
          "Al atardecer, frente al mar, Alejandro hizo la pregunta. Andrea dijo que sí antes de que terminara la frase.",
        foto: "https://images.unsplash.com/photo-1591604466107-ec97de577aff",
      },
    ],
  },

  galeria: [
    { src: "https://images.unsplash.com/photo-1606216794079-73f85bbd57d5", alt: "La novia con su vestido" },
    { src: "https://images.unsplash.com/photo-1596457221755-b96bc3a6df18", alt: "Beso de los novios" },
    { src: "https://images.unsplash.com/photo-1637616919953-5943e10bd4bf", alt: "Anillos de boda" },
    { src: "https://images.unsplash.com/photo-1550784718-990c6de52adf", alt: "Los novios juntos" },
    { src: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92", alt: "Paseo por el campo" },
    { src: "https://images.unsplash.com/photo-1680695779444-24fc71296e66", alt: "Mesa de la recepción" },
    { src: "https://images.unsplash.com/photo-1621621667797-e06afc217fb0", alt: "Ramo de flores" },
    { src: "https://images.unsplash.com/photo-1562616441-69265b948285", alt: "Detalles de la novia" },
  ],

  ceremonia: {
    titulo: "Ceremonia religiosa",
    lugar: "Parroquia de San Rafael", // ficticio para la demostración
    hora: "17:00 h",
    direccion: "Dirección por confirmar",
    mapa: "", // pega aquí el enlace de Google Maps de la iglesia
  },

  recepcion: {
    titulo: "Recepción",
    lugar: "Salón La Ezcondida",
    hora: "19:30 h",
    direccion: "Ubicación oficial por confirmar",
    /* TODO: reemplazar por el enlace oficial de Google Maps del salón.
       Mientras tanto, el botón abre una búsqueda en Google Maps. */
    mapa: "https://www.google.com/maps/search/?api=1&query=Sal%C3%B3n%20La%20Ezcondida",
  },

  itinerario: [
    { hora: "17:00", titulo: "Ceremonia religiosa", detalle: "Parroquia de San Rafael", icono: "church" },
    { hora: "19:30", titulo: "Cóctel de bienvenida", detalle: "Jardín del salón", icono: "glasses" },
    { hora: "20:30", titulo: "Entrada de los novios", detalle: "Salón La Ezcondida", icono: "rings" },
    { hora: "21:00", titulo: "Cena", detalle: "Menú de tres tiempos", icono: "dinner" },
    { hora: "22:30", titulo: "Primer baile y fiesta", detalle: "¡A la pista!", icono: "music" },
    { hora: "02:00", titulo: "Despedida", detalle: "Gracias por acompañarnos", icono: "moon" },
  ],

  vestimenta: {
    tipo: "Formal",
    descripcion: "Traje oscuro para ellos · Vestido largo para ellas",
    nota: "Con cariño, reservamos el color blanco para la novia.",
    colores: ["#5E6A3E", "#A9844C", "#D6C5A4", "#7B5E4A", "#2D2920"],
  },

  regalos: {
    titulo: "Mesa de regalos",
    intro:
      "Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros, te compartimos algunas opciones.",
    mesas: [
      /* Datos ficticios para la demostración. Usa url: "" para ocultar el botón. */
      { nombre: "Tienda departamental", detalle: "Número de evento", codigo: "000000", url: "" },
      { nombre: "Tienda en línea", detalle: "Lista de regalos", codigo: "ANDREA-ALEJANDRO", url: "" },
    ],
    sobres: "También habrá una caja para lluvia de sobres el día del evento.",
  },

  rsvp: {
    /* Número de WhatsApp con código de país, sin espacios ni "+". Ej. "5213312345678".
       Vacío = el invitado elige el contacto en WhatsApp (ideal para demos). */
    whatsapp: "",
    fechaLimite: "15 de abril de 2027",
    maxAcompanantes: 4,
  },

  musica: {
    archivo: "assets/audio/promesa.mp3",
    titulo: "Promesa",
    autor: "Pieza original · MSTech Digital",
    reproducirAlAbrir: true, // inicia al abrir el sobre (requiere el toque del invitado)
  },

  creditos: {
    texto: "Diseñado y desarrollado por MSTech Digital",
    url: "https://mstech-digital.com",
  },
};
