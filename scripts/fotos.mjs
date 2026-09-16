/**
 * Procesa las fotos elegidas y las deja en `public/img` con un tratamiento
 * común.
 *
 * Todas salen de Wikimedia Commons y todas son de dominio público o CC0, así
 * que el sitio no queda obligado a dar crédito (el origen se documenta en el
 * README de todos modos). Ver `scripts/buscar-commons.mjs` para por qué esa
 * fuente y no un banco de stock.
 *
 * Dos decisiones de recorte que importan:
 *
 * - Los materiales se exportan verticales (3:4). Se usan en dos lugares con
 *   forma vertical: la pila del héroe (4:5) y los paneles del riel (84vh de
 *   alto). Si se exportaran horizontales, `object-cover` recortaría a ciegas.
 * - El punto de interés (`foco`) se da a mano por foto. Un recorte centrado
 *   automático parte por la mitad a la persona que da escala en las pacas de
 *   papel, que es justo lo que hace que la foto funcione.
 *
 *   node scripts/fotos.mjs <directorio-de-candidatas>
 */
import sharp from "sharp";
import { stat } from "node:fs/promises";
import path from "node:path";

const ORIGEN = process.argv[2];
if (!ORIGEN) {
  console.error("uso: node scripts/fotos.mjs <directorio-de-candidatas>");
  process.exit(1);
}
const DESTINO = "public/img";

const trabajos = [
  { de: "m-carton-1", a: "hero", w: 2400, h: 1500, foco: 0.5 },
  { de: "m-carton-0", a: "m-carton", w: 1400, h: 1866, foco: 0.5 },
  { de: "m-chatarra-1", a: "m-chatarra", w: 1400, h: 1866, foco: 0.5 },
  { de: "m-plastico-6", a: "m-plastico", w: 1400, h: 1866, foco: 0.52 },
  // La persona que da escala está a la izquierda del encuadre original.
  { de: "m-papel-4", a: "m-papel", w: 1400, h: 1866, foco: 0.34 },
  { de: "m-playo-0", a: "m-playo", w: 1400, h: 1866, foco: 0.5 },
  { de: "m-tarimas-6", a: "m-tarimas", w: 1400, h: 1866, foco: 0.5 },
  { de: "contenedor-8", a: "contenedor", w: 1600, h: 1200, foco: 0.55 },
];

for (const t of trabajos) {
  const entrada = path.join(ORIGEN, `${t.de}.jpg`);
  const img = sharp(entrada);
  const meta = await img.metadata();

  // Recorte manual al aspecto pedido, anclado en el punto de interés.
  const objetivo = t.w / t.h;
  let cw = meta.width;
  let ch = Math.round(meta.width / objetivo);
  if (ch > meta.height) {
    ch = meta.height;
    cw = Math.round(meta.height * objetivo);
  }
  const left = Math.max(0, Math.min(meta.width - cw, Math.round(meta.width * t.foco - cw / 2)));
  const top = Math.max(0, Math.min(meta.height - ch, Math.round(meta.height * 0.5 - ch / 2)));

  const salida = path.join(DESTINO, `${t.a}.webp`);
  await img
    .extract({ left, top, width: cw, height: ch })
    .resize(t.w, t.h, { fit: "cover" })
    // Tratamiento común y deliberadamente discreto: un punto de contraste y de
    // saturación para que las ocho se vean de la misma serie, no un filtro.
    .modulate({ saturation: 1.07 })
    .linear(1.05, -7)
    .sharpen({ sigma: 0.7 })
    .webp({ quality: 76, effort: 6 })
    .toFile(salida);

  const { size } = await stat(salida);
  console.log(`${t.a}.webp  ${t.w}x${t.h}  ${Math.round(size / 1024)} KB  ← ${t.de} (${meta.width}x${meta.height})`);
}
