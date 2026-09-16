// Genera la textura que va recortada dentro del titular de la portada "Prensa".
// El recorte necesita mucho más contraste y saturación que una foto normal:
// dentro de una letra sólo se ven unos pocos píxeles y una imagen "correcta"
// se lee como gris sucio.
import sharp from "sharp";

const origen = "public/img/hero.webp";
const destino = "public/img/texto-paca.webp";

const { width = 0, height = 0 } = await sharp(origen).metadata();

await sharp(origen)
  .extract({
    left: Math.round(width * 0.16),
    top: Math.round(height * 0.28),
    width: Math.round(width * 0.66),
    height: Math.round(height * 0.44),
  })
  .resize(1800)
  .modulate({ brightness: 1.5, saturation: 2.1 })
  .linear(1.4, -18)
  .sharpen()
  .webp({ quality: 88 })
  .toFile(destino);

const salida = await sharp(destino).metadata();
console.log(`${destino} — ${salida.width}×${salida.height}`);
