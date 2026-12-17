"""Exercise the exact AST policy shipped to the browser, without a model/CDN."""
import contextlib
import io
from pathlib import Path

worker = (Path(__file__).resolve().parents[1] / 'public/python-worker.mjs').read_text()
policy = worker.split('const policy = `', 1)[1].split('`;', 1)[0]
scope = {}
exec(policy, scope)
run = scope['_run_checked']
check = scope['_meets_task']
restricted = scope['_Restricted']
for source, expected in [
    ('puntos = 5 + 5\nprint(puntos)', '10\n'),
    ('total = 3 + 2\nprint(total)', '5\n'),
    ('print("hola")', 'hola\n'),
    ('print(8 / 2)', '4.0\n'),
]:
    output = io.StringIO()
    with contextlib.redirect_stdout(output):
        run(source)
    assert output.getvalue() == expected, source

blocked = [
    'import js\njs.fetch("/api/session")',
    '__import__("os")', 'open("/tmp/file", "w")',
    'print.__globals__', 'print((1).__class__.__mro__)',
    'getattr(print, "__globals__")', 'eval("print(5)")',
    'exec("print(5)")', 'compile("", "", "exec")',
    'from pyodide.http import pyfetch', 'import os\nos.system("ls")',
    'print("a" * 1000000)', 'print(1000000 * "a")',
    'print("%1000000s" % "a")', 'print(2 ** 1000000)',
    'while True: pass', 'print([0] * 1000000)',
    'print = 5', '_secret = 1', 'x = (lambda: 1)()',
    'print(*"abc")', 'print(1, file=2)',
]
for source in blocked:
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            run(source)
    except restricted:
        pass
    else:
        raise AssertionError('Policy allowed: ' + source)

assert check('puntos = 5 + 5\nprint(puntos)', 'puntos = 10\nprint(puntos)')
assert not check('print(10)', 'puntos = 10\nprint(puntos)')
assert check('total = 3 + 2\nprint(total)', 'print(3 + 2)')
assert check('print(2 + 3)', 'print(3 + 2)')
assert not check('x = 5\nprint(x)', 'print(3 + 2)')
assert not check('x = 3 + 2\nprint(5)', 'print(3 + 2)')
assert not check('x = 5\nprint(x)\nx = 3 + 2', 'print(3 + 2)')
assert not check('a = 3\nb = 2\nx = 5\nprint(x)\nx = a + b', 'print(3 + 2)')
assert check('a = 3\nb = 2\nx = a + b\nprint(x)', 'print(3 + 2)')
assert not check('x = 0\n' + 'x = x + x\n' * 35 + 'print(x)', 'print(3 + 2)')
print(f'PASS: 4 executions, {len(blocked)} blocked payloads, 10 task checks')
