"""Restore SQL/DO exports in isolation; output metadata only, never row contents."""
import base64
import hashlib
import io
import json
import pathlib
import sqlite3
import sys
import tempfile
import zipfile
from contextlib import closing


def fingerprint(connection):
    connection.execute('PRAGMA query_only=ON')
    integrity = [r[0] for r in connection.execute('PRAGMA integrity_check')]
    if integrity != ['ok']:
        raise ValueError('integrity check failed')
    schema = list(connection.execute("SELECT type,name,tbl_name,sql FROM sqlite_schema WHERE name NOT LIKE 'sqlite_%' ORDER BY type,name"))
    tables = [r[1] for r in schema if r[0] == 'table']
    counts = {}
    digests = {}
    for table in tables:
        quoted = '"' + table.replace('"', '""') + '"'
        rows = []
        for row in connection.execute('SELECT * FROM ' + quoted):
            # Type tags retain the distinction between SQLite TEXT and BLOB.
            typed = [(type(v).__name__, v.hex() if isinstance(v, bytes) else v) for v in row]
            rows.append(hashlib.sha256(json.dumps(typed, ensure_ascii=False, separators=(',', ':')).encode()).digest())
        counts[table] = len(rows)
        digests[table] = hashlib.sha256(b''.join(sorted(rows))).hexdigest()
    return {'integrity': 'ok', 'schema': schema, 'counts': counts, 'data_sha256': digests}


def restore_sql(data):
    with closing(sqlite3.connect(':memory:')) as source:
        # A dump must not attach or write any filesystem database.
        source.set_authorizer(lambda action, *args: sqlite3.SQLITE_DENY if action in (sqlite3.SQLITE_ATTACH, sqlite3.SQLITE_DETACH) else sqlite3.SQLITE_OK)
        source.executescript(data.decode('utf8'))
        source.commit()
        before = fingerprint(source)
        with closing(sqlite3.connect(':memory:')) as restored:
            source.backup(restored)
            after = fingerprint(restored)
        if before != after:
            raise ValueError('restore parity failed')
    return {**after, 'reopen_parity': True}


def restore_do(data, scratch_root):
    scratch_root = pathlib.Path(scratch_root).resolve(strict=True)
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        names = archive.namelist()
        if any('INCOMPLETE' in name.upper() for name in names):
            raise ValueError('incomplete DO export')
        if 'main.sqlite' not in names:
            raise ValueError('missing DO SQLite database')
        if set(names) - {'main.sqlite', 'main.sqlite-wal', 'main.sqlite-shm'}:
            raise ValueError('unexpected archive member')
        if sum(i.file_size for i in archive.infolist()) > 256 * 1024 * 1024:
            raise ValueError('DO archive exceeds restore limit')
        with tempfile.TemporaryDirectory(prefix='restore-', dir=scratch_root) as work:
            # TemporaryDirectory recursively removes only this checked descendant.
            work = pathlib.Path(work).resolve()
            if scratch_root not in work.parents:
                raise ValueError('scratch path escaped protected root')
            for name in names:
                (work / name).write_bytes(archive.read(name))
            with closing(sqlite3.connect(work / 'main.sqlite')) as source:
                before = fingerprint(source)
                with closing(sqlite3.connect(':memory:')) as restored:
                    source.backup(restored)
                    after = fingerprint(restored)
                if before != after:
                    raise ValueError('DO restore parity failed')
            # close() releases Windows file handles before temporary cleanup.
            source.close()
    return {**after, 'reopen_parity': True, 'zip_members': names}


def main():
    request = json.load(sys.stdin)
    if request['kind'] == 'do_bundle':
        reports = []
        for entry in request['entries']:
            try:
                result = restore_do(base64.b64decode(entry['zip'], validate=True), request['scratch_root'])
                reports.append({'id': entry['id'], 'class': entry['class'], **result})
            except Exception as error:
                reports.append({'id': entry['id'], 'class': entry['class'], 'error_type': type(error).__name__, 'restore': 'failed'})
        print(json.dumps(reports, ensure_ascii=True))
        return
    data = base64.b64decode(request['data'], validate=True)
    if request['kind'] == 'd1':
        result = restore_sql(data)
    elif request['kind'] == 'do':
        result = restore_do(data, request['scratch_root'])
    else:
        raise ValueError('unsupported export kind')
    # ASCII framing also works under a Windows console with a legacy code page.
    print(json.dumps(result, ensure_ascii=True))


if __name__ == '__main__':
    try:
        main()
    except Exception as error:
        # Exception text can contain SQL or customer values. Keep it private.
        print(json.dumps({'error_type': type(error).__name__, 'restore': 'failed'}))
        sys.exit(1)
