export type Service = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  body: string[];
  cities: ("bogota" | "medellin")[];
};

export type Category = {
  slug: string;
  title: string;
  icon: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "inmobiliario",
    title: "Derecho Inmobiliario",
    icon: "building",
    description:
      "Asesoría jurídica integral en todas las fases de un proyecto o transacción inmobiliaria, con acompañamiento que da seguridad y confianza a nuestros clientes.",
  },
  {
    slug: "comercial-civil",
    title: "Derecho Civil y Comercial",
    icon: "briefcase",
    description:
      "Acompañamiento en las relaciones contractuales de nuestros clientes, desde la estructuración hasta la terminación del vínculo comercial.",
  },
  {
    slug: "laboral",
    title: "Derecho Laboral",
    icon: "users",
    description:
      "Asesoría en la relación entre empleadores y trabajadores, y en el conjunto de normas que rigen el ejercicio del trabajo.",
  },
  {
    slug: "startup",
    title: "Start Up y Propiedad Intelectual",
    icon: "rocket",
    description:
      "Protegemos las invenciones y obras que nacen del intelecto de nuestros clientes, con una estructuración legal y técnica adecuada desde el inicio.",
  },
];

export const services: Service[] = [
  // Inmobiliario
  {
    slug: "estudio-de-titulos",
    title: "Estudio de títulos",
    category: "inmobiliario",
    summary:
      "Validamos la titularidad de un inmueble a 20 años e identificamos gravámenes o limitaciones que puedan afectar su compra.",
    body: [
      "El objeto del estudio de títulos es validar la titularidad de la propiedad sobre el inmueble objeto de estudio a 20 años e identificar la existencia de gravámenes o limitaciones de orden jurídico que puedan impedir al futuro comprador la libre disposición del bien.",
      "Revisamos el folio de matrícula inmobiliaria, la cadena de tradición del inmueble y los certificados de tradición y libertad, para entregarte un concepto claro antes de firmar cualquier compromiso.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "promesa-de-compraventa",
    title: "Promesa de compraventa",
    category: "inmobiliario",
    summary:
      "Redactamos y revisamos promesas de compraventa que protegen tus intereses antes de la escrituración.",
    body: [
      "Elaboramos y revisamos promesas de compraventa de inmuebles, definiendo con claridad las condiciones, plazos, garantías y consecuencias de incumplimiento para cada una de las partes.",
      "Un contrato bien redactado en esta etapa evita la mayoría de los litigios que surgen más adelante en el proceso de escrituración.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "contrato-de-arrendamiento",
    title: "Contrato de arrendamiento",
    category: "inmobiliario",
    summary:
      "Elaboración de contratos de arrendamiento y acompañamiento en incumplimientos, desalojos y restitución de inmuebles.",
    body: [
      "Redactamos contratos de arrendamiento a la medida de arrendadores y arrendatarios, e intervenimos en procesos de incumplimiento, desalojo y restitución de inmuebles arrendados.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "escrituracion",
    title: "Acompañamiento a escrituración",
    category: "inmobiliario",
    summary:
      "Te acompañamos durante todo el proceso de escrituración ante notaría y registro.",
    body: [
      "Acompañamos a nuestros clientes durante el proceso de escrituración de inmuebles, verificando que la documentación y los trámites ante notaría y oficina de registro se surtan correctamente.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "corretaje-inmobiliario",
    title: "Corretaje inmobiliario",
    category: "inmobiliario",
    summary:
      "Intermediación jurídica segura en procesos de compra, venta y arrendamiento de inmuebles.",
    body: [
      "Brindamos acompañamiento jurídico en procesos de intermediación inmobiliaria, verificando la legalidad de la operación en cada etapa para dar seguridad a compradores, vendedores, arrendadores y arrendatarios.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "propiedad-horizontal",
    title: "Asesoría en propiedad horizontal",
    category: "inmobiliario",
    summary:
      "Asesoría a conjuntos residenciales y edificios en el cumplimiento del régimen de propiedad horizontal.",
    body: [
      "Asesoramos a copropiedades y administradores en la aplicación del régimen de propiedad horizontal, incluyendo el tratamiento de datos personales al interior de la copropiedad.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "incumplimiento-constructoras",
    title: "Incumplimiento de constructoras",
    category: "inmobiliario",
    summary:
      "Representamos a compradores frente a incumplimientos, retrasos y litigios con constructoras y fiducias.",
    body: [
      "Representamos a compradores de vivienda en litigios contra constructoras y fiducias por incumplimientos, retrasos en la entrega o incumplimiento de las condiciones pactadas en la negociación.",
    ],
    cities: ["bogota", "medellin"],
  },

  // Comercial / Civil
  {
    slug: "constitucion-sas",
    title: "Constitución de sociedad S.A.S.",
    category: "comercial-civil",
    summary:
      "Constituimos tu sociedad por acciones simplificada con la estructura societaria adecuada para tu negocio.",
    body: [
      "Acompañamos la constitución de sociedades por acciones simplificadas (S.A.S.), definiendo la estructura societaria, los estatutos y los documentos requeridos ante Cámara de Comercio.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "asesoria-constitucion-de-sociedades",
    title: "Asesoría en constitución de sociedades",
    category: "comercial-civil",
    summary:
      "Apoyo integral en la constitución de sociedades, transacciones comerciales e inversión de capital extranjero.",
    body: [
      "Brindamos apoyo en la constitución de sociedades, asesoramiento en transacciones comerciales, organización de documentos para inversión de capitales extranjeros, y revisión y elaboración de contratos.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "contrato-de-confidencialidad",
    title: "Contrato de confidencialidad",
    category: "comercial-civil",
    summary:
      "Protegemos la información sensible de tu negocio frente a socios, empleados o terceros.",
    body: [
      "Redactamos acuerdos de confidencialidad (NDA) a la medida, para proteger información comercial, técnica o financiera sensible frente a socios, empleados, proveedores o inversionistas.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "registro-de-marca",
    title: "Registro de marca",
    category: "comercial-civil",
    summary:
      "Acompañamos el registro de tu marca ante la Superintendencia de Industria y Comercio.",
    body: [
      "Realizamos el estudio de viabilidad y acompañamos el trámite de registro de marca ante la Superintendencia de Industria y Comercio, protegiendo la identidad de tu negocio.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "distribucion-comercial",
    title: "Distribución comercial",
    category: "comercial-civil",
    summary:
      "Estructuramos contratos de distribución que equilibran los intereses de fabricantes y distribuidores.",
    body: [
      "Elaboramos y revisamos contratos de distribución comercial, definiendo territorio, exclusividad, obligaciones y causales de terminación para prevenir conflictos futuros.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "suministro-comercial",
    title: "Suministro comercial",
    category: "comercial-civil",
    summary:
      "Contratos de suministro que garantizan condiciones claras de entrega, precio y volumen.",
    body: [
      "Redactamos contratos de suministro comercial que fijan con claridad las condiciones de entrega, precio, volumen y responsabilidad entre las partes.",
    ],
    cities: ["bogota", "medellin"],
  },

  // Laboral
  {
    slug: "contrato-laboral",
    title: "Contrato laboral",
    category: "laboral",
    summary:
      "Elaboración y revisión de contratos laborales, reglamentos internos y asesoría en procesos disciplinarios.",
    body: [
      "Asesoramos a empleadores y trabajadores en la elaboración y revisión de contratos laborales, reglamentos internos de trabajo y procesos disciplinarios, dentro del marco de la normativa laboral vigente.",
    ],
    cities: ["bogota", "medellin"],
  },

  // Start up / PI
  {
    slug: "proteccion-invenciones",
    title: "Protección de invenciones y propiedad intelectual",
    category: "startup",
    summary:
      "Protegemos legalmente las nuevas invenciones y obras que nacen del intelecto de nuestros clientes.",
    body: [
      "Realizamos un estudio jurídico completo para proteger las nuevas invenciones y las obras que nacen del intelecto de nuestros clientes. Su protección legal va de la mano con una buena estructuración por parte de nuestro equipo jurídico y técnico.",
    ],
    cities: ["bogota", "medellin"],
  },
  {
    slug: "contrato-de-agencia",
    title: "Contrato de agencia comercial",
    category: "startup",
    summary:
      "Estructuramos contratos de agencia comercial para la expansión de tu negocio.",
    body: [
      "Elaboramos contratos de agencia comercial, definiendo las condiciones de representación, comisión y terminación conforme a la normativa mercantil colombiana.",
    ],
    cities: ["bogota", "medellin"],
  },
];

export function servicesByCategory(categorySlug: string) {
  return services.filter((s) => s.category === categorySlug);
}
