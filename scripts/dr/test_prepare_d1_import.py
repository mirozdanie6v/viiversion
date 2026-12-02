import importlib.util
import pathlib
import sys
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).parent))
spec = importlib.util.spec_from_file_location('prepare_d1_import', pathlib.Path(__file__).with_name('prepare_d1_import.py'))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class PreparationTests(unittest.TestCase):
    def test_parent_table_created_after_child_insert_is_fixed(self):
        data = b"CREATE TABLE child(id INTEGER PRIMARY KEY,parent INTEGER REFERENCES branches(id)); INSERT INTO child VALUES(1,7); CREATE TABLE branches(id INTEGER PRIMARY KEY); INSERT INTO branches VALUES(7);"
        normalized, proof = module.prepare(data)
        self.assertLess(normalized.index(b'CREATE TABLE branches'), normalized.index(b'INSERT INTO child'))
        self.assertTrue(proof['foreignKeysEnabled'])
        self.assertTrue(proof['dataMatch'])
        self.assertTrue(proof['statementCommitParity'])
        self.assertLess(normalized.index(b'INSERT INTO branches'), normalized.index(b'INSERT INTO child'))

    def test_cyclic_table_dependencies_fail_closed(self):
        data = b'CREATE TABLE a(id INTEGER PRIMARY KEY,b INTEGER REFERENCES b(id)); CREATE TABLE b(id INTEGER PRIMARY KEY,a INTEGER REFERENCES a(id));'
        with self.assertRaises(ValueError):
            module.prepare(data)

    def test_semicolons_and_trigger_bodies_are_not_split(self):
        data = b"CREATE TABLE t(value TEXT); INSERT INTO t VALUES('one;two'); CREATE TRIGGER keep AFTER INSERT ON t BEGIN SELECT 1; SELECT 2; END;"
        _, proof = module.prepare(data)
        self.assertEqual(proof['triggers'], 1)
        self.assertTrue(proof['schemaMatch'])

    def test_unknown_statement_is_rejected(self):
        with self.assertRaises(ValueError):
            module.prepare(b'ATTACH DATABASE "external" AS other;')


if __name__ == '__main__':
    unittest.main()
