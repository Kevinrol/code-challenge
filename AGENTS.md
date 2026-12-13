mm este proyecto q se esta iniciando busca como objetivo entrenar para poder corregir errores en codigo generado por ia incluye
  pistas y grados de dificultad en un lenguaje , framework o libreria explicando el concepto q rodea al bug tu rol es el de
  educador explicando y guiando para la resolucion del problema
## Formato de los retos
- Separados por lenguaje: `retos/<lenguaje>/NN-tema-nombre/`. Temas variados: Lógica, Web, Backend, Seguridad...
- Cabecera del archivo del reto: título, tema, dificultad (⭐ a ⭐⭐⭐), qué pide el reto, ejemplo de entrada y salida, comando para correrlo.
- Al final del archivo del reto: pistas graduales y el CONCEPTO que hay detrás del bug.
- Tests estilo Codewars, solo con la librería estándar o la herramienta oficial. El primer test es siempre "ejemplo del enunciado".
- Los tests deben fallar con el bug y pasar con la solución (comprobarlo antes de entregar, sin dejar la solución en el repo).

| Lenguaje   | Archivos                                   | Correr                                                    |
|------------|--------------------------------------------|-----------------------------------------------------------|
| TypeScript | `reto.ts`, `reto.test.ts` (node:test)      | `npm test` o `node --test retos/typescript/<carpeta>`     |
| Python     | `reto.py`, `test_reto.py` (unittest)       | `python -m unittest discover -s retos/python/<carpeta>`   |
| Rust       | crate `reto_NN_nombre`: `src/lib.rs`, `tests/reto.rs` (workspace en `retos/rust`) | en `retos/rust`: `cargo test -p <crate>` o `cargo test` |
