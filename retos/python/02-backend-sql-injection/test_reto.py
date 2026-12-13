import sqlite3
import unittest

from reto import buscar_usuario


class TestBuscarUsuario(unittest.TestCase):
    def setUp(self):
        self.conn = sqlite3.connect(":memory:")
        self.conn.execute("CREATE TABLE usuarios (nombre TEXT, email TEXT)")
        self.conn.executemany(
            "INSERT INTO usuarios VALUES (?, ?)",
            [("ana", "ana@mail.com"), ("luis", "luis@mail.com"), ("O'Brien", "ob@mail.com")],
        )

    def tearDown(self):
        self.conn.close()

    def test_ejemplo_del_enunciado(self):
        self.assertEqual(buscar_usuario(self.conn, "ana"), ["ana@mail.com"])

    def test_usuario_inexistente(self):
        self.assertEqual(buscar_usuario(self.conn, "pepe"), [])

    def test_nombre_con_comilla(self):
        self.assertEqual(buscar_usuario(self.conn, "O'Brien"), ["ob@mail.com"])

    def test_inyeccion_no_devuelve_todos(self):
        self.assertEqual(buscar_usuario(self.conn, "x' OR '1'='1"), [])


if __name__ == "__main__":
    unittest.main()
