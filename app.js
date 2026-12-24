const STORAGE_KEY_CODE = 'ltnc_comp294_code_v1';
const STORAGE_KEY_STATUS = 'ltnc_comp294_status_v1';
const STORAGE_KEY_UI = 'ltnc_comp294_ui_v1';

const savedUi = JSON.parse(localStorage.getItem(STORAGE_KEY_UI) || '{}');

let state = {
  filter: 'all',
  currentId: PROBLEMS[0].id,
  savedCode: JSON.parse(localStorage.getItem(STORAGE_KEY_CODE) || '{}'),
  status: JSON.parse(localStorage.getItem(STORAGE_KEY_STATUS) || '{}'),
  sidebarCollapsed: Boolean(savedUi.sidebarCollapsed),
  consoleCollapsed: Boolean(savedUi.consoleCollapsed)
};

const el = {
  appLayout: document.getElementById('appLayout'),
  btnToggleSidebar: document.getElementById('btnToggleSidebar'),
  btnCollapseSidebar: document.getElementById('btnCollapseSidebar'),
  consoleSection: document.getElementById('consoleSection'),
  btnToggleConsole: document.getElementById('btnToggleConsole'),
  pyStatusDot: document.querySelector('#pyStatus .dot'),
  pyStatusText: document.getElementById('pyStatusText'),
  progressText: document.getElementById('progressText'),
  progressFill: document.getElementById('progressFill'),
  filterBar: document.getElementById('filterBar'),
  problemList: document.getElementById('problemList'),
  problemBadges: document.getElementById('problemBadges'),
  problemTitle: document.getElementById('problemTitle'),
  problemSource: document.getElementById('problemSource'),
  uxRequirement: document.getElementById('uxRequirement'),
  problemDesc: document.getElementById('problemDesc'),
  problemSamples: document.getElementById('problemSamples'),
  problemWalkthrough: document.getElementById('problemWalkthrough'),
  problemHint: document.getElementById('problemHint'),
  solutionCode: document.getElementById('solutionCode'),
  btnToggleSolution: document.getElementById('btnToggleSolution'),
  fileLabel: document.getElementById('fileLabel'),
  codeHighlight: document.getElementById('codeHighlight'),
  codeEditor: document.getElementById('codeEditor'),
  lineNumbers: document.getElementById('lineNumbers'),
  btnReset: document.getElementById('btnReset'),
  btnRun: document.getElementById('btnRun'),
  btnGrade: document.getElementById('btnGrade'),
  gradeResult: document.getElementById('gradeResult'),
  customInputLabel: document.getElementById('customInputLabel'),
  customInput: document.getElementById('customInput'),
  runOutput: document.getElementById('runOutput'),
  roadmapModal: document.getElementById('roadmapModal'),
  btnRoadmap: document.getElementById('btnRoadmap'),
  btnCloseRoadmap: document.getElementById('btnCloseRoadmap')
};

function currentProblem() {
  return PROBLEMS.find((p) => p.id === state.currentId) || PROBLEMS[0];
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const PY_KEYWORDS = new Set([
  'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await',
  'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except',
  'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is',
  'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try',
  'while', 'with', 'yield'
]);

const PY_BUILTINS = new Set([
  'abs', 'all', 'any', 'bool', 'chr', 'dict', 'dir', 'divmod', 'enumerate',
  'filter', 'float', 'format', 'frozenset', 'getattr', 'hasattr', 'hex',
  'input', 'int', 'isinstance', 'issubclass', 'iter', 'len', 'list', 'map',
  'max', 'min', 'next', 'object', 'oct', 'open', 'ord', 'pow', 'print',
  'range', 'repr', 'reversed', 'round', 'set', 'setattr', 'slice', 'sorted',
  'str', 'sum', 'super', 'tuple', 'type', 'zip', 'math', 're', 'os', 'sys'
]);

const PY_TOKEN_RE = /(#[^\n]*)|([fFrRbBuU]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|(\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?\b)|(\b[A-Za-z_]\w*\b)|(==|!=|<=|>=|\/\/|\*\*|->|\+=|-=|\*=|\/=|%=|[+\-*/%=<>!&|^~])|([()\[\]{}:,.;@])/g;

function highlightPython(code) {
  let out = '';
  let lastIdx = 0;
  let expectDefName = false;
  PY_TOKEN_RE.lastIndex = 0;

  let m;
  while ((m = PY_TOKEN_RE.exec(code)) !== null) {
    if (m.index > lastIdx) {
      out += escapeHtml(code.slice(lastIdx, m.index));
    }
    const tok = m[0];
    if (m[1]) {
      out += `<span class="tok-cmt">${escapeHtml(tok)}</span>`;
    } else if (m[2]) {
      out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
      expectDefName = false;
    } else if (m[3]) {
      out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
      expectDefName = false;
    } else if (m[4]) {
      if (expectDefName) {
        out += `<span class="tok-def">${escapeHtml(tok)}</span>`;
        expectDefName = false;
      } else if (PY_KEYWORDS.has(tok)) {
        out += `<span class="tok-kw">${escapeHtml(tok)}</span>`;
        expectDefName = (tok === 'def' || tok === 'class');
      } else if (tok === 'self' || tok === 'cls') {
        out += `<span class="tok-self">${escapeHtml(tok)}</span>`;
      } else if (PY_BUILTINS.has(tok) || /^__.*__$/.test(tok)) {
        out += `<span class="tok-bi">${escapeHtml(tok)}</span>`;
      } else {
        out += escapeHtml(tok);
      }
    } else if (m[5]) {
      out += `<span class="tok-op">${escapeHtml(tok)}</span>`;
      expectDefName = false;
    } else if (m[6]) {
      out += `<span class="tok-punc">${escapeHtml(tok)}</span>`;
      if (tok !== ' ') expectDefName = false;
    }
    lastIdx = PY_TOKEN_RE.lastIndex;
  }
  if (lastIdx < code.length) {
    out += escapeHtml(code.slice(lastIdx));
  }
  // Keep trailing newline height aligned with textarea
  return out + (code.endsWith('\n') ? ' ' : '');
}

function updateLineNumbers() {
  const code = el.codeEditor.value;
  const lines = code.split('\n').length;
  el.lineNumbers.textContent = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
  el.codeHighlight.innerHTML = highlightPython(code);
  el.codeHighlight.scrollTop = el.codeEditor.scrollTop;
  el.codeHighlight.scrollLeft = el.codeEditor.scrollLeft;
}

function updateProgress() {
  const passed = PROBLEMS.filter((p) => state.status[p.id]?.allPassed).length;
  el.progressText.textContent = `${passed}/${PROBLEMS.length} đạt`;
  el.progressFill.style.width = `${Math.round((passed / PROBLEMS.length) * 100)}%`;
}

function renderSidebar() {
  const list = state.filter === 'all'
    ? PROBLEMS
    : PROBLEMS.filter((p) => String(p.level) === state.filter);

  el.problemList.innerHTML = list.map((p) => {
    const st = state.status[p.id];
    const cls = st ? (st.allPassed ? 'passed' : 'failed') : 'todo';
    const label = st ? (st.allPassed ? `✓ ${st.score}/${p.points}` : `${st.score}/${p.points}`) : 'Chưa làm';
    return `
      <button class="prob-item ${p.id === state.currentId ? 'active' : ''}" data-id="${p.id}">
        <div class="prob-item-top">
          <span class="prob-order">Bài ${p.order} · ${p.levelName}</span>
          <span class="prob-status ${cls}">${label}</span>
        </div>
        <div class="prob-title">${escapeHtml(p.title)}</div>
        <div class="prob-meta">${p.points.toFixed(1)}đ · ${p.ioType === 'file' ? `File ${p.inputFile}` : 'Nhập/xuất chuẩn'}</div>
      </button>
    `;
  }).join('');

  el.problemList.querySelectorAll('.prob-item').forEach((btn) => {
    btn.addEventListener('click', () => selectProblem(btn.dataset.id));
  });
}

function selectProblem(id) {
  state.currentId = id;
  const p = currentProblem();

  el.problemBadges.innerHTML = `
    <span class="badge badge-lvl-${p.level}">Mức ${p.level}: ${p.levelName}</span>
    <span class="badge badge-pts">${p.points.toFixed(1)} điểm</span>
    ${p.ioType === 'file' ? `<span class="badge badge-file">${p.inputFile} → ${p.outputFile}</span>` : '<span class="badge badge-file">input() / print()</span>'}
  `;
  el.problemTitle.textContent = `Bài ${p.order}. ${p.title}`;
  el.problemSource.textContent = p.source;
  el.uxRequirement.innerHTML = p.uxNote;
  el.problemDesc.innerHTML = p.description;
  const stepsHtml = Array.isArray(p.walkthrough) && p.walkthrough.length > 0
    ? `<h4>Hướng giải quyết từng bước (tư duy như thầy hướng dẫn)</h4><ol>${p.walkthrough.map((s) => `<li>${s}</li>`).join('')}</ol>`
    : `<h4>Hướng giải quyết từng bước</h4><ol>
        <li><strong>Đọc & kiểm tra dữ liệu vào:</strong> Xác định đúng kiểu dữ liệu (${p.ioType === 'file' ? `đọc file <code>${p.inputFile}</code> bằng <code>with open(...)</code>` : 'dùng <code>input("Nhập...")</code> rõ nghĩa'}).</li>
        <li><strong>Xử lý logic chính:</strong> Áp dụng cấu trúc cốt lõi của mức <strong>${p.levelName}</strong> (chi tiết trong gợi ý bên dưới).</li>
        <li><strong>In / ghi kết quả đúng định dạng:</strong> Kiểm tra lại từng dòng, dấu cách, làm tròn số và ${p.ioType === 'file' ? `tên file <code>${p.outputFile}</code>` : 'nhãn hiển thị thân thiện'}.</li>
      </ol>`;
  el.problemWalkthrough.innerHTML = stepsHtml;
  el.problemHint.innerHTML = `<strong>Gợi ý nhanh:</strong> ${p.hint}`;
  el.solutionCode.innerHTML = highlightPython(p.solution);
  el.solutionCode.classList.add('hidden');
  el.btnToggleSolution.textContent = 'Hiện code mẫu tham khảo';
  el.fileLabel.textContent = p.fileName;

  // Render sample cards
  el.problemSamples.innerHTML = p.tests.map((tc) => {
    const inContent = p.ioType === 'file' ? (tc.files?.[p.inputFile] || '') : (tc.stdin || '');
    const inLabel = p.ioType === 'file' ? `Nội dung ${p.inputFile}` : 'Input mẫu';
    const outLabel = p.ioType === 'file' ? `Nội dung ${p.outputFile}` : 'Output mẫu mong đợi';
    return `
      <div class="sample-card">
        <h4>${escapeHtml(tc.name)}</h4>
        <div class="diff-label">${inLabel}</div>
        <pre>${escapeHtml(inContent)}</pre>
        <div class="diff-label">${outLabel}</div>
        <pre>${escapeHtml(tc.expected)}</pre>
      </div>
    `;
  }).join('');

  // Load saved code or starter
  el.codeEditor.value = state.savedCode[p.id] ?? p.starter;
  updateLineNumbers();

  // Pre-fill custom run input
  const firstTest = p.tests[0];
  if (p.ioType === 'file') {
    el.customInputLabel.textContent = `Nội dung file ${p.inputFile} khi chạy thử:`;
    el.customInput.value = firstTest?.files?.[p.inputFile] || '';
  } else {
    el.customInputLabel.textContent = 'Dữ liệu nhập thử (Stdin):';
    el.customInput.value = firstTest?.stdin || '';
  }
  el.runOutput.textContent = 'Nhấn "Chạy thử" để xem kết quả.';
  el.gradeResult.innerHTML = 'Nhấn <strong>Chấm tự động</strong> để kiểm tra test case (80%) và quy tắc giao tiếp người dùng <code>input("...")</code> (20%).';

  renderSidebar();
}

function switchTab(selector, bodyPrefix, target) {
  document.querySelectorAll(selector).forEach((b) => b.classList.toggle('active', b.dataset.tab === target || b.dataset.ctab === target));
  document.querySelectorAll(bodyPrefix).forEach((body) => body.classList.remove('active'));
  const targetEl = document.getElementById(
    (bodyPrefix === '.tab-body' ? 'tab' : 'ctab') + target.charAt(0).toUpperCase() + target.slice(1)
  );
  targetEl?.classList.add('active');
}

function setStatusUI(type, text) {
  el.pyStatusDot.className = `dot ${type}`;
  el.pyStatusText.textContent = text;
}

async function handleRun() {
  const p = currentProblem();
  toggleConsole(true);
  switchTab('.ctab', '.console-body', 'run');
  el.btnRun.disabled = true;
  el.runOutput.textContent = 'Đang chạy Python...';

  try {
    const files = p.ioType === 'file' ? { [p.inputFile]: el.customInput.value } : {};
    const res = await PythonGrader.executeCode({
      code: el.codeEditor.value,
      stdin: p.ioType === 'file' ? '' : el.customInput.value,
      files,
      readOutputFile: p.ioType === 'file' ? p.outputFile : null
    });

    if (res.error) {
      el.runOutput.textContent = `❌ Lỗi chạy chương trình:\n${res.error}`;
    } else if (p.ioType === 'file') {
      const msg = res.file_missing
        ? `⚠️ Không tìm thấy file "${p.outputFile}".`
        : `📄 Nội dung ${p.outputFile}:\n${res.file_output}`;
      const consolePart = res.stdout ? `\n\n🖥️ Stdout:\n${res.stdout}` : '';
      el.runOutput.textContent = msg + consolePart;
    } else {
      el.runOutput.textContent = res.stdout || '(chương trình không in gì ra màn hình)';
    }
  } catch (err) {
    el.runOutput.textContent = `Lỗi: ${err.message}`;
  } finally {
    el.btnRun.disabled = false;
  }
}

async function handleGrade() {
  const p = currentProblem();
  toggleConsole(true);
  switchTab('.ctab', '.console-body', 'grade');
  el.btnGrade.disabled = true;
  el.gradeResult.innerHTML = '<div class="grade-empty">Đang chạy bộ chấm tự động trên Python 3...</div>';

  try {
    const result = await PythonGrader.grade(p, el.codeEditor.value);
    state.status[p.id] = {
      score: result.score,
      allPassed: result.allPassed
    };
    localStorage.setItem(STORAGE_KEY_STATUS, JSON.stringify(state.status));
    updateProgress();
    renderSidebar();

    const summaryCls = result.allPassed ? 'all-pass' : (result.score > 0 ? 'partial' : '');
    const uxCls = result.uxCheck.pass ? 'pass' : 'warn';

    let html = `
      <div class="score-summary ${summaryCls}">
        <div>
          <div class="score-big">${result.score.toFixed(2)} / ${result.maxScore.toFixed(1)} điểm</div>
          <div>${result.passedCount}/${result.totalCount} test case đúng · Giao tiếp người dùng: ${result.uxCheck.pass ? 'Đạt ✓' : 'Cần bổ sung ⚠️'}</div>
        </div>
        <span class="badge ${result.allPassed ? 'badge-lvl-1' : 'badge-lvl-3'}">
          ${result.allPassed ? 'HOÀN THÀNH XUẤT SẮC' : 'TIẾP TỤC CHỈNH SỬA'}
        </span>
      </div>
      <div class="check-list">
        <div class="check-card ${uxCls}">
          <div class="check-head">
            <span>Kiểm tra giao tiếp người dùng (20% điểm)</span>
            <span>${result.uxCheck.pass ? 'Đạt' : 'Chưa tối ưu'}</span>
          </div>
          <div>${escapeHtml(result.uxCheck.message)}</div>
        </div>
    `;

    for (const tc of result.testResults) {
      html += `
        <div class="check-card ${tc.pass ? 'pass' : 'fail'}">
          <div class="check-head">
            <span>${tc.pass ? '✓' : '✗'} ${escapeHtml(tc.name)}</span>
            <span>${tc.pass ? 'ĐÚNG' : 'SAI'}</span>
          </div>
          ${tc.pass ? '' : `
            <div class="diff-grid">
              <div>
                <div class="diff-label">Mong đợi</div>
                <div class="diff-box">${escapeHtml(tc.expected)}</div>
              </div>
              <div>
                <div class="diff-label">${tc.isError ? 'Lỗi' : 'Thực tế của bạn'}</div>
                <div class="diff-box">${escapeHtml(tc.actual)}</div>
              </div>
            </div>
          `}
        </div>
      `;
    }

    html += '</div>';
    el.gradeResult.innerHTML = html;
  } catch (err) {
    el.gradeResult.innerHTML = `<div class="check-card fail">Lỗi trình chấm: ${escapeHtml(err.message)}</div>`;
  } finally {
    el.btnGrade.disabled = false;
  }
}

function applyLayoutState() {
  el.appLayout.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
  el.btnToggleSidebar.title = state.sidebarCollapsed
    ? 'Mở danh sách bài (Ctrl+B)'
    : 'Thu gọn danh sách bài (Ctrl+B)';
  el.consoleSection.classList.toggle('collapsed', state.consoleCollapsed);
  el.btnToggleConsole.textContent = state.consoleCollapsed ? '▴ Mở rộng' : '▾ Thu gọn';
  localStorage.setItem(STORAGE_KEY_UI, JSON.stringify({
    sidebarCollapsed: state.sidebarCollapsed,
    consoleCollapsed: state.consoleCollapsed
  }));
}

function toggleSidebar() {
  state.sidebarCollapsed = !state.sidebarCollapsed;
  applyLayoutState();
}

function toggleConsole(forceOpen = null) {
  state.consoleCollapsed = forceOpen === true ? false : !state.consoleCollapsed;
  applyLayoutState();
}

// Event Listeners
el.btnToggleSidebar.addEventListener('click', toggleSidebar);
el.btnCollapseSidebar.addEventListener('click', toggleSidebar);
el.btnToggleConsole.addEventListener('click', () => toggleConsole());
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
    e.preventDefault();
    toggleSidebar();
  }
});

el.filterBar.addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  state.filter = chip.dataset.filter;
  el.filterBar.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
  renderSidebar();
});

document.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => switchTab('.tab', '.tab-body', btn.dataset.tab));
});

document.querySelectorAll('.ctab').forEach((btn) => {
  btn.addEventListener('click', () => switchTab('.ctab', '.console-body', btn.dataset.ctab));
});

el.btnToggleSolution.addEventListener('click', () => {
  const hidden = el.solutionCode.classList.toggle('hidden');
  el.btnToggleSolution.textContent = hidden ? 'Hiện code mẫu tham khảo' : 'Ẩn code mẫu tham khảo';
});

el.codeEditor.addEventListener('input', () => {
  updateLineNumbers();
  state.savedCode[state.currentId] = el.codeEditor.value;
  localStorage.setItem(STORAGE_KEY_CODE, JSON.stringify(state.savedCode));
});

el.codeEditor.addEventListener('scroll', () => {
  el.lineNumbers.scrollTop = el.codeEditor.scrollTop;
  el.codeHighlight.scrollTop = el.codeEditor.scrollTop;
  el.codeHighlight.scrollLeft = el.codeEditor.scrollLeft;
});

el.codeEditor.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    const start = el.codeEditor.selectionStart;
    const end = el.codeEditor.selectionEnd;
    el.codeEditor.value = el.codeEditor.value.slice(0, start) + '    ' + el.codeEditor.value.slice(end);
    el.codeEditor.selectionStart = el.codeEditor.selectionEnd = start + 4;
    updateLineNumbers();
  }
});

el.btnReset.addEventListener('click', () => {
  const p = currentProblem();
  el.codeEditor.value = p.starter;
  state.savedCode[p.id] = p.starter;
  localStorage.setItem(STORAGE_KEY_CODE, JSON.stringify(state.savedCode));
  updateLineNumbers();
});

el.btnRun.addEventListener('click', handleRun);
el.btnGrade.addEventListener('click', handleGrade);

el.btnRoadmap.addEventListener('click', () => el.roadmapModal.classList.remove('hidden'));
el.btnCloseRoadmap.addEventListener('click', () => el.roadmapModal.classList.add('hidden'));
el.roadmapModal.addEventListener('click', (e) => {
  if (e.target === el.roadmapModal) el.roadmapModal.classList.add('hidden');
});

// Boot
applyLayoutState();
updateProgress();
selectProblem(state.currentId);
PythonGrader.init(setStatusUI).catch(() => {});
