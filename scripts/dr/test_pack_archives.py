import hashlib
import importlib.util
import json
import pathlib
import tempfile
import unittest
import zipfile

spec = importlib.util.spec_from_file_location('pack_archives', pathlib.Path(__file__).with_name('pack_archives.py'))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class PackagingTests(unittest.TestCase):
    def fixture(self, root):
        root = pathlib.Path(root)
        (root / 'fixture.vii-backup').write_bytes(b'ciphertext fixture')
        (root / 'recipient.pem').write_text('synthetic public recipient')
        (root / 'recovery.key.pem').write_text('synthetic encrypted private key')
        (root / 'transport-token').write_text('must not be archived')
        (root / 'recovery-password.dpapi').write_text('must not be archived')
        record = {'file': 'fixture.vii-backup', 'encryptedSha256': hashlib.sha256(b'ciphertext fixture').hexdigest(), 'verified': True}
        (root / 'verified-manifest.json').write_text(json.dumps([record]))
        return root

    def test_unlock_material_excluded_and_resume_does_not_duplicate(self):
        with tempfile.TemporaryDirectory() as directory:
            root = self.fixture(directory)
            catalog = module.pack(root)
            with zipfile.ZipFile(catalog[0]['path']) as archive:
                self.assertEqual(set(archive.namelist()), {'fixture.vii-backup', 'manifest.json', 'recipient.pem', 'recovery.key.pem'})
            self.assertEqual(len(module.pack(root)), 1)

    def test_modified_payload_is_not_packaged(self):
        with tempfile.TemporaryDirectory() as directory:
            root = self.fixture(directory)
            (root / 'fixture.vii-backup').write_bytes(b'corrupted')
            with self.assertRaises(ValueError):
                module.pack(root)

    def test_unverified_payload_is_not_packaged(self):
        with tempfile.TemporaryDirectory() as directory:
            root = self.fixture(directory)
            records = json.loads((root / 'verified-manifest.json').read_text())
            records[0]['verified'] = False
            (root / 'verified-manifest.json').write_text(json.dumps(records))
            self.assertEqual(module.pack(root), [])


if __name__ == '__main__':
    unittest.main()
