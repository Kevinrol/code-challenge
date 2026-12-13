/**
 * RETO 02 · Ordenar precios
 * Tema: Lógica · Dificultad: ⭐ Fácil
 *
 * Qué pide el reto:
 *   Devolver un arreglo NUEVO con los precios de menor a mayor,
 *   sin modificar el arreglo original (otra parte de la app lo sigue usando).
 *
 * Ejemplo:
 *   Entrada: [100, 25, 3]
 *   Salida:  [3, 25, 100]   (y el original sigue siendo [100, 25, 3])
 *
 * La IA generó el código de abajo. Parece funcionar con números de un dígito...
 * Corrígelo y ejecuta: node --test retos/typescript/02-logica-ordenar-precios
 */

export function ordenarPrecios(precios: number[]): number[] {
  return precios.sort();
}

/*
 * PISTAS:
 * 1. Prueba en la consola: [100, 25, 3].sort(). ¿Por qué da ese orden?
 * 2. ¿Qué compara `sort` por defecto: números o textos?
 * 3. ¿`sort` devuelve una copia o reordena el mismo arreglo?
 *
 * CONCEPTO: sin una función de comparación, `sort` convierte los elementos a
 * string y los ordena por orden alfabético ("100" < "25"). Además, ordena el
 * arreglo original (lo muta). Revisa `toSorted` o haz una copia antes de ordenar.
 */
