import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { promedioGrupo } from "./reto.ts";

describe("promedioGrupo", () => {
  it("ejemplo del enunciado", () => {
    assert.equal(promedioGrupo([{ nombre: "Ana", notas: [8, 9] }, { nombre: "Luis", notas: [] }]), 8.5);
  });

  it("promedia notas, no alumnos", () => {
    assert.equal(promedioGrupo([{ nombre: "A", notas: [10] }, { nombre: "B", notas: [4, 4] }]), 6);
  });

  it("grupo vacío devuelve 0", () => {
    assert.equal(promedioGrupo([]), 0);
  });

  it("alumnos sin notas devuelve 0", () => {
    assert.equal(promedioGrupo([{ nombre: "A", notas: [] }]), 0);
  });
});
