"use client";

import { useEffect, useState } from "react";
import { site, telHref, waHref } from "@/lib/site";

const enlaces = [
  { href: "#modelo", texto: "El trato" },
  { href: "#materiales", texto: "Materiales" },
  { href: "#servicios", texto: "Servicios" },
  { href: "#cobertura", texto: "Cobertura" },
  { href: "#preguntas", texto: "Preguntas" },
];

export default function Header() {
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    document.body.style.overflow = abierto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [abierto]);

  return (
    <header className="sticky top-0 z-50 border-b border-hueso/10 bg-tinta/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[110rem] items-center gap-6 px-5 sm:px-8">
        <a href="#contenido" className="flex shrink-0 items-center gap-2.5" aria-label={`${site.name} — inicio`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.png" alt="Gren" width={78} height={26} className="h-[22px] w-auto" />
          <span className="hidden text-[0.72rem] leading-tight text-acero sm:block">
            {site.tagline}
          </span>
        </a>

        <nav aria-label="Principal" className="ml-auto hidden lg:block">
          <ul className="flex items-center gap-7">
            {enlaces.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  className="relative py-2 text-[0.9rem] font-medium text-hueso/75 transition-colors duration-150 hover:text-hueso"
                >
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href={telHref}
            className="hidden text-[0.9rem] font-semibold text-hueso transition-colors duration-150 hover:text-verde md:block"
          >
            {site.phone.display}
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden bg-verde px-4 py-2.5 text-[0.88rem] font-semibold text-tinta transition-colors duration-150 hover:bg-hueso sm:block"
          >
            Cotizar
          </a>
          <button
            type="button"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            className="flex h-10 w-10 items-center justify-center text-hueso lg:hidden"
          >
            <span className="sr-only">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
            <span aria-hidden className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  abierto ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[2px] w-full bg-current transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  abierto ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {abierto && (
        <div id="menu-movil" className="border-t border-hueso/10 bg-tinta lg:hidden">
          <ul className="mx-auto max-w-[110rem] px-5 pb-5 pt-2 sm:px-8">
            {enlaces.map((e) => (
              <li key={e.href} className="border-b border-hueso/10 last:border-0">
                <a
                  href={e.href}
                  onClick={() => setAbierto(false)}
                  className="rotulo block py-3.5 text-[1.5rem] text-hueso"
                >
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
