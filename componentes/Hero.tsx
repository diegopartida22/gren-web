import Image from "next/image";
import Link from "next/link";
import { sitio, municipios } from "@/contenido/sitio";

export default function Hero() {
  return (
    <section className="border-b border-borde">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        {/*
          El texto va sobre fondo blanco y la foto al lado, no debajo del
          titular. Encimar texto sobre foto obliga a oscurecer la imagen para
          que se lea, y ahí se pierde tanto la foto como el contraste.
        */}
        <div data-anim data-anim-grupo>
          <h1 className="text-[2.35rem] leading-[1.08] font-semibold sm:text-5xl lg:text-[3.4rem]">
            Pasamos por los residuos de tu empresa el día que acordamos.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-gris">
            Recolección de residuos no peligrosos en Guadalajara y su zona
            metropolitana. Te prestamos los contenedores sin costo y te pagamos el
            material que se puede reciclar.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#cotizar"
              className="rounded-xl bg-verde px-6 py-3.5 text-center font-semibold text-white transition-colors duration-200 hover:bg-verde-oscuro"
            >
              Cotizar mi recolección
            </Link>
            <a
              href={sitio.telefono.enlace}
              className="rounded-xl border border-borde bg-white px-6 py-3.5 text-center font-semibold text-tinta transition-colors duration-200 hover:border-tinta"
            >
              Llamar {sitio.telefono.visible}
            </a>
          </div>

          <p className="mt-7 text-[0.95rem] text-gris">
            {municipios.map((m) => m.corto).join(" · ")}
          </p>
        </div>

        <div data-anim className="relative">
          <Image
            src="/img/hero.webp"
            alt="Montacargas acomodando pacas de cartón en la bodega de Gren"
            width={2400}
            height={1500}
            priority
            // Se carga sin diferir porque es lo primero que se ve; los tamaños
            // evitan que el navegador baje 2400 px para una columna de 600.
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/3] w-full rounded-2xl object-cover lg:aspect-[4/5]"
          />
        </div>
      </div>
    </section>
  );
}
