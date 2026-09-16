import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { municipios, municipioPorSlug } from "@/contenido/municipios";
import { materiales, servicios, sitio, enlaceWhatsapp } from "@/contenido/sitio";
import Boton from "@/componentes/Boton";

// Sólo existen las cinco páginas de `municipios`. Sin esto, cualquier
// dirección inventada entraría a esta plantilla y Google acabaría indexando
// páginas de municipios donde Gren no da servicio.
export const dynamicParams = false;

export function generateStaticParams() {
  return municipios.map((m) => ({ municipio: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ municipio: string }>;
}): Promise<Metadata> {
  const { municipio } = await params;
  const m = municipioPorSlug(municipio);
  if (!m) return {};

  return {
    title: m.titulo,
    description: m.descripcion,
    alternates: { canonical: `/${m.slug}` },
    openGraph: {
      title: `${m.titulo} | Gren`,
      description: m.descripcion,
      url: `/${m.slug}`,
    },
  };
}

export default async function PaginaMunicipio({
  params,
}: {
  params: Promise<{ municipio: string }>;
}) {
  const { municipio } = await params;
  const m = municipioPorSlug(municipio);
  if (!m) notFound();

  const otros = municipios.filter((x) => x.slug !== m.slug);

  const datos = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: m.titulo,
    description: m.descripcion,
    serviceType: "Recolección de residuos no peligrosos",
    provider: {
      "@type": "LocalBusiness",
      name: sitio.nombre,
      legalName: sitio.razonSocial,
      telephone: "+523320148531",
      email: sitio.correo,
      address: {
        "@type": "PostalAddress",
        streetAddress: sitio.domicilio.calle,
        addressLocality: sitio.domicilio.ciudad,
        addressRegion: sitio.domicilio.estado,
        postalCode: sitio.domicilio.cp,
        addressCountry: "MX",
      },
    },
    areaServed: { "@type": "City", name: m.nombre, address: { "@type": "PostalAddress", addressRegion: "Jalisco", addressCountry: "MX" } },
    url: `${sitio.url}/${m.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datos) }}
      />

      <section className="border-b border-borde">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div data-entrada>
            <nav aria-label="Ruta de navegación" className="text-[0.9rem] text-gris">
              <Link href="/" className="transition-colors duration-200 hover:text-verde">
                Inicio
              </Link>
              <span aria-hidden="true"> / </span>
              <span>{m.nombre}</span>
            </nav>

            <h1 className="mt-4 text-[2.1rem] leading-[1.1] font-semibold sm:text-[2.75rem] lg:text-5xl">
              {m.titulo}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-gris">{m.entrada}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Boton href="/#cotizar" flecha>
                Cotizar en {m.corto}
              </Boton>
              <Boton href={sitio.telefono.enlace} variante="secundario">
                Llamar {sitio.telefono.visible}
              </Boton>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl">
            <div data-parallax="0.05" className="relative aspect-[4/3] w-full">
              <Image
                src="/img/hero.webp"
                alt={`Operación de recolección y acopio de materiales de Gren, que da servicio en ${m.nombre}`}
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="scale-[1.06] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-borde bg-hueso">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div data-anim data-anim-grupo>
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Zonas de {m.corto} donde pasamos
              </h2>
              <ul className="mt-6 space-y-2.5 text-gris">
                {m.zonas.map((z) => (
                  <li key={z} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-verde-marca" />
                    {z}
                  </li>
                ))}
              </ul>
            </div>

            <div data-anim data-anim-grupo>
              <h2 className="text-2xl font-semibold sm:text-3xl">
                Cómo trabajamos aquí
              </h2>
              <p className="mt-6 text-gris">{m.detalle}</p>
              <p className="mt-4 text-gris">{m.cierre}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-borde">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <h2 data-anim className="text-2xl font-semibold sm:text-3xl">
            El servicio en {m.corto}
          </h2>

          <div
            data-anim
            data-anim-grupo
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {servicios.map((s) => (
              <article
                key={s.titulo}
                className={[
                  "rounded-2xl border p-6 transition-[border-color,box-shadow,transform] duration-200 ease-out",
                  "hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-24px_rgba(21,25,27,0.7)]",
                  "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                  s.destacado
                    ? "border-verde/25 bg-verde-tenue hover:border-verde/50"
                    : "border-borde bg-white hover:border-verde/40",
                ].join(" ")}
              >
                <h3 className="text-lg font-semibold">{s.titulo}</h3>
                <p className="mt-2 text-[0.975rem] text-gris">{s.texto}</p>
              </article>
            ))}
          </div>

          <h2 data-anim className="mt-14 text-2xl font-semibold sm:text-3xl">
            Materiales que te compramos en {m.corto}
          </h2>
          <p data-anim className="mt-3 max-w-2xl text-gris">
            Se pesan en cada pasada y el monto se aplica como bonificación en tu
            factura.
          </p>

          <ul
            data-anim
            data-anim-grupo
            className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
          >
            {materiales.map((mat) => (
              <li key={mat.nombre}>
                <figure className="group">
                  <div className="overflow-hidden rounded-xl">
                    <Image
                      src={mat.imagen}
                      alt={mat.alt}
                      width={1400}
                      height={1866}
                      sizes="(min-width: 1024px) 190px, 45vw"
                      className="aspect-[3/4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <figcaption className="mt-2 text-[0.9rem] font-medium">
                    {mat.nombre}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>

          <p data-anim className="mt-8 rounded-2xl border border-borde bg-hueso p-6 text-[0.975rem] text-gris">
            <strong className="font-semibold text-tinta">
              No manejamos residuos peligrosos ni biológico-infecciosos.
            </strong>{" "}
            Si tu operación en {m.corto} genera solventes, aceites usados, pilas o
            material de curación, necesitas un prestador autorizado para ese tipo
            de residuo. Pregúntanos y te orientamos.
          </p>
        </div>
      </section>

      <section className="bg-hueso">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div data-anim data-anim-grupo className="max-w-2xl">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              ¿Cotizamos tu recolección en {m.corto}?
            </h2>
            <p className="mt-4 text-gris">
              Cuatro preguntas rápidas y te marcamos con una propuesta. También
              puedes llamarnos al{" "}
              <a
                href={sitio.telefono.enlace}
                className="font-medium text-verde underline underline-offset-2"
              >
                {sitio.telefono.visible}
              </a>{" "}
              o escribirnos por{" "}
              <a
                href={enlaceWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-verde underline underline-offset-2"
              >
                WhatsApp
              </a>
              .
            </p>
            <div className="mt-7">
              <Boton href="/#cotizar" flecha>
                Cotizar mi recolección
              </Boton>
            </div>
          </div>

          <div data-anim className="mt-14">
            <h2 className="text-[0.95rem] font-semibold">
              También damos servicio en
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {otros.map((o) => (
                <li key={o.slug}>
                  <Link
                    href={`/${o.slug}`}
                    className="inline-block rounded-xl border border-borde bg-white px-4 py-2.5 text-[0.95rem] font-medium transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-verde hover:shadow-[0_12px_26px_-18px_rgba(21,25,27,0.7)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    {o.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
