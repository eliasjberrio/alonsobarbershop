/* =========================================================================
   SITE_CONFIG — único archivo que hay que editar para cambiar datos del negocio.
   Todo lo que se ve en la web (textos, precios, horarios, galería, equipo,
   WhatsApp, Instagram, mapa) se lee desde aquí.
   Fuente de los datos: alonsobs.com (consultado el 12-dic-2026).
   ========================================================================= */
window.SITE_CONFIG = {
  business: {
    name: "Alonso BarBeer Shop",
    shortName: "Alonso",
    tagline: "Al servicio del cuidado personal del caballero", // frase publicada en alonsobs.com
    founded: 2017,
    city: "Guayaquil",
    website: "https://alonsobs.com/",
    email: "atencion@alonsobs.com"
  },

  /* WhatsApp: formato internacional, SOLO dígitos (sin +, espacios ni guiones).
     593 = Ecuador. Número oficial de WhatsApp confirmado por el negocio. */
  whatsapp: {
    number: "593992601467",
    display: "+593 99 260 1467",
    verified: true
  },

  instagram: {
    handle: "alonsobarbeershop",
    url: "https://www.instagram.com/alonsobarbeershop/"
  },
  social: [
    { name: "Facebook", url: "https://www.facebook.com/alonsobarbeershop" },
    { name: "TikTok", url: "https://www.tiktok.com/@alonsobarbeershop" }
  ],

  location: {
    address: "Centro Comercial Plaza, Av. 47 NO",
    city: "Guayaquil, Ecuador",
    lat: -2.1591763,
    lng: -79.9479037,
    mapsUrl: "https://www.google.com/maps/place/Alonso+BarBeer+Shop/@-2.1591763,-79.9479037,15z/data=!4m6!3m5!1s0x902d725b6f64f105:0x39788454167f43a!8m2!3d-2.1591763!4d-79.9479037!16s%2Fg%2F11c76hry_j",
    embedMap: true // el mapa solo se carga cuando el visitante pulsa "Ver mapa" (no ralentiza la web)
  },

  /* Horario publicado en alonsobs.com. Google Maps muestra otro horario,
     por eso se etiqueta "Horario por confirmar". Las franjas de reserva
     se generan con este horario provisional (0 = domingo … 6 = sábado). */
  hours: {
    confirmed: false,
    note: "Horario por confirmar: el sitio web del negocio y Google Maps muestran horarios distintos.",
    schedule: {
      0: ["09:00", "17:00"],
      1: ["09:00", "20:00"],
      2: ["09:00", "20:00"],
      3: ["09:00", "20:00"],
      4: ["09:00", "20:00"],
      5: ["09:00", "20:00"],
      6: ["09:00", "19:00"]
    },
    display: [
      ["Lunes a viernes", "09:00 – 20:00"],
      ["Sábado", "09:00 – 19:00"],
      ["Domingo", "09:00 – 17:00"]
    ],
    slotMinutes: 30,      // cada cuánto se ofrece una franja
    lastSlotBeforeClose: 30, // última franja X minutos antes del cierre
    minLeadMinutes: 30    // no permitir horas que empiecen en menos de X minutos
  },

  /* Servicios y precios publicados en alonsobs.com/servicios (IVA incluido).
     price: null  -> se muestra "Precio por confirmar".
     flag: texto  -> se muestra como etiqueta de validación. */
  currency: "$",
  services: [
    { id: "corte", cat: "Corte", name: "Corte de cabello", price: 12, desc: "Del clásico al moderno, trabajado a tijera y máquina según tu estilo y tu tipo de cabello." },
    { id: "ritual-barba", cat: "Barba", name: "Ritual de barba", price: 12, desc: "Toalla, navaja y perfilado línea por línea. El momento del afeitado, sin apuros." },
    { id: "corte-barba", cat: "Combo", name: "Corte de cabello + ritual de barba", price: 22, desc: "Corte completo y ritual de barba en la misma silla. La visita completa." },
    { id: "combo-barba", cat: "Combo", name: "Combo barba", price: 25, desc: "Corte, barba, depilación de nariz y de oído. El servicio más completo de la carta.", includes: "Corte + barba + nariz + oído", featured: true },
    { id: "combo-perfilado", cat: "Combo", name: "Combo perfilado", price: 22, desc: "Corte con perfilado de barba y depilación de nariz y oído.", includes: "Corte + perfilado + nariz + oído" },
    { id: "corte-perfilado", cat: "Corte", name: "Corte y perfilado", price: 7, desc: "Corte acompañado de perfilado de líneas.", flag: "Precio publicado en su web; información pendiente de validar" },
    { id: "perfilado-barba", cat: "Barba", name: "Perfilado de barba", price: 7, desc: "Contornos limpios y líneas definidas para mantener la barba en forma." },
    { id: "manicure", cat: "Manos y pies", name: "Manicure", price: 8, desc: "Manos limpias y uñas cuidadas. También es parte del estilo." },
    { id: "pedicure", cat: "Manos y pies", name: "Pedicure", price: 9, desc: "Cuidado de pies y uñas para salir renovado de pies a cabeza." },
    { id: "tinte", cat: "Color", name: "Tinturado de canas", price: 20, desc: "Cobertura de canas con un resultado natural." },
    { id: "tinte-parcial", cat: "Color", name: "Tinturado parcial de canas", price: 10, desc: "Cobertura de canas en zonas puntuales." },
    { id: "mascarilla", cat: "Cuidado", name: "Mascarilla", price: 8, desc: "Tratamiento facial para cerrar la visita con la piel fresca." },
    { id: "nariz", cat: "Cuidado", name: "Depilación de nariz", price: 5, desc: "Detalle de acabado, rápido y limpio." },
    { id: "oido", cat: "Cuidado", name: "Depilación de oído", price: 5, desc: "Detalle de acabado, rápido y limpio." }
  ],

  /* Equipo: vacío hasta que el negocio confirme nombres. Para añadir un barbero:
     { name: "Nombre", role: "Especialidad", bio: "Descripción", style: "Estilo", photo: "assets/team/nombre.webp" } */
  team: [],

  /* Galería: fotos reales del local entregadas por el cliente.
     size controla la composición: "wide", "tall", "big" o "". label: texto opcional sobre la foto. */
  gallery: [
    { src: "assets/photos/maestro-aprendiz.webp", alt: "Dos barberos atendiendo a un cliente joven y a uno mayor", size: "big", label: "" },
    { src: "assets/photos/peinado-nino.webp", alt: "Barbero peinando con secador a un niño", size: "wide", label: "" },
    { src: "assets/photos/corte-espejo.webp", alt: "Cliente sonriendo frente al espejo durante su corte", size: "", label: "" },
    { src: "assets/photos/cliente-sillon.webp", alt: "Cliente relajado en el sillón con una tableta", size: "", label: "" }
  ],

  /* Reseñas */
  reviews: {
    googleRating: 4.7,
    googleCount: 133,
    googleNote: "Calificación de la ficha de Google Maps (dato consultado en diciembre de 2026, actualizar periódicamente).",
    // Reseñas de Google copiadas textualmente (nombre, estrellas, texto). Vacío hasta tenerlas.
    google: [],
    // Testimonios publicados en el propio sitio del negocio (alonsobs.com), citados textualmente.
    site: [
      { name: "William Sánchez Coronel", city: "Guayaquil", text: "Excelente atención personalizada. El personal está siempre capacitado y es muy amable." },
      { name: "David Bermudez", city: "Guayaquil", text: "Buen lugar, con buen ambiente, la atención es súper buena, son cordiales y amables." },
      { name: "Jorge Ruales", city: "Guayaquil", text: "Después de usar sus productos para la barba y el cabello, estoy impresionado por la efectividad de sus productos." }
    ]
  },

  marquee: ["Precisión", "Navaja y tijera", "Guayaquil", "Desde 2017", "Barba con oficio", "Bebida de cortesía", "Manicure y pedicure", "Fresh cuts", "Cuidado del caballero"],

  media: {
    heroImage: "assets/photos/maquina-detalle.webp",
    teamPhoto: "assets/photos/equipo.webp"
  }
};
