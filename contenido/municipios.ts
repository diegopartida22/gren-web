/**
 * Contenido de las cinco páginas de municipio.
 *
 * Cada una tiene texto propio a propósito. Cinco páginas con el mismo párrafo y
 * el nombre cambiado es contenido duplicado: Google las agrupa y termina
 * mostrando sólo una, con lo que la razón de tenerlas separadas se pierde. Por
 * eso aquí cada municipio trae sus zonas, su entrada y su cierre.
 */

export type Municipio = {
  nombre: string;
  /** Cómo se nombra dentro de una frase: "en Tlajomulco", no "en Tlajomulco de Zúñiga". */
  corto: string;
  slug: string;
  /** Una línea para la tarjeta de la portada. */
  texto: string;
  titulo: string;
  descripcion: string;
  entrada: string;
  zonas: string[];
  /** Párrafo con lo que distingue la operación en ese municipio. */
  detalle: string;
  cierre: string;
};

export const municipios: Municipio[] = [
  {
    nombre: "Guadalajara",
    corto: "Guadalajara",
    slug: "recoleccion-de-residuos-en-guadalajara",
    texto: "Centro, Americana, Providencia y la zona industrial del sur de la ciudad.",
    titulo: "Recolección de residuos en Guadalajara",
    descripcion:
      "Recolección de residuos no peligrosos para empresas, oficinas, escuelas y condominios en Guadalajara. Contenedores en comodato y compra de material reciclable.",
    entrada:
      "Guadalajara es nuestra casa: las oficinas de Gren están en la colonia Italia Providencia, así que aquí la ruta es la más corta y la más fácil de ajustar. Recolectamos residuos no peligrosos en oficinas, comercios, escuelas, condominios y naves industriales de toda la ciudad.",
    zonas: [
      "Centro y Zona Centro histórica",
      "Americana, Lafayette y Providencia",
      "Chapalita y Arcos Vallarta",
      "Zona Industrial y Mercado de Abastos",
      "Oblatos, Huentitán y la zona oriente",
      "Tetlán y La Nueva Central Camionera",
    ],
    detalle:
      "En el centro y en las colonias con calles angostas la restricción real no es el volumen: es el espacio para el contenedor y el horario en que se puede maniobrar. En esos casos trabajamos con tambos en vez de contenedores grandes y acordamos la pasada temprano, antes de que la calle se llene.",
    cierre:
      "Si tu empresa está en Guadalajara y hoy pagas por que se lleven cartón o chatarra, pide la cotización: es probable que con la bonificación del material el servicio te salga en bastante menos.",
  },
  {
    nombre: "Zapopan",
    corto: "Zapopan",
    slug: "recoleccion-de-residuos-en-zapopan",
    texto: "Andares, Plaza del Sol, Belenes y los corporativos de la zona.",
    titulo: "Recolección de residuos en Zapopan",
    descripcion:
      "Recolección de residuos no peligrosos para corporativos, plazas, escuelas y condominios en Zapopan. Contenedores sin costo y respaldo documental de la disposición final.",
    entrada:
      "Zapopan concentra la mayor parte de los corporativos y los condominios verticales de la zona metropolitana, y eso cambia lo que se genera: mucho papel de oficina, mucho cartón de paquetería y poco residuo pesado. Damos servicio a torres de oficinas, plazas comerciales, escuelas y fraccionamientos.",
    zonas: [
      "Puerta de Hierro, Andares y Real Acueducto",
      "Plaza del Sol y Ciudad del Sol",
      "Parque Industrial Belenes",
      "Zapopan Centro y Tesistán",
      "Arboledas, Jardines del Sol y Las Fuentes",
      "Base Aérea y la zona norte",
    ],
    detalle:
      "En torres de oficinas y plazas casi nunca se puede entrar con un camión grande a cualquier hora: hay que coordinarse con administración, usar el andén de carga y respetar el horario que permite el condominio. Eso lo acordamos antes de arrancar, no el día de la primera pasada.",
    cierre:
      "Si administras un edificio o una plaza en Zapopan y te piden comprobantes de disposición final, nosotros los entregamos por cada entrega.",
  },
  {
    nombre: "Tlaquepaque",
    corto: "Tlaquepaque",
    slug: "recoleccion-de-residuos-en-tlaquepaque",
    texto: "El Álamo, Las Juntas, Toluquilla y el centro de San Pedro.",
    titulo: "Recolección de residuos en Tlaquepaque",
    descripcion:
      "Recolección de residuos no peligrosos para industria, talleres, restaurantes y escuelas en San Pedro Tlaquepaque. Contenedores en comodato y compra de cartón, chatarra y tarimas.",
    entrada:
      "Tlaquepaque mezcla dos mundos en pocos kilómetros: el corredor industrial de El Álamo y Las Juntas, con naves que generan tarima y cartón por toneladas, y el centro de San Pedro, con talleres de artesanía y restaurantes que generan volúmenes chicos pero constantes. Atendemos a los dos.",
    zonas: [
      "Parque Industrial El Álamo",
      "Las Juntas y Toluquilla",
      "San Pedro Tlaquepaque centro",
      "Santa María Tequepexpan",
      "López Cotilla y Loma Bonita",
      "Prolongación Colón y la zona de bodegas",
    ],
    detalle:
      "En la zona industrial lo que más sale son tarimas de madera y playo de embalaje, dos materiales que mucha gente termina pagando por tirar. Los dos se compran: si tu nave genera tarima en cantidad, conviene que lo revisemos antes de cotizar la frecuencia.",
    cierre:
      "Para restaurantes y talleres del centro solemos empezar con tambos y una pasada semanal, y de ahí se ajusta según lo que se junte.",
  },
  {
    nombre: "Tlajomulco de Zúñiga",
    corto: "Tlajomulco",
    slug: "recoleccion-de-residuos-en-tlajomulco",
    texto: "Bugambilias, Santa Fe, Chulavista y la carretera a Chapala.",
    titulo: "Recolección de residuos en Tlajomulco de Zúñiga",
    descripcion:
      "Recolección de residuos no peligrosos para condominios, fraccionamientos, escuelas y naves industriales en Tlajomulco de Zúñiga. Contenedores prestados sin costo.",
    entrada:
      "Tlajomulco es el municipio que más creció en la zona metropolitana, y buena parte de ese crecimiento son fraccionamientos y condominios con administración propia. Ahí el problema no suele ser la basura de la casa, que la recoge el municipio, sino el cartón, el escombro ligero y los residuos de las áreas comunes.",
    zonas: [
      "Bugambilias y Santa Anita",
      "Santa Fe y Chulavista",
      "Hacienda Santa Fe y Lomas del Sur",
      "Corredor de la carretera a Chapala",
      "Zona del aeropuerto",
      "Cajititlán y San Agustín",
    ],
    detalle:
      "Para condominios y fraccionamientos lo que funciona es un punto de acopio fijo dentro del desarrollo: dejamos los contenedores en un área común, los vecinos separan ahí y nosotros pasamos el día acordado. Con eso la administración deja de lidiar con el cartón acumulado en la caseta.",
    cierre:
      "Si eres administrador de un condominio en Tlajomulco, la cotización incluye los contenedores: no hay inversión inicial que presentarle a la asamblea.",
  },
  {
    nombre: "El Salto",
    corto: "El Salto",
    slug: "recoleccion-de-residuos-en-el-salto",
    texto: "El corredor industrial de El Salto, Las Pintas y La Cofradía.",
    titulo: "Recolección de residuos en El Salto",
    descripcion:
      "Recolección de residuos no peligrosos para la industria de El Salto, Jalisco. Ruta fija, contenedores en comodato y compra de cartón, chatarra, playo y tarimas.",
    entrada:
      "El Salto es el municipio más industrial de los cinco: el corredor que va de Las Pintas a La Cofradía concentra plantas de manufactura, logística y empaque. Ahí los volúmenes son altos y lo que importa es que la ruta no falle, porque una pasada perdida se traduce en material acumulado en el andén.",
    zonas: [
      "Parque Industrial El Salto",
      "Corredor industrial Las Pintas",
      "La Cofradía y Las Pintitas",
      "El Quince y San José El Verde",
      "Zona de bodegas sobre la carretera libre a Zapotlanejo",
      "El Salto centro",
    ],
    detalle:
      "Con volúmenes industriales la frecuencia suele ser de dos o tres pasadas por semana, y en algunos casos conviene dejar un contenedor grande fijo y cambiarlo cuando se llena. Es la modalidad que menos interrumpe la operación de la planta.",
    cierre:
      "Aquí insistimos en una cosa: no manejamos residuos peligrosos. Si tu planta genera solventes, aceites o material contaminado, eso lo tiene que llevar un prestador autorizado para residuos peligrosos, y con gusto te decimos qué separar para que no se mezcle.",
  },
];

export function municipioPorSlug(slug: string) {
  return municipios.find((m) => m.slug === slug);
}
