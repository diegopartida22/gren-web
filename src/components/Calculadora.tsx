"use client";

import { useMemo, useState } from "react";

/* ------------------------------------------------------------------ *
 * Cifras ilustrativas para la maqueta. Sustituir por el tabulador real
 * de Gren antes de publicar: la cotización se arma sobre peso, volumen
 * y frecuencia, no sobre estos números.
 * ------------------------------------------------------------------ */
const VOLUMENES = [
  { id: "chico", label: "Hasta 5 m³", ayuda: "Oficina, escuela, comercio", base: 2400, factor: 1 },
  { id: "medio", label: "5 a 15 m³", ayuda: "Fraccionamiento, taller, nave chica", base: 5200, factor: 2.2 },
  { id: "grande", label: "Más de 15 m³", ayuda: "Planta o corporativo", base: 9800, factor: 4.2 },
] as const;

const MATERIALES = [
  { id: "carton", label: "Cartón", valor: 420 },
  { id: "papel", label: "Papel", valor: 260 },
  { id: "chatarra", label: "Chatarra", valor: 620 },
  { id: "plastico", label: "Plástico", valor: 300 },
  { id: "playo", label: "Playo y bolsa", valor: 180 },
  { id: "tarimas", label: "Tarimas", valor: 240 },
] as const;

const mxn = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

export default function Calculadora() {
  const [volumen, setVolumen] = useState<string>("medio");
  const [elegidos, setElegidos] = useState<string[]>(["carton", "playo"]);

  const { servicio, bonificacion, neto } = useMemo(() => {
    const v = VOLUMENES.find((x) => x.id === volumen) ?? VOLUMENES[1];
    const bono = MATERIALES.filter((m) => elegidos.includes(m.id)).reduce((s, m) => s + m.valor, 0) * v.factor;
    return { servicio: v.base, bonificacion: Math.round(bono), neto: Math.round(v.base - bono) };
  }, [volumen, elegidos]);

  const alternar = (id: string) =>
    setElegidos((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  return (
    <section
      aria-label="Estimador de factura"
      className="border border-line bg-white shadow-[0_1px_0_0_var(--color-line),0_18px_40px_-28px_rgba(23,32,26,0.45)]"
    >
      <div className="border-b border-line-soft px-6 pb-5 pt-6 sm:px-7">
        <h2 className="rotulo text-[1.45rem]">Cómo queda tu factura</h2>
        <p className="mt-1.5 text-[0.9rem] leading-snug text-muted">
          Cobramos la recolección y te compramos lo valorizable. Lo segundo se descuenta de lo primero.
        </p>
      </div>

      <div className="space-y-6 px-6 py-6 sm:px-7">
        <fieldset>
          <legend className="text-[0.95rem] font-semibold">Cuánto genera tu empresa al mes</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {VOLUMENES.map((v) => {
              const activo = v.id === volumen;
              return (
                <label
                  key={v.id}
                  className={`cursor-pointer border px-3.5 py-3 transition-colors ${
                    activo ? "border-forest bg-forest/[0.06]" : "border-line bg-white hover:border-taupe"
                  }`}
                >
                  <input
                    type="radio"
                    name="volumen"
                    value={v.id}
                    checked={activo}
                    onChange={() => setVolumen(v.id)}
                    className="sr-only"
                  />
                  <span className={`block text-[0.95rem] font-semibold ${activo ? "text-forest" : ""}`}>{v.label}</span>
                  <span className="mt-0.5 block text-[0.78rem] leading-tight text-muted">{v.ayuda}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-[0.95rem] font-semibold">Qué se puede separar</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {MATERIALES.map((m) => {
              const activo = elegidos.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => alternar(m.id)}
                  className={`border px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
                    activo
                      ? "border-forest bg-forest text-white"
                      : "border-line bg-white text-ink/80 hover:border-taupe"
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <dl className="cifra border-t border-line bg-paper px-6 py-5 text-[1.05rem] sm:px-7">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-muted">Servicio de recolección</dt>
          <dd className="font-medium">{mxn.format(servicio)}</dd>
        </div>
        <div className="mt-2.5 flex items-baseline justify-between gap-4">
          <dt className="text-muted">Te pagamos por tus materiales</dt>
          <dd className="font-medium text-forest">
            {bonificacion > 0 ? `− ${mxn.format(bonificacion)}` : mxn.format(0)}
          </dd>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4 border-t-2 border-ink pt-4">
          <dt className="rotulo text-[1.1rem]">Pagas al final</dt>
          <dd className="rotulo text-[2rem] text-forest">{mxn.format(neto)}</dd>
        </div>
      </dl>

      <p className="border-t border-line-soft px-6 py-4 text-[0.78rem] leading-relaxed text-muted sm:px-7">
        Ejemplo ilustrativo para entender el modelo. Tu cotización real se calcula sobre el peso y volumen que
        generas, la frecuencia de ruta y el precio de mercado del material el día del pesaje.
      </p>
    </section>
  );
}
