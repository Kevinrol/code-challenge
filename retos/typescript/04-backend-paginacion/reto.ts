/**
 * RETO 04 · Paginación de una API
 * Tema: Backend · Dificultad: ⭐⭐ Media
 *
 * Qué pide el reto:
 *   Un endpoint GET /productos?page=N&limit=M usa esta función.
 *   Las páginas empiezan en 1 (como en la mayoría de APIs REST).
 *   Debe devolver los elementos de esa página y el total de páginas.
 *   Una página fuera de rango devuelve datos vacíos (no error).
 *
 * Ejemplo:
 *   Entrada: items = [1,2,3,4,5,6,7,8,9,10], pagina = 1, porPagina = 3
 *   Salida:  { datos: [1, 2, 3], totalPaginas: 4 }
 *
 * La IA generó el código de abajo. El cliente se queja de que "falta el primer
 * producto" y de que "nunca aparece la última página".
 * Corrígelo y ejecuta: node --test retos/typescript/04-backend-paginacion
 */

export function paginar<T>(items: T[], pagina: number, porPagina: number): { datos: T[]; totalPaginas: number } {
  const inicio = pagina * porPagina;
  const datos = items.slice(inicio, inicio + porPagina);
  const totalPaginas = Math.floor(items.length / porPagina);
  return { datos, totalPaginas };
}

/*
 * PISTAS:
 * 1. Con pagina = 1 y porPagina = 3, ¿en qué índice debería empezar? ¿En cuál empieza?
 * 2. 10 elementos de 3 en 3: ¿cuántas páginas son? ¿Qué da Math.floor(10 / 3)?
 * 3. ¿`floor` o `ceil`?
 *
 * CONCEPTO: los errores "off-by-one" (por uno) aparecen al mezclar índices que
 * empiezan en 0 (arreglos) con números que empiezan en 1 (páginas para humanos),
 * y al redondear divisiones que no son exactas.
 */
