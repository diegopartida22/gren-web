import Image from "next/image";
import { razones } from "@/contenido/sitio";

export default function PorQue() {
  return (
    <section className="border-b border-borde">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-anim className="relative overflow-hidden rounded-2xl">
            <div
              data-parallax="0.05"
              className="relative aspect-[4/3] w-full lg:aspect-[5/4]"
            >
              <Image
                src="/img/m-papel.webp"
                alt="Trabajador junto a pacas de papel de oficina apiladas en la bodega"
                fill
                sizes="(min-width: 1024px) 540px, 100vw"
                className="scale-[1.08] object-cover"
              />
            </div>
          </div>

          <div data-anim data-anim-grupo>
            <h2 className="text-3xl font-semibold sm:text-4xl">Por qué Gren</h2>
            <dl className="mt-8 space-y-7">
              {razones.map((r, i) => (
                <div key={r.titulo} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-verde-tenue text-[0.8rem] font-semibold text-verde"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <dt className="text-lg font-semibold">{r.titulo}</dt>
                    <dd className="mt-1.5 text-[0.975rem] text-gris">{r.texto}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
