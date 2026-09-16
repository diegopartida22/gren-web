"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { sitio } from "@/contenido/sitio";
import { detenerScroll, reanudarScroll } from "@/lib/scroll";
import Boton from "./Boton";

const enlaces = [
  { texto: "Servicios", href: "/#servicios" },
  { texto: "Materiales", href: "/#materiales" },
  { texto: "Zonas", href: "/#zonas" },
  { texto: "Preguntas", href: "/#preguntas" },
];

export default function Encabezado() {
  const [abierto, setAbierto] = useState(false);
  const [compacto, setCompacto] = useState(false);

  /*
    Al bajar, la barra se encoge y se despega del contenido con una sombra.
    Es la única señal de que la página se movió, y de paso devuelve 16 px de
    alto en teléfono, que es donde más se notan.
  */
  useEffect(() => {
    const alRodar = () => setCompacto(window.scrollY > 24);
    alRodar();
    window.addEventListener("scroll", alRodar, { passive: true });
    return () => window.removeEventListener("scroll", alRodar);
  }, []);

  // El menú de teléfono ocupa la pantalla completa; si el fondo sigue
  // corriendo, al cerrarlo la persona aparece en otro punto de la página.
  // Con Lenis no basta `overflow: hidden`, porque escucha la rueda del ratón
  // por su cuenta: hay que frenarlo a él también.
  useEffect(() => {
    if (abierto) {
      document.body.style.overflow = "hidden";
      detenerScroll();
    } else {
      document.body.style.overflow = "";
      reanudarScroll();
    }

    return () => {
      document.body.style.overflow = "";
      reanudarScroll();
    };
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return;
    const alEscapar = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierto(false);
    };
    window.addEventListener("keydown", alEscapar);
    return () => window.removeEventListener("keydown", alEscapar);
  }, [abierto]);

  return (
    <header
      className={[
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ease-out",
        compacto
          ? "border-borde bg-white/92 shadow-[0_6px_24px_-20px_rgba(21,25,27,0.9)] backdrop-blur-md"
          : "border-transparent bg-white",
      ].join(" ")}
    >
      <div
        className={[
          "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6",
          "transition-[height] duration-300 ease-out motion-reduce:transition-none",
          compacto ? "h-16" : "h-18",
        ].join(" ")}
      >
        <Link href="/" className="flex items-center" aria-label="Gren, inicio">
          <Image
            src="/img/logo.png"
            alt="Gren"
            width={297}
            height={125}
            priority
            className={[
              "w-auto transition-[height] duration-300 ease-out motion-reduce:transition-none",
              compacto ? "h-8" : "h-9",
            ].join(" ")}
          />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="group relative py-1 text-[0.95rem] font-medium text-gris transition-colors duration-200 hover:text-tinta"
            >
              {e.texto}
              {/* Subrayado que crece desde la izquierda. Es decorativo: el
                  cambio de color ya comunica el hover por sí solo. */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-verde transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={sitio.telefono.enlace}
            className="text-[0.95rem] font-medium text-tinta transition-colors duration-200 hover:text-verde"
          >
            {sitio.telefono.visible}
          </a>
          <Boton href="/#cotizar" tamano="md" className="px-4 py-2.5">
            Cotizar
          </Boton>
        </div>

        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-tinta lg:hidden"
        >
          <span className="sr-only">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" fill="none">
            {abierto ? (
              <path d="M5 5l12 12M17 5L5 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {abierto && (
        <div id="menu-movil" className="border-t border-borde bg-white lg:hidden">
          <nav aria-label="Principal" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
            <ul className="flex flex-col">
              {enlaces.map((e) => (
                <li key={e.href}>
                  <Link
                    href={e.href}
                    onClick={() => setAbierto(false)}
                    className="flex items-center justify-between border-b border-borde py-3.5 text-lg font-medium text-tinta"
                  >
                    {e.texto}
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      className="text-gris"
                    >
                      <path
                        d="M2.5 8h11m0 0L9.5 4m4 4l-4 4"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3">
              <Boton href="/#cotizar" ancho onClick={() => setAbierto(false)}>
                Cotizar
              </Boton>
              <Boton href={sitio.telefono.enlace} variante="secundario" ancho>
                Llamar {sitio.telefono.visible}
              </Boton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
