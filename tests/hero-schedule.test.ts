import { describe, expect, it } from "vitest";
import {
  currentPhase,
  defaultHeroSchedule,
  isNightAt,
  madridMinutes,
  scheduleError,
  toMinutes,
} from "@/lib/hero-schedule";

describe("isNightAt", () => {
  it("tramo normal 16:00-22:00", () => {
    expect(isNightAt(toMinutes("15:59"), "16:00", "22:00")).toBe(false);
    expect(isNightAt(toMinutes("16:00"), "16:00", "22:00")).toBe(true);
    expect(isNightAt(toMinutes("21:59"), "16:00", "22:00")).toBe(true);
    expect(isNightAt(toMinutes("22:00"), "16:00", "22:00")).toBe(false);
  });
  it("tramo que cruza la medianoche 22:00-08:00", () => {
    expect(isNightAt(toMinutes("23:30"), "22:00", "08:00")).toBe(true);
    expect(isNightAt(toMinutes("03:00"), "22:00", "08:00")).toBe(true);
    expect(isNightAt(toMinutes("08:00"), "22:00", "08:00")).toBe(false);
    expect(isNightAt(toMinutes("12:00"), "22:00", "08:00")).toBe(false);
  });
  it("inicio = fin: nunca es de noche", () => {
    expect(isNightAt(0, "10:00", "10:00")).toBe(false);
  });
});

describe("currentPhase", () => {
  it("modos manuales ignoran la hora", () => {
    const d = new Date("2026-12-03T23:00:00Z");
    expect(currentPhase({ ...defaultHeroSchedule, mode: "day" }, d)).toBe("day");
    expect(currentPhase({ ...defaultHeroSchedule, mode: "night" }, new Date("2026-12-03T10:00:00Z"))).toBe("night");
  });
  it("automático usa la hora de Madrid (invierno UTC+1)", () => {
    // 15:30 UTC = 16:30 Madrid → noche
    expect(currentPhase(defaultHeroSchedule, new Date("2026-12-03T15:30:00Z"))).toBe("night");
    // 10:00 UTC = 11:00 Madrid → día
    expect(currentPhase(defaultHeroSchedule, new Date("2026-12-03T10:00:00Z"))).toBe("day");
  });
  it("automático usa la hora de Madrid (verano UTC+2)", () => {
    expect(madridMinutes(new Date("2026-07-01T14:30:00Z"))).toBe(16 * 60 + 30);
  });
});

describe("scheduleError", () => {
  it("el ejemplo por defecto es válido", () => {
    expect(scheduleError(defaultHeroSchedule)).toBeNull();
  });
  it("detecta inicio del día dentro de la noche", () => {
    expect(scheduleError({ dayStart: "17:00", nightStart: "16:00", nightEnd: "22:00" })).not.toBeNull();
  });
});
