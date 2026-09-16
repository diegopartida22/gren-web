import Link from "next/link";
import { municipios } from "@/contenido/municipios";
import { sitio } from "@/contenido/sitio";

export default function NoEncontrada() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 md:py-28">
      <p className="text-[0.95rem] font-medium text-verde">Error 404</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
        Esta página no existe.
      </h1>
      <p className="mt-4 text-gris">
        Puede que el enlace esté mal escrito o que la página se haya movido. Estas
        sí funcionan:
      </p>

      <ul className="mt-8 space-y-2.5">
        <li>
          <Link href="/" className="font-medium text-verde underline underline-offset-2">
            Inicio
          </Link>
        </li>
        {municipios.map((m) => (
          <li key={m.slug}>
            <Link
              href={`/${m.slug}`}
              className="font-medium text-verde underline underline-offset-2"
            >
              {m.titulo}
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-gris">
        O márcanos al{" "}
        <a href={sitio.telefono.enlace} className="font-medium text-verde underline underline-offset-2">
          {sitio.telefono.visible}
        </a>
        .
      </p>
    </div>
  );
}
