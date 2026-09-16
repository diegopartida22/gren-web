import type Lenis from "lenis";

/**
 * Puente entre el motor de scroll y el resto de la interfaz.
 *
 * Lenis lo arranca `componentes/Animaciones.tsx`, pero el encabezado necesita
 * frenarlo cuando abre el menú de teléfono. Pasarlo por contexto de React
 * obligaría a volver cliente a media página; con este registro de un solo
 * módulo, quien lo necesita lo pide y ya.
 *
 * Todo lo de aquí funciona también cuando Lenis no existe —sin JavaScript o
 * con `prefers-reduced-motion`—, simplemente no hace nada.
 */

let instancia: Lenis | null = null;

export function registrarScroll(lenis: Lenis | null) {
  instancia = lenis;
}

/** Congela el scroll de la página. Se usa al abrir el menú de teléfono. */
export function detenerScroll() {
  instancia?.stop();
}

export function reanudarScroll() {
  instancia?.start();
}
