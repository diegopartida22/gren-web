export const site = {
  name: "Gren",
  legal: "Gren S.A. de C.V.",
  tagline: "Hablamos verde",
  url: "https://gren.com.mx",

  // Tel. mostrado en el sitio actual. OJO: el sitio viejo enlaza a tel:+3320148531
  // (sin lada de país 52), por lo que no marca desde celular.
  phone: { display: "(33) 2014 8531", e164: "+523320148531" },

  // Número real detrás de su enlace wa.link/aptinl (distinto al teléfono de arriba).
  whatsapp: {
    e164: "5213337164664",
    display: "(33) 3716 4664",
    message: "Hola, quiero cotizar el servicio de recolección de residuos para mi empresa.",
  },

  email: "contacto@gren.com.mx",
  address: {
    street: "Otranto 2030",
    district: "Col. Italia Providencia",
    city: "Guadalajara",
    state: "Jalisco",
    zip: "44648",
    country: "MX",
  },
  // El sitio actual muestra iconos de Instagram y Facebook que no apuntan a ningún
  // lado. Pendiente: pedirle al cliente las URLs reales y ponerlas aquí.
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
  },
} as const;

export const waHref = `https://wa.me/${site.whatsapp.e164}?text=${encodeURIComponent(site.whatsapp.message)}`;
export const telHref = `tel:${site.phone.e164}`;

export const zonas = [
  { nombre: "Guadalajara", nota: "Centro, Industrial, Álamo, Oblatos" },
  { nombre: "Zapopan", nota: "Zona industrial, Belenes, Tesistán" },
  { nombre: "Tlaquepaque", nota: "Corredor industrial y comercios" },
  { nombre: "Tlajomulco", nota: "Parques industriales y fraccionamientos" },
  { nombre: "El Salto", nota: "Parques industriales y maquila" },
] as const;

export const materiales = [
  {
    slug: "carton",
    nombre: "Cartón",
    img: "/img/m-carton.webp",
    detalle: "Corrugado, cajas y despuntes de empaque.",
    nota: "El que más volumen ocupa y el que más rápido se nota cuando deja de irse a la basura.",
  },
  {
    slug: "chatarra",
    nombre: "Chatarra",
    img: "/img/m-chatarra.webp",
    detalle: "Fierro, lámina, perfil, viruta y no ferrosos.",
    nota: "Poco bulto y mucho peso: es el material que más mueve la bonificación.",
  },
  {
    slug: "plastico",
    nombre: "Plástico",
    img: "/img/m-plastico.webp",
    detalle: "PET, HDPE, polipropileno y purgas limpias.",
    nota: "Entra limpio y sin mezclar resinas. La purga de máquina también cuenta.",
  },
  {
    slug: "papel",
    nombre: "Papel y archivo",
    img: "/img/m-papel.webp",
    detalle: "Archivo, bond, revolución y recorte de imprenta.",
    nota: "Si es documentación confidencial, se destruye antes de integrarse.",
  },
  {
    slug: "playo",
    nombre: "Playo y bolsa",
    img: "/img/m-playo.webp",
    detalle: "Emplaye de tarima, bolsa y película de embalaje.",
    nota: "Sale de cada tarima que recibes. Junto, seco y sin cinta.",
  },
  {
    slug: "tarimas",
    nombre: "Tarimas",
    img: "/img/m-tarimas.webp",
    detalle: "Madera de embalaje, huacales y tarima rota.",
    nota: "La tarima rota deja de ser un estorbo en el patio.",
  },
] as const;
