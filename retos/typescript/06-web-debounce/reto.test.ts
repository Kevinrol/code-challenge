import { describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import { debounce } from "./reto.ts";

describe("debounce", () => {
  it("ejemplo del enunciado: solo la última llamada se ejecuta", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const api = mock.fn((_q: string) => {});
    const buscar = debounce(api, 300);

    buscar("h");
    buscar("ho");
    buscar("hol");
    t.mock.timers.tick(300);

    assert.equal(api.mock.callCount(), 1);
    assert.deepEqual(api.mock.calls[0].arguments, ["hol"]);
  });

  it("no ejecuta antes de tiempo", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const api = mock.fn();
    const buscar = debounce(api, 300);

    buscar();
    t.mock.timers.tick(299);
    assert.equal(api.mock.callCount(), 0);
  });

  it("llamadas separadas por más de ms se ejecutan ambas", (t) => {
    t.mock.timers.enable({ apis: ["setTimeout"] });
    const api = mock.fn((_q: string) => {});
    const buscar = debounce(api, 300);

    buscar("a");
    t.mock.timers.tick(300);
    buscar("b");
    t.mock.timers.tick(300);

    assert.equal(api.mock.callCount(), 2);
  });
});
