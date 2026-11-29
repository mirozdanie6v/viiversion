import importlib.util
import io
import pathlib
import tempfile
import unittest
import zipfile

spec = importlib.util.spec_from_file_location('inspect_sqlite', pathlib.Path(__file__).with_name('inspect_sqlite.py'))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class RestoreTests(unittest.TestCase):
    def test_rows_blobs_indexes_triggers_and_unicode_survive(self):
        sql = "CREATE TABLE data(id INTEGER PRIMARY KEY, text TEXT, blob BLOB); CREATE INDEX data_text ON data(text); INSERT INTO data VALUES(1,'Вьетнам tiếng Việt 🌏',X'00ff80'); CREATE TRIGGER preserved AFTER INSERT ON data BEGIN SELECT 1; END;".encode()
        result = module.restore_sql(sql)
        self.assertEqual(result['counts'], {'data': 1})
        self.assertTrue(result['reopen_parity'])
        self.assertEqual(result['integrity'], 'ok')
        self.assertEqual(len(result['schema']), 3)

    def test_dump_cannot_attach_filesystem(self):
        with self.assertRaises(Exception):
            module.restore_sql(b"ATTACH DATABASE 'should-not-exist.sqlite' AS danger;")

    def test_incomplete_do_export_is_rejected(self):
        data = io.BytesIO()
        with zipfile.ZipFile(data, 'w') as archive:
            archive.writestr('main.sqlite', b'placeholder')
            archive.writestr('INCOMPLETE.txt', 'missing history')
        with tempfile.TemporaryDirectory() as root:
            with self.assertRaises(ValueError):
                module.restore_do(data.getvalue(), root)


if __name__ == '__main__':
    unittest.main()
