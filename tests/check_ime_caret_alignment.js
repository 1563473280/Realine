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
  var caretWitness = document.getElementById('caretWitness');
  var modeBadge = document.getElementById('modeBadge');

  function ctrlKey(key) {
    editor.dispatchEvent(new KeyboardEvent('keydown', {
      key: key,
      ctrlKey: true,
      bubbles: true,
      cancelable: true
    }));
  }

  function composingKey(key) {
    var event = new KeyboardEvent('keydown', {
      key: key,
      bubbles: true,
      cancelable: true,
      isComposing: true,
      keyCode: 229,
      which: 229
    });
    try {
      if (!event.isComposing) Object.defineProperty(event, 'isComposing', { value: true });
      if (event.keyCode !== 229) Object.defineProperty(event, 'keyCode', { value: 229 });
      if (event.which !== 229) Object.defineProperty(event, 'which', { value: 229 });
    } catch (err) {}
    editor.dispatchEvent(event);
    return {
      defaultPrevented: event.defaultPrevented,
      isComposing: !!event.isComposing,
      keyCode: event.keyCode || 0,
      which: event.which || 0
    };
  }

  function dispatchInput(data, inputType) {
    var event;
    try {
      event = new InputEvent('input', {
        data: data,
        inputType: inputType || 'insertText',
        bubbles: true,
        cancelable: true
      });
    } catch (err) {
      event = new Event('input', { bubbles: true, cancelable: true });
    }
    editor.dispatchEvent(event);
  }

  function insertAtSelection(text, inputType) {
    var before = editor.selectionStart || 0;
    editor.setRangeText(text, editor.selectionStart || 0, editor.selectionEnd || 0, 'end');
    dispatchInput(text, inputType || 'insertText');
    return {
      before: before,
      after: editor.selectionStart || 0,
      expectedAfter: before + text.length,
      collapsed: editor.selectionStart === editor.selectionEnd
    };
  }

  function colorLooksVisible(color) {
    return !!color &&
      !/transparent/i.test(color) &&
      !/rgba\\([^)]*,\\s*0(?:\\.0+)?\\s*\\)/i.test(color);
  }

  function editorVisibility() {
    var style = getComputedStyle(editor);
    var rect = editor.getBoundingClientRect();
    return {
      color: style.color,
      caretColor: style.caretColor,
      opacity: Number(style.opacity),
      visibility: style.visibility,
      display: style.display,
      boxVisible: rect.width > 200 && rect.height > 200,
      textColorVisible: colorLooksVisible(style.color),
      caretColorVisible: colorLooksVisible(style.caretColor)
    };
  }

  function lineStart(value, index) {
    var pos = 0;
    for (var i = 0; i < index; i++) {
      var next = value.indexOf('\\n', pos);
      if (next === -1) return value.length;
      pos = next + 1;
    }
    return pos;
  }

  function witnessYForLine(index) {
    var pos = Math.min(editor.value.length, lineStart(editor.value, index) + 1);
    editor.setSelectionRange(pos, pos);
    editor.dispatchEvent(new Event('select', { bubbles: true }));
    if (window.MarginaliaTest && window.MarginaliaTest.updateCaretWitness) {
      window.MarginaliaTest.updateCaretWitness();
    }
    return Math.round(caretWitness.getBoundingClientRect().top);
  }

  function increasing(values) {
    for (var i = 1; i < values.length; i++) {
      if (!(values[i] > values[i - 1])) return false;
    }
    return true;
  }

  function decreasing(values) {
    for (var i = 1; i < values.length; i++) {
      if (!(values[i] < values[i - 1])) return false;
    }
    return true;
  }

  function minDelta(values) {
    var min = Infinity;
    for (var i = 1; i < values.length; i++) {
      min = Math.min(min, Math.abs(values[i] - values[i - 1]));
    }
    return min === Infinity ? 0 : min;
  }

  function hitProbeForMode(modeKey, label, initialText, insertedText) {
    ctrlKey(modeKey);
    editor.focus();
    editor.value = initialText;
    editor.setSelectionRange(editor.value.length, editor.value.length);
    dispatchInput(null, 'insertReplacementText');

    var rect = editor.getBoundingClientRect();
    var hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + Math.min(120, rect.height / 2));
    var renderStyle = getComputedStyle(editorRender);
    var insertion = insertAtSelection(insertedText, 'insertText');

    return {
      label: label,
      modeBadge: modeBadge ? modeBadge.textContent : '',
      hitId: hit ? (hit.id || hit.className || hit.tagName) : '',
      hitEditor: hit === editor,
      overlayCaptures: !!(hit && hit.closest && hit.closest('#editorRender')),
      editorRenderDisplay: renderStyle.display,
      editorRenderPointerEvents: renderStyle.pointerEvents,
      valueIncludesInserted: editor.value.indexOf(insertedText) !== -1,
      selectionAdvanced: insertion.after === insertion.expectedAfter,
      selectionCollapsed: insertion.collapsed,
      visibility: editorVisibility()
    };
  }

  function composingKeyboardProbe() {
    ctrlKey('1');
    editor.focus();
    editor.value = '- \\u5019\\u9009\\u8bcd';
    editor.setSelectionRange(editor.value.length, editor.value.length);
    dispatchInput(null, 'insertReplacementText');
    var mdBefore = {
      value: editor.value,
      start: editor.selectionStart || 0,
      end: editor.selectionEnd || 0
    };
    var mdEvent = composingKey('Enter');
    var mdAfter = {
      value: editor.value,
      start: editor.selectionStart || 0,
      end: editor.selectionEnd || 0
    };

    ctrlKey('4');
    if (window.MarginaliaTest && window.MarginaliaTest.setSrtTracks) {
      window.MarginaliaTest.setSrtTracks([
        { roleName: '\\u65c1\\u767d', blocks: [
          { text: '\\u7532', start: 0, duration: 1 },
          { text: '\\u4e59', start: 1.2, duration: 1 }
        ] }
      ], 0, 0);
    }
    editor.focus();
    var srtBefore = window.MarginaliaTest && window.MarginaliaTest.srtState ?
      window.MarginaliaTest.srtState() : { activeBlock: -1 };
    var srtValueBefore = editor.value;
    var srtEvent = composingKey('ArrowDown');
    var srtAfter = window.MarginaliaTest && window.MarginaliaTest.srtState ?
      window.MarginaliaTest.srtState() : { activeBlock: -1 };

    return {
      md: {
        event: mdEvent,
        valueUnchanged: mdAfter.value === mdBefore.value,
        selectionUnchanged: mdAfter.start === mdBefore.start && mdAfter.end === mdBefore.end,
        valueAfter: mdAfter.value
      },
      srt: {
        event: srtEvent,
        activeBlockBefore: srtBefore.activeBlock,
        activeBlockAfter: srtAfter.activeBlock,
        editorValueUnchanged: editor.value === srtValueBefore,
        editorValueAfter: editor.value
      }
    };
  }

  if (window.MarginaliaTest && window.MarginaliaTest.setSplitPair) {
    window.MarginaliaTest.setSplitPair('write-read');
  } else if (window.MarginaliaTest && window.MarginaliaTest.setView) {
    window.MarginaliaTest.setView('split');
  }
  editor.focus();
  ctrlKey('1');

  var baseChinese = '\\u7b2c\\u4e00\\u884c\\uff1a\\u5f00\\u59cb\\n\\u7b2c\\u4e8c\\u884c\\uff1a\\u4e2d\\u6587\\u8f93\\u5165\\n\\u7b2c\\u4e09\\u884c\\uff1a\\u5149\\u6807';
  var imeText = '\\n\\u8f93\\u5165\\u6cd5\\u7ec4\\u5408\\uff1a\\u4eca\\u5929\\u5199\\u4f5c\\u5f88\\u987a';
  editor.value = baseChinese;
  editor.setSelectionRange(editor.value.length, editor.value.length);
  dispatchInput(null, 'insertReplacementText');
  var compositionSelection = insertAtSelection(imeText, 'insertCompositionText');
  editor.dispatchEvent(new CompositionEvent('compositionend', {
    data: imeText,
    bubbles: true,
    cancelable: true
  }));
  dispatchInput(imeText, 'insertCompositionText');

  var previewText = (document.getElementById('preview') || {}).innerText || '';
  var caretDown = [0, 1, 2, 3].map(witnessYForLine);
  var caretUp = [3, 2, 1, 0].map(witnessYForLine);
  var editorStyle = getComputedStyle(editor);
  var compositionReport = {
    modeBadge: modeBadge ? modeBadge.textContent : '',
    valueIncludesIme: editor.value.indexOf(imeText) !== -1,
    previewIncludesIme: previewText.indexOf('\\u4eca\\u5929\\u5199\\u4f5c') !== -1,
    selectionBefore: compositionSelection.before,
    selectionAfter: compositionSelection.after,
    selectionExpectedAfter: compositionSelection.expectedAfter,
    selectionAdvanced: compositionSelection.after === compositionSelection.expectedAfter,
    selectionCollapsed: compositionSelection.collapsed,
    visibility: editorVisibility()
  };

  var mdOverlay = hitProbeForMode(
    '1',
    'MD',
    '\\u6807\\u9898\\n\\u666e\\u901a\\u8f93\\u5165',
    '\\u7ee7\\u7eed'
  );
  var txtOverlay = hitProbeForMode(
    '3',
    'TXT',
    '\\u7eaf\\u6587\\u672c\\u7b2c\\u4e00\\u884c\\n\\u7eaf\\u6587\\u672c\\u7b2c\\u4e8c\\u884c',
    '\\u8ffd\\u52a0'
  );
  var composingKeyboard = composingKeyboardProbe();

  var report = {
    composition: compositionReport,
    caret: {
      exists: !!caretWitness,
      display: caretWitness ? getComputedStyle(caretWitness).display : '',
      lineHeight: parseFloat(editorStyle.lineHeight) || 0,
      downward: caretDown,
      upward: caretUp,
      monotonicDown: increasing(caretDown),
      monotonicUp: decreasing(caretUp),
      minDownDelta: minDelta(caretDown),
      minUpDelta: minDelta(caretUp)
    },
    overlay: {
      md: mdOverlay,
      txt: txtOverlay
    },
    keyboard: composingKeyboard
  };

  var out = document.createElement('pre');
  out.id = 'ime-caret-report';
  out.textContent = JSON.stringify(report);
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'ime-caret-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;

  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-ime-caret-${Date.now()}.html`);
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
  const match = dom.match(/<pre id="ime-caret-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit ime-caret-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("IME caret alignment check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "IME caret probe should run without throwing", report);
assert(report.composition.modeBadge === "MD", "Chinese IME composition probe should run in Markdown mode", report);
assert(report.composition.selectionAdvanced, "selectionStart should advance exactly by the committed Chinese IME text length", report);
assert(report.composition.selectionCollapsed, "IME composition should leave a collapsed caret after committed text", report);
assert(report.composition.valueIncludesIme, "committed Chinese IME text should remain in the textarea value", report);
assert(report.composition.previewIncludesIme, "compositionend/input should refresh the Markdown preview for Chinese multiline text", report);
assert(report.composition.visibility.boxVisible, "the textarea should keep a visible editing box after Chinese IME input", report);
assert(report.composition.visibility.textColorVisible, "the textarea text color should remain visible after Chinese IME input", report);
assert(report.composition.visibility.caretColorVisible, "the textarea caret color should remain visible after Chinese IME input", report);

assert(report.caret.exists && report.caret.display !== "none", "caret witness should exist and be displayed outside read mode", report);
assert(report.caret.monotonicDown, "caret witness y position should increase as the selection moves down through lines", report);
assert(report.caret.monotonicUp, "caret witness y position should decrease as the selection moves up through lines", report);
assert(report.caret.minDownDelta >= 8 && report.caret.minUpDelta >= 8, "caret witness should move by a meaningful line-sized y delta", report);

assert(report.overlay.md.modeBadge === "MD", "MD overlay probe should run in Markdown mode", report);
assert(report.overlay.md.hitEditor, "MD mode hit-testing should target the real textarea, not a rendered overlay", report);
assert(!report.overlay.md.overlayCaptures, "MD mode rendered surface should not capture normal typing hits", report);
assert(report.overlay.md.valueIncludesInserted, "MD mode normal typing should update the textarea value", report);
assert(report.overlay.md.selectionAdvanced && report.overlay.md.selectionCollapsed, "MD mode normal typing should advance selectionStart sanely", report);

assert(report.overlay.txt.modeBadge === "TXT", "TXT overlay probe should run in TXT mode", report);
assert(report.overlay.txt.hitEditor, "TXT mode hit-testing should target the real textarea, not a rendered overlay", report);
assert(!report.overlay.txt.overlayCaptures, "TXT mode rendered surface should not capture normal typing hits", report);
assert(report.overlay.txt.valueIncludesInserted, "TXT mode normal typing should update the textarea value", report);
assert(report.overlay.txt.selectionAdvanced && report.overlay.txt.selectionCollapsed, "TXT mode normal typing should advance selectionStart sanely", report);
assert(report.overlay.txt.visibility.textColorVisible, "TXT mode textarea text should remain visible while typing", report);

assert(report.keyboard.md.event.isComposing || report.keyboard.md.event.keyCode === 229 || report.keyboard.md.event.which === 229, "IME keyboard regression should dispatch a composing Markdown key", report);
assert(!report.keyboard.md.event.defaultPrevented, "Markdown composing Enter should be left to the Chinese IME", report);
assert(report.keyboard.md.valueUnchanged, "Markdown composing Enter should not trigger list continuation or mutate the textarea", report);
assert(report.keyboard.md.selectionUnchanged, "Markdown composing Enter should not move the textarea caret", report);

assert(report.keyboard.srt.event.isComposing || report.keyboard.srt.event.keyCode === 229 || report.keyboard.srt.event.which === 229, "IME keyboard regression should dispatch a composing SRT key", report);
assert(!report.keyboard.srt.event.defaultPrevented, "SRT composing ArrowDown should be left to the Chinese IME candidate window", report);
assert(report.keyboard.srt.activeBlockAfter === report.keyboard.srt.activeBlockBefore, "SRT composing ArrowDown should not change the active subtitle block", report);
assert(report.keyboard.srt.editorValueUnchanged, "SRT composing ArrowDown should not load a different subtitle block", report);

console.log("IME caret alignment check passed.");
