import Image from "next/image";
import { sitio, municipios, ventajas } from "@/contenido/sitio";
import Boton from "./Boton";

export default function Hero() {
  return (
    <section className="border-b border-borde">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-24">
        {/*
          El texto va sobre fondo blanco y la foto al lado, no debajo del
          titular. Encimar texto sobre foto obliga a oscurecer la imagen para
          que se lea, y ahí se pierde tanto la foto como el contraste.

          `data-entrada` escalona a los hijos al cargar, sin esperar scroll:
          esto ya está en pantalla cuando la página abre.
        */}
        <div data-entrada>
          <p className="flex items-center gap-2 text-[0.95rem] font-medium text-verde">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-verde-marca"
            />
            Guadalajara y zona metropolitana
          </p>

          <h1 className="mt-4 text-[2.35rem] leading-[1.08] font-semibold sm:text-5xl lg:text-[3.4rem]">
            Pasamos por los residuos de tu empresa el día que acordamos.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-gris">
            Recolección de residuos no peligrosos para empresas, escuelas,
            oficinas y condominios. Te prestamos los contenedores sin costo y te
            pagamos el material que se puede reciclar.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Boton href="#cotizar" flecha>
              Cotizar mi recolección
            </Boton>
            <Boton href={sitio.telefono.enlace} variante="secundario">
              Llamar {sitio.telefono.visible}
            </Boton>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
            {ventajas.map((v) => (
              <li key={v} className="flex items-center gap-2 text-[0.925rem] text-gris">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0 text-verde"
                >
                  <path
                    d="M3.5 9.5l3.5 3.5 7.5-8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {v}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[0.9rem] text-gris/80">
            {municipios.map((m) => m.corto).join(" · ")}
          </p>
        </div>

        {/* El marco recorta y la capa de adentro se mueve: así el parallax no
            deja franjas vacías arriba o abajo de la foto. */}
        <div className="relative overflow-hidden rounded-2xl">
          <div
            data-parallax="0.05"
            className="relative aspect-[4/3] w-full lg:aspect-[4/5]"
          >
            <Image
              src="/img/hero.webp"
              alt="Montacargas acomodando pacas de cartón en la bodega de Gren"
              fill
              priority
              // Se carga sin diferir porque es lo primero que se ve; los tamaños
              // evitan que el navegador baje 2400 px para una columna de 600.
              sizes="(min-width: 1024px) 560px, 100vw"
              className="scale-[1.06] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
