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
    normalized = ('PRAGMA defer_foreign_keys=TRUE;\n' + '\n'.join(tables + rows + indexes + views + triggers) + '\n').encode()
    original = restore_sql(data)
    with closing(sqlite3.connect(':memory:')) as connection:
        connection.execute('PRAGMA foreign_keys=ON')
        connection.executescript('BEGIN;\n' + normalized.decode() + '\nCOMMIT;')
        restored = fingerprint(connection)
    for field in ['schema', 'counts', 'data_sha256', 'integrity']:
        if original[field] != restored[field]:
            raise ValueError('Reordered dump changed schema or data')
    return normalized, {'schemaMatch': True, 'dataMatch': True, 'foreignKeysEnabled': True, 'tables': len(tables), 'triggers': len(triggers)}


if __name__ == '__main__':
    try:
        normalized, evidence = prepare(sys.stdin.buffer.read())
        print(json.dumps({'normalized': base64.b64encode(normalized).decode(), 'evidence': evidence}))
    except Exception as error:
        print(json.dumps({'prepare': 'failed', 'error_type': type(error).__name__}))
        sys.exit(1)
