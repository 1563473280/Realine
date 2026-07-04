const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "Marginalia.html");
const source = fs.readFileSync(htmlPath, "utf8");

function browserPath() {
  const candidates = [
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ];
  const found = candidates.find((candidate) => fs.existsSync(candidate));
  if (!found) throw new Error("No Edge or Chrome executable found for headless checks.");
  return found;
}

function injectProbe(html) {
  const clearStorage = "<script>try{localStorage.clear();}catch(e){}</script>";
  const probe = `
<script>
setTimeout(function(){
  try {
    var editor = document.getElementById('editor');
    var preview = document.getElementById('preview');
    var key = function(name, ctrl) {
      editor.dispatchEvent(new KeyboardEvent('keydown', {
        key: name,
        ctrlKey: !!ctrl,
        bubbles: true,
        cancelable: true
      }));
    };
    var alphaOf = function(color) {
      if (!color || color === 'transparent') return 0;
      var rgba = color.match(/rgba?\\(([^)]+)\\)/);
      if (!rgba) return 1;
      var parts = rgba[1].split(',').map(function(part){ return Number(part.trim()); });
      return parts.length >= 4 ? parts[3] : 1;
    };
    var modeReport = function(label) {
      var rect = editor.getBoundingClientRect();
      var hit = document.elementFromPoint(rect.left + 90, rect.top + 90);
      var style = getComputedStyle(editor);
      return {
        label: label,
        color: style.color,
        alpha: alphaOf(style.color),
        pointerEvents: style.pointerEvents,
        receivesPointer: hit === editor || !!(hit && hit.closest && hit.closest('#editor')),
        valueLength: editor.value.length,
        previewText: (preview && preview.innerText || '').slice(0, 80)
      };
    };

    editor.focus();
    editor.value = '## visible heading\\nThe real editor text must remain visible after render settles.';
    editor.selectionStart = editor.selectionEnd = editor.value.length;
    editor.dispatchEvent(new Event('input', { bubbles: true }));

    setTimeout(function(){
      var reports = [];
      reports.push(modeReport('md'));

      key('2', true);
      editor.value = JSON.stringify({ article_id: '1985', outline: [{ title: 'visible', content: 'text' }] }, null, 2);
      editor.selectionStart = editor.selectionEnd = editor.value.indexOf('visible') + 2;
      editor.dispatchEvent(new Event('input', { bubbles: true }));

      setTimeout(function(){
        reports.push(modeReport('json'));

        key('3', true);
        editor.value = 'plain text stays visible';
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        reports.push(modeReport('txt'));

        key('4', true);
        editor.value = 'caption text stays visible';
        editor.dispatchEvent(new Event('input', { bubbles: true }));
        reports.push(modeReport('srt'));

        var out = document.createElement('pre');
        out.id = 'editor-input-visibility-report';
        out.textContent = JSON.stringify({ reports: reports, bodyClass: document.body.className });
        document.body.appendChild(out);
      }, 900);
    }, 900);
  } catch (err) {
    var out = document.createElement('pre');
    out.id = 'editor-input-visibility-report';
    out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
    document.body.appendChild(out);
  }
}, 300);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-editor-visibility-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(browserPath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=6000",
    "--window-size=1386,900",
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="editor-input-visibility-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit editor-input-visibility-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Editor input visibility check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(Array.isArray(report.reports) && report.reports.length === 4, "all writing modes should be sampled", report);
for (const item of report.reports) {
  assert(item.valueLength > 0, `${item.label} editor should keep typed value`, report);
  assert(item.alpha >= 0.92, `${item.label} editor text should remain opaque after render settles`, report);
  assert(item.pointerEvents !== "none", `${item.label} editor should accept pointer input`, report);
  assert(item.receivesPointer, `${item.label} editor should be the top hit target in the writing pane`, report);
}
assert(report.reports[0].previewText.toLowerCase().includes("visible heading"), "Markdown preview should update while editor stays visible", report);
assert(report.reports[1].previewText.includes("article_id"), "JSON preview should update while editor stays visible", report);

console.log("Editor input visibility check passed.");
