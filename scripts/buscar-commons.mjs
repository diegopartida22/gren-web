/**
 * Busca candidatas de foto en Wikimedia Commons y las baja a un directorio.
 *
 * Es la cuarta fuente que se prueba y la única que sirve. Pexels y Unsplash
 * bloquean el acceso automatizado, y cuando contestan su catálogo para este
 * tema son fotos de basurero a cielo abierto. Openverse indexa Flickr con muy
 * mala relevancia: "cardboard bales recycling" devuelve escombro de tsunami.
 *
 * Commons, en cambio, tiene fotografía industrial real, a resolución alta
 * (5000 px de lado no es raro) y, lo que más importa, buena parte viene de
 * dependencias de gobierno de Estados Unidos: dominio público, sin obligación
 * de crédito. Por eso las candidatas se ordenan poniendo el dominio público y
 * CC0 delante de las licencias que sí piden atribución.
 *
 * Además Commons tiene algo que ningún banco de stock tiene: Guadalajara. Para
 * las fotos de sector (escuelas, fraccionamientos, obra) se busca en español y
 * con el nombre de la ciudad, que es lo que hace que el sitio no se vea
 * comprado en un catálogo de Ohio.
 *
 *   node scripts/buscar-commons.mjs <directorio-salida> [slug,slug,...]
 */
import { writeFile, mkdir, unlink } from "node:fs/promises";
import sharp from "sharp";
import path from "node:path";

const SALIDA = process.argv[2] ?? "/tmp/commons";
const SOLO = process.argv[3]?.split(",").filter(Boolean);
const POR_RANURA = 10;
const ANCHO = 2400;
const UA = "gren-web/1.0 (sitio de Gren S.A. de C.V.; contacto@gren.com.mx)";

const ranuras = [
  { slug: "hero", qs: ["recycling center operations", "recycling sorting facility workers", "box baler warehouse"], color: true },
  { slug: "m-carton", qs: ["cardboard bales recycling", "box baler Walmart", "corrugated cardboard recycling"], color: true },
  { slug: "m-chatarra", qs: ["scrap metal yard recycling", "scrap metal recycling facility", "metal recycling baled"], color: true },
  { slug: "m-plastico", qs: ["plastic recycling sorting facility", "plastic bottles recycling bales", "PET bottles recycling"], color: true },
  { slug: "m-papel", qs: ["paper bales recycling", "waste paper recycling facility", "recycling sorting facility paper"], color: true },
  { slug: "m-playo", qs: ["stretch wrap pallet warehouse", "plastic film recycling", "shrink wrap pallets"], color: true },
  { slug: "m-tarimas", qs: ["wooden pallets stacked", "pallet stack warehouse", "europallet stack"], color: true },
  { slug: "s-industria", qs: ["modern factory assembly line workers", "fábrica interior máquinas", "industrial workshop metalworking workers"], color: true },
  { slug: "s-comercio", qs: ["warehouse loading dock", "distribution center interior", "warehouse interior boxes"], color: true },
  { slug: "s-escuelas", qs: ["escuela primaria México edificio", "campus universitario México", "universidad de Guadalajara campus"], color: true },
  { slug: "s-empresas", qs: ["edificio corporativo México oficinas", "office tower glass facade modern", "rascacielos Guadalajara"], color: true },
  { slug: "s-fraccionamiento", qs: ["fraccionamiento casas México", "casas residenciales Jalisco calle", "suburban houses Mexico street"], color: true },
  { slug: "s-constructora", qs: ["construction site building crane", "obra construcción México", "construction workers site"], color: true },
  { slug: "contenedor", qs: ["roll-off container waste", "waste container industrial", "skip container waste"], color: true },
  { slug: "tambo", qs: ["55 gallon steel drums", "oil drums stacked", "plastic drums barrels industrial"], color: true },
];

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

/** El campo `Artist` de Commons viene en HTML (con enlace al perfil). */
const limpiar = (html) =>
  (html ?? "")
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** Sin atribución obligatoria primero: es lo que se puede usar sin letra chica. */
const libre = (lic) => /^(public domain|cc0|pd)/i.test(lic);

async function buscar(q) {
  const p = new URLSearchParams({
    action: "query",
    format: "json",
    origin: "*",
    generator: "search",
    gsrsearch: `filetype:bitmap ${q}`,
    gsrnamespace: "6",
    gsrlimit: "24",
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: String(ANCHO),
  });
  const r = await fetch(`https://commons.wikimedia.org/w/api.php?${p}`, {
    headers: { "User-Agent": UA },
  });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const d = await r.json();
  return Object.values(d.query?.pages ?? {});
}

/** Media de |a| y |b| en Lab: por debajo de ~4 la foto es monocroma. */
async function grisaceo(archivo) {
  try {
    const { channels } = await sharp(archivo).toColorspace("lab").stats();
    const [, a, b] = channels;
    return Math.abs(a.mean - 128) + Math.abs(b.mean - 128) < 4 && a.stdev + b.stdev < 12;
  } catch {
    return false;
  }
}

await mkdir(SALIDA, { recursive: true });
const catalogo = [];
const pendientes = ranuras.filter((r) => !SOLO || SOLO.includes(r.slug));

for (const r of pendientes) {
  const vistas = new Map();

  for (const q of r.qs) {
    let paginas;
    try {
      paginas = await buscar(q);
    } catch (e) {
      console.error(`${r.slug} "${q}": ${e.message}`);
      await dormir(1500);
      continue;
    }

    for (const pg of paginas) {
      const ii = pg.imageinfo?.[0];
      if (!ii || vistas.has(pg.title)) continue;
      // Horizontal y con material de sobra para recortar.
      if (ii.width < 1800 || ii.width / ii.height < 1.15) continue;
      const meta = ii.extmetadata ?? {};
      const lic = limpiar(meta.LicenseShortName?.value) || "?";
      vistas.set(pg.title, {
        titulo: pg.title.replace(/^File:/, "").replace(/\.\w+$/, ""),
        autor: limpiar(meta.Artist?.value),
        licencia: lic,
        licenciaUrl: limpiar(meta.LicenseUrl?.value),
        pagina: ii.descriptionurl,
        url: ii.thumburl ?? ii.url,
        w: ii.width,
        h: ii.height,
        consulta: q,
        libre: libre(lic),
      });
    }
    await dormir(900);
  }

  const orden = [...vistas.values()]
    .sort((a, b) => Number(b.libre) - Number(a.libre) || b.w - a.w)
    .slice(0, POR_RANURA);

  let i = 0;
  for (const c of orden) {
    const destino = path.join(SALIDA, `${r.slug}-${i}.jpg`);
    try {
      const res = await fetch(c.url, { headers: { "User-Agent": UA } });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 60_000) continue;
      await writeFile(destino, buf);

      // Poner el dominio público primero tiene un efecto secundario feo:
      // sube el archivo histórico, que es blanco y negro. Para las ranuras
      // que tienen que verse contemporáneas se mide la saturación real del
      // archivo y se descarta lo que sea prácticamente gris.
      if (r.color && (await grisaceo(destino))) {
        await unlink(destino);
        continue;
      }

      catalogo.push({ ranura: r.slug, i, archivo: destino, bytes: buf.length, ...c });
      i += 1;
    } catch {
      /* siguiente candidata */
    }
    await dormir(350);
  }
  console.log(`${r.slug}: ${i} (${orden.filter((c) => c.libre).length} sin atribución obligatoria)`);
}

await writeFile(path.join(SALIDA, "catalogo.json"), JSON.stringify(catalogo, null, 2));
console.log(`\n${catalogo.length} fotos en ${SALIDA}`);
