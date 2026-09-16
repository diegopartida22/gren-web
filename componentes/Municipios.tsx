import Link from "next/link";
import { municipios } from "@/contenido/sitio";

export default function Municipios() {
  return (
    <section id="zonas" className="scroll-mt-24 border-b border-borde bg-hueso">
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
                className="group flex h-full flex-col rounded-2xl border border-borde bg-white p-6 transition-colors duration-200 hover:border-verde"
              >
                <h3 className="text-lg font-semibold">{m.nombre}</h3>
                <p className="mt-2 text-[0.975rem] text-gris">{m.texto}</p>
                <span className="mt-4 text-[0.95rem] font-medium text-verde">
                  Ver el servicio en {m.corto}
                  <span aria-hidden="true"> →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
