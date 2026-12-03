"use client";

import { useState } from "react";
import { ImageCarousel } from "@/components/ImageCarousel";
import type { MediaRef, ProductColor } from "@/lib/data";

/**
 * Galería de la ficha del producto con selector de color (círculos debajo).
 * Al elegir un color se muestran las fotos de ese color; si un color no tiene fotos, se muestran todas.
 */
export function ProductGallery({
  images,
  colors,
  name,
}: {
  images: MediaRef[];
  colors: ProductColor[];
  name: string;
}) {
  const [selected, setSelected] = useState(0);
  const active = colors[selected];
  const shown = active && active.images.length > 0 ? active.images : images;

  return (
    <div>
      <ImageCarousel
        key={active ? `c${selected}` : "all"}
        images={shown}
        priority
        thumbs
        sizes="(min-width: 1024px) 50vw, 100vw"
        imgClassName="object-contain p-4 sm:p-6"
        label={`Fotos de ${name}${active ? ` (${active.name})` : ""}`}
      />
      {colors.length > 0 && (
        <div className="mt-5">
          <p className="text-sm">
            Color: <span className="font-medium">{active?.name}</span>
          </p>
          <div role="radiogroup" aria-label="Elegir color" className="mt-3 flex flex-wrap gap-3">
            {colors.map((c, i) => (
              <button
                key={`${c.name}-${i}`}
                type="button"
                role="radio"
                aria-checked={i === selected}
                aria-label={c.name}
                title={c.name}
                onClick={() => setSelected(i)}
                className={`h-9 w-9 rounded-full border border-carbon/30 outline-offset-4 transition-shadow ${
                  i === selected ? "ring-2 ring-carbon ring-offset-2" : "hover:ring-2 hover:ring-carbon/40 hover:ring-offset-2"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
