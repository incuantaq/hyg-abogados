export const site = {
  name: "H&G Abogados",
  phoneDisplay: "310 765 4230",
  phoneHref: "+573107654230",
  whatsappHref: "https://wa.me/573107654230",
  email: "contacto@hygabogados.com",
  consultaPrecio: "$150.000",
};

export function whatsappServiceLink(serviceTitle: string) {
  const message = `Hola, estoy interesado en saber más sobre ${serviceTitle}`;
  return `https://wa.me/573107654230?text=${encodeURIComponent(message)}`;
}

export const sedes = [
  {
    slug: "bogota",
    ciudad: "Bogotá",
    direccion: "Carrera 16 # 93A – 36, Oficina 803, Bogotá, Colombia",
    telefono: "+573107654230",
    telefonoDisplay: "310 765 4230",
  },
  {
    slug: "medellin",
    ciudad: "Medellín",
    direccion: "Calle 17 # 43F-287, Medellín, Antioquia",
    telefono: "+573105885591",
    telefonoDisplay: "310 588 5591",
  },
];

export const team = [
  {
    name: "Kevin Alexander Hoyos Cabezas",
    role: "Derecho inmobiliario, comercial y start up",
    bio: "Abogado de la Universidad de los Andes y Magíster en Derecho Internacional de los Negocios de ESADE Law School en Barcelona. Apasionado del derecho inmobiliario y el derecho internacional de los negocios.",
    photo: "/hyg/team-kevin.jpg",
  },
  {
    name: "Jorge Gómez Hernández",
    role: "Derecho inmobiliario, comercial y start up",
    bio: "Abogado del Politécnico Gran Colombiano con especialización en responsabilidad empresarial público y privada. Máster en derecho al consumidor de la Universidad de Valencia.",
    photo: null,
  },
];

export const stats = [
  { value: 500, suffix: "+", label: "Clientes atendidos" },
  { value: 10, suffix: "+", label: "Años de experiencia" },
  { value: 6, suffix: "", label: "Abogados disponibles" },
  { value: 4, suffix: "", label: "Ramas del derecho" },
];

export const casosFrecuentes = [
  {
    pregunta: "El constructor no me entregó mi apartamento a tiempo",
    respuesta: "Revisamos tu promesa de compraventa y evaluamos la vía más efectiva.",
  },
  {
    pregunta: "¿Cómo protejo el nombre de mi negocio?",
    respuesta: "Con el registro de marca. Te acompañamos en todo el trámite.",
  },
  {
    pregunta: "Voy a comprar un inmueble, ¿qué debo revisar?",
    respuesta: "Un estudio de títulos antes de firmar cualquier compromiso.",
  },
  {
    pregunta: "Mi arrendatario no paga, ¿qué hago?",
    respuesta: "Iniciamos el proceso de restitución por la vía más rápida.",
  },
];

export const procedimiento = [
  { paso: "1", titulo: "Agenda", descripcion: "Eliges área y horario." },
  { paso: "2", titulo: "Consulta", descripcion: "Hablas con el especialista." },
  { paso: "3", titulo: "Propuesta", descripcion: "Alcance y costos claros." },
  { paso: "4", titulo: "Acompañamiento", descripcion: "Te guiamos hasta el final." },
];

// Datos reales de la ficha de Google Business de H&G Abogados (Bogotá),
// verificados en Google Maps. Actualizar manualmente si cambian.
export const googleReviews = {
  rating: 4.7,
  total: 94,
  mapsUrl:
    "https://www.google.com/maps/place/HYG+ABOGADOS+Bogot%C3%A1/@4.6786433,-74.0517914,17z/data=!3m1!4b1!4m6!3m5!1s0x8e3f9b4add305073:0x8dfe066d7fc7dcbf!8m2!3d4.6786433!4d-74.0517914",
  destacadas: [
    {
      nombre: "Alex Paez",
      cuando: "Hace 2 meses",
      texto:
        "Quiero expresar mi más sincero agradecimiento al abogado Kevin por su excelente trabajo. Desde el inicio demostró un nivel de profesionalismo impecable, siempre atento, disponible y muy receptivo ante cualquier duda o inquietud.",
    },
    {
      nombre: "Maria Martin",
      cuando: "Hace 4 meses",
      texto:
        "Su equipo brinda acompañamiento oportuno, explica cada paso de manera transparente y trabaja con total ética y dedicación. Sin duda, una firma confiable y altamente recomendable para quienes buscan respaldo jurídico serio y eficiente.",
    },
  ],
};
