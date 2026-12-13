/**
 * RETO 05 · Cargar varios usuarios
 * Tema: Backend (async) · Dificultad: ⭐⭐ Media
 *
 * Qué pide el reto:
 *   Recibir una lista de ids y una función `fetchUsuario` (que consulta la BD),
 *   y devolver los usuarios EN EL MISMO ORDEN que los ids.
 *   Las consultas deben hacerse en paralelo, no una detrás de otra.
 *
 * Ejemplo:
 *   Entrada: ids = [1, 2, 3]
 *   Salida:  [{ id: 1, nombre: "u1" }, { id: 2, nombre: "u2" }, { id: 3, nombre: "u3" }]
 *
 * La IA generó el código de abajo. Siempre devuelve [] y nadie entiende por qué.
 * Corrígelo y ejecuta: node --test retos/typescript/05-backend-async-foreach
 */

export interface Usuario {
  id: number;
  nombre: string;
}

export async function obtenerUsuarios(
  ids: number[],
  fetchUsuario: (id: number) => Promise<Usuario>,
): Promise<Usuario[]> {
  const usuarios: Usuario[] = [];
  ids.forEach(async (id) => {
    const u = await fetchUsuario(id);
    usuarios.push(u);
  });
  return usuarios;
}

/*
 * PISTAS:
 * 1. ¿`forEach` espera a que termine la función async que le pasas?
 * 2. ¿En qué momento se ejecuta `return usuarios`? ¿Ya terminó algún fetch?
 * 3. Aunque esperaras, `push` agrega en el orden en que TERMINAN, no en el de los ids.
 * 4. Busca `Promise.all` combinado con `map`.
 *
 * CONCEPTO: `forEach` ignora las promesas que devuelve su callback; no hay
 * forma de hacerle `await`. Para paralelo con orden usa Promise.all(ids.map(...));
 * para secuencial, un `for...of` con `await` dentro.
 */
