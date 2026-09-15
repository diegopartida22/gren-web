import type { ComponentProps, ReactNode } from "react";

/**
 * Los botones de la página.
 *
 * Bloques rectangulares, sin radio: la referencia es la señalética industrial y
 * la etiqueta de material, no un botón de aplicación. Al pasar el cursor el
 * bloque se rellena de lado a lado, como si se marcara la casilla. El relleno
 * va con `transform`, y sólo en punteros finos para que en táctil no se dispare
 * con el tap.
 */
type Tono = "solido" | "linea" | "claro";

const base: Record<Tono, string> = {
  solido: "bg-verde text-tinta",
  linea: "bg-transparent text-hueso ring-1 ring-inset ring-hueso/40",
  claro: "bg-tinta text-hueso",
};

const relleno: Record<Tono, string> = {
  solido: "bg-tinta",
  linea: "bg-hueso",
  claro: "bg-verde",
};

const encima: Record<Tono, string> = {
  solido: "group-hover:text-hueso",
  linea: "group-hover:text-tinta",
  claro: "group-hover:text-tinta",
};

export default function Boton({
  tono = "solido",
  children,
  className = "",
  ...props
}: { tono?: Tono; children: ReactNode } & ComponentProps<"a">) {
  return (
    <a
      {...props}
      className={`group relative inline-flex items-center overflow-hidden px-6 py-4 ${base[tono]} ${className}`}
    >
      <span
        aria-hidden
        className={`absolute inset-0 origin-left scale-x-0 transition-transform duration-[240ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none ${relleno[tono]} pointer-fine:group-hover:scale-x-100`}
      />
      <span
        className={`rotulo rotulo-suelto relative text-[0.98rem] font-bold transition-colors duration-[240ms] ${encima[tono]}`}
      >
        {children}
      </span>
    </a>
  );
}
