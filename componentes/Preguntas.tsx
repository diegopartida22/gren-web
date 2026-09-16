import { preguntas } from "@/contenido/sitio";

export default function Preguntas() {
  return (
    <section id="preguntas" className="scroll-mt-24 border-b border-borde bg-hueso">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
        <h2 data-anim className="text-3xl font-semibold sm:text-4xl">
          Preguntas frecuentes
        </h2>

        {/*
          Acordeón con <details> nativo en vez de un componente propio: el
          navegador ya trae el estado, el teclado y el anuncio a lector de
          pantalla, y así esta sección no manda ni un kilobyte de JavaScript.
        */}
        <div data-anim data-anim-grupo className="mt-8 divide-y divide-borde border-y border-borde">
          {preguntas.map((f) => (
            <details key={f.p} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium marker:content-none">
                {f.p}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  aria-hidden="true"
                  fill="none"
                  className="shrink-0 text-gris transition-transform duration-200 group-open:rotate-45"
                >
                  <path d="M9 3.5v11M3.5 9h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="pb-5 pr-8 text-[0.975rem] text-gris">{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
