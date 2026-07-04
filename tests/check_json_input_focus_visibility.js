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
try{
  var editor = document.getElementById('editor');
  var preview = document.getElementById('preview');
  var editorRender = document.getElementById('editorRender');

  function key(name, extra) {
    extra = extra || {};
    editor.dispatchEvent(new KeyboardEvent('keydown', Object.assign({
      key: name,
      ctrlKey: true,
      bubbles: true,
      cancelable: true
    }, extra)));
  }

  function isTransparentColor(color) {
    if (!color) return true;
    var normalized = String(color).trim().toLowerCase();
    if (normalized === 'transparent') return true;
    var nums = (normalized.match(/[\\d.]+/g) || []).map(Number);
    if (normalized.indexOf('rgba(') === 0 && nums.length >= 4 && nums[3] === 0) return true;
    if (normalized.indexOf('color(') === 0) {
      var slash = normalized.match(/\\/\\s*([\\d.]+)/);
      if (slash && Number(slash[1]) === 0) return true;
    }
    return false;
  }

  function count(selector) {
    return document.querySelectorAll(selector).length;
  }

  editor.focus();
  key('2');

  var rawJson = JSON.stringify({
    profile: {
      name: 'Ada Lovelace',
      role: 'editor'
    },
    meta: {
      status: 'draft',
      visible: true
    },
    items: [
      {
        title: 'First visible line',
        count: 3
      }
    ]
  }, null, 2);

  editor.value = rawJson;
  var nameCaret = editor.value.indexOf('Lovelace') + 2;
  editor.setSelectionRange(nameCaret, nameCaret);
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  if (window.MarginaliaTest && window.MarginaliaTest.render) window.MarginaliaTest.render();
  var caretNameFocused = count('#preview .json-key.focused[data-json-key="profile/name"]') === 1;

  var editorStyle = getComputedStyle(editor);
  var editorRenderStyle = getComputedStyle(editorRender);
  var editorRect = editor.getBoundingClientRect();
  var editorHit = document.elementFromPoint(editorRect.left + 80, editorRect.top + 80);
  var rawTextVisible = !isTransparentColor(editorStyle.color) &&
    !isTransparentColor(editorStyle.caretColor) &&
    Number(editorStyle.opacity) > 0 &&
    editorStyle.visibility !== 'hidden' &&
    editorStyle.display !== 'none';

  var value = preview.querySelector('.json-value[data-json-path="meta/status"]');
  if (value) value.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  var selectedAfterValueClick = editor.value.slice(editor.selectionStart, editor.selectionEnd);
  var clickStatusFocused = count('#preview .json-key.focused[data-json-key="meta/status"]') === 1;

  var titleCaret = editor.value.indexOf('visible line') + 4;
  editor.setSelectionRange(titleCaret, titleCaret);
  editor.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  editor.dispatchEvent(new Event('select', { bubbles: true }));
  editor.dispatchEvent(new KeyboardEvent('keyup', { key: 'ArrowRight', bubbles: true, cancelable: true }));

  var report = {
    mode: document.getElementById('modeBadge').textContent,
    bodyClasses: document.body.className,
    editor: {
      valueUnchanged: editor.value === rawJson,
      active: document.activeElement === editor,
      color: editorStyle.color,
      caretColor: editorStyle.caretColor,
      opacity: editorStyle.opacity,
      display: editorStyle.display,
      visibility: editorStyle.visibility,
      textShadow: editorStyle.textShadow,
      rawTextVisible: rawTextVisible,
      transparentColor: isTransparentColor(editorStyle.color),
      transparentCaret: isTransparentColor(editorStyle.caretColor),
      hitIsEditor: editorHit === editor
    },
    renderSurface: {
      display: editorRenderStyle.display,
      pointerEvents: editorRenderStyle.pointerEvents,
      hasJsonTree: !!editorRender.querySelector('.json-tree')
    },
    preview: {
      treeExists: !!preview.querySelector('.json-tree'),
      profileNameKeyExists: count('#preview .json-key[data-json-key="profile/name"]') === 1,
      metaStatusValueExists: !!value,
      itemTitleKeyExists: count('#preview .json-key[data-json-key="items/0/title"]') === 1
    },
    focus: {
      caretNameFocused: caretNameFocused,
      clickStatusFocused: clickStatusFocused,
      clickSelectedStatusValue: selectedAfterValueClick.indexOf('draft') !== -1,
      caretTitleFocused: count('#preview .json-key.focused[data-json-key="items/0/title"]') === 1
    }
  };

  var out = document.createElement('pre');
  out.id = 'json-input-focus-visibility-report';
  out.textContent = JSON.stringify(report);
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'json-input-focus-visibility-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;

  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `marginalia-json-focus-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(browserPath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=5000",
    "--window-size=1400,900",
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="json-input-focus-visibility-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit json-input-focus-visibility-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("JSON input focus visibility check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(report.mode === "JSON", "Ctrl+2 should switch the app into JSON mode", report);
assert(report.bodyClasses.includes("json-mode"), "JSON mode should be reflected on the body", report);
assert(report.editor.active, "the raw JSON textarea should keep focus while editing", report);
assert(report.editor.valueUnchanged, "typing valid JSON should preserve the raw editor text", report);
assert(report.editor.rawTextVisible, "raw textarea text and caret should remain visible in JSON editing mode", report);
assert(!report.editor.transparentColor, "JSON editing mode should not use transparent raw editor text", report);
assert(!report.editor.transparentCaret, "JSON editing mode should not use a transparent caret", report);
assert(report.editor.textShadow === "none", "JSON editing mode should not rely on hidden text-shadow rendering", report);
assert(report.editor.hitIsEditor, "pointer hits in the editing surface should go to the real textarea", report);
assert(report.preview.treeExists, "valid JSON should render a structured preview tree", report);
assert(report.renderSurface.hasJsonTree, "the JSON render pipeline should parse the editing surface input", report);
assert(report.preview.profileNameKeyExists, "preview tree should include nested object keys", report);
assert(report.preview.metaStatusValueExists, "preview tree should include scalar values", report);
assert(report.preview.itemTitleKeyExists, "preview tree should include array item keys", report);
assert(report.focus.caretNameFocused, "placing the caret inside a JSON value should highlight its corresponding key", report);
assert(report.focus.clickStatusFocused, "clicking a JSON value should highlight its corresponding key", report);
assert(report.focus.clickSelectedStatusValue, "clicking a JSON value should move the editor selection to that value", report);
assert(report.focus.caretTitleFocused, "placing the caret inside an array item value should highlight the corresponding key", report);

console.log("JSON input focus visibility check passed.");
