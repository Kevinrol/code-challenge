import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { parseQuery } from "./reto.ts";

describe("parseQuery", () => {
  it("ejemplo del enunciado", () => {
    assert.deepEqual(parseQuery("https://shop.com/buscar?q=zapatos%20rojos&page=2"), { q: "zapatos rojos", page: "2" });
  });

  it("URL sin parámetros devuelve {}", () => {
    assert.deepEqual(parseQuery("https://shop.com/"), {});
  });

  it("valores que contienen '='", () => {
    assert.deepEqual(parseQuery("https://api.com/?token=abc=="), { token: "abc==" });
  });

  it("'+' es espacio y se ignora el #hash", () => {
    assert.deepEqual(parseQuery("https://a.com/?q=hola+mundo#top"), { q: "hola mundo" });
  });
});
