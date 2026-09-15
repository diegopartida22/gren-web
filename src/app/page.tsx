import Image from "next/image";
import Header from "@/components/Header";
import Motor from "@/components/Motor";
import Boton from "@/components/Boton";
import Bascula from "@/components/Bascula";
import Cotizador from "@/components/Cotizador";
import DatosEstructurados from "@/components/DatosEstructurados";
import { preguntas, proceso, sectores, servicios } from "@/lib/contenido";
import { materiales, site, telHref, waHref, zonas } from "@/lib/site";

const CAJA = "mx-auto w-full max-w-[110rem] px-5 sm:px-8";

export default function Page() {
  return (
    <>
      <DatosEstructurados />
      <Motor />
      <Header />

      <main id="contenido">
        {/* ==================================================== portada ==== */}
        <section className="relative isolate overflow-hidden bg-tinta">
          {/* La foto ocupa su propia columna y sangra al borde derecho. El
              titular se le encima por la izquierda, donde el velo la oscurece:
              de ahí sale la sensación de capas. */}
          <div className="grano absolute inset-y-0 right-0 w-full lg:w-[64%]">
            <div data-parallax="14" className="absolute inset-x-0 -top-[9%] h-[118%]">
              <Image
                src="/img/hero.webp"
                alt="Operador sacando una paca de cartón de la prensa en el andén de una bodega"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-tinta via-tinta/78 to-tinta/30 lg:via-tinta/55 lg:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-tinta via-tinta/10 to-tinta/45" />
          </div>

          <div className={`${CAJA} relative pb-12 pt-14 sm:pt-20 lg:pb-16 lg:pt-24`}>
            <h1
              data-an="titular"
              className="rotulo max-w-[17ch] text-[clamp(2.5rem,5.8vw,5.1rem)] text-hueso"
            >
              Recolección de residuos en Guadalajara que se paga con tu basura
            </h1>

            <div data-an="hero-tras" className="an-sube mt-8 max-w-[36rem] lg:mt-11">
              <p className="text-[1.06rem] leading-relaxed text-hueso/80 sm:text-[1.14rem]">
                Ruta fija, contenedores en comodato y disposición en centros autorizados para
                plantas, comercios, escuelas y condominios del área metropolitana. El cartón, la
                chatarra y el plástico que separas se pesan en cada pasada y bajan tu factura.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Boton href={waHref} target="_blank" rel="noopener noreferrer" tono="solido">
                  Pedir visita de diagnóstico
                </Boton>
                <Boton href="#modelo" tono="linea">
                  Ver cómo baja la factura
                </Boton>
              </div>
            </div>
          </div>

          {/* Ficha del servicio: densidad de dato, no adorno. */}
          <div className="relative border-t border-hueso/12 bg-tinta/70 backdrop-blur-sm">
            <dl
              data-an="hero-tras"
              className={`${CAJA} grid grid-cols-2 gap-x-8 gap-y-5 py-5 text-[0.86rem] lg:grid-cols-4`}
            >
              {[
                ["Cobertura", "5 municipios del AMG"],
                ["Residuo", "No peligroso y de manejo especial"],
                ["Equipo", "Contenedores y tambos en comodato"],
                ["Permiso", "Licencia ambiental SEMADET"],
              ].map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-acero">{k}</dt>
                  <dd className="mt-1 font-semibold leading-snug text-hueso">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Marquesina: la lista de materiales corriendo, como el tablero de
              una báscula. */}
          <div className="relative border-y border-hueso/12 bg-tinta-2 py-3.5">
            <div className="marquesina">
              {[0, 1].map((copia) => (
                <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0 items-center">
                  {materiales.map((m) => (
                    <li key={m.slug} className="flex items-center gap-3 whitespace-nowrap px-6">
                      <span aria-hidden className="h-1.5 w-1.5 bg-verde" />
                      <span className="rotulo rotulo-suelto text-[1.05rem] text-hueso/85">
                        {m.nombre}
                      </span>
                      <span className="text-[0.82rem] text-acero">{m.detalle}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================== el trato ==== */}
        <section id="modelo" className="relative bg-carton text-tinta">
          <div className={`${CAJA} grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14 lg:py-24`}>
            <div className="min-w-0">
              <h2 data-an="sube" className="an-sube rotulo text-[clamp(2.1rem,5vw,3.9rem)] text-tinta">
                Un precio por el servicio.<br />Un abono por el material.
              </h2>
              <div data-an="sube" className="an-sube medida mt-6 space-y-4 text-[1.02rem] leading-relaxed text-tinta/80">
                <p>
                  El servicio se cobra por lo que generas: peso, volumen y frecuencia. Aparte, todo
                  lo que se puede valorizar se pesa en el momento y se te compra.
                </p>
                <p>
                  Al cierre del periodo esa compra se aplica como bonificación en la misma factura.
                  Entre más ordenada esté la separación en tu piso, menos te cuesta el servicio.
                </p>
              </div>

              <ul data-an="sube" className="an-sube mt-8 flex flex-col gap-px bg-tinta/20 text-[0.95rem]">
                {[
                  "Sin compra ni renta de contenedores",
                  "Pesaje frente a tu personal en cada recolección",
                  "Respaldo documental de disposición final",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 bg-carton px-4 py-3.5">
                    <span aria-hidden className="h-2 w-2 shrink-0 bg-tinta" />
                    <span className="font-medium">{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-an="sube" className="an-sube min-w-0 shadow-[0_2px_0_0_rgba(22,21,15,0.25)]">
              <Bascula />
            </div>
          </div>
        </section>

        {/* ================================================== materiales ==== */}
        <section
          id="materiales"
          data-riel
          className="relative bg-tinta lg:h-screen lg:snap-x lg:snap-mandatory lg:overflow-x-auto lg:overflow-y-hidden lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden"
        >
          <div data-pista className="flex flex-col lg:h-screen lg:flex-row lg:flex-nowrap lg:items-center">
            {/* Panel de entrada */}
            <div className="shrink-0 px-5 py-16 sm:px-8 lg:w-[34rem] lg:py-0 lg:pl-[max(2rem,calc((100vw-110rem)/2+2rem))] lg:pr-16">
              <h2 data-an="sube" className="an-sube rotulo text-[clamp(2.1rem,5vw,3.9rem)] text-hueso">
                Lo que te compramos
              </h2>
              <p data-an="sube" className="an-sube medida mt-5 text-[1.02rem] leading-relaxed text-hueso/70">
                Seis materiales que hoy salen de tu piso como basura y que pesados y separados
                valen dinero. Cada uno tiene su propia regla de entrada.
              </p>
              <p className="mt-7 hidden text-[0.85rem] text-acero lg:block">
                Seis paneles, de izquierda a derecha.
              </p>
            </div>

            {materiales.map((m, i) => (
              <article
                key={m.slug}
                data-panel
                className="panel-material relative shrink-0 border-t border-hueso/12 lg:h-[84vh] lg:w-[min(34rem,72vw)] lg:snap-start lg:border-l lg:border-t-0"
              >
                <div className="grano relative h-[var(--alto)] overflow-hidden lg:h-full">
                  <div data-panel-foto className="absolute inset-y-0 -left-[8%] h-full w-[116%]">
                    <Image
                      src={m.img}
                      alt={`${m.nombre} — ${m.detalle}`}
                      fill
                      sizes="(min-width: 1024px) 34rem, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-tinta via-tinta/35 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="cifra text-[0.9rem] text-verde">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="rotulo mt-1 text-[clamp(2rem,4.4vw,3.1rem)] text-hueso">
                      {m.nombre}
                    </h3>
                    <p className="medida-corta mt-2 text-[0.98rem] leading-snug text-hueso/85">
                      {m.detalle}
                    </p>
                    <p className="medida-corta mt-3 border-t border-hueso/20 pt-3 text-[0.87rem] leading-snug text-acero">
                      {m.nota}
                    </p>
                  </div>
                </div>
              </article>
            ))}

            <div className="shrink-0 border-t border-hueso/12 px-5 py-14 sm:px-8 lg:w-[26rem] lg:border-l lg:border-t-0 lg:py-0 lg:pl-12 lg:pr-[max(2rem,calc((100vw-110rem)/2+2rem))]">
              <p className="rotulo rotulo-suelto text-[1.6rem] text-hueso">
                ¿Sale algo que no está en la lista?
              </p>
              <p className="medida-corta mt-3 text-[0.98rem] leading-relaxed text-hueso/70">
                Mándanos una foto por WhatsApp y te decimos si entra a valorización o si va a
                disposición.
              </p>
              <Boton
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                tono="solido"
                className="mt-6"
              >
                Mandar una foto
              </Boton>
            </div>
          </div>
        </section>

        {/* =================================================== servicios ==== */}
        <section id="servicios" className="relative overflow-hidden bg-hueso-2 text-tinta">
          <div className="reticula absolute inset-0 text-tinta/70" aria-hidden />
          <div className={`${CAJA} relative py-16 sm:py-20 lg:py-24`}>
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
              <h2 data-an="sube" className="an-sube rotulo text-[clamp(2.1rem,5vw,3.9rem)]">
                Lo que entra en el contrato
              </h2>
              <p data-an="sube" className="an-sube medida self-end text-[1.02rem] leading-relaxed text-tinta/70">
                Un solo proveedor para la recolección, el equipo, la disposición y el papeleo. No
                hay que coordinar tres empresas para cerrar el ciclo del residuo.
              </p>
            </div>

            <ul className="mt-12 grid gap-px bg-tinta/15 sm:grid-cols-2 lg:grid-cols-3">
              {servicios.map((s) => (
                <li
                  key={s.t}
                  data-an="sube"
                  className="an-sube flex min-w-0 flex-col bg-hueso p-6 sm:p-7"
                >
                  <span className="inline-flex w-fit bg-tinta px-2.5 py-1 text-[0.76rem] font-semibold text-hueso">
                    {s.p}
                  </span>
                  <h3 className="rotulo rotulo-suelto mt-4 text-[1.35rem]">{s.t}</h3>
                  <p className="mt-2.5 text-[0.96rem] leading-relaxed text-tinta/70">{s.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===================================================== proceso ==== */}
        <section id="proceso" className="relative overflow-hidden bg-bosque text-hueso">
          <div className="reticula absolute inset-0 text-hueso/50" aria-hidden />
          <div className={`${CAJA} relative py-16 sm:py-20 lg:py-24`}>
            <h2 data-an="sube" className="an-sube rotulo text-[clamp(2.1rem,5vw,3.9rem)]">
              Cómo arranca
            </h2>
            <ol className="mt-12 grid gap-px bg-hueso/20 md:grid-cols-2 lg:grid-cols-4">
              {proceso.map((p, i) => (
                <li key={p.t} data-an="sube" className="an-sube min-w-0 bg-bosque p-6 sm:p-7">
                  <span className="cifra block text-[2.6rem] leading-none text-verde">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="rotulo rotulo-suelto mt-4 text-[1.3rem]">{p.t}</h3>
                  <p className="mt-2.5 text-[0.96rem] leading-relaxed text-hueso/70">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =================================================== cobertura ==== */}
        <section id="cobertura" className="relative bg-tinta">
          <div className={`${CAJA} py-16 sm:py-20 lg:py-24`}>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
              <div className="min-w-0">
                <h2 data-an="sube" className="an-sube rotulo text-[clamp(2.1rem,5vw,3.9rem)] text-hueso">
                  Dónde pasamos
                </h2>
                <ul className="mt-8 flex flex-col gap-px bg-hueso/15">
                  {zonas.map((z) => (
                    <li
                      key={z.nombre}
                      data-an="sube"
                      className="an-sube flex flex-col gap-y-0.5 bg-tinta py-3.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6"
                    >
                      <span className="rotulo rotulo-suelto text-[1.45rem] text-hueso">
                        {z.nombre}
                      </span>
                      <span className="text-[0.88rem] text-acero">{z.nota}</span>
                    </li>
                  ))}
                </ul>
                <p data-an="sube" className="an-sube mt-6 text-[0.92rem] leading-relaxed text-acero">
                  ¿Otro municipio del área metropolitana? Pregúntanos: buena parte del tiempo sí
                  llegamos.
                </p>
              </div>

              <div className="min-w-0">
                <h2 data-an="sube" className="an-sube rotulo text-[clamp(2.1rem,5vw,3.9rem)] text-hueso">
                  A quién le servimos
                </h2>
                <ul className="mt-8 grid grid-cols-2 gap-px bg-hueso/15 sm:grid-cols-3">
                  {sectores.map((s) => (
                    <li key={s.t} data-an="sube" className="an-sube relative min-w-0 bg-tinta">
                      <div className="grano relative aspect-4/3 overflow-hidden">
                        <Image
                          src={s.img}
                          alt={s.t}
                          fill
                          sizes="(min-width: 640px) 18rem, 45vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-tinta/45" />
                      </div>
                      <div className="p-3.5">
                        <h3 className="rotulo rotulo-suelto text-[1.02rem] text-hueso">{s.t}</h3>
                        <p className="mt-1 text-[0.82rem] leading-snug text-acero">{s.d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================== preguntas ==== */}
        <section id="preguntas" className="bg-carton-cl text-tinta">
          <div className={`${CAJA} py-16 sm:py-20 lg:py-24`}>
            <h2 data-an="sube" className="an-sube rotulo text-[clamp(2.1rem,5vw,3.9rem)]">
              Preguntas que siempre nos hacen
            </h2>
            <div className="mt-10 grid gap-x-14 border-t border-tinta/20 lg:grid-cols-2">
              {preguntas.map((p) => (
                <details
                  key={p.q}
                  className="group min-w-0 border-b border-tinta/20 py-4 [&_summary::-webkit-details-marker]:hidden"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-[1.04rem] font-semibold leading-snug">
                    {p.q}
                    <span
                      aria-hidden
                      className="relative mt-1.5 block h-3.5 w-3.5 shrink-0"
                    >
                      <span className="absolute left-0 top-1.5 h-[2px] w-full bg-tinta" />
                      <span className="absolute left-1.5 top-0 h-full w-[2px] bg-tinta transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-open:rotate-90" />
                    </span>
                  </summary>
                  <p className="medida mt-3 text-[0.98rem] leading-relaxed text-tinta/75">{p.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================== contacto ==== */}
        <section id="cotizar" className="relative overflow-hidden bg-tinta">
          <div className={`${CAJA} grid gap-10 py-16 sm:py-20 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16 lg:py-24`}>
            <div className="min-w-0">
              <h2 data-an="sube" className="an-sube rotulo text-[clamp(2.1rem,5vw,3.9rem)] text-hueso">
                Que pasen a ver tu piso
              </h2>
              <p data-an="sube" className="an-sube medida mt-5 text-[1.02rem] leading-relaxed text-hueso/70">
                La visita no cuesta y no compromete a nada. Salimos de ahí con la frecuencia, el
                equipo y los materiales que te podemos comprar.
              </p>

              <dl data-an="sube" className="an-sube mt-9 flex flex-col gap-px bg-hueso/15 text-[0.95rem]">
                {[
                  ["WhatsApp", site.whatsapp.display, waHref],
                  ["Teléfono", site.phone.display, telHref],
                  ["Correo", site.email, `mailto:${site.email}`],
                ].map(([k, v, href]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 bg-tinta py-3">
                    <dt className="text-acero">{k}</dt>
                    <dd>
                      <a
                        href={href}
                        className="font-semibold text-hueso transition-colors duration-150 hover:text-verde"
                      >
                        {v}
                      </a>
                    </dd>
                  </div>
                ))}
                <div className="bg-tinta py-3">
                  <dt className="text-acero">Oficina</dt>
                  <dd className="mt-1 font-semibold leading-snug text-hueso">
                    {site.address.street}, {site.address.district}
                    <br />
                    {site.address.city}, {site.address.state} {site.address.zip}
                  </dd>
                </div>
              </dl>
            </div>

            <div data-an="sube" className="an-sube min-w-0">
              <Cotizador />
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================== pie ======== */}
      <footer className="border-t border-hueso/12 bg-tinta-2 pb-20 sm:pb-0">
        <div className={`${CAJA} flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between`}>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/logo.png" alt="Gren" width={104} height={35} className="h-8 w-auto" />
            <p className="mt-3 text-[0.88rem] text-acero">
              {site.legal} — {site.tagline}
            </p>
          </div>
          <p className="medida-corta text-[0.85rem] leading-relaxed text-acero">
            Recolección, transporte, valorización y disposición de residuos sólidos no peligrosos
            en Guadalajara, Zapopan, Tlaquepaque, Tlajomulco y El Salto.
          </p>
          <p className="text-[0.8rem] text-acero-osc">
            © {new Date().getFullYear()} {site.legal}
          </p>
        </div>
      </footer>

      {/* Barra de acción en móvil. */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-hueso/15 bg-tinta/95 backdrop-blur-md pb-[env(safe-area-inset-bottom,0px)] sm:hidden">
        <a href={telHref} className="flex-1 py-4 text-center text-[0.95rem] font-semibold text-hueso">
          Llamar
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-verde py-4 text-center text-[0.95rem] font-semibold text-tinta"
        >
          WhatsApp
        </a>
      </div>
    </>
  );
}
