"use client";

import { useEffect } from "react";
import gsap from "gsap";
import Lenis from "lenis";
import { registrarScroll } from "@/lib/scroll";

/**
 * Única isla de JavaScript para el movimiento de todo el sitio.
 *
 * En vez de envolver cada sección en un componente de cliente —lo que obligaría
 * a mandar al navegador el árbol entero— este componente busca elementos por
 * atributo y los anima desde afuera. El resto del sitio se queda como
 * componentes de servidor: HTML plano, sin JavaScript.
 *
 * Lo que maneja, por atributo:
 *
 *   data-entrada        entra solo al cargar, escalonando a sus hijos (el hero)
 *   data-anim           entra al asomarse en pantalla
 *   data-anim-grupo     escalona a los hijos en vez de mover el bloque entero
 *   data-anim="escala"  variante: además de subir, crece desde 96 %
 *   data-linea          la línea que se dibuja entre los pasos
 *   data-parallax="0.1" capa que se mueve más lento que el scroll
 *   data-acordeon       <details> que abre y cierra con altura animada
 *
 * Quién dispara las entradas: un IntersectionObserver, no ScrollTrigger. Se
 * probó con ScrollTrigger y se quedaban bloques invisibles: calcula las
 * posiciones de arranque una vez y hay que refrescarlo cuando la página cambia
 * de alto, que aquí pasa todo el tiempo porque las fotos de abajo se cargan
 * diferidas. El observador trabaja contra el viewport real, sin posiciones
 * guardadas. GSAP se queda con lo que hace bien: la transición.
 *
 * Con `prefers-reduced-motion: reduce` no arranca nada: ni Lenis, ni parallax,
 * ni entradas. El contenido aparece completo y el acordeón abre de golpe.
 */

/*
  Ojo con el desfase de las anclas: Lenis ya descuenta por su cuenta el
  `scroll-padding-top` del contenedor y el `scroll-margin-top` del destino
  (ver `scrollTo` en lenis.mjs). Pasarle además un `offset` propio hacía que
  el encabezado se descontara tres veces y la sección quedara 264 px abajo.
  Por eso aquí no se pasa nada: el único lugar donde vive esa medida es
  `scroll-padding-top` en globals.css, igual que para el scroll nativo.
*/

export default function Animaciones() {
  useEffect(() => {
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const limpieza: Array<() => void> = [];

    /* ---------------------------------------------------------------
       1. Entradas: lo que estaba escondido esperando su turno.
       --------------------------------------------------------------- */
    const bloques = gsap.utils.toArray<HTMLElement>("[data-anim]");
    const entradas = gsap.utils.toArray<HTMLElement>("[data-entrada]");
    const lineas = gsap.utils.toArray<HTMLElement>("[data-linea]");

    // Un bloque marcado como grupo anima a sus hijos uno tras otro; si no,
    // se mueve él completo.
    const objetivosDe = (el: HTMLElement) =>
      el.hasAttribute("data-anim-grupo")
        ? (Array.from(el.children) as HTMLElement[])
        : [el];

    if (quieto) {
      // Se destapa todo de golpe: contenido completo, sin transición y sin
      // esperar a ningún scroll.
      gsap.set([...bloques, ...entradas.flatMap((e) => Array.from(e.children))], {
        opacity: 1,
        y: 0,
        scale: 1,
      });
      gsap.set(lineas, { scaleX: 1 });
    } else {
      const inicial = (el: HTMLElement) =>
        el.dataset.anim === "escala"
          ? { opacity: 0, y: 24, scale: 0.97 }
          : { opacity: 0, y: 18 };

      for (const el of bloques) {
        // El contenedor del grupo sí se ve; lo que arranca escondido son sus
        // hijos, que es lo que se va a escalonar.
        if (el.hasAttribute("data-anim-grupo")) gsap.set(el, { opacity: 1 });
        gsap.set(objetivosDe(el), inicial(el));
      }

      for (const el of entradas) {
        gsap.set(Array.from(el.children), { opacity: 0, y: 20 });
      }

      const observador = new IntersectionObserver(
        (vistos) => {
          for (const visto of vistos) {
            if (!visto.isIntersecting) continue;

            const el = visto.target as HTMLElement;
            // Una sola vez: al entrar se deja de observar y ya no vuelve a
            // animarse aunque la persona suba y baje.
            observador.unobserve(el);

            if (el.hasAttribute("data-linea")) {
              gsap.to(el, { scaleX: 1, duration: 0.9, ease: "power2.inOut" });
              continue;
            }

            const objetivos = objetivosDe(el);
            gsap.to(objetivos, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.55,
              ease: "power3.out",
              stagger: objetivos.length > 1 ? 0.07 : 0,
            });
          }
        },
        {
          // Empieza cuando falta poco para que entre. El margen negativo abajo
          // evita que un bloque se anime justo en el borde inferior, donde se
          // ve a destiempo en teléfono.
          rootMargin: "0px 0px -12% 0px",
          threshold: 0,
        }
      );

      for (const el of [...bloques, ...lineas]) observador.observe(el);
      limpieza.push(() => observador.disconnect());

      // El hero no espera a ningún scroll: ya está en pantalla.
      for (const el of entradas) {
        gsap.to(Array.from(el.children), {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.09,
          delay: 0.05,
        });
      }
    }

    /* ---------------------------------------------------------------
       2. Lenis: el scroll suavizado.
       --------------------------------------------------------------- */
    let lenis: Lenis | null = null;

    if (!quieto) {
      lenis = new Lenis({
        // Valores discretos a propósito. Con `lerp` más bajo la página se
        // siente pesada y se va a sentir peor en una laptop vieja, que es
        // donde va a estar el comprador de este servicio.
        lerp: 0.12,
        wheelMultiplier: 1,
        // El scroll de dedo se deja tal cual lo da el sistema: suavizarlo en
        // teléfono es justo donde Lenis se siente raro.
        syncTouch: false,
        autoRaf: false,
      });

      // Con Lenis corriendo, el `scroll-behavior: smooth` de la hoja de
      // estilos estorba: son dos suavizados peleando por el mismo scroll.
      const suavizadoPrevio = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";

      // Un solo reloj para todo. Si Lenis corriera su propio
      // requestAnimationFrame habría dos bucles pintando en el mismo cuadro.
      const reloj = (tiempo: number) => lenis?.raf(tiempo * 1000);
      gsap.ticker.add(reloj);
      gsap.ticker.lagSmoothing(0);

      registrarScroll(lenis);

      limpieza.push(() => {
        gsap.ticker.remove(reloj);
        gsap.ticker.lagSmoothing(500, 33);
        document.documentElement.style.scrollBehavior = suavizadoPrevio;
        registrarScroll(null);
        lenis?.destroy();
      });

      /* Anclas. Se atiende en fase de captura y cortando el evento para que
         no llegue al <Link> de Next: son saltos dentro de la misma página, no
         navegaciones, y si Next las toma el scroll da un brinco seco. */
      const alHacerClic = (ev: MouseEvent) => {
        if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;

        const enlace = (ev.target as HTMLElement | null)?.closest?.("a");
        if (!enlace || enlace.target === "_blank") return;
        // El "saltar al contenido" tiene que brincar y mover el foco, no
        // pasear por la página.
        if (enlace.hasAttribute("data-salto-directo")) return;

        const url = new URL(enlace.href, location.href);
        if (url.pathname !== location.pathname || !url.hash) return;

        const destino = document.querySelector(url.hash);
        if (!destino) return;

        ev.preventDefault();
        ev.stopPropagation();
        lenis?.scrollTo(destino as HTMLElement);
        history.replaceState(null, "", url.hash);
      };

      document.addEventListener("click", alHacerClic, true);
      limpieza.push(() => document.removeEventListener("click", alHacerClic, true));

      // Si se llega con ancla en la dirección (por ejemplo desde la página de
      // un municipio), se acomoda debajo del encabezado.
      if (location.hash) {
        const destino = document.querySelector(location.hash);
        if (destino) {
          requestAnimationFrame(() =>
            lenis?.scrollTo(destino as HTMLElement, { immediate: true })
          );
        }
      }

      /* -------------------------------------------------------------
         3. Parallax: capas que se mueven más lento que la página.
         ------------------------------------------------------------- */
      const capas = gsap.utils.toArray<HTMLElement>("[data-parallax]").map((el) => ({
        el,
        factor: Number(el.dataset.parallax) || 0.08,
        mover: gsap.quickSetter(el, "y", "px") as (v: number) => void,
        centro: 0,
      }));

      const medir = () => {
        for (const capa of capas) {
          // Se mide con la capa en su sitio; si no, cada medición arrastraría
          // el desplazamiento de la anterior y se iría de largo.
          gsap.set(capa.el, { y: 0 });
          const caja = capa.el.getBoundingClientRect();
          capa.centro = caja.top + window.scrollY + caja.height / 2;
        }
      };

      const pintar = () => {
        const centroPantalla = window.scrollY + window.innerHeight / 2;
        for (const capa of capas) {
          const distancia = centroPantalla - capa.centro;
          // Tope duro: la capa nunca se sale del marco que la recorta.
          capa.mover(gsap.utils.clamp(-60, 60, distancia * capa.factor));
        }
      };

      if (capas.length > 0) {
        medir();
        pintar();
        lenis.on("scroll", pintar);

        // Las fotos se cargan diferidas y cambian el alto de la página: hay
        // que volver a medir cuando eso pasa, no sólo al cambiar de tamaño.
        const observadorTamano = new ResizeObserver(() => {
          medir();
          pintar();
        });
        observadorTamano.observe(document.body);
        limpieza.push(() => observadorTamano.disconnect());
      }
    }

    /* ---------------------------------------------------------------
       4. Acordeón de preguntas.
       --------------------------------------------------------------- */
    const acordeones = gsap.utils.toArray<HTMLDetailsElement>("details[data-acordeon]");

    for (const detalle of acordeones) {
      const cuerpo = detalle.querySelector<HTMLElement>("[data-acordeon-cuerpo]");
      const resumen = detalle.querySelector("summary");
      if (!cuerpo || !resumen || quieto) continue;

      const alAbrirCerrar = (ev: MouseEvent) => {
        ev.preventDefault();

        if (detalle.open) {
          gsap.to(cuerpo, {
            height: 0,
            opacity: 0,
            duration: 0.26,
            ease: "power2.inOut",
            onComplete: () => {
              detalle.open = false;
              // Se devuelve a `auto` para que el contenido siga midiéndose
              // solo la próxima vez que abra.
              gsap.set(cuerpo, { height: "auto", opacity: 1 });
            },
          });
          return;
        }

        detalle.open = true;
        gsap.fromTo(
          cuerpo,
          { height: 0, opacity: 0 },
          { height: "auto", opacity: 1, duration: 0.34, ease: "power2.out" }
        );
      };

      resumen.addEventListener("click", alAbrirCerrar);
      limpieza.push(() => resumen.removeEventListener("click", alAbrirCerrar));
    }

    return () => {
      for (const soltar of limpieza) soltar();
    };
  }, []);

  return null;
}
