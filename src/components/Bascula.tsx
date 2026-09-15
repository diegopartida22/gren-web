"use client";

import { useMemo, useState } from "react";
import { waHref } from "@/lib/site";

/**
 * La báscula.
 *
 * No cotiza: no hay tarifas aquí y no se inventa ninguna. Lo que hace es
 * enseñar el modelo comercial de Gren —pagas por lo que generas, te bonifican
 * lo que vale— en forma de proporción. Las tres palancas son las reales del
 * negocio: cuánto generas, qué materiales salen, y qué tan separados salen.
 *
 * Los "rinde" son pesos relativos entre materiales, no precios: dicen que un
 * tambo de chatarra vale bastante más que uno de tarima. La cifra final sale
 * de la báscula de verdad, y así lo dice el texto.
 */

const GIROS = [
  { id: "oficina", label: "Oficina o escuela", valorizable: 0.5, nota: "Papel, archivo y cartón de paquetería." },
  { id: "comercio", label: "Comercio o bodega", valorizable: 0.68, nota: "Mucho cartón y playo de tarima." },
  { id: "planta", label: "Planta o maquila", valorizable: 0.82, nota: "Chatarra, purga de plástico y tarima." },
] as const;

const MATERIALES = [
  { id: "carton", label: "Cartón", rinde: 4 },
  { id: "chatarra", label: "Chatarra", rinde: 5 },
  { id: "plastico", label: "Plástico", rinde: 3 },
  { id: "papel", label: "Papel y archivo", rinde: 3 },
  { id: "playo", label: "Playo y bolsa", rinde: 2 },
  { id: "tarimas", label: "Tarimas", rinde: 1 },
] as const;

const SEPARACION = [
  { id: "revuelto", label: "Todo revuelto", factor: 0.5 },
  { id: "separado", label: "Separado por tipo", factor: 0.85 },
  { id: "compactado", label: "Separado y compactado", factor: 1 },
] as const;

const TOTAL_RINDE = MATERIALES.reduce((s, m) => s + m.rinde, 0);

export default function Bascula() {
  const [giro, setGiro] = useState<string>("planta");
  const [separacion, setSeparacion] = useState<string>("separado");
  const [activos, setActivos] = useState<string[]>(["carton", "chatarra", "playo"]);

  const lectura = useMemo(() => {
    const g = GIROS.find((x) => x.id === giro)!;
    const s = SEPARACION.find((x) => x.id === separacion)!;
    const parte = activos.reduce(
      (sum, id) => sum + (MATERIALES.find((m) => m.id === id)?.rinde ?? 0),
      0,
    );
    const centro = (parte / TOTAL_RINDE) * g.valorizable * s.factor * 100;
    const holgura = centro === 0 ? 0 : Math.max(4, centro * 0.18);
    const reparto = activos
      .map((id) => MATERIALES.find((m) => m.id === id)!)
      .sort((a, b) => b.rinde - a.rinde);
    return {
      centro,
      bajo: Math.max(0, Math.round(centro - holgura)),
      alto: Math.min(95, Math.round(centro + holgura)),
      giro: g,
      reparto,
      mayor: reparto[0]?.rinde ?? 1,
    };
  }, [giro, separacion, activos]);

  const alternar = (id: string) =>
    setActivos((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const vacio = activos.length === 0;

  return (
    <div className="reticula text-acero-osc relative overflow-hidden bg-hueso text-tinta">
      <div className="relative border-b border-tinta/15 px-6 py-5 sm:px-8">
        <p className="rotulo rotulo-suelto text-[1.6rem] text-tinta sm:text-[1.9rem]">
          Cuánto de tu factura se paga sola
        </p>
        <p className="medida mt-1.5 text-[0.9rem] leading-snug text-tinta/60">
          Mueve las tres palancas del contrato y mira cómo cambia la parte que cubre tu propio
          material.
        </p>
      </div>

      <div className="relative grid gap-px bg-tinta/12 md:grid-cols-[1.05fr_1fr]">
        {/* ------------------------------------------------------- controles */}
        <div className="bg-hueso px-6 py-6 sm:px-8">
          <fieldset>
            <legend className="text-[0.82rem] font-semibold text-tinta">1. Qué tipo de piso es</legend>
            <div className="mt-2.5 flex flex-col gap-px bg-tinta/12">
              {GIROS.map((g) => {
                const on = giro === g.id;
                return (
                  <label
                    key={g.id}
                    className={`flex cursor-pointer flex-col gap-0.5 px-3.5 py-2.5 transition-colors duration-150 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3 ${
                      on ? "bg-tinta text-hueso" : "bg-hueso-2 hover:bg-carton-cl"
                    }`}
                  >
                    <input
                      type="radio"
                      name="giro"
                      value={g.id}
                      checked={on}
                      onChange={() => setGiro(g.id)}
                      className="sr-only"
                    />
                    <span className="text-[0.92rem] font-semibold">{g.label}</span>
                    <span className={`text-[0.76rem] ${on ? "text-hueso/55" : "text-tinta/45"}`}>
                      {g.nota}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="text-[0.82rem] font-semibold text-tinta">
              2. Qué material sale de ahí
            </legend>
            <div className="mt-2.5 grid grid-cols-2 gap-px bg-tinta/12">
              {MATERIALES.map((m) => {
                const on = activos.includes(m.id);
                return (
                  <label
                    key={m.id}
                    className={`flex min-w-0 cursor-pointer items-center gap-2 px-3 py-2.5 transition-colors duration-150 ${
                      on ? "bg-tinta text-hueso" : "bg-hueso-2 hover:bg-carton-cl"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={on}
                      onChange={() => alternar(m.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={`h-2.5 w-2.5 shrink-0 transition-colors duration-150 ${
                        on ? "bg-verde" : "bg-tinta/20"
                      }`}
                    />
                    <span className="truncate text-[0.88rem] font-semibold">{m.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <legend className="text-[0.82rem] font-semibold text-tinta">3. Cómo sale</legend>
            <div className="mt-2.5 flex flex-wrap gap-px bg-tinta/12">
              {SEPARACION.map((s) => {
                const on = separacion === s.id;
                return (
                  <label
                    key={s.id}
                    className={`flex-1 cursor-pointer whitespace-nowrap px-3 py-2.5 text-center text-[0.84rem] font-semibold transition-colors duration-150 ${
                      on ? "bg-tinta text-hueso" : "bg-hueso-2 hover:bg-carton-cl"
                    }`}
                  >
                    <input
                      type="radio"
                      name="separacion"
                      value={s.id}
                      checked={on}
                      onChange={() => setSeparacion(s.id)}
                      className="sr-only"
                    />
                    {s.label}
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* --------------------------------------------------------- lectura */}
        <div className="flex flex-col justify-between bg-tinta px-6 py-6 text-hueso sm:px-8">
          <div className="flex flex-col">
            <p className="text-[0.82rem] font-semibold text-acero">Lectura</p>

            <p aria-live="polite" className="mt-3">
              {vacio ? (
                <span className="rotulo rotulo-suelto block text-[1.7rem] text-hueso/70">
                  Sin material separado no hay bonificación: pagas el servicio completo.
                </span>
              ) : (
                <span className="block">
                  <span className="cifra block text-[clamp(3.4rem,11vw,5.2rem)] leading-[0.82] text-verde">
                    {lectura.bajo}–{lectura.alto}
                    <span className="text-[0.42em] align-super">%</span>
                  </span>
                  <span className="medida-corta mt-2.5 block text-[0.95rem] leading-snug text-hueso/70">
                    de tu servicio se cubre con lo que hoy tiras.
                  </span>
                </span>
              )}
            </p>

            {/* La barra es la báscula: se asienta cuando cambias una palanca. */}
            <div className="mt-6">
              <div className="flex h-9 w-full overflow-hidden bg-tinta-2 ring-1 ring-inset ring-hueso/12">
                <div
                  className="h-full origin-left bg-verde transition-transform duration-[420ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{ width: "100%", transform: `scaleX(${lectura.centro / 100})` }}
                />
              </div>
              <div className="mt-2 flex justify-between text-[0.76rem] text-acero">
                <span>Bonificación por material</span>
                <span>Lo que facturas</span>
              </div>
            </div>

            {/* De dónde sale la cifra: el reparto entre los materiales que
                elegiste, ordenados por cuánto mueven la aguja. */}
            {!vacio && (
              <ul className="mt-7 flex flex-col gap-2.5">
                {lectura.reparto.map((m) => (
                  <li key={m.id} className="grid grid-cols-[8.5rem_1fr] items-center gap-3">
                    <span className="truncate text-[0.84rem] text-hueso/75">{m.label}</span>
                    <span aria-hidden className="h-1.5 w-full bg-tinta-2">
                      <span
                        className="block h-full origin-left bg-verde/70 transition-transform duration-[420ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
                        style={{ transform: `scaleX(${m.rinde / lectura.mayor})` }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-7 border-t border-hueso/12 pt-4">
            <p className="text-[0.78rem] leading-relaxed text-acero">
              Esto ilustra el modelo, no es una tarifa. El monto real se define con el peso
              registrado en cada recolección y se aplica como bonificación al cierre del periodo.
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-baseline gap-3 border-b-2 border-verde pb-1 text-[0.95rem] font-semibold text-hueso transition-colors duration-150 hover:text-verde"
            >
              Que pasen a pesar lo que generas
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
