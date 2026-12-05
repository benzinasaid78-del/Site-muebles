"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

/**
 * Aparición suave al hacer scroll.
 *
 * Importante: el HTML del servidor siempre llega VISIBLE. Solo cuando la página ya cargó en el
 * navegador, lo que queda por debajo de la pantalla se oculta y se muestra al acercarse.
 * Así nada se queda en blanco si el móvil tarda en cargar el JavaScript, si se restaura el scroll
 * al actualizar, o si JavaScript está desactivado.
 * - Dentro de una lista (<li>) las tarjetas de una misma fila entran con un pequeño retardo escalonado.
 * - Con "reducir movimiento" activado no hay animación.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "hidden" | "shown">("idle");
  const [auto, setAuto] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Lo que ya está en pantalla (o por encima) se deja tal cual, sin ocultarlo.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;

    const li = el.closest("li");
    const parent = li?.parentElement;
    if (li && parent) {
      const index = Array.prototype.indexOf.call(parent.children, li) as number;
      setAuto((index % 4) * 0.08);
    }

    setState("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className ?? ""} ${state === "hidden" ? "opacity-0 translate-y-5" : ""}`}
      style={
        state === "idle"
          ? undefined
          : {
              transition: "opacity 700ms cubic-bezier(0.22,1,0.36,1), transform 700ms cubic-bezier(0.22,1,0.36,1)",
              transitionDelay: state === "shown" ? `${delay + auto}s` : "0s",
            }
      }
    >
      {children}
    </div>
  );
}
