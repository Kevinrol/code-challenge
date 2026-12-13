import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { obtenerUsuarios, type Usuario } from "./reto.ts";

const esperar = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe("obtenerUsuarios", () => {
  it("ejemplo del enunciado", async () => {
    const fetchUsuario = async (id: number): Promise<Usuario> => ({ id, nombre: `u${id}` });
    assert.deepEqual(await obtenerUsuarios([1, 2, 3], fetchUsuario), [
      { id: 1, nombre: "u1" },
      { id: 2, nombre: "u2" },
      { id: 3, nombre: "u3" },
    ]);
  });

  it("respeta el orden de los ids aunque las respuestas lleguen desordenadas", async () => {
    const fetchUsuario = async (id: number): Promise<Usuario> => {
      await esperar(id === 1 ? 30 : 5);
      return { id, nombre: `u${id}` };
    };
    const res = await obtenerUsuarios([1, 2], fetchUsuario);
    assert.deepEqual(res.map((u) => u.id), [1, 2]);
  });

  it("hace las consultas en paralelo", async () => {
    let activas = 0;
    let maxActivas = 0;
    const fetchUsuario = async (id: number): Promise<Usuario> => {
      maxActivas = Math.max(maxActivas, ++activas);
      await esperar(10);
      activas--;
      return { id, nombre: `u${id}` };
    };
    await obtenerUsuarios([1, 2, 3], fetchUsuario);
    assert.equal(maxActivas, 3);
  });
});
