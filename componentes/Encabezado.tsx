"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { sitio } from "@/contenido/sitio";

const enlaces = [
  { texto: "Servicios", href: "/#servicios" },
  { texto: "Materiales", href: "/#materiales" },
  { texto: "Zonas", href: "/#zonas" },
  { texto: "Preguntas", href: "/#preguntas" },
];

export default function Encabezado() {
  const [abierto, setAbierto] = useState(false);

  // El menú de teléfono ocupa la pantalla completa; si el fondo sigue
  // corriendo, al cerrarlo la persona aparece en otro punto de la página.
  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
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
    <header className="sticky top-0 z-40 border-b border-borde bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center" aria-label="Gren, inicio">
          <Image
            src="/img/logo.png"
            alt="Gren"
            width={297}
            height={125}
            priority
            className="h-9 w-auto"
          />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="text-[0.95rem] font-medium text-gris transition-colors duration-200 hover:text-tinta"
            >
              {e.texto}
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
          <Link
            href="/#cotizar"
            className="rounded-xl bg-verde px-4 py-2.5 text-[0.95rem] font-semibold text-white transition-colors duration-200 hover:bg-verde-oscuro"
          >
            Cotizar
          </Link>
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
                    className="block border-b border-borde py-3.5 text-lg font-medium text-tinta"
                  >
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3">
              <Link
                href="/#cotizar"
                onClick={() => setAbierto(false)}
                className="rounded-xl bg-verde px-4 py-3.5 text-center font-semibold text-white"
              >
                Cotizar
              </Link>
              <a
                href={sitio.telefono.enlace}
                className="rounded-xl border border-borde px-4 py-3.5 text-center font-semibold text-tinta"
              >
                Llamar {sitio.telefono.visible}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
