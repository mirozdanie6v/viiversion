"""Reorder a D1 dump for FK-enabled import; prove identical schema and values."""
import base64
import json
import re
import sqlite3
import sys
from contextlib import closing
from inspect_sqlite import fingerprint, restore_sql


def statements(sql):
    start = 0
    for index, char in enumerate(sql):
        if char == ';' and sqlite3.complete_statement(sql[start:index + 1]):
            yield sql[start:index + 1].strip()
            start = index + 1
    if sql[start:].strip():
        raise ValueError('Unterminated SQL dump')


def insert_table(statement):
    match = re.match(r'^(?:INSERT|REPLACE)\s+INTO\s+(?:"((?:[^"]|"")+)"|`([^`]+)`|\[([^\]]+)\]|([A-Za-z_][A-Za-z0-9_]*))', statement, re.I)
    if match:
        return next(value for value in match.groups() if value is not None).replace('""', '"')
    if re.match(r'^DELETE\s+FROM\s+["`\[]?SQLITE_SEQUENCE\b', statement, re.I):
        return 'sqlite_sequence'
    raise ValueError('Unsupported data statement')


def dependency_order(tables):
    with closing(sqlite3.connect(':memory:')) as connection:
        connection.executescript('\n'.join(tables))
        names = [row[0] for row in connection.execute("SELECT name FROM sqlite_schema WHERE type='table' AND name NOT LIKE 'sqlite_%'")]
        canonical = {name.lower(): name for name in names}
        dependencies = {}
        for name in names:
            quoted = '"' + name.replace('"', '""') + '"'
            parents = {canonical[row[2].lower()] for row in connection.execute('PRAGMA foreign_key_list(' + quoted + ')')}
            dependencies[name] = parents - {name}
    ordered = []
    while dependencies:
        ready = sorted(name for name, parents in dependencies.items() if not parents)
        if not ready:
            raise ValueError('Cyclic table dependencies require a separate restore plan')
        ordered.extend(ready)
        for name in ready:
            del dependencies[name]
        for parents in dependencies.values():
            parents.difference_update(ready)
    return ordered


def prepare(data):
    tables, rows, indexes, views, triggers = [], [], [], [], []
    for statement in statements(data.decode('utf8')):
        token = re.sub(r'^\s*(?:(?:--[^\n]*\n)|(?:/\*.*?\*/\s*))*', '', statement, flags=re.S).lstrip()
        upper = token.upper()
        if upper.startswith('PRAGMA ') or re.match(r'^(BEGIN|COMMIT|END TRANSACTION)\b', upper):
            continue
        if re.match(r'^CREATE\s+(?:VIRTUAL\s+)?TABLE\b', upper):
            tables.append(statement)
        elif re.match(r'^(INSERT|REPLACE)\s+INTO\b', upper) or re.match(r'^DELETE\s+FROM\s+["`\[]?SQLITE_SEQUENCE\b', upper):
            rows.append(statement)
        elif re.match(r'^CREATE\s+(?:UNIQUE\s+)?INDEX\b', upper):
            indexes.append(statement)
        elif re.match(r'^CREATE\s+VIEW\b', upper):
            views.append(statement)
        elif re.match(r'^CREATE\s+TRIGGER\b', upper):
            triggers.append(statement)
        else:
            raise ValueError('Unsupported dump statement')
    order = dependency_order(tables)
    rank = {name.lower(): index for index, name in enumerate(order)}
    rank['sqlite_sequence'] = len(rank)
    rows.sort(key=lambda statement: rank[insert_table(statement).lower()])
    normalized = ('\n'.join(tables) + '\nPRAGMA defer_foreign_keys=TRUE;\n' + '\n'.join(rows + indexes + views + triggers) + '\n').encode()
    original = restore_sql(data)
    with closing(sqlite3.connect(':memory:')) as connection:
        connection.execute('PRAGMA foreign_keys=ON')
        connection.executescript('BEGIN;\n' + normalized.decode() + '\nCOMMIT;')
        restored = fingerprint(connection)
    for field in ['schema', 'counts', 'data_sha256', 'integrity']:
        if original[field] != restored[field]:
            raise ValueError('Reordered dump changed schema or data')
    # D1 imports may commit between chunks. Prove FK safety even when every
    # statement commits independently instead of relying on a global deferral.
    with closing(sqlite3.connect(':memory:')) as connection:
        connection.execute('PRAGMA foreign_keys=ON')
        for statement in statements(normalized.decode()):
            connection.execute(statement)
            connection.commit()
        chunked = fingerprint(connection)
    for field in ['schema', 'counts', 'data_sha256', 'integrity']:
        if original[field] != chunked[field]:
            raise ValueError('Chunked restore changed schema or data')
    return normalized, {'schemaMatch': True, 'dataMatch': True, 'foreignKeysEnabled': True, 'statementCommitParity': True, 'tableOrder': order, 'tables': len(tables), 'triggers': len(triggers)}


if __name__ == '__main__':
    try:
        normalized, evidence = prepare(sys.stdin.buffer.read())
        print(json.dumps({'normalized': base64.b64encode(normalized).decode(), 'evidence': evidence}))
    except Exception as error:
        print(json.dumps({'prepare': 'failed', 'error_type': type(error).__name__}))
        sys.exit(1)
