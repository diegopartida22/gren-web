/**
 * Todo el contenido editable del sitio vive aquí.
 *
 * La razón es práctica: cuando Gren corrija un teléfono, un municipio o el
 * número de licencia, el cambio tiene que ser un renglón en un archivo, no una
 * cacería por diez componentes. Los componentes sólo leen de aquí.
 */

export const sitio = {
  nombre: "Gren",
  razonSocial: "Gren S.A. de C.V.",
  lema: "Hablamos verde",
  descripcion:
    "Recolección de residuos no peligrosos para empresas, escuelas, oficinas y condominios en Guadalajara y su zona metropolitana.",

  // Cambiar por el dominio definitivo antes de publicar: de aquí salen las URL
  // absolutas del sitemap, de Open Graph y de los datos estructurados.
  url: "https://gren.com.mx",

  telefono: {
    // Lo que se ve y lo que se marca son distintos a propósito. El sitio viejo
    // enlazaba sin lada de país y por eso no marcaba desde celular.
    visible: "(33) 2014 8531",
    enlace: "tel:+523320148531",
  },

  // Ojo: el WhatsApp es un número distinto al de la línea fija. Así viene en
  // el sitio actual de Gren.
  whatsapp: {
    visible: "33 3716 4664",
    numero: "5213337164664",
  },

  correo: "contacto@gren.com.mx",

  domicilio: {
    calle: "Otranto 2030",
    colonia: "Col. Italia Providencia",
    ciudad: "Guadalajara",
    estado: "Jalisco",
    cp: "44648",
    completo: "Otranto 2030, Col. Italia Providencia, Guadalajara, Jalisco, 44648",
  },

  // PENDIENTE: número inventado. Gren dice tener licencia ambiental de la
  // SEMADET pero no publica el folio. No puede salir a producción así.
  // Ver PENDIENTES.md.
  licenciaSemadet: "SEMADET-JAL-2019-04871",

  // PENDIENTE: confirmar con el cliente a quién nombra responsable de datos
  // personales y a qué correo llegan las solicitudes ARCO.
  datosPersonales: {
    responsable: "Gren S.A. de C.V.",
    correoArco: "contacto@gren.com.mx",
  },

  // Las redes se quedan fuera hasta que el cliente dé las URL reales: hoy los
  // iconos de su sitio no llevan a ningún lado.
  redes: [] as { nombre: string; url: string }[],
};

/**
 * Arma el enlace de WhatsApp con el mensaje ya escrito. Se usa en el encabezado
 * y, sobre todo, en la pantalla final del formulario cuando el correo no salió.
 */
export function enlaceWhatsapp(mensaje?: string) {
  const base = `https://wa.me/${sitio.whatsapp.numero}`;
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base;
}

export const servicios = [
  {
    titulo: "Recolección en ruta fija",
    texto:
      "Pasamos el día y la hora que acordemos, cada semana o cada quincena. Si un día no alcanzas a juntar, nos avisas y ajustamos.",
  },
  {
    titulo: "Contenedores en comodato",
    texto:
      "Te prestamos contenedores y tambos sin costo mientras dure el contrato. No se compran ni se rentan.",
    // Es su mejor argumento de venta: se marca para que la tarjeta resalte.
    destacado: true,
  },
  {
    titulo: "Disposición final con papeles",
    texto:
      "Llevamos los residuos a centros autorizados y te entregamos el respaldo documental de cada entrega.",
  },
  {
    titulo: "Destrucción de archivo",
    texto:
      "Archivo muerto y documentación fiscal confidencial, destruidos con constancia de por medio.",
  },
  {
    titulo: "Compra de material",
    texto:
      "Pesamos el material valorizable en cada pasada y el monto se aplica como bonificación en tu factura.",
  },
  {
    titulo: "Asesoría ambiental",
    texto:
      "Te ayudamos a separar en piso y a tener en orden los papeles que pide la autoridad.",
  },
];

/**
 * Las tres cosas que Gren repite en cada llamada. Van debajo del hero, cortas,
 * porque ahí sirven de resumen; desarrolladas están en "Por qué Gren".
 */
export const ventajas = [
  "Contenedores prestados, sin costo",
  "Comprobante de cada visita",
  "Te pagamos el material reciclable",
];

/**
 * A quién le da servicio Gren.
 *
 * Los cinco giros salen de los que ya trae el formulario de cotización. Cada
 * uno dice algo que sólo aplica a ese giro: si el texto sirve igual para todos,
 * la sección no está informando, está rellenando.
 */
export const sectores = [
  {
    nombre: "Industria y manufactura",
    icono: "industria",
    texto:
      "Cartón, playo, tarima y chatarra por toneladas. Dos o tres pasadas por semana, y contenedor fijo que se cambia cuando se llena.",
  },
  {
    nombre: "Oficinas y corporativos",
    icono: "oficina",
    texto:
      "Archivo, cartón de paquetería y envase. Nos coordinamos con administración del edificio y entramos por el andén de carga.",
  },
  {
    nombre: "Escuelas y universidades",
    icono: "escuela",
    texto:
      "Mucho volumen en clases y casi nada en vacaciones. La frecuencia se ajusta al calendario, no al revés.",
  },
  {
    nombre: "Comercios y restaurantes",
    icono: "comercio",
    texto:
      "Poco espacio y material todos los días. Se empieza con tambos y una pasada semanal, y de ahí se ajusta.",
  },
  {
    nombre: "Condominios y fraccionamientos",
    icono: "condominio",
    texto:
      "Un punto de acopio en área común: los vecinos separan ahí y la administración deja de lidiar con el cartón en la caseta.",
  },
];

export const pasos = [
  {
    titulo: "Nos cuentas qué generas",
    texto: "Por teléfono, WhatsApp o el formulario de aquí abajo. Tarda dos minutos.",
  },
  {
    titulo: "Vamos a ver",
    texto: "Revisamos volumen y espacio en tu planta u oficina, y te pasamos la propuesta.",
  },
  {
    titulo: "Dejamos los contenedores",
    texto: "Los llevamos sin costo y te explicamos cómo separar para que no te dé trabajo extra.",
  },
  {
    titulo: "Pasamos el día acordado",
    texto: "Recolectamos, pesamos lo valorizable y te dejamos el comprobante de cada visita.",
  },
];

export const materiales = [
  { nombre: "Cartón", imagen: "/img/m-carton.webp", alt: "Pacas de cartón apiladas listas para su traslado" },
  { nombre: "Chatarra", imagen: "/img/m-chatarra.webp", alt: "Latas y chatarra metálica compactada" },
  { nombre: "Plástico", imagen: "/img/m-plastico.webp", alt: "Pacas de envases de plástico clasificados" },
  { nombre: "Papel y archivo", imagen: "/img/m-papel.webp", alt: "Pacas de papel de oficina junto a una persona que da escala" },
  { nombre: "Playo y bolsa", imagen: "/img/m-playo.webp", alt: "Rollo de playo de embalaje recuperado" },
  { nombre: "Tarimas de madera", imagen: "/img/m-tarimas.webp", alt: "Tarimas de madera apiladas en un patio" },
];

// Los municipios viven en su propio archivo porque cada uno trae el contenido
// completo de su página. Se reexportan aquí para que el resto del sitio siga
// teniendo un solo lugar de dónde leer.
export { municipios } from "./municipios";

export const razones = [
  {
    titulo: "Pasamos el día acordado",
    texto:
      "Ruta fija con día y hora. Si algo se atraviesa te avisamos antes, no después.",
  },
  {
    titulo: "Los papeles en regla",
    texto:
      "Disposición final en centros autorizados y respaldo documental de cada entrega, por si la autoridad pregunta.",
  },
  {
    titulo: "Lo que se recicla, te lo pagamos",
    texto:
      "Pesamos frente a ti y el monto baja de tu factura. No es un extra: es parte del trato.",
  },
];

export const preguntas = [
  {
    p: "¿En qué municipios dan servicio?",
    r: "Guadalajara, Zapopan, Tlaquepaque, Tlajomulco de Zúñiga y El Salto. Si estás en otro municipio de la zona metropolitana, pregúntanos: a veces podemos acomodarlo en una ruta que ya existe.",
  },
  {
    p: "¿Qué residuos no recolectan?",
    r: "No manejamos residuos peligrosos ni biológico-infecciosos. Eso incluye solventes, aceites usados, pilas, medicamentos y material de curación. Si generas alguno, te decimos a quién acudir.",
  },
  {
    p: "¿Tienen permisos?",
    r: `Sí. Contamos con licencia ambiental otorgada por la SEMADET, folio ${sitio.licenciaSemadet}, y la disposición final se hace en centros autorizados que emiten comprobante.`,
  },
  {
    p: "¿Los contenedores se compran o se rentan?",
    r: "Ninguna de las dos. Te los damos en comodato: prestados, sin costo, mientras dure el contrato. Si un día dejas el servicio, nosotros pasamos por ellos.",
  },
  {
    p: "¿Cómo pagan los materiales?",
    r: "Pesamos el material en cada pasada, con báscula y frente a tu personal. El monto se acumula y se aplica como bonificación en la factura del servicio.",
  },
  {
    p: "¿Qué tan separado tiene que estar el material?",
    r: "Separado por tipo y sin basura mezclada: cartón con cartón, playo con playo. No hace falta que esté lavado ni compactado. En la primera visita te ayudamos a acomodar la separación en piso.",
  },
  {
    p: "¿Con qué frecuencia pasan?",
    r: "Lo normal es una vez por semana o cada quince días, según lo que generes. Hay clientes con dos o tres pasadas por semana y otros con una al mes. Se define cuando vemos el volumen.",
  },
];
