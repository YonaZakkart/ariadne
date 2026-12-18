// Pinned runtime; only loaded when the learner chooses Run Code.
(async () => {
  const { loadPyodide } = await import(
    "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.mjs"
  );

  const python = await loadPyodide();
  python.setStdin({ error: true });
  // A closed AST language for Unit 1 beginner lessons. This is a
  // capability restriction in addition to the opaque-origin browser sandbox.
  const policy = `
import ast as _ast
import math as _math
import sys as _sys

class _Restricted(Exception):
    pass

_ALLOWED = (_ast.Module, _ast.Assign, _ast.Expr, _ast.Name, _ast.Load,
    _ast.Store, _ast.Constant, _ast.BinOp, _ast.UnaryOp, _ast.Call,
    _ast.Add, _ast.Sub, _ast.Mult, _ast.Div, _ast.FloorDiv, _ast.Mod,
    _ast.UAdd, _ast.USub, _ast.If, _ast.While, _ast.For, _ast.FunctionDef,
    _ast.Return, _ast.arguments, _ast.arg, _ast.List, _ast.Subscript,
    _ast.Compare, _ast.BoolOp, _ast.And, _ast.Or, _ast.Not, _ast.AugAssign,
    _ast.Attribute, _ast.Pass, _ast.Break, _ast.Continue, _ast.Gt, _ast.Lt,
    _ast.GtE, _ast.LtE, _ast.Eq, _ast.NotEq, _ast.In, _ast.NotIn)
_CALLS = {"print", "abs", "round", "int", "float", "str", "bool", "len",
    "range", "input"}

def _parse(source):
    if len(source) > 10000:
        raise _Restricted()
    tree = _ast.parse(source, filename="main.py")
    nodes = list(_ast.walk(tree))
    defined = {n.name for n in nodes if isinstance(n, _ast.FunctionDef)}
    if len(nodes) > 500:
        raise _Restricted()
    for node in nodes:
        if not isinstance(node, _ALLOWED):
            raise _Restricted()
        if isinstance(node, _ast.Name) and (node.id.startswith("_") or len(node.id) > 64):
            raise _Restricted()
        if isinstance(node, _ast.Constant):
            v = node.value
            if type(v) not in (int, float, str, bool) or (isinstance(v, str) and len(v) > 1000):
                raise _Restricted()
            if type(v) in (int, float) and (not _math.isfinite(v) or abs(v) > 1000000):
                raise _Restricted()
        if isinstance(node, _ast.Assign):
            if len(node.targets) != 1 or not isinstance(node.targets[0], _ast.Name) or node.targets[0].id in _CALLS:
                raise _Restricted()
        if isinstance(node, _ast.Call):
            if isinstance(node.func, _ast.Attribute):
                pass  # only .append on a plain name; validated below
            elif not isinstance(node.func, _ast.Name) or (node.func.id not in _CALLS and node.func.id not in defined):
                raise _Restricted()
            if node.keywords or len(node.args) > 8:
                raise _Restricted()
        if isinstance(node, _ast.Attribute):
            if node.attr != "append" or not isinstance(node.value, _ast.Name):
                raise _Restricted()
        if isinstance(node, _ast.FunctionDef):
            if node.decorator_list or node.returns is not None or node.name.startswith("_") or len(node.name) > 64:
                raise _Restricted()
            a = node.args
            if a.posonlyargs or a.vararg or a.kwonlyargs or a.kwarg or a.defaults or a.kw_defaults:
                raise _Restricted()
            for arg in a.args:
                if arg.annotation is not None or arg.arg.startswith("_"):
                    raise _Restricted()
        if isinstance(node, (_ast.While, _ast.For)) and node.orelse:
            raise _Restricted()
        if isinstance(node, _ast.For):
            if not isinstance(node.target, _ast.Name):
                raise _Restricted()
        if isinstance(node, _ast.Subscript):
            if not isinstance(node.ctx, _ast.Load) or isinstance(node.slice, _ast.Slice):
                raise _Restricted()
        if isinstance(node, _ast.AugAssign):
            if not isinstance(node.target, _ast.Name) or not isinstance(node.op, (_ast.Add, _ast.Sub, _ast.Mult)):
                raise _Restricted()
    return tree

def _bounded(value):
    if type(value) not in (int, float, str, bool, type(None)):
        raise _Restricted()
    if isinstance(value, str) and len(value) > 8192:
        raise _Restricted()
    if type(value) in (int, float) and (not _math.isfinite(value) or abs(value) > 1000000000):
        raise _Restricted()
    return value

def _binary(op, a, b):
    # Check allocations BEFORE performing string multiplication/concatenation.
    if op == "Mult" and isinstance(a, str) and isinstance(b, int) and len(a) * max(0, b) > 8192:
        raise _Restricted()
    if op == "Mult" and isinstance(b, str) and isinstance(a, int) and len(b) * max(0, a) > 8192:
        raise _Restricted()
    if op == "Add" and isinstance(a, str) and isinstance(b, str) and len(a) + len(b) > 8192:
        raise _Restricted()
    if op == "Mult" and isinstance(a, list) and isinstance(b, int) and len(a) * max(0, b) > 8192:
        raise _Restricted()
    if op == "Mult" and isinstance(b, list) and isinstance(a, int) and len(b) * max(0, a) > 8192:
        raise _Restricted()
    if op == "Add" and isinstance(a, list) and isinstance(b, list) and len(a) + len(b) > 8192:
        raise _Restricted()
    operations = {"Add": lambda: a+b, "Sub": lambda: a-b, "Mult": lambda: a*b,
        "Div": lambda: a/b, "FloorDiv": lambda: a//b, "Mod": lambda: a%b}
    # Percent formatting can allocate huge strings; numeric modulo is sufficient here.
    if op == "Mod" and (isinstance(a, str) or isinstance(b, str)):
        raise _Restricted()
    return _bounded(operations[op]())

class _Guards(_ast.NodeTransformer):
    def visit_BinOp(self, node):
        self.generic_visit(node)
        return _ast.copy_location(_ast.Call(func=_ast.Name(id="_binary", ctx=_ast.Load()),
            args=[_ast.Constant(type(node.op).__name__), node.left, node.right], keywords=[]), node)

def _input(_prompt=""):
    # No stdin in the sandbox: return a fixed sample so examples stay deterministic.
    return "Ana"

_budget = [20000]
def _trace(frame, event, arg):
    if event == "line":
        _budget[0] -= 1
        if _budget[0] < 0:
            raise _Restricted()
    return _trace

def _run_checked(source):
    tree = _parse(source)
    tree = _ast.fix_missing_locations(_Guards().visit(tree))
    safe = {k: globals()["__builtins__"][k] for k in _CALLS} if isinstance(__builtins__, dict) else {k: getattr(__builtins__, k) for k in _CALLS}
    safe["input"] = _input
    # Bounded primitives, lists of them, and student-defined functions only.
    # No imports, dunder/private names or other attributes can reach Python/JS.
    scope = {"__builtins__": safe, "_binary": _binary, "__name__": "__main__"}
    _budget[0] = 20000
    _sys.settrace(_trace)
    try:
        exec(compile(tree, "main.py", "exec"), scope)
    finally:
        _sys.settrace(None)

def _meets_task(source, reference):
    student, expected = _parse(source), _parse(reference)
    wanted = [n.targets[0].id for n in expected.body if isinstance(n, _ast.Assign)]
    target = next((n for n in _ast.walk(expected) if isinstance(n, _ast.BinOp)), None)
    # Intern expression shapes as small integer IDs. Assignment snapshots respect
    # statement order, and repeated aliases cannot expand into exponential trees.
    values, shapes, ids = {}, [], {}
    def intern(shape):
        if shape not in ids:
            ids[shape] = len(shapes)
            shapes.append(shape)
        return ids[shape]
    def signature(node):
        if isinstance(node, _ast.Name):
            return values.get(node.id, intern(("Name", node.id)))
        if isinstance(node, _ast.Constant):
            return intern(("Constant", repr(node.value)))
        if isinstance(node, _ast.BinOp):
            return intern(("BinOp", type(node.op).__name__, signature(node.left), signature(node.right)))
        if isinstance(node, _ast.UnaryOp):
            return intern(("UnaryOp", type(node.op).__name__, signature(node.operand)))
        return intern(("Other",))
    target_shape = shapes[signature(target)] if target is not None else None
    distinctive = {type(n).__name__ for n in _ast.walk(expected)} & {"If", "While", "For", "FunctionDef", "Return", "Compare", "AugAssign", "Attribute"}
    if distinctive and not distinctive.issubset({type(n).__name__ for n in _ast.walk(student)}):
        return False
    for statement in student.body:
        if isinstance(statement, _ast.Assign):
            values[statement.targets[0].id] = signature(statement.value)
        if not isinstance(statement, _ast.Expr) or not isinstance(statement.value, _ast.Call):
            continue
        call = statement.value
        if not isinstance(call.func, _ast.Name) or call.func.id != "print":
            continue
        if wanted:
            if all(name in values and any(isinstance(a, _ast.Name) and a.id == name for a in call.args) for name in wanted):
                return True
        elif target_shape:
            for arg in call.args:
                shape = shapes[signature(arg)]
                if shape[:2] == target_shape[:2]:
                    parts, required = shape[2:], target_shape[2:]
                    if shape[1] in ("Add", "Mult"):
                        parts, required = sorted(parts), sorted(required)
                    if parts == required:
                        return True
    # References without a printed assignment (input/return/comparison tasks):
    # require the same distinctive constructs, or the wanted top-level assignment.
    expected_prints = any(isinstance(n, _ast.Call) and isinstance(n.func, _ast.Name) and n.func.id == "print" for n in _ast.walk(expected))
    if wanted and not expected_prints:
        if all(any(isinstance(s, _ast.Assign) and s.targets[0].id == name for s in student.body) for name in wanted):
            return True
    if distinctive and distinctive.issubset({type(n).__name__ for n in _ast.walk(student)}):
        return True
    return False

`;
  python.runPython(policy);
  self.postMessage({ type: "ready" });
  self.onmessage = async ({ data }) => {
    let output = "";
    let stderr = "";
    let outputLimit = false;
    const capture = (text) => {
      if (output.length + text.length + 1 > 8192) {
        outputLimit = true;
        throw new Error("Output limit exceeded (8192 characters)");
      }
      output += `${text}\n`;
    };
    python.setStdout({ batched: capture });
    python.setStderr({
      batched: (text) => {
        stderr = `${stderr}${text}\n`.slice(-8192);
      },
    });
    async function execute(source) {
      const run = python.globals.get("_run_checked");
      try {
        run(source);
      } finally {
        run.destroy();
        python.runPython("import sys; sys.stdout.flush(); sys.stderr.flush()");
      }
    }
    try {
      await execute(data.reference);
      const expected = output;
      output = "";
      stderr = "";
      outputLimit = false;
      try {
        await execute(data.source);
        const check = python.globals.get("_meets_task");
        let meetsTask;
        try {
          meetsTask = check(data.source, data.reference);
        } finally {
          check.destroy();
        }
        self.postMessage({
          type: "result",
          meetsTask,
          stdout: output,
          stderr,
          expected,
          failed: false,
        });
      } catch (error) {
        const message = String(error.message);
        if (message.includes("_Restricted")) {
          self.postMessage({ type: "restricted" });
          return;
        }
        const location = message.indexOf('  File "main.py"');
        const detail =
          location >= 0
            ? `Traceback (most recent call last):\n${message.slice(location)}`
            : message;
        self.postMessage({
          type: "result",
          stdout: output,
          stderr: outputLimit
            ? "Output limit exceeded (8192 characters)"
            : `${stderr}${detail}`.slice(-8192),
          expected,
          failed: true,
        });
      }
    } catch {
      self.postMessage({ type: "unavailable" });
    }
  };
})().catch(() => self.postMessage({ type: "unavailable" }));
