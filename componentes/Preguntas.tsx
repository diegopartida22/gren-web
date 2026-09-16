import { preguntas } from "@/contenido/sitio";

export default function Preguntas() {
  return (
    <section id="preguntas" className="border-b border-borde bg-hueso">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
        <h2 data-anim className="text-3xl font-semibold sm:text-4xl">
          Preguntas frecuentes
        </h2>

        {/*
          Acordeón con <details> nativo en vez de un componente propio: el
          navegador ya trae el estado, el teclado y el anuncio a lector de
          pantalla, y así esta sección no manda ni un kilobyte de JavaScript.

          `data-acordeon` es opcional: si hay JavaScript, `Animaciones` le anima
          la altura al abrir y cerrar; si no lo hay, el <details> abre de golpe
          como siempre y todo sigue funcionando.
        */}
        <div
          data-anim
          data-anim-grupo
          className="mt-8 divide-y divide-borde border-y border-borde"
        >
          {preguntas.map((f) => (
            <details key={f.p} data-acordeon className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium transition-colors duration-200 marker:content-none hover:text-verde">
                {f.p}
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-borde bg-white text-gris transition-[transform,border-color,color] duration-300 ease-out group-open:rotate-45 group-open:border-verde group-open:text-verde motion-reduce:transition-none">
                  <svg width="15" height="15" viewBox="0 0 18 18" aria-hidden="true" fill="none">
                    <path d="M9 3.5v11M3.5 9h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              {/* El envoltorio existe para poder animarle la altura: no se
                  puede animar de 0 a "auto" sobre un elemento que además tiene
                  padding propio sin que dé un tirón al final. */}
              <div data-acordeon-cuerpo className="overflow-hidden">
                <p className="pr-8 pb-5 text-[0.975rem] text-gris">{f.r}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
