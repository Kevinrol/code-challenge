/**
 * RETO 01 · Promedio del grupo
 * Tema: Lógica · Dificultad: ⭐ Fácil
 *
 * Qué pide el reto:
 *   La función debe devolver el promedio de TODAS las notas del grupo
 *   (suma de todas las notas / cantidad total de notas).
 *   Si no hay ninguna nota, debe devolver 0.
 *
 * Ejemplo:
 *   Entrada: [{ nombre: "Ana", notas: [8, 9] }, { nombre: "Luis", notas: [] }]
 *   Salida:  8.5
 *
 * La IA generó el código de abajo. Compila, pero tiene 2 bugs.
 * Corrígelo y ejecuta: node --test retos/typescript/01-logica-promedio
 */

export interface Alumno {
  nombre: string;
  notas: number[];
}

export function promedioGrupo(alumnos: Alumno[]): number {
  let total = 0;
  for (const a of alumnos) {
    total += a.notas.reduce((acc, n) => acc += n);
  }
  try {  
  return total / alumnos.length;
  } catch (e) {
    throw new Error(`Error : ${e}`);
  }
}

let primeroA : Alumno = {
  nombre: "Pepe",
  notas: [10, 45 , 86 ,0]
}
let primeroB: Alumno = {
  nombre: "melissa",
  notas: [56, 87 ,45 ,38]
}

const Col: Alumno[] = [
  primeroA,
  primeroB
]

console.log(promedioGrupo(Col))



/*
 * PISTAS (léelas de una en una):
 * 1. ¿Qué hace `reduce` con un arreglo vacío si no le das un valor inicial?
 * 2. Para el promedio de las notas, ¿divides entre la cantidad de alumnos o de notas?
 * 3. ¿Cuánto da `0 / 0` en JavaScript?
 *
 * CONCEPTO: `Array.prototype.reduce` sin valor inicial usa el primer elemento
 * como acumulador, y con un arreglo vacío lanza TypeError. Además, dividir
 * entre 0 no lanza error: devuelve NaN o Infinity sin avisar.
 */
