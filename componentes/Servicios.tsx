import { servicios } from "@/contenido/sitio";

export default function Servicios() {
  return (
    <section id="servicios" className="border-b border-borde">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div data-anim className="max-w-2xl">
          <h2 className="text-3xl font-semibold sm:text-4xl">Lo que hacemos</h2>
          <p className="mt-4 text-gris">
            Un solo proveedor para todo lo que sale de tu planta u oficina y no es
            peligroso.
          </p>
        </div>

        <div
          data-anim
          data-anim-grupo
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {servicios.map((s) => (
            <article
              key={s.titulo}
              className={[
                "group rounded-2xl border p-6",
                // La levantada es la misma en todas las tarjetas del sitio:
                // 2 px y una sombra que se abre hacia abajo.
                "transition-[border-color,box-shadow,transform] duration-200 ease-out",
                "hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-24px_rgba(21,25,27,0.7)]",
                "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                // La tarjeta de comodato lleva fondo para que destaque sin
                // necesidad de un cintillo ni de letras más grandes.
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
      </div>
    </section>
  );
}
