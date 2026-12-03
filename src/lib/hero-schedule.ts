/** Lógica pura del hero día/noche (sin dependencias, usable en servidor y en navegador). */

export type HeroMode = "auto" | "day" | "night";
export type HeroPhase = "day" | "night";

export const HERO_TIMEZONE = "Europe/Madrid";
export const HERO_MODES: readonly HeroMode[] = ["auto", "day", "night"];

const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

export function isValidTime(v: string): boolean {
  return TIME_RE.test(v);
}

/** "HH:MM" → minutos desde las 00:00 (NaN si no es válido). */
export function toMinutes(v: string): number {
  const m = TIME_RE.exec(v);
  if (!m) return Number.NaN;
  return Number(m[1]) * 60 + Number(m[2]);
}

/** Minutos desde las 00:00 en Madrid para un instante dado (gestiona horario de verano). */
export function madridMinutes(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: HERO_TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? "0") % 24;
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  return h * 60 + m;
}

/**
 * ¿Es de noche? La noche va de `nightStart` a `nightEnd` (fin excluido) y puede cruzar la medianoche
 * (p. ej. 22:00 → 08:00). Si inicio = fin, no hay noche.
 */
export function isNightAt(minutes: number, nightStart: string, nightEnd: string): boolean {
  const s = toMinutes(nightStart);
  const e = toMinutes(nightEnd);
  if (Number.isNaN(s) || Number.isNaN(e) || s === e) return false;
  return s < e ? minutes >= s && minutes < e : minutes >= s || minutes < e;
}

export type HeroSchedule = {
  mode: HeroMode;
  dayStart: string;
  nightStart: string;
  nightEnd: string;
};

export const defaultHeroSchedule: HeroSchedule = {
  mode: "auto",
  dayStart: "08:00",
  nightStart: "16:00",
  nightEnd: "22:00",
};

/** Fase que toca mostrar ahora según el modo y el horario (zona Europe/Madrid). */
export function currentPhase(s: HeroSchedule, now: Date = new Date()): HeroPhase {
  if (s.mode === "day") return "day";
  if (s.mode === "night") return "night";
  return isNightAt(madridMinutes(now), s.nightStart, s.nightEnd) ? "night" : "day";
}

/** El inicio del día no puede caer dentro del tramo de noche (sería contradictorio). */
export function scheduleError(s: Pick<HeroSchedule, "dayStart" | "nightStart" | "nightEnd">): string | null {
  if (!isValidTime(s.dayStart) || !isValidTime(s.nightStart) || !isValidTime(s.nightEnd)) {
    return "Introduce horas válidas (HH:MM).";
  }
  if (s.nightStart === s.nightEnd) {
    return "El inicio y el fin de la noche no pueden ser iguales.";
  }
  if (isNightAt(toMinutes(s.dayStart), s.nightStart, s.nightEnd)) {
    return "El inicio del día cae dentro del horario de noche. Ajusta las horas.";
  }
  return null;
}
