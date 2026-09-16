import Image from "next/image";
import { materiales } from "@/contenido/sitio";

export default function Materiales() {
  return (
    <section id="materiales" className="border-b border-borde">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div data-anim className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            Materiales que te compramos
          </h2>
          <p className="mt-4 text-gris">
            Los pesamos en cada pasada, con báscula y frente a tu personal. El
            monto se acumula y se aplica como bonificación en tu factura.
          </p>
        </div>

        <ul
          data-anim="escala"
          data-anim-grupo
          className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3"
        >
          {materiales.map((m) => (
            <li key={m.nombre}>
              <figure className="group">
                {/* El marco recorta y la foto crece por dentro: así el zoom al
                    pasar el cursor no empuja nada de la cuadrícula. */}
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={m.imagen}
                    alt={m.alt}
                    width={1400}
                    height={1866}
                    sizes="(min-width: 1024px) 380px, 45vw"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <figcaption className="mt-3 font-medium">{m.nombre}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <p data-anim className="mt-8 text-[0.95rem] text-gris">
          ¿Generas algo que no está en la lista? Pregúntanos, puede que también lo
          compremos.
        </p>
      </div>
    </section>
  );
}
