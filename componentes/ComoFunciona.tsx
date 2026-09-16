import { pasos } from "@/contenido/sitio";

export default function ComoFunciona() {
  return (
    <section className="border-b border-borde bg-hueso">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div data-anim className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">Cómo funciona</h2>
          <p className="mt-4 text-gris">
            De la primera llamada a la primera recolección suele pasar menos de una
            semana.
          </p>
        </div>

        <div className="relative mt-12">
          {/*
            La línea que une los cuatro pasos. Se dibuja sola de izquierda a
            derecha cuando la sección entra en pantalla, y sólo existe en
            escritorio: en teléfono los pasos van uno debajo de otro y una línea
            horizontal no significaría nada. Es decorativa, por eso va oculta
            para el lector de pantalla.
          */}
          <span
            data-linea
            aria-hidden="true"
            className="absolute top-[0.9rem] right-0 left-0 hidden h-px origin-left bg-borde lg:block"
          />

          <ol
            data-anim
            data-anim-grupo
            className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
          >
            {pasos.map((paso, i) => (
              <li key={paso.titulo}>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-verde text-[0.8rem] font-semibold text-white ring-[6px] ring-hueso"
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{paso.titulo}</h3>
                <p className="mt-2 text-[0.975rem] text-gris">{paso.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
