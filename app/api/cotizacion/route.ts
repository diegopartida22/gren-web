import { NextResponse } from "next/server";
import { sitio, enlaceWhatsapp } from "@/contenido/sitio";
import { normalizar, resumen, validarTodo } from "@/lib/cotizacion";

/**
 * Recibe el formulario de cotización.
 *
 * Tres cosas que no son obvias leyendo el código:
 *
 * 1. Se vuelve a validar todo con las mismas funciones que usa el navegador.
 *    Lo que valida el cliente es cortesía; esto es lo que de verdad cuenta,
 *    porque cualquiera puede mandar un POST a mano.
 * 2. Si falta `RESEND_API_KEY` la ruta **no falla**: responde 200 con
 *    `correoEnviado: false` y la pantalla de éxito ofrece WhatsApp con el
 *    resumen precargado. Un prospecto nunca ve un error por un problema de
 *    configuración nuestro.
 * 3. Lo mismo si Resend contesta mal. Perder el correo es malo; perder al
 *    cliente es peor.
 */

// La ruta escribe en un Map en memoria, así que no puede prerenderizarse.
export const dynamic = "force-dynamic";

const LIMITE_POR_VENTANA = 5;
const VENTANA_MS = 60 * 60 * 1000;

/**
 * Límite de envíos por IP.
 *
 * Vive en memoria del proceso: alcanza para frenar el llenado repetido de un
 * robot, pero se reinicia en cada despliegue y no se comparte entre instancias.
 * Si algún día el sitio recibe spam en serio, esto se cambia por Upstash o
 * similar; para el volumen de Gren sería sobreingeniería hoy.
 */
const envios = new Map<string, number[]>();

function excedeLimite(ip: string) {
  const ahora = Date.now();
  const previos = (envios.get(ip) ?? []).filter((t) => ahora - t < VENTANA_MS);

  if (previos.length >= LIMITE_POR_VENTANA) {
    envios.set(ip, previos);
    return true;
  }

  previos.push(ahora);
  envios.set(ip, previos);

  // Limpieza barata para que el Map no crezca sin fin en un proceso longevo.
  if (envios.size > 5000) {
    for (const [clave, marcas] of envios) {
      if (marcas.every((t) => ahora - t >= VENTANA_MS)) envios.delete(clave);
    }
  }

  return false;
}

function ipDe(request: Request) {
  const reenviada = request.headers.get("x-forwarded-for");
  if (reenviada) return reenviada.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "desconocida";
}

function escapar(texto: string) {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

async function mandarCorreo(texto: string, empresa: string) {
  const llave = process.env.RESEND_API_KEY;
  if (!llave) return false;

  const remitente = process.env.CORREO_REMITENTE ?? `Gren <cotizaciones@gren.com.mx>`;
  const destino = process.env.CORREO_DESTINO ?? sitio.correo;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${llave}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: remitente,
        to: [destino],
        subject: `Cotización nueva — ${empresa}`,
        text: texto,
        html: `<pre style="font:15px/1.6 ui-sans-serif,system-ui,sans-serif">${escapar(texto)}</pre>`,
      }),
    });

    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let bruto: unknown;

  try {
    bruto = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, mensaje: "No entendimos la solicitud." },
      { status: 400 }
    );
  }

  const datos = normalizar(bruto);

  // Campo trampa lleno: es un robot. Se responde 200 a propósito, para que no
  // aprenda qué lo delató, pero no se manda nada.
  if (datos.apellido) {
    return NextResponse.json({ ok: true, correoEnviado: true });
  }

  const errores = validarTodo(datos);
  if (Object.keys(errores).length > 0) {
    return NextResponse.json(
      { ok: false, mensaje: "Revisa los datos, algo quedó incompleto.", errores },
      { status: 422 }
    );
  }

  if (excedeLimite(ipDe(request))) {
    return NextResponse.json(
      {
        ok: false,
        mensaje: "Ya recibimos varias solicitudes desde aquí. Márcanos y te atendemos de inmediato.",
      },
      { status: 429 }
    );
  }

  const texto = resumen(datos);
  const correoEnviado = await mandarCorreo(texto, datos.empresa);

  if (!correoEnviado) {
    // Queda en el registro del servidor para que no se pierda el prospecto
    // aunque el correo no haya salido.
    console.warn("[cotizacion] no se envió el correo. Solicitud recibida:\n" + texto);
  }

  return NextResponse.json({
    ok: true,
    correoEnviado,
    whatsapp: correoEnviado ? null : enlaceWhatsapp(texto),
  });
}
