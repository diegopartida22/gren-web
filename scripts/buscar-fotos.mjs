/**
 * Busca candidatas de foto en Pexels y las baja a un directorio de trabajo.
 *
 * Por qué así y no con `curl`: www.pexels.com está detrás de Cloudflare y
 * contesta 403 a cualquier cosa que no parezca navegador. Y aun con navegador,
 * lanza el reto de "Just a moment…" a partir de la segunda búsqueda seguida en
 * la misma sesión. Por eso cada búsqueda abre un contexto nuevo (cookies y
 * huella limpias) y espera entre una y otra. El CDN de imágenes
 * (images.pexels.com) no tiene ese filtro, así que la descarga sí es directa.
 *
 * La licencia de Pexels permite uso comercial y no exige crédito, que es justo
 * lo que no cumplían las fotos de Wikimedia con las que se maquetó la primera
 * versión. Aun así se guarda el catálogo con el enlace a cada foto.
 *
 *   node scripts/buscar-fotos.mjs <directorio-salida> [slug,slug,...]
 */
import { chromium } from "playwright";
import { writeFile, mkdir } from "node:fs/promises";

const SALIDA = process.argv[2] ?? "/tmp/fotos";
const SOLO = process.argv[3]?.split(",").filter(Boolean);
const POR_RANURA = 5;
const ESPERA = 24_000;

const ranuras = [
  { slug: "hero", q: "recycling facility worker bales" },
  { slug: "m-carton", q: "cardboard bales recycling" },
  { slug: "m-chatarra", q: "scrap metal yard" },
  { slug: "m-plastico", q: "plastic bottles recycling" },
  { slug: "m-papel", q: "stacked office paper documents" },
  { slug: "m-playo", q: "stretch wrap pallet warehouse" },
  { slug: "m-tarimas", q: "wooden pallets stacked" },
  { slug: "s-industria", q: "industrial factory floor machinery" },
  { slug: "s-comercio", q: "warehouse cardboard boxes storage" },
  { slug: "s-escuelas", q: "school building campus" },
  { slug: "s-empresas", q: "modern office building corporate" },
  { slug: "s-fraccionamiento", q: "residential neighborhood houses street" },
  { slug: "s-constructora", q: "construction site building" },
  { slug: "contenedor", q: "industrial waste container dumpster" },
  { slug: "tambo", q: "metal barrel drum industrial" },
];

const agentes = [
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15",
];

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

const navegador = await chromium.launch();
await mkdir(SALIDA, { recursive: true });
const catalogo = [];

const pendientes = ranuras.filter((r) => !SOLO || SOLO.includes(r.slug));

for (const [n, r] of pendientes.entries()) {
  let ids = [];

  for (let intento = 0; intento < 3 && ids.length === 0; intento++) {
    const ctx = await navegador.newContext({
      viewport: { width: 1440, height: 2200 },
      userAgent: agentes[(n + intento) % agentes.length],
      locale: "en-US",
    });
    const p = await ctx.newPage();
    try {
      await p.goto(`https://www.pexels.com/search/${encodeURIComponent(r.q)}/`, {
        waitUntil: "domcontentloaded",
        timeout: 45000,
      });
      await p.waitForTimeout(4500);
      await p.evaluate(() => window.scrollBy(0, 1800));
      await p.waitForTimeout(2500);
      ids = await p.evaluate(() =>
        Array.from(
          new Set(
            Array.from(document.querySelectorAll("img"))
              .map((i) => i.getAttribute("src") || "")
              .filter((s) => s.includes("images.pexels.com/photos/"))
              .map((s) => s.match(/\/photos\/(\d+)\//)?.[1])
              .filter(Boolean),
          ),
        ),
      );
    } catch {
      /* se reintenta con contexto nuevo */
    } finally {
      await ctx.close();
    }
    if (ids.length === 0) await dormir(ESPERA);
  }

  const elegidas = ids.slice(0, POR_RANURA);
  for (const [i, id] of elegidas.entries()) {
    const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`;
    const api = await navegador.newContext();
    try {
      const resp = await api.request.get(url, { timeout: 45000 });
      if (!resp.ok()) continue;
      const archivo = `${SALIDA}/${r.slug}-${i}.jpg`;
      await writeFile(archivo, await resp.body());
      catalogo.push({ ranura: r.slug, i, id, archivo, pagina: `https://www.pexels.com/photo/${id}/` });
    } finally {
      await api.close();
    }
  }

  console.log(`${r.slug}: ${elegidas.length}`);
  await writeFile(`${SALIDA}/catalogo.json`, JSON.stringify(catalogo, null, 2));
  if (n < pendientes.length - 1) await dormir(ESPERA);
}

await navegador.close();
console.log(`total ${catalogo.length}`);
