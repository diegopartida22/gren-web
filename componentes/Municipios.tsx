import Link from "next/link";
import { municipios } from "@/contenido/sitio";

export default function Municipios() {
  return (
    <section id="zonas" className="border-b border-borde bg-hueso">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div data-anim className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">Dónde damos servicio</h2>
          <p className="mt-4 text-gris">
            Toda la zona metropolitana de Guadalajara, con rutas propias en cinco
            municipios.
          </p>
        </div>

        <ul
          data-anim
          data-anim-grupo
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {municipios.map((m) => (
            <li key={m.slug}>
              <Link
                href={`/${m.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-borde bg-white p-6 transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-verde/50 hover:shadow-[0_16px_34px_-24px_rgba(21,25,27,0.7)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <h3 className="text-lg font-semibold">{m.nombre}</h3>
                <p className="mt-2 text-[0.975rem] text-gris">{m.texto}</p>
                <span className="mt-4 flex items-center gap-2 text-[0.95rem] font-medium text-verde">
                  Ver el servicio en {m.corto}
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                  >
                    <path
                      d="M2.5 8h11m0 0L9.5 4m4 4l-4 4"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
