"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site, telHref, waHref } from "@/lib/site";

const nav = [
  { href: "#servicios", label: "Servicios" },
  { href: "#materiales", label: "Materiales" },
  { href: "#zonas", label: "Zonas" },
  { href: "#proceso", label: "Cómo empezamos" },
  { href: "#preguntas", label: "Preguntas" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center gap-6 px-5 sm:px-8">
        <a href="#top" className="shrink-0" aria-label="Gren, inicio">
          <Image src="/img/logo.png" alt="Gren — Hablamos verde" width={297} height={125} priority className="h-9 w-auto" />
        </a>

        <nav aria-label="Principal" className="ml-auto hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-[0.95rem] font-medium text-ink/75 transition-colors hover:text-forest"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a
            href={telHref}
            className="hidden rounded-sm px-2 py-1 text-[0.95rem] font-semibold text-ink transition-colors hover:text-forest sm:block cifra"
          >
            {site.phone.display}
          </a>
          <a
            href="#cotizar"
            className="hidden rounded-sm bg-forest px-4 py-2.5 text-[0.9rem] font-semibold text-white transition-colors hover:bg-forest-dk sm:block"
          >
            Cotizar servicio
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm border border-line bg-white px-3 py-2.5 text-[0.9rem] font-semibold text-ink transition-colors hover:border-forest hover:text-forest sm:hidden"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-line bg-white lg:hidden"
          >
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
            <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true" fill="none">
              {open ? (
                <path d="M2 2l14 10M16 2L2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" strokeWidth="2" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="menu-movil"
        hidden={!open}
        className="border-t border-line bg-paper px-5 pb-6 pt-2 sm:px-8 lg:hidden"
      >
        <ul className="divide-y divide-line-soft">
          {nav.map((n) => (
            <li key={n.href}>
              <a onClick={() => setOpen(false)} href={n.href} className="block py-3.5 text-lg font-semibold">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          onClick={() => setOpen(false)}
          href="#cotizar"
          className="mt-5 block rounded-sm bg-forest px-4 py-3.5 text-center font-semibold text-white"
        >
          Cotizar servicio
        </a>
      </div>
    </header>
  );
}
