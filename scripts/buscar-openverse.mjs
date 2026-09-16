/**
 * Busca candidatas de foto en Openverse y las baja a un directorio de trabajo.
 *
 * Por qué Openverse y no un banco de stock: Pexels y Unsplash bloquean el
 * acceso automatizado (Cloudflare, 401 "not a bot") y, cuando contestan, su
 * catálogo para este tema son fotos de basurero a cielo abierto y de
 * contaminación —justo lo contrario de lo que este negocio quiere proyectar—.
 * Openverse agrega Flickr, y ahí sí hay fotografía industrial real: prensas de
 * cartón, patios de chatarra, andenes con tarima.
 *
 * El costo es la atribución: `license_type=commercial` deja pasar CC BY y
 * CC BY-SA, que obligan a dar crédito. Por eso el catálogo guarda autor,
 * licencia y enlace de cada foto: de ahí sale la página de créditos.
 *
 *   node scripts/buscar-openverse.mjs <directorio-salida> [slug,slug,...]
 */
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const SALIDA = process.argv[2] ?? "/tmp/openverse";
const SOLO = process.argv[3]?.split(",").filter(Boolean);
const POR_RANURA = 8;

// Varias consultas por ranura: una sola devuelve mucha foto del mismo autor
// (Flickr sube por álbumes) y acabas con ocho encuadres de la misma prensa.
const ranuras = [
  { slug: "hero", qs: ["cardboard baler warehouse", "recycling facility workers", "waste transfer station loading"] },
  { slug: "m-carton", qs: ["cardboard bales recycling", "corrugated cardboard stack warehouse"] },
  { slug: "m-chatarra", qs: ["scrap metal yard", "steel scrap recycling pile"] },
  { slug: "m-plastico", qs: ["plastic recycling bales", "hdpe plastic recycling sorting"] },
  { slug: "m-papel", qs: ["paper recycling bales", "office paper archive boxes"] },
  { slug: "m-playo", qs: ["stretch wrap pallet warehouse", "plastic film recycling bales"] },
  { slug: "m-tarimas", qs: ["wooden pallets stacked warehouse", "pallet yard"] },
  { slug: "s-industria", qs: ["factory production floor", "manufacturing plant interior"] },
  { slug: "s-comercio", qs: ["warehouse loading dock boxes", "distribution centre interior"] },
  { slug: "s-escuelas", qs: ["school building exterior", "university campus building"] },
  { slug: "s-empresas", qs: ["office building exterior modern", "corporate tower facade"] },
  { slug: "s-fraccionamiento", qs: ["suburban residential street houses", "gated community houses"] },
  { slug: "s-constructora", qs: ["construction site crane", "building construction workers"] },
  { slug: "contenedor", qs: ["industrial waste container skip", "roll off dumpster"] },
  { slug: "tambo", qs: ["steel drums industrial", "waste bins industrial facility"] },
];

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Flickr sirve el mismo archivo en varios tamaños con un sufijo. Openverse
 * indexa el de 1024 (`_b`), que se queda corto para un héroe a pantalla
 * completa, así que se intenta subir a 2048 (`_k`) y 1600 (`_h`) antes de
 * conformarse.
 */
async function bajarMejor(url, destino) {
  const candidatas = [];
  const m = url.match(/^(https:\/\/live\.staticflickr\.com\/.+?)_([a-z])\.jpg$/);
  if (m) candidatas.push(`${m[1]}_k.jpg`, `${m[1]}_h.jpg`);
  candidatas.push(url);

  for (const c of candidatas) {
    try {
      const r = await fetch(c, { headers: { "User-Agent": "gren-web/1.0" } });
      if (!r.ok) continue;
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 40_000) continue; // placeholder o miniatura
      await writeFile(destino, buf);
      return { url: c, bytes: buf.length };
    } catch {
      /* siguiente tamaño */
    }
  }
  return null;
}

await mkdir(SALIDA, { recursive: true });
const catalogo = [];
const pendientes = ranuras.filter((r) => !SOLO || SOLO.includes(r.slug));

for (const r of pendientes) {
  const vistos = new Set();
  const elegidas = [];

  for (const q of r.qs) {
    if (elegidas.length >= POR_RANURA) break;
    const api = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&license_type=commercial&page_size=20&mature=false`;
    let datos;
    try {
      const res = await fetch(api, { headers: { "User-Agent": "gren-web/1.0" } });
      if (!res.ok) {
        console.error(`${r.slug} "${q}": HTTP ${res.status}`);
        await dormir(3000);
        continue;
      }
      datos = await res.json();
    } catch (e) {
      console.error(`${r.slug} "${q}": ${e.message}`);
      continue;
    }

    for (const it of datos.results ?? []) {
      if (elegidas.length >= POR_RANURA) break;
      if (!it.url || vistos.has(it.id)) continue;
      // Horizontal y con resolución suficiente para recortar sin que se note.
      if ((it.width ?? 0) < 900) continue;
      vistos.add(it.id);
      elegidas.push({ ...it, consulta: q });
    }
    await dormir(1200);
  }

  let i = 0;
  for (const e of elegidas) {
    const destino = path.join(SALIDA, `${r.slug}-${i}.jpg`);
    const ok = await bajarMejor(e.url, destino);
    if (!ok) continue;
    catalogo.push({
      ranura: r.slug,
      i,
      archivo: destino,
      consulta: e.consulta,
      titulo: e.title,
      autor: e.creator,
      autorUrl: e.creator_url,
      licencia: e.license,
      version: e.license_version,
      licenciaUrl: e.license_url,
      pagina: e.foreign_landing_url,
      fuente: e.source,
      bytes: ok.bytes,
      url: ok.url,
    });
    i += 1;
  }
  console.log(`${r.slug}: ${i}`);
}

await writeFile(path.join(SALIDA, "catalogo.json"), JSON.stringify(catalogo, null, 2));
console.log(`\n${catalogo.length} fotos en ${SALIDA}`);
