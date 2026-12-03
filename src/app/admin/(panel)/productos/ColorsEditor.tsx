"use client";

import Image from "next/image";
import { useState } from "react";
import type { MediaOption } from "./ProductForm";

export type ColorValue = { name: string; hex: string; media: string[] };

export const MAX_COLORS = 8;

type Row = ColorValue & { key: number };

/**
 * Colores del producto: nombre, color y qué fotos del producto pertenecen a cada uno.
 * Los campos se envían como color_N_name, color_N_hex y color_N_media (varios).
 */
export function ColorsEditor({ photos, initial }: { photos: MediaOption[]; initial: ColorValue[] }) {
  const [rows, setRows] = useState<Row[]>(() => initial.map((c, i) => ({ ...c, key: i })));
  const [nextKey, setNextKey] = useState(initial.length);

  const update = (key: number, patch: Partial<ColorValue>) =>
    setRows((r) => r.map((x) => (x.key === key ? { ...x, ...patch } : x)));

  return (
    <div className="space-y-4">
      <input type="hidden" name="colors_present" value="1" />
      <p className="text-xs text-carbon/70">
        Añade un color y marca las fotos que corresponden a él. Los visitantes verán círculos de color; al pulsar uno,
        la galería cambia a esas fotos. Primero sube y guarda las fotos en «Imágenes».
      </p>

      {rows.map((row, i) => (
        <div key={row.key} className="space-y-3 border border-arena bg-white p-4">
          <div className="flex flex-wrap items-end gap-4">
            <div className="min-w-0 flex-1">
              <label htmlFor={`color_${i}_name`} className="text-sm font-medium">
                Nombre del color
              </label>
              <input
                id={`color_${i}_name`}
                name={`color_${i}_name`}
                value={row.name}
                maxLength={40}
                placeholder="Ej.: Roble, Blanco, Gris"
                onChange={(e) => update(row.key, { name: e.target.value })}
                className="mt-2 w-full border border-carbon/40 bg-white px-4 py-3 text-base focus:border-carbon"
              />
            </div>
            <div>
              <label htmlFor={`color_${i}_hex`} className="text-sm font-medium">
                Color
              </label>
              <input
                id={`color_${i}_hex`}
                name={`color_${i}_hex`}
                type="color"
                value={row.hex}
                onChange={(e) => update(row.key, { hex: e.target.value })}
                className="mt-2 block h-12 w-16 cursor-pointer border border-carbon/40 bg-white p-1"
              />
            </div>
            <button
              type="button"
              onClick={() => setRows((r) => r.filter((x) => x.key !== row.key))}
              className="border border-carbon/40 px-4 py-3 text-xs"
            >
              Quitar color
            </button>
          </div>

          {photos.length === 0 ? (
            <p className="text-xs text-carbon/70">Este producto aún no tiene fotos que asignar.</p>
          ) : (
            <div>
              <p className="text-xs text-carbon/70">Fotos de este color:</p>
              <ul className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {photos.map((m) => {
                  const on = row.media.includes(m.id);
                  return (
                    <li key={m.id}>
                      <label className={`block cursor-pointer border p-1 ${on ? "border-carbon" : "border-arena"}`}>
                        <Image src={m.url} alt={m.alt} width={160} height={120} sizes="120px" className="aspect-[4/3] w-full bg-arena object-cover" />
                        <span className="mt-1 flex items-center gap-2 text-xs">
                          <input
                            type="checkbox"
                            name={`color_${i}_media`}
                            value={m.id}
                            checked={on}
                            onChange={(e) =>
                              update(row.key, {
                                media: e.target.checked ? [...row.media, m.id] : row.media.filter((x) => x !== m.id),
                              })
                            }
                            className="h-5 w-5 accent-carbon"
                          />
                          Usar
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      ))}

      {rows.length < MAX_COLORS && (
        <button
          type="button"
          onClick={() => {
            setRows((r) => [...r, { key: nextKey, name: "", hex: "#a38b70", media: [] }]);
            setNextKey((k) => k + 1);
          }}
          className="border border-carbon/40 px-4 py-3 text-sm"
        >
          + Añadir color
        </button>
      )}
    </div>
  );
}
