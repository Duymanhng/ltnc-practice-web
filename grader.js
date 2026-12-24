const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';

const PythonGrader = (() => {
  let pyodide = null;
  let initPromise = null;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error('Không thể tải Pyodide từ CDN. Hãy kiểm tra kết nối mạng.'));
      document.head.appendChild(s);
    });
  }

  async function init(onStatus) {
    if (pyodide) return pyodide;
    if (initPromise) return initPromise;

    initPromise = (async () => {
      onStatus?.('loading', 'Đang tải Python 3...');
      await loadScript(PYODIDE_INDEX + 'pyodide.js');
      pyodide = await window.loadPyodide({ indexURL: PYODIDE_INDEX });
      onStatus?.('ready', 'Python 3 sẵn sàng');
      return pyodide;
    })().catch((err) => {
      onStatus?.('error', 'Lỗi tải Python');
      initPromise = null;
      throw err;
    });

    return initPromise;
  }

  // Runs user code inside isolated namespace with mocked input(), captured stdout, and virtual files
  async function executeCode({ code, stdin = '', files = {}, readOutputFile = null }) {
    await init();

    const harness = `
import ast, io, os, sys, json, traceback, builtins, shutil

_user_code = __LTNC_CODE__
_stdin_lines = __LTNC_STDIN__.splitlines()
_in_files = __LTNC_FILES__
_out_file_name = __LTNC_OUTFILE__

# Reset temp workdir
_workdir = "/tmp/ltnc_run"
if os.path.exists(_workdir):
    shutil.rmtree(_workdir)
os.makedirs(_workdir, exist_ok=True)
_prev_cwd = os.getcwd()
os.chdir(_workdir)

for fname, content in _in_files.items():
    with open(fname, "w", encoding="utf-8") as _f:
        _f.write(content)

_stdout_buf = io.StringIO()
_old_stdout = sys.stdout
_old_input = builtins.input
_idx = [0]
_captured_prompts = []

def _mock_input(prompt=""):
    _captured_prompts.append(str(prompt))
    if _idx[0] >= len(_stdin_lines):
        raise EOFError("Hết dữ liệu nhập (input() được gọi nhiều hơn số dòng test case).")
    val = _stdin_lines[_idx[0]]
    _idx[0] += 1
    return val

_error = None
try:
    sys.stdout = _stdout_buf
    builtins.input = _mock_input
    _ns = {"__name__": "__main__"}
    exec(compile(_user_code, "<solution.py>", "exec"), _ns)
except Exception:
    _error = traceback.format_exc()
finally:
    sys.stdout = _old_stdout
    builtins.input = _old_input

_file_output = None
_file_missing = False
if _out_file_name:
    if os.path.exists(_out_file_name):
        with open(_out_file_name, "r", encoding="utf-8") as _f:
            _file_output = _f.read()
    else:
        _file_missing = True

os.chdir(_prev_cwd)

json.dumps({
    "stdout": _stdout_buf.getvalue(),
    "file_output": _file_output,
    "file_missing": _file_missing,
    "prompts": _captured_prompts,
    "error": _error
}, ensure_ascii=False)
`;

    pyodide.globals.set('__LTNC_CODE__', code);
    pyodide.globals.set('__LTNC_STDIN__', stdin);
    pyodide.globals.set('__LTNC_FILES__', pyodide.toPy(files || {}));
    pyodide.globals.set('__LTNC_OUTFILE__', readOutputFile || null);

    try {
      const raw = await pyodide.runPythonAsync(harness);
      return JSON.parse(raw);
    } finally {
      pyodide.globals.delete('__LTNC_CODE__');
      pyodide.globals.delete('__LTNC_STDIN__');
      pyodide.globals.delete('__LTNC_FILES__');
      pyodide.globals.delete('__LTNC_OUTFILE__');
    }
  }

  // Static AST check for user-friendly input("...") prompts
  async function checkUxPrompts(code, requireInputPrompt) {
    await init();

    const checker = `
import ast, json

_code = __LTNC_CHECK_CODE__
try:
    _tree = ast.parse(_code)
except SyntaxError as e:
    _res = {"syntax_error": f"Dòng {e.lineno}: {e.msg}", "total": 0, "with_prompt": 0, "bare_lines": []}
else:
    _total = 0
    _with_prompt = 0
    _bare_lines = []
    for node in ast.walk(_tree):
        if isinstance(node, ast.Call):
            if isinstance(node.func, ast.Name) and node.func.id == "input":
                _total += 1
                if len(node.args) >= 1:
                    arg0 = node.args[0]
                    if isinstance(arg0, ast.Constant) and isinstance(arg0.value, str) and arg0.value.strip():
                        _with_prompt += 1
                    elif isinstance(arg0, ast.JoinedStr):
                        _with_prompt += 1
                    else:
                        _bare_lines.append(node.lineno)
                else:
                    _bare_lines.append(node.lineno)
    _res = {"syntax_error": None, "total": _total, "with_prompt": _with_prompt, "bare_lines": sorted(set(_bare_lines))}

json.dumps(_res, ensure_ascii=False)
`;
    pyodide.globals.set('__LTNC_CHECK_CODE__', code);
    try {
      const info = JSON.parse(await pyodide.runPythonAsync(checker));
      if (info.syntax_error) {
        return { pass: false, scoreRatio: 0, message: `Lỗi cú pháp: ${info.syntax_error}` };
      }
      if (!requireInputPrompt) {
        return {
          pass: true,
          scoreRatio: 1,
          message: info.total === 0
            ? 'Bài xử lý file không bắt buộc input(). Đạt tiêu chí giao tiếp!'
            : (info.bare_lines.length === 0
              ? `Tốt! Tất cả ${info.total} lệnh input() đều có hướng dẫn rõ ràng.`
              : `Gợi ý: Có ${info.bare_lines.length} lệnh input() chưa có chú thích tại dòng ${info.bare_lines.join(', ')}.`)
        };
      }
      if (info.total === 0) {
        return {
          pass: false,
          scoreRatio: 0,
          message: 'Không tìm thấy lệnh input(...) trong chương trình.'
        };
      }
      if (info.bare_lines.length > 0) {
        return {
          pass: false,
          scoreRatio: info.with_prompt / info.total,
          message: `Có ${info.bare_lines.length}/${info.total} lệnh input() chưa có chuỗi hướng dẫn người dùng (dòng ${info.bare_lines.join(', ')}). Hãy đổi thành ví dụ: input("Nhập n: ").`
        };
      }
      return {
        pass: true,
        scoreRatio: 1,
        message: `Xuất sắc! ${info.with_prompt}/${info.total} lệnh input() đều có câu nhắc thân thiện cho người dùng.`
      };
    } finally {
      pyodide.globals.delete('__LTNC_CHECK_CODE__');
    }
  }

  function compareOutput(actualRaw, expectedRaw, mode) {
    const actual = (actualRaw || '').replace(/\r\n/g, '\n').trim();
    const expected = (expectedRaw || '').replace(/\r\n/g, '\n').trim();

    if (mode === 'contains_numbers') {
      const expNums = expected.match(/-?\d+(?:\.\d+)?/g) || [];
      const actNums = actual.match(/-?\d+(?:\.\d+)?/g) || [];
      if (expNums.length === 0) return actual === expected;
      return expNums.every((en) => {
        const ev = parseFloat(en);
        return actNums.some((an) => Math.abs(parseFloat(an) - ev) <= 1e-5);
      });
    }

    const aLines = actual.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
    const eLines = expected.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);

    if (aLines.length !== eLines.length) return false;

    if (mode === 'lines_tokens') {
      for (let i = 0; i < eLines.length; i++) {
        const at = aLines[i].split(/\s+/).join(' ');
        const et = eLines[i].split(/\s+/).join(' ');
        if (at !== et) return false;
      }
      return true;
    }

    // Default: lines_strip
    for (let i = 0; i < eLines.length; i++) {
      if (aLines[i] !== eLines[i]) return false;
    }
    return true;
  }

  async function grade(problem, code) {
    const uxCheck = await checkUxPrompts(code, problem.requireInputPrompt);
    const testResults = [];

    for (const tc of problem.tests) {
      const res = await executeCode({
        code,
        stdin: tc.stdin || '',
        files: tc.files || {},
        readOutputFile: problem.ioType === 'file' ? problem.outputFile : null
      });

      if (res.error) {
        testResults.push({
          name: tc.name,
          pass: false,
          expected: tc.expected,
          actual: res.error,
          isError: true
        });
        continue;
      }

      if (problem.ioType === 'file' && res.file_missing) {
        testResults.push({
          name: tc.name,
          pass: false,
          expected: tc.expected,
          actual: `Không tìm thấy file đầu ra "${problem.outputFile}". Hãy kiểm tra lại tên file (phân biệt chữ hoa/thường).`,
          isError: true
        });
        continue;
      }

      const actualText = problem.ioType === 'file' ? (res.file_output || '') : (res.stdout || '');
      const pass = compareOutput(actualText, tc.expected, problem.matchMode);
      testResults.push({
        name: tc.name,
        pass,
        expected: tc.expected,
        actual: actualText || '(không có kết quả đầu ra)',
        isError: false
      });
    }

    const passedCount = testResults.filter((t) => t.pass).length;
    const totalCount = testResults.length;
    const functionalRatio = totalCount > 0 ? passedCount / totalCount : 0;

    // 80% functional tests + 20% user-friendly input prompt check
    const totalRatio = functionalRatio * 0.8 + uxCheck.scoreRatio * 0.2;
    const score = Math.round(problem.points * totalRatio * 100) / 100;
    const allPassed = passedCount === totalCount && uxCheck.pass;

    return {
      uxCheck,
      testResults,
      passedCount,
      totalCount,
      score,
      maxScore: problem.points,
      allPassed
    };
  }

  return { init, executeCode, grade };
})();
