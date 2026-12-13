"""
RETO 01 · Lista de tareas
Tema: Lógica · Dificultad: ⭐⭐ Media

Qué pide el reto:
  `agregar_tarea(tarea, lista=None)` agrega la tarea a la lista dada y la devuelve.
  Si no se pasa lista, crea una lista NUEVA solo con esa tarea.
  Cada llamada sin lista debe ser independiente de las demás.

Ejemplo:
  Entrada: agregar_tarea("comprar pan")
  Salida:  ["comprar pan"]
  Entrada: agregar_tarea("lavar ropa")       (otra llamada, sin lista)
  Salida:  ["lavar ropa"]

La IA generó el código de abajo. La primera llamada funciona; la segunda "recuerda" tareas viejas.
Corrígelo y ejecuta: python -m unittest discover -s retos/python/01-logica-argumento-mutable
"""


def agregar_tarea(tarea: str, lista: list[str] = []) -> list[str]:
    lista.append(tarea)
    return lista


# PISTAS:
# 1. Llama dos veces a agregar_tarea("x") en la consola. ¿Qué devuelve la segunda?
# 2. ¿Cuándo se crea el objeto `[]` del valor por defecto: en cada llamada o una sola vez?
# 3. El patrón idiomático usa `None` como valor por defecto.
#
# CONCEPTO: en Python, los valores por defecto se evalúan UNA vez, cuando se
# define la función (`def`), no en cada llamada. Un objeto mutable (lista, dict, set)
# como valor por defecto se comparte entre todas las llamadas.
