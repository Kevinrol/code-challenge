"""
RETO 02 · Buscar usuario en la base de datos
Tema: Backend / Seguridad · Dificultad: ⭐⭐ Media

Qué pide el reto:
  `buscar_usuario(conn, nombre)` devuelve la lista de emails de los usuarios
  cuyo nombre es EXACTAMENTE `nombre` (tabla: usuarios(nombre, email)).
  El nombre viene de un formulario web, así que puede traer cualquier cosa.

Ejemplo:
  Entrada: buscar_usuario(conn, "ana")
  Salida:  ["ana@mail.com"]

La IA generó el código de abajo. Funciona con nombres normales... y también con
nombres maliciosos, que es justo el problema.
Corrígelo y ejecuta: python -m unittest discover -s retos/python/02-backend-sql-injection
"""

import sqlite3


def buscar_usuario(conn: sqlite3.Connection, nombre: str) -> list[str]:
    sql = f"SELECT email FROM usuarios WHERE nombre = '{nombre}'"
    return [fila[0] for fila in conn.execute(sql)]


# PISTAS:
# 1. Escribe en papel el SQL que se arma si nombre = "x' OR '1'='1".
# 2. ¿Y si el usuario se llama "O'Brien"? Hasta un nombre legítimo rompe la consulta.
# 3. `conn.execute` acepta un segundo argumento. Busca "placeholders" o "?" en sqlite3.
#
# CONCEPTO: inyección SQL. Si metes datos del usuario dentro del texto de la
# consulta, el usuario puede cambiar la consulta. Con consultas parametrizadas
# (`?`), el driver envía el SQL y los datos por separado: el dato nunca se
# interpreta como código. Escapar comillas "a mano" NO es la solución.
