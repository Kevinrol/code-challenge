/**
 * RETO 03 · Leer parámetros de una URL
 * Tema: Web · Dificultad: ⭐⭐ Media
 *
 * Qué pide el reto:
 *   Dada una URL completa, devolver un objeto con sus parámetros de búsqueda
 *   (lo que va después de "?"), con los valores ya decodificados.
 *   Si la URL no tiene parámetros, devolver {}.
 *
 * Ejemplo:
 *   Entrada: "https://shop.com/buscar?q=zapatos%20rojos&page=2"
 *   Salida:  { q: "zapatos rojos", page: "2" }
 *
 * La IA lo hizo "a mano" con split. Funciona con el caso feliz, pero no con URLs reales.
 * Corrígelo y ejecuta: node --test retos/typescript/03-web-query-string
 */

export function parseQuery(url: string): Record<string, string> {
  const query = url.split("?")[1];
  const result: Record<string, string> = {};
  for (const par of query.split("&")) {
    const [clave, valor] = par.split("=");
    result[clave] = valor;
  }
  return result;
}

/*
 * PISTAS:
 * 1. ¿Qué pasa si la URL no tiene "?"? ¿Qué vale `query`?
 * 2. Un token como "abc==" tiene "=" dentro del valor. ¿Qué hace `split("=")` con él?
 * 3. "%20" y "+" representan espacios. ¿Quién los decodifica? ¿Y qué pasa con "#seccion"?
 * 4. El navegador y Node ya traen una API para esto. Busca `URL` y `URLSearchParams`.
 *
 * CONCEPTO: parsear formatos estándar (URLs, fechas, JSON) con split o regex
 * es una fuente típica de bugs en código generado por IA. Si existe una API
 * nativa que sigue la especificación, úsala.
 */
