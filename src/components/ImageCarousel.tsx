"use client";

import { FadeImage } from "@/components/FadeImage";
import Link from "next/link";
import { useRef, useState } from "react";

type Img = { url: string; alt: string };

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Galería de fotos con desplazamiento táctil (deslizar), puntos de posición y, en escritorio, flechas.
 * Con `href` cada foto es un enlace (tarjetas del catálogo). Con `thumbs` muestra miniaturas debajo.
 * Una sola foto: sin puntos ni flechas.
 */
export function ImageCarousel({
  images,
  href,
  sizes,
  priority = false,
  imgClassName = "object-contain p-3 sm:p-4",
  thumbs = false,
  label,
}: {
  images: Img[];
  href?: string;
  sizes: string;
  priority?: boolean;
  imgClassName?: string;
  thumbs?: boolean;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const n = images.length;

  function onScroll() {
    const el = ref.current;
    if (!el || el.clientWidth === 0) return;
    setIndex(Math.max(0, Math.min(n - 1, Math.round(el.scrollLeft / el.clientWidth))));
  }
  function go(i: number) {
    const el = ref.current;
    if (!el) return;
    const t = Math.max(0, Math.min(n - 1, i));
    el.scrollTo({ left: t * el.clientWidth, behavior: "smooth" });
  }

  const slideClass = "relative block aspect-square w-full shrink-0 snap-center bg-white";
  const arrow =
    "absolute top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-carbon shadow opacity-0 transition-opacity focus-visible:opacity-100 group-hover/car:opacity-100 sm:flex";

  return (
    <>
      <div className="group/car relative" role="region" aria-roledescription="carousel" aria-label={label}>
        <div
          ref={ref}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((img, i) => {
            const picture = (
              <FadeImage
                src={img.url}
                alt={img.alt}
                fill
                priority={priority && i === 0}
                sizes={sizes}
                className={`${imgClassName} transition-transform duration-500 group-hover:scale-[1.03]`}
              />
            );
            return href ? (
              <Link key={img.url} href={href} className={slideClass} tabIndex={i === 0 ? undefined : -1}>
                {picture}
              </Link>
            ) : (
              <div key={img.url} className={slideClass}>
                {picture}
              </div>
            );
          })}
        </div>

        {n > 1 && (
          <>
            {index > 0 && (
              <button type="button" onClick={() => go(index - 1)} aria-label="Foto anterior" className={`${arrow} left-2`}>
                <Chevron dir="left" />
              </button>
            )}
            {index < n - 1 && (
              <button type="button" onClick={() => go(index + 1)} aria-label="Foto siguiente" className={`${arrow} right-2`}>
                <Chevron dir="right" />
              </button>
            )}
            <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center">
              {images.map((img, i) => (
                <button
                  key={img.url}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Ver foto ${i + 1} de ${n}`}
                  aria-current={i === index}
                  className="flex h-6 w-4 items-center justify-center"
                >
                  <span className={`block h-1.5 w-1.5 rounded-full transition-colors ${i === index ? "bg-carbon" : "bg-carbon/30"}`} />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {thumbs && n > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2">
          {images.map((img, i) => (
            <li key={img.url}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Ver foto ${i + 1}`}
                className={`relative block aspect-square w-full bg-white ${i === index ? "ring-1 ring-carbon" : "opacity-70 hover:opacity-100"}`}
              >
                <FadeImage src={img.url} alt="" fill sizes="120px" className="object-contain p-1" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
