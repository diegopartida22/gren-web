import Link from "next/link";

/**
 * El botón del sitio, en un solo lugar.
 *
 * Antes cada sección repetía la misma cadena de clases de Tailwind y ya
 * empezaban a no coincidir entre ellas —una con `py-3.5`, otra con `py-3`—.
 * Aquí se define una vez y todos los botones del sitio se mueven igual.
 *
 * El movimiento es deliberadamente corto: 2 px de levantada y una sombra que
 * se abre. Alcanza para que se sienta vivo bajo el cursor sin convertir un
 * botón de "llamar" en un juguete. Con `prefers-reduced-motion` no se levanta
 * ninguno: quedan los cambios de color, que es lo que de verdad comunica.
 */

type Variante = "primario" | "secundario" | "claro";
type Tamano = "md" | "lg";

const BASE =
  "group relative inline-flex items-center justify-center gap-2 rounded-xl text-center font-semibold " +
  "transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out " +
  "hover:-translate-y-0.5 active:translate-y-0 active:duration-75 " +
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0";

const VARIANTES: Record<Variante, string> = {
  primario:
    "bg-verde text-white shadow-[0_1px_2px_rgba(11,61,23,0.18)] " +
    "hover:bg-verde-oscuro hover:shadow-[0_12px_26px_-14px_rgba(0,122,18,0.9)]",
  secundario:
    "border border-borde bg-white text-tinta " +
    "hover:border-tinta hover:shadow-[0_12px_26px_-16px_rgba(21,25,27,0.65)]",
  // Para la banda verde oscuro. Va como variante y no como `className` suelto
  // porque `text-white` y `text-verde-oscuro` son la misma propiedad: cuál
  // gana lo decide el orden en la hoja generada, no el orden en que se
  // escriban, y el botón salía con letras blancas sobre fondo blanco.
  claro:
    "bg-white text-verde-oscuro shadow-[0_1px_2px_rgba(0,0,0,0.25)] " +
    "hover:bg-hueso hover:shadow-[0_12px_26px_-12px_rgba(0,0,0,0.85)]",
};

const TAMANOS: Record<Tamano, string> = {
  md: "px-5 py-3 text-[0.95rem]",
  lg: "px-6 py-3.5",
};

function Flecha() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
    >
      <path
        d="M2.5 8h11m0 0L9.5 4m4 4l-4 4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Props = {
  children: React.ReactNode;
  href?: string;
  variante?: Variante;
  tamano?: Tamano;
  /** Agrega la flecha que se desliza al pasar el cursor. */
  flecha?: boolean;
  /** Ocupa todo el ancho disponible. Útil en teléfono. */
  ancho?: boolean;
  className?: string;
  // Sólo cuando se usa como <button>.
  tipo?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
};

export default function Boton({
  children,
  href,
  variante = "primario",
  tamano = "lg",
  flecha = false,
  ancho = false,
  className = "",
  tipo,
  onClick,
  disabled,
  ...resto
}: Props) {
  const clases = [
    BASE,
    VARIANTES[variante],
    TAMANOS[tamano],
    ancho ? "w-full" : "",
    disabled ? "opacity-60 hover:translate-y-0" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const contenido = (
    <>
      {children}
      {flecha && <Flecha />}
    </>
  );

  if (!href) {
    return (
      <button
        type={tipo ?? "button"}
        onClick={onClick}
        disabled={disabled}
        className={clases}
        {...resto}
      >
        {contenido}
      </button>
    );
  }

  // `tel:`, `mailto:` y las direcciones externas no pasan por el enrutador de
  // Next: no son navegaciones dentro del sitio.
  const externo = /^(tel:|mailto:|https?:)/.test(href);

  if (externo) {
    const fuera = href.startsWith("http");
    return (
      <a
        href={href}
        onClick={onClick}
        className={clases}
        {...(fuera ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...resto}
      >
        {contenido}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={clases} {...resto}>
      {contenido}
    </Link>
  );
}
