"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { sitio, enlaceWhatsapp } from "@/contenido/sitio";
import {
  COTIZACION_VACIA,
  FRECUENCIAS,
  GIROS,
  MATERIALES_FORM,
  MUNICIPIOS_FORM,
  NECESIDADES,
  resumen,
  validarPaso,
  type Cotizacion,
  type Errores,
} from "@/lib/cotizacion";

const TITULOS = [
  "¿Qué necesitas?",
  "Cuéntanos del negocio",
  "¿Cada cuándo y qué separas?",
  "¿A dónde te contestamos?",
];

/** Tarjeta de opción. Por dentro es un checkbox o un radio de verdad, sólo que
 *  escondido: así el teclado, el lector de pantalla y el estado los maneja el
 *  navegador y no hay que reinventarlos con `div` y `onClick`. */
function Opcion({
  tipo,
  name,
  valor,
  marcado,
  alCambiar,
}: {
  tipo: "checkbox" | "radio";
  name: string;
  valor: string;
  marcado: boolean;
  alCambiar: (valor: string) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-borde bg-white px-4 py-3.5 transition-colors duration-200 hover:border-gris has-[:checked]:border-verde has-[:checked]:bg-verde-tenue has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-verde">
      <input
        type={tipo}
        name={name}
        value={valor}
        checked={marcado}
        onChange={() => alCambiar(valor)}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 ${
          tipo === "radio" ? "rounded-full" : "rounded-[0.3rem]"
        } ${marcado ? "border-verde bg-verde" : "border-borde bg-white"}`}
      >
        {marcado && (
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
            <path
              d="M1.5 5.8L4 8.3L9.5 2.8"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
      <span className="text-[0.975rem]">{valor}</span>
    </label>
  );
}

function MensajeError({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-[0.9rem] font-medium text-[#b42318]">
      {texto}
    </p>
  );
}

export default function Formulario() {
  const [paso, setPaso] = useState(0);
  const [datos, setDatos] = useState<Cotizacion>(COTIZACION_VACIA);
  const [errores, setErrores] = useState<Errores>({});
  const [enviando, setEnviando] = useState(false);
  const [listo, setListo] = useState<null | { correoEnviado: boolean }>(null);
  const [fallo, setFallo] = useState("");
  const encabezadoPaso = useRef<HTMLHeadingElement>(null);
  const encabezadoFinal = useRef<HTMLHeadingElement>(null);

  // Al enviar, la tarjeta se encoge de golpe: quien apretó el botón hasta
  // abajo se queda mirando el pie de página y no ve la confirmación. Se
  // sube el foco al título de "gracias" para que la vea y para que el
  // lector de pantalla la anuncie.
  useEffect(() => {
    if (listo) encabezadoFinal.current?.focus();
  }, [listo]);

  const actualizar = <C extends keyof Cotizacion>(campo: C, valor: Cotizacion[C]) => {
    setDatos((d) => ({ ...d, [campo]: valor }));
    // El error de un campo se borra en cuanto la persona lo toca: dejarlo en
    // rojo mientras ya lo está corrigiendo es regañar de más.
    setErrores((e) => ({ ...e, [campo]: undefined }));
  };

  const alternar = (campo: "necesidades" | "materiales", valor: string) => {
    const actual = datos[campo];
    actualizar(
      campo,
      actual.includes(valor) ? actual.filter((v) => v !== valor) : [...actual, valor]
    );
  };

  const irAPaso = (nuevo: number) => {
    setPaso(nuevo);
    // Mover el foco al título del paso: sin esto, quien navega con teclado o
    // lector de pantalla se queda en el botón y no se entera de que cambió.
    requestAnimationFrame(() => encabezadoPaso.current?.focus());
  };

  const siguiente = () => {
    const e = validarPaso(paso, datos);
    if (Object.keys(e).length > 0) {
      setErrores(e);
      return;
    }
    irAPaso(paso + 1);
  };

  const enviar = async () => {
    const e = validarPaso(3, datos);
    if (Object.keys(e).length > 0) {
      setErrores(e);
      return;
    }

    setEnviando(true);
    setFallo("");

    try {
      const res = await fetch("/api/cotizacion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(datos),
      });
      const cuerpo = await res.json();

      if (!res.ok) {
        setFallo(cuerpo?.mensaje ?? "No pudimos registrar tu solicitud.");
        return;
      }

      setListo({ correoEnviado: Boolean(cuerpo?.correoEnviado) });
    } catch {
      setFallo("Se cayó la conexión antes de mandar la solicitud.");
    } finally {
      setEnviando(false);
    }
  };

  if (listo) {
    return (
      <div className="rounded-2xl border border-borde bg-white p-6 sm:p-10">
        <p className="text-[0.95rem] font-medium text-verde">Solicitud recibida</p>
        <h3
          ref={encabezadoFinal}
          tabIndex={-1}
          className="mt-2 scroll-mt-28 text-2xl font-semibold outline-none sm:text-3xl"
        >
          Gracias, {datos.nombre.split(" ")[0]}. Te contestamos hoy mismo.
        </h3>
        <p className="mt-4 text-gris">
          Un asesor de Gren te marca al {datos.telefono} en horario de oficina para
          ver volumen y frecuencia. Si tienes prisa, márcanos tú:
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={sitio.telefono.enlace}
            className="rounded-xl bg-verde px-6 py-3.5 text-center font-semibold text-white transition-colors duration-200 hover:bg-verde-oscuro"
          >
            Llamar {sitio.telefono.visible}
          </a>
          <a
            href={enlaceWhatsapp(listo.correoEnviado ? undefined : resumen(datos))}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-borde px-6 py-3.5 text-center font-semibold text-tinta transition-colors duration-200 hover:border-tinta"
          >
            Escribir por WhatsApp
          </a>
        </div>

        {!listo.correoEnviado && (
          /*
            Sin llave de Resend el correo no sale, pero el prospecto no tiene
            por qué enterarse de un problema de configuración: se le ofrece
            WhatsApp con su resumen ya escrito y no se pierde el contacto.
          */
          <p className="mt-6 text-[0.95rem] text-gris">
            El botón de WhatsApp ya lleva tu información escrita: con mandarlo es
            suficiente.
          </p>
        )}
      </div>
    );
  }

  const ultimo = paso === 3;

  return (
    <div className="rounded-2xl border border-borde bg-white p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[0.9rem] font-medium text-gris">Paso {paso + 1} de 4</p>
        <p className="text-[0.9rem] text-gris">Toma dos minutos</p>
      </div>

      <div
        className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-hueso"
        role="progressbar"
        aria-valuenow={paso + 1}
        aria-valuemin={1}
        aria-valuemax={4}
        aria-label="Avance del formulario"
      >
        <div
          className="h-full rounded-full bg-verde transition-[width] duration-300 ease-out"
          style={{ width: `${((paso + 1) / 4) * 100}%` }}
        />
      </div>

      <h3
        ref={encabezadoPaso}
        tabIndex={-1}
        className="mt-7 text-2xl font-semibold outline-none sm:text-[1.7rem]"
      >
        {TITULOS[paso]}
      </h3>

      <form
        onSubmit={(ev) => {
          ev.preventDefault();
          if (ultimo) enviar();
          else siguiente();
        }}
        noValidate
      >
        {/* Campo trampa: invisible para una persona, irresistible para un robot
            que llena todo lo que encuentra. El servidor descarta el envío si
            viene lleno. */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="apellido">No llenar este campo</label>
          <input
            id="apellido"
            name="apellido"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={datos.apellido}
            onChange={(ev) => actualizar("apellido", ev.target.value)}
          />
        </div>

        {paso === 0 && (
          <fieldset className="mt-5">
            <legend className="text-[0.975rem] text-gris">
              Puedes marcar más de una.
            </legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {NECESIDADES.map((n) => (
                <Opcion
                  key={n}
                  tipo="checkbox"
                  name="necesidades"
                  valor={n}
                  marcado={datos.necesidades.includes(n)}
                  alCambiar={(v) => alternar("necesidades", v)}
                />
              ))}
            </div>
            <MensajeError id="error-necesidades" texto={errores.necesidades} />
          </fieldset>
        )}

        {paso === 1 && (
          <>
            <fieldset className="mt-5">
              <legend className="text-[0.975rem] font-medium">
                ¿A qué se dedica?
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {GIROS.map((g) => (
                  <Opcion
                    key={g}
                    tipo="radio"
                    name="giro"
                    valor={g}
                    marcado={datos.giro === g}
                    alCambiar={(v) => actualizar("giro", v)}
                  />
                ))}
              </div>
              <MensajeError id="error-giro" texto={errores.giro} />
            </fieldset>

            <fieldset className="mt-7">
              <legend className="text-[0.975rem] font-medium">
                ¿En qué municipio están?
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {MUNICIPIOS_FORM.map((m) => (
                  <Opcion
                    key={m}
                    tipo="radio"
                    name="municipio"
                    valor={m}
                    marcado={datos.municipio === m}
                    alCambiar={(v) => actualizar("municipio", v)}
                  />
                ))}
              </div>
              <MensajeError id="error-municipio" texto={errores.municipio} />
            </fieldset>
          </>
        )}

        {paso === 2 && (
          <>
            <fieldset className="mt-5">
              <legend className="text-[0.975rem] font-medium">
                ¿Cada cuándo tendríamos que pasar?
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {FRECUENCIAS.map((f) => (
                  <Opcion
                    key={f}
                    tipo="radio"
                    name="frecuencia"
                    valor={f}
                    marcado={datos.frecuencia === f}
                    alCambiar={(v) => actualizar("frecuencia", v)}
                  />
                ))}
              </div>
              <MensajeError id="error-frecuencia" texto={errores.frecuencia} />
            </fieldset>

            <fieldset className="mt-7">
              <legend className="text-[0.975rem] font-medium">
                ¿Qué materiales separan hoy?{" "}
                <span className="font-normal text-gris">(opcional)</span>
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {MATERIALES_FORM.map((m) => (
                  <Opcion
                    key={m}
                    tipo="checkbox"
                    name="materiales"
                    valor={m}
                    marcado={datos.materiales.includes(m)}
                    alCambiar={(v) => alternar("materiales", v)}
                  />
                ))}
              </div>
            </fieldset>
          </>
        )}

        {paso === 3 && (
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Campo
              id="empresa"
              etiqueta="Empresa"
              valor={datos.empresa}
              alCambiar={(v) => actualizar("empresa", v)}
              error={errores.empresa}
              autoComplete="organization"
            />
            <Campo
              id="nombre"
              etiqueta="Tu nombre"
              valor={datos.nombre}
              alCambiar={(v) => actualizar("nombre", v)}
              error={errores.nombre}
              autoComplete="name"
            />
            <Campo
              id="telefono"
              etiqueta="Teléfono"
              tipo="tel"
              inputMode="tel"
              valor={datos.telefono}
              alCambiar={(v) => actualizar("telefono", v)}
              error={errores.telefono}
              autoComplete="tel"
            />
            <Campo
              id="correo"
              etiqueta="Correo"
              opcional
              tipo="email"
              inputMode="email"
              valor={datos.correo}
              alCambiar={(v) => actualizar("correo", v)}
              error={errores.correo}
              autoComplete="email"
            />

            <div className="sm:col-span-2">
              <label htmlFor="comentario" className="block text-[0.975rem] font-medium">
                ¿Algo más que debamos saber?{" "}
                <span className="font-normal text-gris">(opcional)</span>
              </label>
              <textarea
                id="comentario"
                rows={3}
                value={datos.comentario}
                onChange={(ev) => actualizar("comentario", ev.target.value)}
                className="mt-2 w-full rounded-xl border border-borde px-4 py-3 text-[0.975rem] outline-none transition-colors duration-200 focus:border-verde"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] text-gris">
                <input
                  type="checkbox"
                  checked={datos.privacidad}
                  onChange={(ev) => actualizar("privacidad", ev.target.checked)}
                  aria-describedby={errores.privacidad ? "error-privacidad" : undefined}
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[#007a12]"
                />
                <span>
                  Acepto el{" "}
                  <Link
                    href="/aviso-de-privacidad"
                    target="_blank"
                    className="font-medium text-verde underline underline-offset-2"
                  >
                    aviso de privacidad
                  </Link>{" "}
                  y que Gren me contacte por este medio.
                </span>
              </label>
              <MensajeError id="error-privacidad" texto={errores.privacidad} />
            </div>
          </div>
        )}

        {fallo && (
          <div
            role="alert"
            className="mt-6 rounded-xl border border-borde bg-hueso p-4 text-[0.95rem]"
          >
            <p className="font-medium">{fallo}</p>
            <p className="mt-1 text-gris">
              Márcanos al{" "}
              <a href={sitio.telefono.enlace} className="font-medium text-verde">
                {sitio.telefono.visible}
              </a>{" "}
              o escríbenos por{" "}
              <a
                href={enlaceWhatsapp(resumen(datos))}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-verde"
              >
                WhatsApp
              </a>
              .
            </p>
          </div>
        )}

        <div className="mt-8 flex items-center gap-3">
          {paso > 0 && (
            <button
              type="button"
              onClick={() => irAPaso(paso - 1)}
              className="rounded-xl border border-borde px-5 py-3.5 font-semibold text-tinta transition-colors duration-200 hover:border-tinta"
            >
              Atrás
            </button>
          )}
          <button
            type="submit"
            disabled={enviando}
            className="rounded-xl bg-verde px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-verde-oscuro disabled:opacity-60"
          >
            {ultimo ? (enviando ? "Enviando…" : "Enviar solicitud") : "Continuar"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Campo({
  id,
  etiqueta,
  valor,
  alCambiar,
  error,
  tipo = "text",
  inputMode,
  autoComplete,
  opcional,
}: {
  id: string;
  etiqueta: string;
  valor: string;
  alCambiar: (v: string) => void;
  error?: string;
  tipo?: string;
  inputMode?: "tel" | "email" | "text";
  autoComplete?: string;
  opcional?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[0.975rem] font-medium">
        {etiqueta}{" "}
        {opcional && <span className="font-normal text-gris">(opcional)</span>}
      </label>
      <input
        id={id}
        type={tipo}
        inputMode={inputMode}
        autoComplete={autoComplete}
        value={valor}
        onChange={(ev) => alCambiar(ev.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `error-${id}` : undefined}
        className={`mt-2 w-full rounded-xl border px-4 py-3 text-[0.975rem] outline-none transition-colors duration-200 focus:border-verde ${
          error ? "border-[#b42318]" : "border-borde"
        }`}
      />
      <MensajeError id={`error-${id}`} texto={error} />
    </div>
  );
}
