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

        <ol
          data-anim
          data-anim-grupo
          className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {pasos.map((paso, i) => (
            <li key={paso.titulo}>
              <span
                className="font-titulo text-3xl font-semibold text-verde-marca"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-semibold">{paso.titulo}</h3>
              <p className="mt-2 text-[0.975rem] text-gris">{paso.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
