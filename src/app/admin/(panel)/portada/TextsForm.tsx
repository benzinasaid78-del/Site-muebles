"use client";

import { useActionState } from "react";
import { saveTexts } from "./actions";
import type { FormState } from "@/lib/admin";
import type { Texts } from "@/lib/texts";
import type { MediaOption } from "@/lib/admin-media";
import { SingleImageField } from "@/components/admin/SingleImageField";
import { FormError, TextArea, TextField, primaryButton } from "@/components/admin/fields";

const initial: FormState = {};

export function TextsForm({ texts, media }: { texts: Texts; media: MediaOption[] }) {
  const [state, action, pending] = useActionState(saveTexts, initial);
  const v = state.values;
  const e = state.fieldErrors ?? {};
  const pick = (name: keyof Texts) => (v?.[name] ?? texts[name]) || null;
  const imageBlock = (name: keyof Texts, label: string) => (
    <div>
      <p className="text-sm font-medium">{label}</p>
      <div className="mt-2">
        <SingleImageField name={name} label="" current={media.find((m) => m.id === pick(name)) ?? null} />
      </div>
      {e[name] && <p role="alert" className="mt-1 text-sm text-red-800">{e[name]}</p>}
    </div>
  );
  const team = [1, 2, 3, 4] as const;

  return (
    <form action={action} className="max-w-2xl space-y-6">
      <FormError message={state.error} />

      <fieldset className="space-y-6">
        <legend className="font-heading text-lg">Portada: cabecera</legend>
        <TextField name="home_hero_title" label="Título principal" maxLength={120} defaultValue={v?.home_hero_title ?? texts.home_hero_title} error={e.home_hero_title} />
        <TextArea name="home_hero_text" label="Texto bajo el título" rows={3} maxLength={300} defaultValue={v?.home_hero_text ?? texts.home_hero_text} error={e.home_hero_text} />
      </fieldset>

      <fieldset className="space-y-6 border-t border-arena pt-6">
        <legend className="font-heading text-lg">Portada: imagen según el horario</legend>
        <p className="text-sm text-carbon/70">
          Esto solo se configura aquí: los visitantes no ven ningún botón. Imágenes horizontales, mejor 1920×800 o más.
          Si falta una de las dos, la web usa la otra. Zona horaria: Europe/Madrid.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {imageBlock("home_hero_image", "Imagen de día")}
          {imageBlock("home_hero_image_night", "Imagen de noche")}
        </div>

        <div>
          <p className="text-sm font-medium">Modo</p>
          <div className="mt-2 space-y-2">
            {(
              [
                ["auto", "Automático (según el horario)"],
                ["day", "Siempre de día"],
                ["night", "Siempre de noche"],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="flex items-center gap-3 text-sm">
                <input
                  type="radio"
                  name="hero_mode"
                  value={value}
                  defaultChecked={(v?.hero_mode ?? texts.hero_mode) === value}
                  className="h-5 w-5"
                />
                {label}
              </label>
            ))}
          </div>
          {e.hero_mode && <p role="alert" className="mt-1 text-sm text-red-800">{e.hero_mode}</p>}
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <TextField name="hero_day_start" type="time" label="Inicio del modo día" defaultValue={v?.hero_day_start ?? texts.hero_day_start} error={e.hero_day_start} />
          <TextField name="hero_night_start" type="time" label="Inicio del modo noche" defaultValue={v?.hero_night_start ?? texts.hero_night_start} error={e.hero_night_start} />
          <TextField name="hero_night_end" type="time" label="Fin del modo noche" defaultValue={v?.hero_night_end ?? texts.hero_night_end} error={e.hero_night_end} />
        </div>
        <p className="text-xs text-carbon/70">
          Ejemplo: día 08:00, noche de 16:00 a 22:00 → de 08:00 a 16:00 y de 22:00 a 08:00 se ve la imagen de día.
          El horario puede cruzar la medianoche (p. ej. noche de 22:00 a 08:00).
        </p>
      </fieldset>

      <fieldset className="space-y-6 border-t border-arena pt-6">
        <legend className="font-heading text-lg">Portada: nuestra historia</legend>
        <TextField name="home_story_title" label="Título" maxLength={120} defaultValue={v?.home_story_title ?? texts.home_story_title} error={e.home_story_title} />
        <TextArea name="home_story_text" label="Texto" rows={6} maxLength={1500} defaultValue={v?.home_story_text ?? texts.home_story_text} error={e.home_story_text} />
        {imageBlock("home_story_image", "Foto de la tienda / showroom")}
      </fieldset>

      <fieldset className="space-y-6 border-t border-arena pt-6">
        <legend className="font-heading text-lg">Página «Nosotros»</legend>
        <TextArea name="about_intro" label="Introducción" rows={3} maxLength={400} defaultValue={v?.about_intro ?? texts.about_intro} error={e.about_intro} />
        <TextArea name="about_history" label="Nuestra historia" rows={8} maxLength={4000} hint="Una línea en blanco separa los párrafos." defaultValue={v?.about_history ?? texts.about_history} error={e.about_history} />
        <TextArea name="about_values" label="Nuestros valores" rows={6} maxLength={3000} defaultValue={v?.about_values ?? texts.about_values} error={e.about_values} />
        {imageBlock("about_image", "Foto de la página «Nosotros»")}
      </fieldset>

      <fieldset className="space-y-8 border-t border-arena pt-6">
        <legend className="font-heading text-lg">Equipo (opcional)</legend>
        <p className="text-sm text-carbon/70">
          Solo aparecen las personas con nombre. Publica fotos únicamente con su consentimiento. Si no rellenas ninguna, la sección no se muestra.
        </p>
        {team.map((n) => (
          <div key={n} className="space-y-4 border border-arena bg-white p-4">
            <p className="text-sm font-medium">Persona {n}</p>
            <TextField name={`team${n}_name`} label="Nombre" maxLength={80} defaultValue={v?.[`team${n}_name`] ?? texts[`team${n}_name` as keyof Texts]} error={e[`team${n}_name`]} />
            <TextField name={`team${n}_role`} label="Cargo" maxLength={80} defaultValue={v?.[`team${n}_role`] ?? texts[`team${n}_role` as keyof Texts]} error={e[`team${n}_role`]} />
            {imageBlock(`team${n}_image` as keyof Texts, "Foto")}
          </div>
        ))}
      </fieldset>

      <p className="text-sm text-carbon/70">
        Si dejas un campo vacío, la web vuelve a mostrar el texto provisional. Escribe solo datos reales y verificados.
      </p>

      <button type="submit" disabled={pending} className={primaryButton}>
        {pending ? "Guardando…" : "Guardar textos"}
      </button>
    </form>
  );
}
