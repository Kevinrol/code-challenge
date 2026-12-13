import unittest

from reto import agregar_tarea


class TestAgregarTarea(unittest.TestCase):
    def test_ejemplo_del_enunciado(self):
        self.assertEqual(agregar_tarea("comprar pan"), ["comprar pan"])
        self.assertEqual(agregar_tarea("lavar ropa"), ["lavar ropa"])

    def test_usa_la_lista_dada(self):
        lista = ["a"]
        self.assertEqual(agregar_tarea("b", lista), ["a", "b"])

    def test_llamadas_sin_lista_son_independientes(self):
        primera = agregar_tarea("x")
        agregar_tarea("y")
        self.assertEqual(primera, ["x"])


if __name__ == "__main__":
    unittest.main()
