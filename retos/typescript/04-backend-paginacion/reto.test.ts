import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { paginar } from "./reto.ts";

const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

describe("paginar", () => {
  it("ejemplo del enunciado", () => {
    assert.deepEqual(paginar(items, 1, 3), { datos: [1, 2, 3], totalPaginas: 4 });
  });

  it("última página incompleta", () => {
    assert.deepEqual(paginar(items, 4, 3), { datos: [10], totalPaginas: 4 });
  });

  it("página fuera de rango", () => {
    assert.deepEqual(paginar(items, 5, 3), { datos: [], totalPaginas: 4 });
  });

  it("sin elementos", () => {
    assert.deepEqual(paginar([], 1, 3), { datos: [], totalPaginas: 0 });
  });
});
