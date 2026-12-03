"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { type HeroPhase, type HeroSchedule, currentPhase } from "@/lib/hero-schedule";

type Img = { url: string; alt: string };

/**
 * Imagen del hero que cambia entre día y noche con un fundido suave, sin recargar la página.
 * Las dos imágenes están apiladas; solo cambia la opacidad. Si falta una, se usa la otra.
 * No tiene ningún control para el visitante: el modo y el horario se definen en el panel.
 */
export function HeroImage({
  day,
  night,
  schedule,
  initialPhase,
}: {
  day?: Img;
  night?: Img;
  schedule: HeroSchedule;
  initialPhase: HeroPhase;
}) {
  const [phase, setPhase] = useState<HeroPhase>(initialPhase);
  const [broken, setBroken] = useState<{ day: boolean; night: boolean }>({ day: false, night: false });

  // Recalcula con la hora real del visitante (en hora de Madrid) al cargar y cada 30 s.
  useEffect(() => {
    const update = () => setPhase(currentPhase(schedule));
    update();
    if (schedule.mode !== "auto") return;
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, [schedule]);

  const dayOk = day && !broken.day ? day : undefined;
  const nightOk = night && !broken.night ? night : undefined;
  // Imagen alternativa: si falta la de la fase, se muestra la otra.
  const shown: HeroPhase = phase === "night" ? (nightOk ? "night" : "day") : dayOk ? "day" : "night";

  const layer = (img: Img | undefined, which: HeroPhase) =>
    img ? (
      <Image
        key={which}
        src={img.url}
        alt={shown === which ? img.alt : ""}
        aria-hidden={shown === which ? undefined : true}
        fill
        priority={which === initialPhase || (which === "day" && !night) || (which === "night" && !day)}
        sizes="100vw"
        onError={() => setBroken((b: { day: boolean; night: boolean }) => ({ ...b, [which]: true }))}
        className={`object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
          shown === which ? "opacity-100" : "opacity-0"
        }`}
      />
    ) : null;

  return (
    <>
      {layer(day, "day")}
      {layer(night, "night")}
    </>
  );
}
