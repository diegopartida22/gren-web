import { sitio, enlaceWhatsapp } from "@/contenido/sitio";
import Formulario from "./Formulario";

export default function Cotizar() {
  return (
    <section id="cotizar" className="scroll-mt-24 bg-hueso">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div data-anim data-anim-grupo>
            <h2 className="text-3xl font-semibold sm:text-4xl">
              Cotiza tu recolección
            </h2>
            <p className="mt-4 text-gris">
              Cuatro preguntas rápidas y te marcamos con una propuesta. Sin costo y
              sin compromiso.
            </p>

            <div className="mt-8 rounded-2xl border border-borde bg-white p-6">
              <h3 className="text-[0.95rem] font-semibold">¿Prefieres hablar?</h3>
              <ul className="mt-3 space-y-2 text-[0.975rem]">
                <li>
                  <a
                    href={sitio.telefono.enlace}
                    className="font-medium text-verde transition-colors duration-200 hover:text-verde-oscuro"
                  >
                    {sitio.telefono.visible}
                  </a>
                </li>
                <li>
                  <a
                    href={enlaceWhatsapp()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-verde transition-colors duration-200 hover:text-verde-oscuro"
                  >
                    WhatsApp {sitio.whatsapp.visible}
                  </a>
                </li>
                <li className="text-gris">{sitio.correo}</li>
              </ul>
            </div>
          </div>

          <div data-anim>
            <Formulario />
          </div>
        </div>
      </div>
    </section>
  );
}
