"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

/**
 * Motor de movimiento de la página.
 *
 * Toda la animación vive aquí y se engancha por atributos `data-an` sobre el
 * HTML que renderiza el servidor, para que la página siga siendo estática
 * (buena para SEO) y el movimiento sea una capa encima.
 *
 * `gsap.matchMedia` apaga por completo el scroll-driven cuando el sistema pide
 * menos movimiento: se quedan los estados finales y los cambios de opacidad.
 */
export default function Motor() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const mm = gsap.matchMedia();
    const salida = "power3.out";

    // ---------------------------------------------------------------- reducido
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set("[data-an], [data-an] > *", { clearProps: "all", opacity: 1, y: 0 });
      document.querySelectorAll<HTMLElement>("[data-cifra]").forEach((el) => {
        el.textContent = el.dataset.cifra ?? el.textContent;
      });
    });

    // ------------------------------------------------------------------ normal
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const limpieza: Array<() => void> = [];

      // 1. Entrada del titular: las líneas suben desde detrás de su propia
      //    máscara y el eje de ancho de la tipografía se abre de 78 a 100.
      //    Es un solo momento orquestado, no un efecto repetido por sección.
      const h1 = document.querySelector<HTMLElement>("[data-an='titular']");
      if (h1) {
        const corte = new SplitText(h1, { type: "lines", linesClass: "linea" });
        corte.lines.forEach((l) => {
          const cont = document.createElement("span");
          cont.style.display = "block";
          cont.style.overflow = "hidden";
          l.parentNode?.insertBefore(cont, l);
          cont.appendChild(l);
        });
        gsap.set(corte.lines, { yPercent: 108, fontVariationSettings: '"wdth" 78' });
        gsap.to(corte.lines, {
          yPercent: 0,
          fontVariationSettings: '"wdth" 100',
          duration: 1.1,
          ease: salida,
          stagger: 0.07,
          delay: 0.12,
        });
        limpieza.push(() => corte.revert());
      }

      // Lo demás del hero entra escalonado detrás del titular.
      gsap.to("[data-an='hero-tras']", {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: salida,
        stagger: 0.08,
        delay: 0.5,
      });

      // 2. Revelados al entrar en pantalla. Un solo patrón, corto y discreto.
      ScrollTrigger.batch("[data-an='sube']", {
        start: "top 88%",
        once: true,
        onEnter: (lote) =>
          gsap.to(lote, { opacity: 1, y: 0, duration: 0.7, ease: salida, stagger: 0.06 }),
      });

      // 3. Máscaras: el bloque se destapa de abajo hacia arriba.
      document.querySelectorAll<HTMLElement>("[data-an='mascara']").forEach((el) => {
        gsap.to(el.children, {
          yPercent: 0,
          duration: 1,
          ease: salida,
          stagger: 0.06,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // 4. Parallax: la foto se mueve más lento que su marco. El marco lleva
      //    overflow hidden y la foto un 118% de alto, así nunca se despega.
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const fuerza = Number(el.dataset.parallax) || 12;
        gsap.fromTo(
          el,
          { yPercent: -fuerza / 2 },
          {
            yPercent: fuerza / 2,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      // 5. Cifras que suben al entrar. El número es el contenido del negocio,
      //    así que vale la pena que se vea contar.
      document.querySelectorAll<HTMLElement>("[data-cifra]").forEach((el) => {
        const destino = Number(el.dataset.cifra);
        if (!Number.isFinite(destino)) return;
        const dec = Number(el.dataset.decimales) || 0;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: destino,
          duration: 1.6,
          ease: salida,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = obj.v.toLocaleString("es-MX", {
              minimumFractionDigits: dec,
              maximumFractionDigits: dec,
            });
          },
        });
      });

      // 6. Materiales: carril horizontal fijado al scroll. Sólo en pantallas
      //    anchas; en móvil el carril se desliza con el dedo y no se fija.
      return () => limpieza.forEach((f) => f());
    });

    // Carril horizontal, únicamente de escritorio.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const riel = document.querySelector<HTMLElement>("[data-riel]");
      const pista = riel?.querySelector<HTMLElement>("[data-pista]");
      if (!riel || !pista) return;

      // Sin esta rama el riel se recorre a mano con el scroll lateral nativo.
      // Cuando GSAP lo fija, ese scroll estorbaría, así que lo apagamos aquí
      // (y `mm.revert()` lo devuelve solo).
      gsap.set(riel, { overflowX: "hidden" });

      const recorrido = () => pista.scrollWidth - window.innerWidth;

      const tl = gsap.to(pista, {
        x: () => -recorrido(),
        ease: "none",
        scrollTrigger: {
          trigger: riel,
          start: "top top",
          end: () => "+=" + recorrido(),
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // Contra-movimiento de cada foto dentro de su panel: da profundidad al
      // desplazamiento lateral sin que nada se despegue del marco.
      const fotos = gsap.utils.toArray<HTMLElement>("[data-riel] [data-panel-foto]");
      fotos.forEach((f) => {
        gsap.fromTo(
          f,
          { xPercent: -8 },
          {
            xPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: f.closest("[data-panel]"),
              containerAnimation: tl,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          },
        );
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
