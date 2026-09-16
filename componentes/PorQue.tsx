import Image from "next/image";
import { razones } from "@/contenido/sitio";

export default function PorQue() {
  return (
    <section className="border-b border-borde">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-anim>
            <Image
              src="/img/m-papel.webp"
              alt="Trabajador junto a pacas de papel de oficina apiladas en la bodega"
              width={1400}
              height={1866}
              sizes="(min-width: 1024px) 540px, 100vw"
              className="aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[5/4]"
            />
          </div>

          <div data-anim data-anim-grupo>
            <h2 className="text-3xl font-semibold sm:text-4xl">Por qué Gren</h2>
            <dl className="mt-8 space-y-7">
              {razones.map((r) => (
                <div key={r.titulo}>
                  <dt className="text-lg font-semibold">{r.titulo}</dt>
                  <dd className="mt-1.5 text-[0.975rem] text-gris">{r.texto}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
