import Image from "next/image";
import Boton from "./Boton";

/**
 * El comodato es el mejor argumento de venta de Gren y estaba escondido en una
 * tarjeta más de la cuadrícula de servicios. Aquí tiene su propia banda.
 *
 * La foto es de las pocas de la operación real que hay: un tambo de Gren, con
 * su logo. Va a tamaño contenido —no es una foto de estudio— y con parallax
 * suave para que la banda no se sienta estática.
 */
export default function Comodato() {
  return (
    <section className="border-b border-borde bg-verde-oscuro text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div data-anim data-anim-grupo>
          <p className="text-[0.95rem] font-semibold text-[#8fd79c]">
            Sin inversión inicial
          </p>
          <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
            Los contenedores los ponemos nosotros.
          </h2>
          <p className="mt-5 max-w-xl text-white/75">
            No se compran ni se rentan: te los prestamos en comodato mientras
            dure el contrato. Llevamos tambos o contenedores según el espacio que
            tengas, te ayudamos a acomodar la separación en piso y, si un día
            dejas el servicio, nosotros pasamos por ellos.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {[
              "Sin costo mientras dure el contrato",
              "Tambos o contenedor, según tu espacio",
              "Los entregamos y los recogemos nosotros",
              "Te ayudamos a separar en piso",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2.5 text-[0.975rem] text-white/85">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-[#8fd79c]"
                >
                  <path
                    d="M3.5 9.5l3.5 3.5 7.5-8"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Boton href="/#cotizar" variante="claro" flecha>
              Pedir mi cotización
            </Boton>
          </div>
        </div>

        <div data-anim className="relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl">
          <div data-parallax="0.05" className="relative aspect-square w-full">
            <Image
              src="/img/tambo.webp"
              alt="Tambo de recolección de Gren con el logotipo de la empresa"
              fill
              sizes="(min-width: 1024px) 384px, (min-width: 640px) 384px, 100vw"
              className="scale-[1.04] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
