// Hoja de contacto: junta los candidatos de varios slots en una sola imagen
// para poder compararlos de un vistazo en vez de abrir 76 archivos.
import sharp from "sharp";
import { readdirSync } from "node:fs";
import path from "node:path";

const dir = process.argv[2];
const slots = process.argv[3].split(",");
const salida = process.argv[4];

const CELDA = 320;
const ALTO = 240;
const ETIQ = 26;

const filas = [];
for (const s of slots) {
  const archivos = readdirSync(dir).filter((f) => f.startsWith(s + "-") && f.endsWith(".jpg")).sort();
  filas.push([s, archivos]);
}

const cols = Math.max(...filas.map(([, a]) => a.length));
const W = cols * CELDA;
const H = filas.length * (ALTO + ETIQ);

const capas = [];
for (const [i, [slot, archivos]] of filas.entries()) {
  for (const [j, f] of archivos.entries()) {
    const buf = await sharp(path.join(dir, f))
      .resize(CELDA - 4, ALTO - 4, { fit: "cover" })
      .toBuffer();
    capas.push({ input: buf, left: j * CELDA + 2, top: i * (ALTO + ETIQ) + ETIQ });
  }
  capas.push({
    input: Buffer.from(
      `<svg width="${W}" height="${ETIQ}"><rect width="${W}" height="${ETIQ}" fill="#16150f"/><text x="6" y="18" font-family="monospace" font-size="15" fill="#11bc00">${slot}   ${archivos.map((_, j) => `${j}`).join("                                                        ")}</text></svg>`,
    ),
    left: 0,
    top: i * (ALTO + ETIQ),
  });
}

await sharp({ create: { width: W, height: H, channels: 3, background: "#24221a" } })
  .composite(capas)
  .png()
  .toFile(salida);
console.log(salida, W, H);
