"use client";

import { useState } from "react";
import { site } from "@/lib/site";

const giros = [
  "Industria o planta",
  "Comercio",
  "Fraccionamiento o condominio",
  "Escuela",
  "Oficina o corporativo",
  "Constructora",
];

const campo =
  "w-full border border-line bg-white px-3.5 py-3 text-[0.98rem] placeholder:text-muted/60 focus:border-forest";

export default function Cotizador() {
  const [enviando, setEnviando] = useState(false);

  function armarMensaje(f: FormData) {
    const l = (k: string) => String(f.get(k) ?? "").trim();
    return [
      "Solicitud de cotización desde gren.com.mx",
      "",
      `Empresa: ${l("empresa")}`,
      `Contacto: ${l("nombre")}`,
      `Teléfono: ${l("telefono")}`,
      `Correo: ${l("correo")}`,
      `Giro: ${l("giro")}`,
      `Municipio: ${l("municipio")}`,
      l("mensaje") ? `\nQué necesitan:\n${l("mensaje")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function porWhatsApp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEnviando(true);
    const texto = armarMensaje(new FormData(e.currentTarget));
    window.open(`https://wa.me/${site.whatsapp.e164}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
    setEnviando(false);
  }

  function porCorreo(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.closest("form");
    if (!form) return;
    const texto = armarMensaje(new FormData(form));
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      "Solicitud de cotización — recolección de residuos"
    )}&body=${encodeURIComponent(texto)}`;
  }

  return (
    <form onSubmit={porWhatsApp} className="border border-line bg-white p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[0.88rem] font-semibold">Empresa</span>
          <input name="empresa" required autoComplete="organization" className={campo} placeholder="Razón social o nombre" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[0.88rem] font-semibold">Con quién hablamos</span>
          <input name="nombre" required autoComplete="name" className={campo} placeholder="Nombre y apellido" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[0.88rem] font-semibold">Teléfono</span>
          <input name="telefono" required type="tel" autoComplete="tel" inputMode="tel" className={campo} placeholder="33 0000 0000" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[0.88rem] font-semibold">Correo</span>
          <input name="correo" type="email" autoComplete="email" className={campo} placeholder="compras@empresa.com" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[0.88rem] font-semibold">Giro</span>
          <select name="giro" defaultValue={giros[0]} className={campo}>
            {giros.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[0.88rem] font-semibold">Municipio</span>
          <select name="municipio" defaultValue="Guadalajara" className={campo}>
            {["Guadalajara", "Zapopan", "Tlaquepaque", "Tlajomulco", "El Salto", "Otro"].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-[0.88rem] font-semibold">Qué necesitas recolectar</span>
        <textarea
          name="mensaje"
          rows={3}
          className={campo}
          placeholder="Ej. dos contenedores de cartón y despunte de plástico, recolección semanal."
        />
      </label>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={enviando}
          className="bg-forest px-6 py-3.5 font-semibold text-white transition-colors hover:bg-forest-dk disabled:opacity-60"
        >
          Mandar por WhatsApp
        </button>
        <button
          type="button"
          onClick={porCorreo}
          className="border border-line px-6 py-3.5 font-semibold transition-colors hover:border-forest hover:text-forest"
        >
          Mandar por correo
        </button>
      </div>

      <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
        Contestamos el mismo día hábil. Si prefieres, marca al{" "}
        <a href={`tel:${site.phone.e164}`} className="cifra font-semibold text-forest underline underline-offset-2">
          {site.phone.display}
        </a>
        .
      </p>
    </form>
  );
}
