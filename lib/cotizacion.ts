/**
 * Forma, opciones y validación de la solicitud de cotización.
 *
 * Este archivo lo importan el formulario y la ruta de API a propósito: si la
 * validación viviera dos veces, tarde o temprano una de las dos se quedaría
 * atrás. El navegador valida para ser amable; el servidor valida porque no se
 * puede confiar en nada de lo que llega por la red.
 */

export const NECESIDADES = [
  "Recolección periódica",
  "Vender material reciclable",
  "Destrucción de archivo",
  "Contenedores o tambos",
  "Asesoría ambiental",
] as const;

export const GIROS = [
  "Industria o manufactura",
  "Oficinas",
  "Comercio o restaurante",
  "Escuela o universidad",
  "Condominio o fraccionamiento",
  "Otro",
] as const;

export const MUNICIPIOS_FORM = [
  "Guadalajara",
  "Zapopan",
  "Tlaquepaque",
  "Tlajomulco de Zúñiga",
  "El Salto",
  "Otro municipio",
] as const;

export const FRECUENCIAS = [
  "Varias veces por semana",
  "Una vez por semana",
  "Cada quince días",
  "Una vez al mes",
  "Todavía no sé",
] as const;

export const MATERIALES_FORM = [
  "Cartón",
  "Chatarra",
  "Plástico",
  "Papel y archivo",
  "Playo y bolsa",
  "Tarimas de madera",
  "Otro",
] as const;

export type Cotizacion = {
  necesidades: string[];
  giro: string;
  municipio: string;
  frecuencia: string;
  materiales: string[];
  empresa: string;
  nombre: string;
  telefono: string;
  correo: string;
  comentario: string;
  privacidad: boolean;
  /** Campo trampa: sólo un robot lo llena. Va oculto en el formulario. */
  apellido: string;
};

export const COTIZACION_VACIA: Cotizacion = {
  necesidades: [],
  giro: "",
  municipio: "",
  frecuencia: "",
  materiales: [],
  empresa: "",
  nombre: "",
  telefono: "",
  correo: "",
  comentario: "",
  privacidad: false,
  apellido: "",
};

export type Errores = Partial<Record<keyof Cotizacion, string>>;

/** Deja sólo dígitos: la gente escribe 33-1234-5678, (33) 1234 5678, +52... */
export function soloDigitos(valor: string) {
  return valor.replace(/\D/g, "");
}

function esCorreoValido(correo: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo);
}

/**
 * Valida un paso concreto (0 a 3). El servidor los valida todos llamando a
 * `validarTodo`.
 */
export function validarPaso(paso: number, datos: Cotizacion): Errores {
  const e: Errores = {};

  if (paso === 0 && datos.necesidades.length === 0) {
    e.necesidades = "Elige al menos una opción.";
  }

  if (paso === 1) {
    if (!datos.giro) e.giro = "Dinos a qué se dedica el negocio.";
    if (!datos.municipio) e.municipio = "Elige el municipio.";
  }

  if (paso === 2 && !datos.frecuencia) {
    e.frecuencia = "Elige una frecuencia, aunque sea aproximada.";
  }

  if (paso === 3) {
    if (!datos.empresa.trim()) e.empresa = "Falta el nombre de la empresa.";
    if (!datos.nombre.trim()) e.nombre = "Falta tu nombre.";

    const tel = soloDigitos(datos.telefono);
    if (!tel) e.telefono = "Falta el teléfono.";
    else if (tel.length < 10) e.telefono = "El teléfono debe tener 10 dígitos.";
    else if (tel.length > 13) e.telefono = "Ese teléfono tiene dígitos de más.";

    // El correo es opcional, pero si lo escriben mal no sirve de nada.
    if (datos.correo.trim() && !esCorreoValido(datos.correo.trim())) {
      e.correo = "Revisa el correo, parece incompleto.";
    }

    if (!datos.privacidad) {
      e.privacidad = "Necesitamos tu aceptación para poder contactarte.";
    }
  }

  return e;
}

export function validarTodo(datos: Cotizacion): Errores {
  return [0, 1, 2, 3].reduce<Errores>(
    (acc, paso) => ({ ...acc, ...validarPaso(paso, datos) }),
    {}
  );
}

/**
 * Normaliza lo que llega al servidor antes de validarlo: recorta cadenas,
 * descarta opciones que no están en las listas y limita los textos libres.
 * Un cliente puede mandar cualquier cosa; lo que se acepta se decide aquí.
 */
export function normalizar(bruto: unknown): Cotizacion {
  const d = (bruto ?? {}) as Record<string, unknown>;

  const texto = (v: unknown, max: number) =>
    typeof v === "string" ? v.trim().slice(0, max) : "";

  const deLista = (v: unknown, lista: readonly string[]) =>
    typeof v === "string" && lista.includes(v) ? v : "";

  const listaDe = (v: unknown, lista: readonly string[]) =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && lista.includes(x)) : [];

  return {
    necesidades: listaDe(d.necesidades, NECESIDADES),
    giro: deLista(d.giro, GIROS),
    municipio: deLista(d.municipio, MUNICIPIOS_FORM),
    frecuencia: deLista(d.frecuencia, FRECUENCIAS),
    materiales: listaDe(d.materiales, MATERIALES_FORM),
    empresa: texto(d.empresa, 120),
    nombre: texto(d.nombre, 120),
    telefono: texto(d.telefono, 30),
    correo: texto(d.correo, 160),
    comentario: texto(d.comentario, 1500),
    privacidad: d.privacidad === true,
    apellido: texto(d.apellido, 120),
  };
}

/**
 * Resumen en texto plano de la solicitud. Se usa en el correo y, cuando no hay
 * llave de Resend, como mensaje precargado de WhatsApp: en los dos casos tiene
 * que leerse sin formato.
 */
export function resumen(d: Cotizacion) {
  const lineas = [
    `Solicitud de cotización — ${d.empresa}`,
    "",
    `Contacto: ${d.nombre}`,
    `Teléfono: ${d.telefono}`,
    d.correo ? `Correo: ${d.correo}` : null,
    "",
    `Necesita: ${d.necesidades.join(", ") || "—"}`,
    `Giro: ${d.giro}`,
    `Municipio: ${d.municipio}`,
    `Frecuencia: ${d.frecuencia}`,
    `Materiales: ${d.materiales.join(", ") || "—"}`,
    d.comentario ? "" : null,
    d.comentario ? `Comentario: ${d.comentario}` : null,
  ];

  return lineas.filter((l) => l !== null).join("\n");
}
