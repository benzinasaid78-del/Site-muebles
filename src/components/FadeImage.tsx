"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * next/image con aparición suave cuando la foto termina de cargar.
 * Si la foto ya estaba cargada (caché) se ve al instante; sin JavaScript también se ve.
 */
export function FadeImage({ className = "", style, onLoad, onError, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "loaded">("idle");

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth > 0) return; // ya cargada: se queda visible
    setState("loading");
  }, []);

  return (
    <Image
      {...props}
      ref={ref}
      onLoad={(e) => {
        setState("loaded");
        onLoad?.(e);
      }}
      onError={(e) => {
        setState("loaded");
        onError?.(e);
      }}
      // La transición va en línea para no pisar el zoom al pasar el ratón que tienen algunas tarjetas.
      style={{ transition: "opacity 700ms ease-out, transform 500ms ease-out", ...style }}
      className={`${className} ${state === "loading" ? "opacity-0" : state === "loaded" ? "opacity-100" : ""}`}
    />
  );
}
