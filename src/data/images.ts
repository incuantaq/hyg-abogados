// Fotografía real de H&G Abogados (oficina, equipo, sedes), provista por el
// cliente. Optimizada y servida desde /public/hyg/.
// Las fotos que originalmente incluían a una modelo que NO hace parte del
// equipo (algunas escenas de "consulta con cliente" y de recepción) se
// reemplazaron por banco de imágenes libre (Unsplash License) — ver
// comentarios abajo. Derecho Inmobiliario también sigue con banco de
// imágenes porque no hay foto propia de edificios en el material entregado.
function unsplash(id: string, w = 1600) {
  return `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
}

// Hero: retrato real de Kevin (sin video), fondo de librero/oficina.
export const heroPortrait = "/hyg/hero-portrait.jpg";

export const images = {
  // Hero de /nosotros: sala de espera de la oficina real
  nosotrosHero: "/hyg/nosotros-hero.jpg",
  // Hero de /servicios: sala de juntas real, con diplomas en la pared
  serviciosHero: "/hyg/servicios-hero.jpg",
  // Hero de /contacto: banco de imágenes (la foto real de consulta incluía
  // a una modelo que no es parte del equipo)
  contactoHero: unsplash("photo-1686771416282-3888ddaf249b"),
  // Casos frecuentes: banco de imágenes (mismo motivo)
  casosFrecuentes: unsplash("photo-1758518730327-98070967caab"),
  // Franja "Agenda tu consulta": puerta de la oficina real (803)
  agendaCta: "/hyg/agenda-cta.jpg",
  // Retrato real de Kevin para su tarjeta de equipo
  teamKevin: "/hyg/team-kevin.jpg",
};

// Una imagen representativa por área de práctica, para tarjetas y hero de
// cada página de servicio.
export const categoryImages: Record<string, string> = {
  inmobiliario: unsplash("photo-1545324418-cc1a3fa10c00"), // edificio residencial (banco de imágenes)
  "comercial-civil": unsplash("photo-1758518731462-d091b0b4ed0d"), // banco de imágenes (la real incluía a la modelo)
  laboral: unsplash("photo-1758520144427-ddb02ac74e9d"), // banco de imágenes (la real era la modelo en recepción)
  startup: "/hyg/cat-startup.jpg", // abogado real (Kevin) con laptop
};
