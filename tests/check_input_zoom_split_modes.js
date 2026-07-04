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
  var topbar = document.querySelector('.topbar');
  var stage = document.getElementById('stage');
  var gutter = document.getElementById('splitGutter');
  var editorPane = document.querySelector('.editor-pane');
  var previewPane = document.querySelector('.preview-pane');
  var askPane = document.querySelector('.ask-pane');
  var api = window.MarginaliaTest || {};

  function flush(){
    if(api.render)api.render();
    if(api.updateCaretWitness)api.updateCaretWitness();
    if(api.updateScrollMaps)api.updateScrollMaps(true);
    void document.body.offsetHeight;
  }
  function visibleElement(el, minWidth, minHeight){
    if(!el)return false;
    var cs = getComputedStyle(el);
    var rect = el.getBoundingClientRect();
    return cs.display !== 'none' &&
      cs.visibility !== 'hidden' &&
      parseFloat(cs.opacity || '1') > 0.01 &&
      rect.width >= (minWidth || 1) &&
      rect.height >= (minHeight || 1);
  }
  function colorVisible(color){
    if(!color || color === 'transparent')return false;
    return !/rgba\\([^)]*,\\s*0\\s*\\)$/.test(color);
  }
  function editorTextState(token){
    var cs = getComputedStyle(editor);
    var rect = editor.getBoundingClientRect();
    var hit = document.elementFromPoint(
      Math.max(rect.left + 8, Math.min(rect.right - 8, rect.left + rect.width / 2)),
      Math.max(rect.top + 8, Math.min(rect.bottom - 8, rect.top + rect.height / 2))
    );
    var renderCs = editorRender ? getComputedStyle(editorRender) : null;
    return {
      hasText: editor.value.indexOf(token) !== -1,
      color: cs.color,
      caretColor: cs.caretColor,
      opacity: cs.opacity,
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      visible: visibleElement(editor, 240, 240) && colorVisible(cs.color),
      hitEditor: hit === editor || !!(hit && hit.closest && hit.closest('#editor')),
      renderHidden: !editorRender || renderCs.display === 'none' || renderCs.visibility === 'hidden'
    };
  }
  function modeState(mode){
    var button = document.querySelector('[data-view="' + mode + '"]');
    return {
      bodyClass: document.body.classList.contains('view-' + mode),
      stageClass: stage.classList.contains('view-' + mode),
      buttonActive: !!(button && button.classList.contains('active')),
      editorVisible: visibleElement(editorPane, 240, 240) && visibleElement(editor, 240, 240),
      previewVisible: visibleElement(previewPane, 240, 240),
      askVisible: visibleElement(askPane, 240, 240) && askPane.classList.contains('open')
    };
  }
  function inputEvent(ch){
    if(typeof InputEvent !== 'undefined'){
      return new InputEvent('input', { bubbles: true, inputType: 'insertText', data: ch });
    }
    return new Event('input', { bubbles: true });
  }
  function replaceByTyping(text){
    editor.focus();
    editor.value = '';
    editor.selectionStart = editor.selectionEnd = 0;
    for(var i = 0; i < text.length; i++){
      var s = editor.selectionStart || 0;
      editor.value = editor.value.slice(0, s) + text[i] + editor.value.slice(editor.selectionEnd || s);
      editor.selectionStart = editor.selectionEnd = s + 1;
      editor.dispatchEvent(inputEvent(text[i]));
    }
    if(typeof CompositionEvent !== 'undefined'){
      editor.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '' }));
    }else{
      editor.dispatchEvent(new Event('compositionend', { bubbles: true }));
    }
  }
  function previewText(){
    return preview ? (preview.textContent || '') : '';
  }
  function setView(mode){
    api.setView(mode);
    flush();
  }

  if(!editor || !preview || !topbar || !stage)throw new Error('Required Marginalia DOM nodes are missing.');
  if(!api.setZoom || !api.setView || !api.setSplitRatio || !api.setSplitPair)throw new Error('Required Marginalia test hooks are missing.');

  setView('write');
  api.setZoom(1, true);
  flush();
  var topbarBefore = topbar.getBoundingClientRect();
  var topbarFontBefore = parseFloat(getComputedStyle(topbar).fontSize);
  var editorFontBefore = parseFloat(getComputedStyle(editor).fontSize);
  window.dispatchEvent(new WheelEvent('wheel', { ctrlKey: true, deltaY: -120, bubbles: true, cancelable: true }));
  flush();
  var topbarAfter = topbar.getBoundingClientRect();
  var topbarFontAfter = parseFloat(getComputedStyle(topbar).fontSize);
  var editorFontAfter = parseFloat(getComputedStyle(editor).fontSize);

  var writeToken = 'WRITEVISIBLETOKEN';
  replaceByTyping('## Write Mode\\n' + writeToken + ' stays visible.');
  flush();
  var writeText = editorTextState(writeToken);
  var previewAfterWrite = previewText();

  api.setSplitPair('write-read');
  api.setSplitRatio(.5, true);
  var priorEditorTransition = editorPane ? editorPane.style.transition : '';
  var priorPreviewTransition = previewPane ? previewPane.style.transition : '';
  if(editorPane)editorPane.style.transition = 'none';
  if(previewPane)previewPane.style.transition = 'none';
  flush();
  var splitText = editorTextState(writeToken);
  var previewBeforeSplitTyping = previewText();

  var gutterRect = gutter ? gutter.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
  var beforeSplitWidth = editorPane ? editorPane.getBoundingClientRect().width : 0;
  if(gutter && typeof PointerEvent !== 'undefined'){
    var dragX = gutterRect.left + gutterRect.width / 2;
    var dragY = gutterRect.top + gutterRect.height / 2;
    gutter.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 41, clientX: dragX, clientY: dragY, bubbles: true, cancelable: true }));
    window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 41, clientX: dragX + 160, clientY: dragY, bubbles: true, cancelable: true }));
    window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 41, clientX: dragX + 160, clientY: dragY, bubbles: true, cancelable: true }));
  }
  flush();
  var afterSplitWidth = editorPane ? editorPane.getBoundingClientRect().width : 0;
  if(editorPane)editorPane.style.transition = priorEditorTransition;
  if(previewPane)previewPane.style.transition = priorPreviewTransition;

  var modes = {};
  setView('write');
  modes.write = modeState('write');
  setView('split');
  api.setSplitPair('write-read');
  flush();
  modes.split = modeState('split');
  setView('read');
  modes.read = modeState('read');
  setView('ask');
  modes.ask = modeState('ask');

  setView('split');
  api.setSplitPair('write-read');
  api.setSplitRatio(.5, true);
  flush();
  var switchToken = 'MODESWITCHPREVIEWTOKEN';
  replaceByTyping('## Mode Switch Preview\\n' + switchToken + ' arrives after write split read ask.');
  flush();
  var previewAfterModeTyping = previewText();

  var report = {
    hooks: {
      setZoom: !!api.setZoom,
      setView: !!api.setView,
      setSplitRatio: !!api.setSplitRatio,
      setSplitPair: !!api.setSplitPair
    },
    zoom: {
      topbarHeightBefore: Math.round(topbarBefore.height),
      topbarHeightAfter: Math.round(topbarAfter.height),
      topbarFontBefore: topbarFontBefore,
      topbarFontAfter: topbarFontAfter,
      editorFontBefore: editorFontBefore,
      editorFontAfter: editorFontAfter,
      zoomValue: api.getZoom && api.getZoom()
    },
    text: {
      write: writeText,
      split: splitText
    },
    preview: {
      afterWriteContainsToken: previewAfterWrite.indexOf(writeToken) !== -1,
      splitContainsOriginalToken: previewBeforeSplitTyping.indexOf(writeToken) !== -1,
      afterModeSwitchTypingContainsToken: previewAfterModeTyping.indexOf(switchToken) !== -1,
      afterModeSwitchHeadingCount: preview ? preview.querySelectorAll('h1,h2,h3').length : 0,
      afterWriteSample: previewAfterWrite.slice(0, 160),
      splitSample: previewBeforeSplitTyping.slice(0, 160),
      afterModeSwitchSample: previewAfterModeTyping.slice(0, 160),
      modeBadge: (document.getElementById('modeBadge') || {}).textContent || ''
    },
    split: {
      gutterExists: !!gutter,
      gutterHitWidth: Math.round(gutterRect.width),
      beforeWidth: Math.round(beforeSplitWidth),
      afterWidth: Math.round(afterSplitWidth),
      changed: Math.abs(afterSplitWidth - beforeSplitWidth) > 60,
      stored: !!localStorage.getItem('mm.split')
    },
    modes: modes
  };

  var out = document.createElement('pre');
  out.id = 'input-zoom-split-report';
  out.textContent = JSON.stringify(report);
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'input-zoom-split-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function injectMobileZoomProbe(html) {
  const clearStorage = "<script>try{localStorage.clear();}catch(e){}</script>";
  const probe = `
<script>
setTimeout(function(){
try{
  var editor = document.getElementById('editor');
  var topbar = document.querySelector('.topbar');
  var api = window.MarginaliaTest || {};
  if(!editor || !topbar)throw new Error('Required Marginalia DOM nodes are missing.');
  if(!api.setZoom || !api.setView)throw new Error('Required Marginalia test hooks are missing.');
  api.setView('write');
  api.setZoom(1, true);
  void document.body.offsetHeight;
  var topbarFontBefore = parseFloat(getComputedStyle(topbar).fontSize);
  var editorFontBefore = parseFloat(getComputedStyle(editor).fontSize);
  api.setZoom(1.4, true);
  void document.body.offsetHeight;
  var topbarFontAfter = parseFloat(getComputedStyle(topbar).fontSize);
  var editorFontAfter = parseFloat(getComputedStyle(editor).fontSize);
  var out = document.createElement('pre');
  out.id = 'input-zoom-split-report';
  out.textContent = JSON.stringify({
    zoom: {
      viewportWidth: window.innerWidth,
      topbarFontBefore: topbarFontBefore,
      topbarFontAfter: topbarFontAfter,
      editorFontBefore: editorFontBefore,
      editorFontAfter: editorFontAfter,
      zoomValue: api.getZoom && api.getZoom()
    }
  });
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'input-zoom-split-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html, windowSize = "1386,900") {
  const file = path.join(os.tmpdir(), `rline-input-zoom-split-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(browserPath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=6000",
    `--window-size=${windowSize}`,
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="input-zoom-split-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit input-zoom-split-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Input zoom split mode check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));
const mobileZoomReport = parseReport(runHeadless(injectMobileZoomProbe(source), "760,900"));

assert(!report.probeError, "probe should run without throwing", report);
assert(report.hooks.setZoom && report.hooks.setView && report.hooks.setSplitRatio && report.hooks.setSplitPair, "test hooks should be available", report);

assert(report.zoom.topbarHeightBefore === report.zoom.topbarHeightAfter, "content zoom should keep the topbar chrome height fixed", report);
assert(report.zoom.topbarFontBefore === report.zoom.topbarFontAfter, "content zoom should not scale topbar text", report);
assert(report.zoom.editorFontAfter > report.zoom.editorFontBefore, "Ctrl+wheel content zoom should increase the editor font size", report);
assert(!mobileZoomReport.probeError, "mobile zoom probe should run without throwing", mobileZoomReport);
assert(mobileZoomReport.zoom.topbarFontBefore === mobileZoomReport.zoom.topbarFontAfter, "mobile content zoom should not scale topbar text", mobileZoomReport);
assert(mobileZoomReport.zoom.editorFontAfter > mobileZoomReport.zoom.editorFontBefore, "mobile content zoom should increase the write-mode editor font size", mobileZoomReport);

assert(report.text.write.hasText && report.text.write.visible, "typed textarea text should remain visible in write mode", report);
assert(report.text.write.hitEditor, "write mode textarea should keep the interactive text surface under the pointer", report);
assert(report.text.write.renderHidden, "write mode should not rely on a separate overlay that can misalign the caret", report);
assert(report.text.split.hasText && report.text.split.visible, "typed textarea text should remain visible in split mode", report);
assert(report.text.split.hitEditor, "split mode textarea should keep the interactive text surface under the pointer", report);
assert(report.text.split.renderHidden, "split mode should not rely on a separate overlay that can misalign the caret", report);

assert(report.modes.write.bodyClass && report.modes.write.stageClass && report.modes.write.buttonActive, "write view switch should update body, stage, and active button state", report);
assert(report.modes.write.editorVisible && !report.modes.write.previewVisible && !report.modes.write.askVisible, "write view should show only the editor pane", report);
assert(report.modes.split.bodyClass && report.modes.split.stageClass && report.modes.split.buttonActive, "split view switch should update body, stage, and active button state", report);
assert(report.modes.split.editorVisible && report.modes.split.previewVisible && !report.modes.split.askVisible, "split write/read view should show editor and preview panes", report);
assert(report.modes.read.bodyClass && report.modes.read.stageClass && report.modes.read.buttonActive, "read view switch should update body, stage, and active button state", report);
assert(!report.modes.read.editorVisible && report.modes.read.previewVisible && !report.modes.read.askVisible, "read view should show only the preview pane", report);
assert(report.modes.ask.bodyClass && report.modes.ask.stageClass && report.modes.ask.buttonActive, "ask view switch should update body, stage, and active button state", report);
assert(!report.modes.ask.editorVisible && !report.modes.ask.previewVisible && report.modes.ask.askVisible, "ask view should show only the ask pane", report);

assert(report.split.gutterExists, "split view should include a gutter", report);
assert(report.split.gutterHitWidth >= 8, "split gutter should have a usable hit area", report);
assert(report.split.changed, "dragging the split gutter should resize the editor pane", report);
assert(report.split.stored, "dragging the split gutter should persist the split ratio", report);

assert(report.preview.afterWriteContainsToken, "typing in write mode should render into the preview model", report);
assert(report.preview.splitContainsOriginalToken, "switching to split should show the written content in the preview pane", report);
assert(report.preview.afterModeSwitchTypingContainsToken, "typing after write/split/read/ask switches should update the preview", report);
assert(report.preview.afterModeSwitchHeadingCount >= 1, "preview should render Markdown structure after mode switches", report);

console.log("Input zoom split mode check passed.");
