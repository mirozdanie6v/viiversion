"""Package verified ciphertext into bounded ZIPs; never include unlock secrets."""
import hashlib
import json
import pathlib
import sys
import zipfile


def digest(file):
    with file.open('rb') as stream:
        return hashlib.file_digest(stream, 'sha256').hexdigest()


def pack(root, max_bytes=70 * 1024 * 1024):
    root = pathlib.Path(root).resolve(strict=True)
    catalog_path = root / 'archive-catalog.json'
    catalog = json.loads(catalog_path.read_text()) if catalog_path.exists() else []
    known = {entry['encryptedSha256'] for part in catalog for entry in part['files']}
    reports = json.loads((root / 'verified-manifest.json').read_text())
    # Keep the previous failed import variants locally for diagnosis, but do not
    # present them as the recommended cloud recovery path in external archives.
    pending = [r for r in reports if r['verified'] and r['encryptedSha256'] not in known and not r.get('name', '').startswith('d1-import/')]
    directory = root / 'archives'
    directory.mkdir(exist_ok=True)
    while pending:
        batch, size = [], 0
        while pending:
            record = pending[0]
            file = (root / record['file']).resolve(strict=True)
            if root not in file.parents or file.is_symlink() or not file.name.endswith('.vii-backup'):
                raise ValueError('Unexpected archive input')
            if file.stat().st_size > max_bytes:
                raise ValueError('Split oversized encrypted payload before packaging')
            if batch and size + file.stat().st_size > max_bytes:
                break
            if digest(file) != record['encryptedSha256']:
                raise ValueError('Ciphertext changed after verification')
            batch.append(pending.pop(0))
            size += file.stat().st_size
        number = len(catalog) + 1
        target = directory / f'viiversion-dr-20261129-part-{number:03}.zip'
        with zipfile.ZipFile(target, 'x', compression=zipfile.ZIP_DEFLATED, compresslevel=1) as archive:
            for record in batch:
                archive.write(root / record['file'], record['file'].replace('\\', '/'))
            archive.writestr('manifest.json', json.dumps({'project': 'P-VII-14', 'issue': 'VII-213', 'files': batch}, ensure_ascii=True))
            if number == 1:
                # Private key is itself passphrase-encrypted. Unlock material is
                # deliberately absent: no DPAPI password, transport token or URL.
                archive.write(root / 'recipient.pem', 'recipient.pem')
                archive.write(root / 'recovery.key.pem', 'recovery.key.pem')
        part = {'path': str(target), 'name': target.name, 'files': batch, 'bytes': target.stat().st_size, 'sha256': digest(target)}
        catalog.append(part)
        catalog_path.write_text(json.dumps(catalog, ensure_ascii=True, indent=2))
        print(json.dumps({k: v for k, v in part.items() if k != 'files'}))
    return catalog


if __name__ == '__main__':
    pack(sys.argv[1])
