import Image from "next/image";
import Link from "next/link";
import { sitio, municipios, enlaceWhatsapp } from "@/contenido/sitio";

export default function PieDePagina() {
  return (
    <footer className="border-t border-borde bg-hueso">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/img/logo.png"
              alt="Gren"
              width={297}
              height={125}
              className="h-10 w-auto"
            />
            <p className="mt-4 max-w-xs text-[0.95rem] text-gris">
              Recolección de residuos no peligrosos para empresas en Guadalajara y
              su zona metropolitana.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-tinta">Contacto</h2>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] text-gris">
              <li>
                <a
                  href={sitio.telefono.enlace}
                  className="transition-colors duration-200 hover:text-verde"
                >
                  {sitio.telefono.visible}
                </a>
              </li>
              <li>
                <a
                  href={enlaceWhatsapp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-200 hover:text-verde"
                >
                  WhatsApp {sitio.whatsapp.visible}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${sitio.correo}`}
                  className="transition-colors duration-200 hover:text-verde"
                >
                  {sitio.correo}
                </a>
              </li>
              <li className="pt-1">
                <address className="not-italic">
                  {sitio.domicilio.calle}
                  <br />
                  {sitio.domicilio.colonia}
                  <br />
                  {sitio.domicilio.ciudad}, {sitio.domicilio.estado}, {sitio.domicilio.cp}
                </address>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-tinta">Zonas</h2>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] text-gris">
              {municipios.map((m) => (
                <li key={m.slug}>
                  <Link
                    href={`/${m.slug}`}
                    className="transition-colors duration-200 hover:text-verde"
                  >
                    {m.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-tinta">Legal</h2>
            <ul className="mt-4 space-y-2.5 text-[0.95rem] text-gris">
              <li>
                <Link
                  href="/aviso-de-privacidad"
                  className="transition-colors duration-200 hover:text-verde"
                >
                  Aviso de privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos-y-condiciones"
                  className="transition-colors duration-200 hover:text-verde"
                >
                  Términos y condiciones
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-borde pt-6 text-sm text-gris sm:flex-row sm:items-center sm:justify-between">
          <p>
            {/* `razonSocial` ya termina en punto ("S.A. de C.V."), así que aquí
                no se le agrega otro. */}
            © {new Date().getFullYear()} {sitio.razonSocial} {sitio.lema}.
          </p>
          <p>No manejamos residuos peligrosos ni biológico-infecciosos.</p>
        </div>
      </div>
    </footer>
  );
}
