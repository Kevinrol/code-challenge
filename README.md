# code-challenge

Retos para entrenar la corrección de bugs en código generado por IA. Cada reto trae enunciado, ejemplo, pistas y el concepto detrás del bug. Ver `AGENTS.md` para el formato.

## Requisitos

No hay dependencias externas: cada lenguaje usa solo su librería estándar o su herramienta oficial.

| Lenguaje   | Instalar           | Versión mínima | Por qué esa versión                         |
|------------|--------------------|----------------|---------------------------------------------|
| TypeScript | Node.js            | 24             | ejecuta `.ts` sin compilar, `node:test`     |
| Python     | Python             | 3.9            | anotaciones `list[str]`                     |
| Rust       | rustup (cargo)     | 1.85           | `edition = "2024"`                          |

Opcional: `npm i -D @types/node` para que el editor reconozca `node:test` (no hace falta para correr los tests).

## Correr los tests

```sh
npm test                                                     # todos los de TypeScript
python -m unittest discover -s retos/python/<carpeta>         # un reto de Python
cd retos/rust && cargo test                                   # todos los de Rust
```
