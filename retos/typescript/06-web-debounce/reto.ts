/**
 * RETO 06 · Debounce para un buscador
 * Tema: Web (frontend) · Dificultad: ⭐⭐⭐ Difícil
 *
 * Qué pide el reto:
 *   Un input de búsqueda llama a la API en cada tecla. Para evitarlo se usa
 *   `debounce(fn, ms)`: devuelve una función que, si se llama muchas veces
 *   seguidas, solo ejecuta `fn` UNA vez, `ms` milisegundos después de la
 *   ÚLTIMA llamada, y con los argumentos de esa última llamada.
 *
 * Ejemplo:
 *   const buscar = debounce(api, 300);
 *   buscar("h"); buscar("ho"); buscar("hol");   // tecleo rápido
 *   // ...300 ms después de "hol":
 *   Salida: api se llama 1 sola vez, con "hol"
 *
 * La IA generó el código de abajo. La API se sigue llamando en cada tecla.
 * Corrígelo y ejecuta: node --test retos/typescript/06-web-debounce
 */

export function debounce<A extends unknown[]>(fn: (...args: A) => void, ms: number): (...args: A) => void {
  return (...args: A) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

/*
 * PISTAS:
 * 1. Hay un clearTimeout, entonces ¿por qué no cancela nada?
 * 2. ¿Cuántas variables `timer` distintas existen después de 3 llamadas?
 * 3. ¿Qué variable recuerda la función devuelta entre una llamada y la siguiente?
 *
 * CONCEPTO: closures (clausuras). La función interna "recuerda" las variables
 * del ámbito donde fue CREADA. Si declaras `timer` dentro de la función que se
 * ejecuta en cada llamada, cada llamada tiene su propio `timer` (siempre
 * undefined al limpiarlo). El estado compartido debe vivir un nivel más arriba.
 */
