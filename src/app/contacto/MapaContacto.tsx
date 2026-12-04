"use client";

import { useState } from "react";

/**
 * Mapa de la dirección. Hasta que el visitante pulsa «Mostrar mapa» no se conecta con Google,
 * así no se cargan cookies de terceros sin su elección. «Cómo llegar» abre la app de mapas del móvil.
 */
export function MapaContacto({ query, label }: { query: string; label?: string | null }) {
  const [open, setOpen] = useState(false);
  const q = encodeURIComponent(query);

  return (
    <div className="mt-8">
      <div className="relative aspect-[4/3] overflow-hidden bg-arena">
        {open ? (
          <iframe
            title="Mapa de Muebles Angulo"
            src={`https://www.google.com/maps?q=${q}&z=17&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-sm text-carbon/80">{label ?? query}</p>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="border border-carbon bg-white px-5 py-3 text-sm hover:bg-carbon hover:text-white"
            >
              Mostrar mapa
            </button>
            <p className="max-w-xs text-xs text-carbon/60">
              Al mostrar el mapa se cargará contenido de Google Maps.
            </p>
          </div>
        )}
      </div>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${q}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block bg-carbon px-5 py-3 text-sm text-white hover:bg-carbon/90"
      >
        Cómo llegar
      </a>
    </div>
  );
}
