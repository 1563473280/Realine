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
  var editorRender = document.getElementById('editorRender');
  var preview = document.getElementById('preview');
  var stage = document.getElementById('stage');
  var witness = document.getElementById('caretWitness');

  function dispatchInputEvent(target, type, options) {
    options = Object.assign({ bubbles: true, cancelable: type === 'beforeinput', composed: true }, options || {});
    try {
      target.dispatchEvent(new InputEvent(type, options));
    } catch (err) {
      target.dispatchEvent(new Event(type, { bubbles: true, cancelable: options.cancelable }));
    }
  }

  function insertChunk(text, inputType) {
    dispatchInputEvent(editor, 'beforeinput', { inputType: inputType || 'insertText', data: text });
    editor.setRangeText(text, editor.selectionStart || 0, editor.selectionEnd || 0, 'end');
    dispatchInputEvent(editor, 'input', { inputType: inputType || 'insertText', data: text });
    editor.dispatchEvent(new KeyboardEvent('keyup', { key: text.slice(-1) || 'Unidentified', bubbles: true }));
  }

  function composeChunk(text) {
    editor.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true, data: '' }));
    dispatchInputEvent(editor, 'beforeinput', { inputType: 'insertCompositionText', data: text });
    editor.setRangeText(text, editor.selectionStart || 0, editor.selectionEnd || 0, 'end');
    editor.dispatchEvent(new CompositionEvent('compositionupdate', { bubbles: true, data: text }));
    dispatchInputEvent(editor, 'input', { inputType: 'insertCompositionText', data: text, isComposing: true });
    editor.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: text }));
    editor.dispatchEvent(new KeyboardEvent('keyup', { key: text.slice(-1) || 'Unidentified', bubbles: true }));
  }

  function parseColor(color) {
    if (!color || color === 'transparent') return { r: 0, g: 0, b: 0, a: 0, raw: color || '' };
    var nums = (color.match(/-?\\d*\\.?\\d+/g) || []).map(Number);
    if (color.indexOf('color(srgb') === 0) {
      return {
        r: Math.round((nums[0] || 0) * 255),
        g: Math.round((nums[1] || 0) * 255),
        b: Math.round((nums[2] || 0) * 255),
        a: nums.length > 3 ? nums[3] : 1,
        raw: color
      };
    }
    return { r: nums[0] || 0, g: nums[1] || 0, b: nums[2] || 0, a: nums.length > 3 ? nums[3] : 1, raw: color };
  }

  function luma(c) {
    return (c.r * 0.2126) + (c.g * 0.7152) + (c.b * 0.0722);
  }

  function visibleBackgroundFor(element) {
    var node = element;
    while (node && node.nodeType === 1) {
      var parsed = parseColor(getComputedStyle(node).backgroundColor);
      if (parsed.a > 0.05) return parsed;
      node = node.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1, raw: 'rgb(255, 255, 255)' };
  }

  function colorVisibility() {
    var style = getComputedStyle(editor);
    var fg = parseColor(style.color);
    var bg = visibleBackgroundFor(editor);
    return {
      color: style.color,
      background: bg.raw,
      alpha: fg.a,
      contrastDelta: Math.abs(luma(fg) - luma(bg)),
      textShadow: style.textShadow,
      visible: fg.a > 0.85 && Math.abs(luma(fg) - luma(bg)) > 28
    };
  }

  function rectData(rect) {
    return {
      left: Math.round(rect.left),
      right: Math.round(rect.right),
      top: Math.round(rect.top),
      bottom: Math.round(rect.bottom),
      width: Math.round(rect.width),
      height: Math.round(rect.height)
    };
  }

  function intersects(a, b) {
    return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  }

  function typedLineRect() {
    var editorRect = editor.getBoundingClientRect();
    var style = getComputedStyle(editor);
    var lineHeight = parseFloat(style.lineHeight) || (parseFloat(style.fontSize) || 17) * 1.82;
    var paddingTop = parseFloat(style.paddingTop) || 0;
    var paddingLeft = parseFloat(style.paddingLeft) || 0;
    var paddingRight = parseFloat(style.paddingRight) || 0;
    var before = editor.value.slice(0, editor.selectionStart || 0);
    var line = before.split('\\n').length - 1;
    var top = editorRect.top + paddingTop + (line * lineHeight) - editor.scrollTop;
    return {
      left: editorRect.left + paddingLeft,
      right: editorRect.right - paddingRight,
      top: top,
      bottom: top + lineHeight,
      width: Math.max(0, editorRect.width - paddingLeft - paddingRight),
      height: lineHeight
    };
  }

  function renderState() {
    var previewText = preview ? preview.textContent || '' : '';
    var renderText = editorRender ? editorRender.textContent || '' : '';
    return {
      modeBadge: (document.getElementById('modeBadge') || {}).textContent || '',
      bodyClasses: document.body.className,
      editorValue: editor.value,
      editorColor: colorVisibility(),
      previewText: previewText,
      previewH2: preview ? preview.querySelectorAll('h2').length : 0,
      previewH3: preview ? preview.querySelectorAll('h3').length : 0,
      previewStrong: preview ? preview.querySelectorAll('strong').length : 0,
      editorRenderText: renderText,
      editorRenderH2: editorRender ? editorRender.querySelectorAll('h2').length : 0,
      editorRenderH3: editorRender ? editorRender.querySelectorAll('h3').length : 0,
      editorRenderStrong: editorRender ? editorRender.querySelectorAll('strong').length : 0
    };
  }

  function caretReport() {
    if (window.MarginaliaTest && window.MarginaliaTest.updateCaretWitness) {
      window.MarginaliaTest.updateCaretWitness();
    }
    var lineRect = typedLineRect();
    var witnessRect = witness ? witness.getBoundingClientRect() : { left: 0, right: 0, top: 0, bottom: 0, width: 0, height: 0 };
    var stageRect = stage ? stage.getBoundingClientRect() : { width: 0, height: 0 };
    var witnessStyle = witness ? getComputedStyle(witness) : { display: 'none', opacity: '0' };
    return {
      line: rectData(lineRect),
      witness: rectData(witnessRect),
      stage: { width: Math.round(stageRect.width), height: Math.round(stageRect.height) },
      witnessDisplay: witnessStyle.display,
      witnessOpacity: Number(witnessStyle.opacity || 0),
      coversTypedLine: intersects(lineRect, witnessRect)
    };
  }

  if (window.MarginaliaTest && window.MarginaliaTest.setView) window.MarginaliaTest.setView('split');
  if (window.MarginaliaTest && window.MarginaliaTest.setSplitPair) window.MarginaliaTest.setSplitPair('write-read');
  if (window.MarginaliaTest && window.MarginaliaTest.setSplitRatio) window.MarginaliaTest.setSplitRatio(.5, true);

  editor.focus();
  editor.value = '';
  editor.selectionStart = editor.selectionEnd = 0;
  editor.dispatchEvent(new Event('input', { bubbles: true }));

  var typedText = '## Visible Markdown\\nThis **bold** editor line stays visible.';
  var composedText = '\\n### Composed Heading\\n- live item';

  insertChunk('## Visible Markdown\\n', 'insertText');
  insertChunk('This **bold** editor line stays visible.', 'insertText');
  var afterTypedSameTurn = renderState();

  requestAnimationFrame(function(){
    var afterTypedFrame = renderState();
    composeChunk(composedText);
    var afterCompositionSameTurn = renderState();
    requestAnimationFrame(function(){
      var afterCompositionFrame = renderState();
      var bodyLineStart = editor.value.indexOf('This **bold**');
      editor.selectionStart = editor.selectionEnd = bodyLineStart + 8;
      editor.dispatchEvent(new Event('select', { bubbles: true }));
      editor.dispatchEvent(new KeyboardEvent('keyup', { key: 'd', bubbles: true }));
      var caret = caretReport();
      var report = {
        probeError: null,
        expectedValue: typedText + composedText,
        afterTypedSameTurn: afterTypedSameTurn,
        afterTypedFrame: afterTypedFrame,
        afterCompositionSameTurn: afterCompositionSameTurn,
        afterCompositionFrame: afterCompositionFrame,
        caret: caret
      };
      var out = document.createElement('pre');
      out.id = 'md-input-visibility-report';
      out.textContent = JSON.stringify(report);
      document.body.appendChild(out);
    });
  });
}catch(err){
  var out = document.createElement('pre');
  out.id = 'md-input-visibility-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;

  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-md-input-visibility-${Date.now()}.html`);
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
  const match = dom.match(/<pre id="md-input-visibility-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit md-input-visibility-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Markdown input visibility check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));
const typedValue = "## Visible Markdown\nThis **bold** editor line stays visible.";

assert(!report.probeError, "Markdown input visibility probe should run without throwing", report);
assert(report.afterCompositionFrame.modeBadge === "MD", "input visibility probe should stay in Markdown mode", report);

assert(report.afterTypedFrame.editorValue === typedValue, "typed Markdown text should remain in the editor value", report);
assert(report.afterCompositionFrame.editorValue === report.expectedValue, "composition Markdown text should remain in the editor value", report);

assert(report.afterTypedFrame.editorColor.visible, "editor text color should be visible after typed Markdown render updates", report);
assert(report.afterCompositionSameTurn.editorColor.visible, "editor text color should stay visible during compositionend render updates", report);
assert(report.afterCompositionFrame.editorColor.visible, "editor text color should stay visible after all Markdown render updates settle", report);

assert(report.afterTypedFrame.previewH2 === 1, "#preview should render the typed Markdown heading on the live render frame", report);
assert(report.afterTypedFrame.previewStrong === 1, "#preview should render inline Markdown from typed input", report);
assert(report.afterTypedFrame.previewText.includes("Visible Markdown"), "#preview should include typed Markdown text", report);
assert(report.afterCompositionSameTurn.previewH3 === 1, "#preview should update immediately when compositionend is dispatched", report);
assert(report.afterCompositionSameTurn.previewText.includes("Composed Heading"), "#preview should include composition text immediately", report);
assert(report.afterCompositionFrame.previewText.includes("live item"), "#preview should keep composition list text after render settles", report);

assert(report.afterTypedFrame.editorRenderH2 === 1, "#editorRender should update its Markdown heading render for typed input", report);
assert(report.afterTypedFrame.editorRenderStrong === 1, "#editorRender should update inline Markdown render for typed input", report);
assert(report.afterCompositionSameTurn.editorRenderH3 === 1, "#editorRender should update immediately on compositionend", report);
assert(report.afterCompositionFrame.editorRenderText.includes("live item"), "#editorRender should keep composition text after render settles", report);

assert(report.caret.witnessDisplay !== "none" && report.caret.witnessOpacity > 0, "caret witness should be visible while editing", report);
assert(report.caret.stage.width > 900 && report.caret.stage.height > 700, "headless app stage should be large enough for geometry checks", report);
assert(!report.caret.coversTypedLine, "caret witness should not cover the typed editor line", report);

console.log("Markdown input visibility check passed.");
