import { sectores } from "@/contenido/sitio";

/**
 * "A quién le damos servicio".
 *
 * Va con iconos de trazo y no con fotos a propósito: las únicas fotos de
 * giros que hay son de banco de imágenes, chiquitas y oscuras, y meterlas
 * habría bajado el nivel de una página donde el resto de las fotos son de la
 * operación real.
 */

const ICONOS: Record<string, React.ReactNode> = {
  industria: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V10l5 3.5V10l5 3.5V6l4 2.5V21" />
      <path d="M8.5 17.5h.01M13 17.5h.01M17.5 17.5h.01" />
    </>
  ),
  oficina: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h7A1.5 1.5 0 0 1 15 4.5V21" />
      <path d="M15 21V9h3.5A1.5 1.5 0 0 1 20 10.5V21" />
      <path d="M8 7h4M8 11h4M8 15h4" />
    </>
  ),
  escuela: (
    <>
      <path d="M12 3 2.5 7.5 12 12l9.5-4.5L12 3Z" />
      <path d="M6.5 10v5.5c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V10" />
      <path d="M21.5 7.5V13" />
    </>
  ),
  comercio: (
    <>
      <path d="M3.5 8.5h17L19 4.5H5l-1.5 4Z" />
      <path d="M5 8.5V20h14V8.5" />
      <path d="M9.5 20v-5.5h5V20" />
    </>
  ),
  condominio: (
    <>
      <path d="M3 21h18" />
      <path d="M6 21V6l6-3 6 3v15" />
      <path d="M9.5 9h.01M14.5 9h.01M9.5 13h.01M14.5 13h.01" />
      <path d="M10.5 21v-4h3v4" />
    </>
  ),
};

export default function Sectores() {
  return (
    <section className="border-b border-borde">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div data-anim className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">
            A quién le damos servicio
          </h2>
          <p className="mt-4 text-gris">
            El residuo de una nave no se parece al de una escuela. La ruta, el
            contenedor y la frecuencia cambian según lo que generas.
          </p>
        </div>

        <ul
          data-anim
          data-anim-grupo
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {sectores.map((s) => (
            <li
              key={s.nombre}
              className="group rounded-2xl border border-borde bg-white p-6 transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-verde/40 hover:shadow-[0_16px_34px_-24px_rgba(21,25,27,0.7)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-verde-tenue text-verde transition-colors duration-200 group-hover:bg-verde group-hover:text-white">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {ICONOS[s.icono]}
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-semibold">{s.nombre}</h3>
              <p className="mt-2 text-[0.975rem] text-gris">{s.texto}</p>
            </li>
          ))}

          <li className="flex flex-col justify-center rounded-2xl border border-dashed border-borde bg-hueso p-6">
            <h3 className="text-lg font-semibold">¿Lo tuyo no está aquí?</h3>
            <p className="mt-2 text-[0.975rem] text-gris">
              Pregúntanos. Si lo que generas no es peligroso, casi siempre
              podemos acomodarlo en una ruta que ya existe.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}
