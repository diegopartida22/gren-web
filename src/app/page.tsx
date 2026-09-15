import Image from "next/image";
import Header from "@/components/Header";
import Calculadora from "@/components/Calculadora";
import Cotizador from "@/components/Cotizador";
import DatosEstructurados from "@/components/DatosEstructurados";
import { materiales, site, telHref, waHref, zonas } from "@/lib/site";
import { preguntas, servicios } from "@/lib/contenido";


const sectores = [
  { n: "Industrias y plantas", d: "Despunte de producción, empaque y chatarra" },
  { n: "Comercios", d: "Cartón de recibo y residuo de mostrador" },
  { n: "Fraccionamientos", d: "Recolección por calendario para condominios" },
  { n: "Escuelas", d: "Contenedores por plantel y turno" },
  { n: "Corporativos", d: "Archivo, papel y residuo de oficina" },
  { n: "Constructoras", d: "Residuo de obra no peligroso y embalaje" },
];

const pasos = [
  { t: "Visita y diagnóstico", d: "Vamos a tu planta o domicilio, vemos qué generas y cuánto espacio hay." },
  { t: "Propuesta con números", d: "Te entregamos el costo del servicio y lo que te pagaríamos por tus materiales." },
  { t: "Colocamos el equipo", d: "Dejamos contenedores o tambos en comodato y marcamos dónde va cada material." },
  { t: "Arranca la ruta", d: "Pasamos el día acordado. Se pesa el material valorizable frente a tu personal." },
  { t: "Bonificación en factura", d: "Al cierre del periodo, lo que valió tu material se descuenta de lo que pagas." },
];


export default function Page() {
  return (
    <>
      <DatosEstructurados />
      <Header />

      <main id="contenido">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section id="top" className="border-b border-line">
          <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-8 lg:pb-20 lg:pt-16">
            {/* El titular ocupa todo el ancho: es lo único que compite con la calculadora. */}
            <h1 className="rotulo text-[2.5rem] sm:text-[3.2rem] lg:text-[3.4rem] xl:text-[4rem]">
              <span className="lg:block">Recolección de basura</span>{" "}
              <span className="text-forest lg:block">para empresas en Guadalajara</span>
            </h1>

            <div className="mt-11 grid gap-11 lg:grid-cols-[1fr_1.02fr] lg:gap-16">
              <div>
                <p className="medida text-[1.15rem] leading-relaxed text-ink/80">
                  Pasamos por tus residuos con ruta fija, te prestamos los contenedores y te compramos todo
                  lo que se puede reciclar. Ese dinero se descuenta de tu factura, así que la recolección
                  te cuesta menos de lo que crees.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#cotizar"
                    className="bg-forest px-6 py-3.5 font-semibold text-white transition-colors hover:bg-forest-dk"
                  >
                    Cotizar mi servicio
                  </a>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-line bg-white px-6 py-3.5 font-semibold transition-colors hover:border-forest hover:text-forest"
                  >
                    Preguntar por WhatsApp
                  </a>
                </div>

                <ul className="mt-10 space-y-3 border-t border-line pt-7 text-[0.98rem] text-muted">
                  <li className="flex items-center gap-2.5">
                    <Palomita /> Licencia ambiental otorgada por la SEMADET
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Palomita /> Disposición final en centros autorizados
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Palomita /> Contenedores y tambos en comodato
                  </li>
                </ul>

                <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-8 sm:max-w-md">
                  <figure className="min-w-0">
                    <Image
                      src="/img/contenedor.webp"
                      alt="Contenedor metálico de Gren con las tapas abiertas, colocado en casa de un cliente"
                      width={414}
                      height={432}
                      priority
                      className="aspect-[4/3] w-full border border-line object-cover"
                    />
                    <figcaption className="mt-2.5 text-[0.88rem] font-semibold">Contenedor en comodato</figcaption>
                  </figure>
                  <figure className="min-w-0">
                    <Image
                      src="/img/tambo.webp"
                      alt="Tambo metálico rotulado con el logotipo de Gren"
                      width={414}
                      height={432}
                      className="aspect-[4/3] w-full border border-line object-cover"
                    />
                    <figcaption className="mt-2.5 text-[0.88rem] font-semibold">Tambos rotulados por material</figcaption>
                  </figure>
                  <p className="col-span-2 text-[0.92rem] leading-relaxed text-muted">
                    Te prestamos el equipo mientras dure el contrato. Si tu volumen crece, lo cambiamos sin costo.
                  </p>
                </div>
              </div>

              <Calculadora />
            </div>
          </div>
        </section>

        {/* ── Servicios ────────────────────────────────────────── */}
        <section id="servicios" className="border-b border-line bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="grid gap-5 sm:grid-cols-2 sm:gap-12 lg:items-end">
              <h2 className="rotulo text-[2rem] sm:text-[2.5rem]">
                Manejo integral de residuos, no nada más el camión
              </h2>
              <p className="text-[1.05rem] leading-relaxed text-muted sm:pb-1.5">
                Seis servicios que normalmente tendrías que contratar por separado. Se cobran en una sola
                factura y los cubre el mismo contrato.
              </p>
            </div>

            <div className="mt-11 grid gap-x-12 gap-y-9 sm:grid-cols-2">
              {servicios.map((s) => (
                <div key={s.t} className="border-t-2 border-ink pt-4">
                  <h3 className="text-[1.08rem] font-bold leading-snug">{s.t}</h3>
                  <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Materiales ───────────────────────────────────────── */}
        <section id="materiales" className="border-b border-line bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="max-w-2xl">
              <h2 className="rotulo text-[2rem] sm:text-[2.5rem]">Esto te lo compramos</h2>
              <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
                Lo pesamos al recogerlo y lo pagamos al precio de mercado del día. Único requisito: que
                venga separado por tipo y sin contaminar.
              </p>
            </div>

            <ul className="mt-11 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
              {materiales.map((m) => (
                <li key={m.slug} className="min-w-0">
                  <Image
                    src={m.img}
                    alt={`${m.nombre} recolectado por Gren`}
                    width={360}
                    height={360}
                    className="aspect-square w-full border border-line object-cover"
                  />
                  <h3 className="mt-3 text-[1.02rem] font-bold">{m.nombre}</h3>
                  <p className="mt-1 text-[0.86rem] leading-snug text-muted">{m.detalle}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Sectores y zonas ─────────────────────────────────── */}
        <section id="zonas" className="bg-forest-dk text-white">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-20">
            <div>
              <h2 className="rotulo text-[2rem] sm:text-[2.4rem]">A quién le recogemos</h2>
              <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
                {sectores.map((s) => (
                  <li key={s.n} className="flex flex-col gap-y-1 py-3.5 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6">
                    <span className="text-[1.05rem] font-semibold">{s.n}</span>
                    <span className="text-[0.88rem] text-white/60">{s.d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="rotulo text-[2rem] sm:text-[2.4rem]">Dónde pasamos</h2>
              <p className="mt-4 max-w-md leading-relaxed text-white/70">
                Guadalajara y su área metropolitana. Rutas propias, sin intermediarios.
              </p>
              <ul className="mt-8 space-y-5">
                {zonas.map((z) => (
                  <li key={z.nombre} className="border-l-2 border-sprout pl-4">
                    <h3 className="text-[1.3rem] font-bold leading-tight">{z.nombre}</h3>
                    <p className="mt-0.5 text-[0.88rem] text-white/60">{z.nota}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Proceso ──────────────────────────────────────────── */}
        <section id="proceso" className="border-b border-line bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
            <h2 className="rotulo max-w-xl text-[2rem] sm:text-[2.5rem]">De la primera llamada a la primera ruta</h2>

            <ol className="mt-11 grid gap-y-9 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-5 lg:gap-x-7">
              {pasos.map((p, i) => (
                <li key={p.t}>
                  <div className="cifra flex h-9 w-9 items-center justify-center bg-forest text-[1.05rem] font-bold text-white">
                    {i + 1}
                  </div>
                  <h3 className="mt-4 text-[1.05rem] font-bold leading-snug">{p.t}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── Preguntas ────────────────────────────────────────── */}
        <section id="preguntas" className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-20">
            <div>
              <h2 className="rotulo text-[2rem] sm:text-[2.5rem]">Lo que siempre nos preguntan</h2>
              <p className="mt-4 leading-relaxed text-muted">
                Si falta algo, márcanos al{" "}
                <a href={telHref} className="cifra font-semibold text-forest underline underline-offset-2">
                  {site.phone.display}
                </a>
                .
              </p>
              <a
                href="#cotizar"
                className="mt-7 inline-block bg-forest px-5 py-3 font-semibold text-white transition-colors hover:bg-forest-dk"
              >
                Pedir una visita
              </a>
            </div>

            <div className="divide-y divide-line border-y border-line">
              {preguntas.map((p) => (
                <details key={p.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-[1.05rem] font-semibold [&::-webkit-details-marker]:hidden">
                    {p.q}
                    <span
                      aria-hidden="true"
                      className="mt-1.5 shrink-0 text-forest transition-transform duration-200 group-open:rotate-45"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M7 0v14M0 7h14" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </span>
                  </summary>
                  <p className="medida mt-3 pr-8 leading-relaxed text-muted">{p.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Cotizar ──────────────────────────────────────────── */}
        <section id="cotizar" className="bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-20">
            <div>
              <h2 className="rotulo text-[2rem] sm:text-[2.5rem]">Pide tu cotización</h2>
              <p className="medida mt-4 text-[1.05rem] leading-relaxed text-muted">
                Déjanos tus datos y agendamos la visita de diagnóstico. Es gratis y de ahí sale el número
                exacto de tu servicio.
              </p>

              <dl className="mt-10 space-y-6 border-t border-line pt-8">
                <div>
                  <dt className="text-[0.85rem] text-muted">Teléfono</dt>
                  <dd className="cifra mt-1 text-[1.35rem] font-bold">
                    <a href={telHref} className="hover:text-forest">
                      {site.phone.display}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.85rem] text-muted">WhatsApp</dt>
                  <dd className="cifra mt-1 text-[1.35rem] font-bold">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="hover:text-forest">
                      {site.whatsapp.display}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.85rem] text-muted">Correo</dt>
                  <dd className="mt-1 text-[1.05rem] font-semibold">
                    <a href={`mailto:${site.email}`} className="hover:text-forest">
                      {site.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.85rem] text-muted">Oficinas</dt>
                  <dd className="mt-1 leading-relaxed">
                    {site.address.street}, {site.address.district}
                    <br />
                    {site.address.city}, {site.address.state}, CP {site.address.zip}
                  </dd>
                </div>
              </dl>
            </div>

            <Cotizador />
          </div>
        </section>
      </main>

      {/* ── Pie ────────────────────────────────────────────────── */}
      <footer className="bg-ink pb-16 text-white/70 sm:pb-0">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <Image src="/img/logo.png" alt="Gren" width={297} height={125} className="h-11 w-auto" />
              <p className="mt-4 max-w-xs text-[0.92rem] leading-relaxed">
                Recolección y valorización de residuos no peligrosos en el área metropolitana de Guadalajara.
              </p>
            </div>
            <nav aria-label="Pie de página" className="grid gap-2.5 text-[0.95rem]">
              <a href="#servicios" className="hover:text-white">Servicios</a>
              <a href="#materiales" className="hover:text-white">Materiales que compramos</a>
              <a href="#zonas" className="hover:text-white">Zonas de servicio</a>
              <a href="#preguntas" className="hover:text-white">Preguntas frecuentes</a>
              <a href="#cotizar" className="hover:text-white">Cotizar</a>
            </nav>
            <div className="text-[0.95rem] leading-relaxed">
              <a href={telHref} className="cifra block font-semibold text-white">{site.phone.display}</a>
              <a href={`mailto:${site.email}`} className="mt-1 block hover:text-white">{site.email}</a>
              <p className="mt-4">
                {site.address.street}, {site.address.district}
                <br />
                {site.address.city}, {site.address.state}, CP {site.address.zip}
              </p>
            </div>
          </div>
          <p className="mt-12 border-t border-white/10 pt-6 text-[0.85rem]">
            © {new Date().getFullYear()} {site.legal}. {site.tagline}.
          </p>
        </div>
      </footer>

      {/* Barra fija sólo en móvil: las dos acciones que importan. */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-line bg-white pb-[env(safe-area-inset-bottom,0px)] sm:hidden">
        <a href={telHref} className="py-3.5 text-center font-semibold">Llamar</a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-forest py-3.5 text-center font-semibold text-white"
        >
          WhatsApp
        </a>
      </div>
    </>
  );
}

function Palomita() {
  return (
    <svg width="15" height="12" viewBox="0 0 15 12" fill="none" aria-hidden="true" className="shrink-0 text-forest">
      <path d="M1 6.2L5.2 10.4L14 1.6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
    </svg>
  );
}
