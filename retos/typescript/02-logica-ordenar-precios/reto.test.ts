import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { ordenarPrecios } from "./reto.ts";

describe("ordenarPrecios", () => {
  it("ejemplo del enunciado", () => {
    assert.deepEqual(ordenarPrecios([100, 25, 3]), [3, 25, 100]);
  });

  it("ordena numéricamente, no alfabéticamente", () => {
    assert.deepEqual(ordenarPrecios([1, 10, 9, 2]), [1, 2, 9, 10]);
  });

  it("no modifica el arreglo original", () => {
    const original = [100, 25, 3];
    ordenarPrecios(original);
    assert.deepEqual(original, [100, 25, 3]);
  });
});
