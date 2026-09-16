"use client";

import { useEffect } from "react";
import gsap from "gsap";

/**
 * Única isla de JavaScript para animación de todo el sitio.
 *
 * En vez de envolver cada sección en un componente de cliente —lo que obligaría
 * a mandar al navegador el árbol entero— este componente busca los elementos
 * marcados con `data-anim` y los anima desde afuera. Así el resto del sitio se
 * queda como componentes de servidor: HTML plano, sin JavaScript.
 *
 * `data-anim-grupo` escalona a los hijos de una lista; sin él, el elemento
 * entra solo.
 *
 * Quién dispara: un IntersectionObserver, no ScrollTrigger de GSAP. Se probó
 * con ScrollTrigger y se quedaban bloques invisibles: calcula las posiciones de
 * arranque una vez y hay que refrescarlo cuando la página cambia de alto, que
 * aquí pasa todo el tiempo porque las fotos de abajo se cargan diferidas. El
 * observador trabaja contra el viewport real, sin posiciones cacheadas, así que
 * no hay nada que refrescar. GSAP se queda con lo que hace bien: la transición.
 */
export default function Animaciones() {
  useEffect(() => {
    const elementos = gsap.utils.toArray<HTMLElement>("[data-anim]");
    if (elementos.length === 0) return;

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Si la persona pidió menos movimiento, se destapa todo de golpe: el
    // contenido completo, sin transición y sin esperar a ningún scroll.
    if (quieto.matches) {
      gsap.set(elementos, { opacity: 1, y: 0 });
      return;
    }

    const objetivosDe = (el: HTMLElement) =>
      el.hasAttribute("data-anim-grupo") ? Array.from(el.children) : [el];

    for (const el of elementos) {
      if (el.hasAttribute("data-anim-grupo")) gsap.set(el, { opacity: 1 });
      gsap.set(objetivosDe(el), { opacity: 0, y: 16 });
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue;

          const el = entrada.target as HTMLElement;
          // Una sola vez: al entrar se deja de observar y ya no vuelve a
          // animarse aunque la persona suba y baje.
          observador.unobserve(el);

          const objetivos = objetivosDe(el);
          gsap.to(objetivos, {
            opacity: 1,
            y: 0,
            duration: 0.45,
            ease: "power2.out",
            stagger: objetivos.length > 1 ? 0.06 : 0,
          });
        }
      },
      {
        // Empieza cuando falta poco para que entre. El margen negativo abajo
        // evita que un bloque se anime justo en el borde inferior, donde la
        // animación se ve a destiempo en teléfono.
        rootMargin: "0px 0px -12% 0px",
        threshold: 0,
      }
    );

    for (const el of elementos) observador.observe(el);

    return () => observador.disconnect();
  }, []);

  return null;
}
