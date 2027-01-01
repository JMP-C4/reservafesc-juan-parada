import { describe, it, expect } from "vitest";
import { contarAulas, filtrarAulas, normalizar, iniciales, fechaLegible } from "./textos.js";

const AULAS = [
  { nombre: "A103", capacidad: 30, ubicacion: "Bloque A" },
  { nombre: "B201", capacidad: 20, ubicacion: "Bloque B" },
  { nombre: "C305", capacidad: 45, ubicacion: "Bloque C" },
  { nombre: "D110", capacidad: 25, ubicacion: "Bloque D" },
  { nombre: "E402", capacidad: 60, ubicacion: "Bloque E" },
];

describe("filtro de aulas (HU06)", () => {
  it("da los mismos resultados que en los laboratorios: b2, 1 y zzz", () => {
    expect(filtrarAulas(AULAS, { nombre: "b2" }).map((a) => a.nombre)).toEqual(["B201"]);
    expect(filtrarAulas(AULAS, { nombre: "1" }).map((a) => a.nombre)).toEqual(["A103", "B201", "D110"]);
    expect(filtrarAulas(AULAS, { nombre: "zzz" })).toEqual([]);
  });

  it("combina nombre y capacidad mínima sin que un filtro anule al otro", () => {
    expect(filtrarAulas(AULAS, { capacidad: "40" }).map((a) => a.nombre)).toEqual(["C305", "E402"]);
    expect(filtrarAulas(AULAS, { nombre: "1", capacidad: "25" }).map((a) => a.nombre)).toEqual(["A103", "D110"]);
  });

  it("no distingue mayúsculas ni tildes", () => {
    expect(normalizar("  BLOQUÉ  ")).toBe("bloque");
    expect(filtrarAulas(AULAS, { nombre: "BLOQUE c" })).toHaveLength(1);
  });
});

describe("textos", () => {
  it("contador en singular y plural (Lab 5, B2)", () => {
    expect(contarAulas(1)).toBe("1 aula");
    expect(contarAulas(3)).toBe("3 aulas");
    expect(contarAulas(0)).toBe("0 aulas");
  });

  it("iniciales del avatar y fecha legible", () => {
    expect(iniciales("Laura Martín")).toBe("LM");
    expect(fechaLegible("2027-01-20")).toMatch(/20/);
  });
});
