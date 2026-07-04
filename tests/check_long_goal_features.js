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
  var topbar = document.querySelector('.topbar');
  var key = function(name, extra) {
    extra = extra || {};
    editor.dispatchEvent(new KeyboardEvent('keydown', Object.assign({
      key: name,
      ctrlKey: true,
      bubbles: true,
      cancelable: true
    }, extra)));
  };
  var plain = function(name, extra) {
    editor.dispatchEvent(new KeyboardEvent('keydown', Object.assign({
      key: name,
      bubbles: true,
      cancelable: true
    }, extra || {})));
  };
  editor.focus();

  var chromeBefore = Math.round(topbar.getBoundingClientRect().height);
  var editorColorBeforeRender = getComputedStyle(editor).color;
  var windowControls = document.getElementById('windowControls');
  var windowControlsBox = windowControls.getBoundingClientRect();
  var fontBefore = parseFloat(getComputedStyle(editor).fontSize);
  window.MarginaliaTest.setZoom(1.35, true);
  var chromeAfter = Math.round(topbar.getBoundingClientRect().height);
  var fontAfter = parseFloat(getComputedStyle(editor).fontSize);

  key('2');
  var jsonToolbarHidden = window.MarginaliaTest.scrollMapState().toolbarHidden;
  key('3');
  var txtToolbarHidden = window.MarginaliaTest.scrollMapState().toolbarHidden;
  key('4');
  var srtToolbarHidden = window.MarginaliaTest.scrollMapState().toolbarHidden;
  key('1');
  var mdToolbarVisible = !window.MarginaliaTest.scrollMapState().toolbarHidden;

  var longDoc = Array.from({length: 180}, function(_, i) {
    return i % 18 === 0 ? '## heading ' + i : 'line ' + i + ' text for minimap';
  }).join('\\n');
  editor.value = longDoc;
  editor.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '' }));
  var editorColorAfterRender = getComputedStyle(editor).color;
  editor.scrollTop = editor.scrollHeight;
  editor.dispatchEvent(new Event('scroll', { bubbles: true }));
  var mapState = window.MarginaliaTest.scrollMapState();
  var beforeFast = editor.scrollTop;
  plain('ArrowUp', { altKey: true });
  var afterFast = editor.scrollTop;
  var editorMap = document.getElementById('editorMinimap');
  editor.scrollTop = 0;
  editor.dispatchEvent(new Event('scroll', { bubbles: true }));
  var mapDragBefore = editor.scrollTop;
  if (editorMap && typeof PointerEvent !== 'undefined') {
    var mapRect = editorMap.getBoundingClientRect();
    editorMap.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 31, clientX: mapRect.left + 8, clientY: mapRect.top + 4, bubbles: true, cancelable: true }));
    window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 31, clientX: mapRect.left + 8, clientY: mapRect.bottom - 4, bubbles: true, cancelable: true }));
    window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 31, clientX: mapRect.left + 8, clientY: mapRect.bottom - 4, bubbles: true, cancelable: true }));
  }
  var mapDragAfter = editor.scrollTop;

  var srt = '1\\n00:00:00,000 --> 00:00:01,200\\nAlice: hello\\nBob: hi\\n\\n2\\n00:00:01,400 --> 00:00:02,000\\nAlice: again';
  window.MarginaliaTest.importFileText('scene.srt', srt);
  var srtState = window.MarginaliaTest.srtState();

  window.MarginaliaTest.setAudioHalo(true, true);
  window.MarginaliaTest.setAudioLevel(.85);
  var canvas = document.getElementById('audioHalo');
  var ctx = canvas.getContext('2d');
  var sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  var alphaCount = 0;
  for (var i = 3; i < sample.length; i += 4) if (sample[i] > 0) { alphaCount++; if (alphaCount > 24) break; }

  var aiButton = document.getElementById('aiBtn');
  if (aiButton) aiButton.click();
  var aiPanel = document.getElementById('aiPanel');
  var askVisible = !!(aiPanel && aiPanel.getBoundingClientRect().width > 200 && aiPanel.getBoundingClientRect().height > 200);

  var menuBtn = document.getElementById('menuBtn');
  var dropdown = document.getElementById('dropdown');
  if (menuBtn) menuBtn.click();
  var topbarRect = topbar.getBoundingClientRect();
  var dropdownRect = dropdown ? dropdown.getBoundingClientRect() : { height: 0, bottom: 0 };
  var menuVisibleBelowTopbar = !!(dropdown && getComputedStyle(dropdown).display !== 'none' && dropdownRect.height > 40 && dropdownRect.bottom > topbarRect.bottom);

  var audioDebug = window.MarginaliaTest.audioDebug && window.MarginaliaTest.audioDebug();

  var report = {
    zoom: {
      chromeBefore: chromeBefore,
      chromeAfter: chromeAfter,
      fontBefore: fontBefore,
      fontAfter: fontAfter,
      windowControlsVisible: windowControlsBox.left >= 0 && windowControlsBox.right <= window.innerWidth
    },
    toolbar: {
      jsonHidden: jsonToolbarHidden,
      txtHidden: txtToolbarHidden,
      srtHidden: srtToolbarHidden,
      mdVisible: mdToolbarVisible
    },
    minimap: {
      editorActive: mapState.editorActive,
      editorMarks: mapState.editorMarks,
      beforeFast: beforeFast,
      afterFast: afterFast,
      mapDragBefore: mapDragBefore,
      mapDragAfter: mapDragAfter
    },
    srtImport: {
      trackCount: srtState.tracks.length,
      roles: srtState.tracks.map(function(t){ return t.roleName; }),
      firstBlocks: srtState.tracks.map(function(t){ return t.blocks.length; })
    },
    audio: {
      enabled: document.body.classList.contains('audio-halo-on'),
      nonBlank: alphaCount > 24,
      sequenceState: audioDebug && audioDebug.state,
      visibleSegments: audioDebug && audioDebug.visibleSegments
    },
    ai: {
      buttonExists: !!aiButton,
      panelOpen: !!(aiPanel && aiPanel.classList.contains('open')),
      askVisible: askVisible,
      stageAsk: document.getElementById('stage').classList.contains('view-ask')
    },
    menu: {
      visibleBelowTopbar: menuVisibleBelowTopbar
    },
    editorSurface: {
      before: editorColorBeforeRender,
      after: editorColorAfterRender
    }
  };

  var out = document.createElement('pre');
  out.id = 'long-goal-report';
  out.textContent = JSON.stringify(report);
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'long-goal-report';
  out.textContent = JSON.stringify({probeError: String(err && err.stack || err)});
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-long-goal-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(browserPath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=5000",
    "--window-size=1386,900",
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="long-goal-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit long-goal-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Long-goal feature check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "long-goal probe should run without throwing", report);

assert(report.zoom.chromeBefore === report.zoom.chromeAfter, "topbar chrome height should stay fixed while content zoom changes", report);
assert(report.zoom.windowControlsVisible, "window controls should remain visible in the default packaged width", report);
assert(report.zoom.fontAfter > report.zoom.fontBefore, "content font should grow under Ctrl+wheel zoom", report);
assert(report.toolbar.jsonHidden && report.toolbar.txtHidden && report.toolbar.srtHidden, "non-MD modes should hide Markdown formatting toolbar", report);
assert(report.toolbar.mdVisible, "MD mode should keep Markdown formatting toolbar visible", report);
assert(report.minimap.editorActive, "long editor content should activate the minimap", report);
assert(report.minimap.editorMarks > 12, "minimap should render document structure marks", report);
assert(report.minimap.afterFast < report.minimap.beforeFast, "Alt+ArrowUp should fast-scroll upward", report);
assert(report.minimap.mapDragAfter > report.minimap.mapDragBefore, "Dragging the minimap thumb should scroll like a real scrollbar", report);
assert(report.srtImport.trackCount >= 2, "SRT import should split role-prefixed lines into role tracks", report);
assert(report.srtImport.roles.includes("Alice") && report.srtImport.roles.includes("Bob"), "SRT import should preserve role names", report);
assert(report.audio.enabled && report.audio.nonBlank, "audio halo should draw a nonblank response frame", report);
assert(report.audio.sequenceState && report.audio.visibleSegments > 0, "audio halo should expose a sequence-based response state", report);
assert(report.ai.buttonExists && report.ai.panelOpen && report.ai.askVisible && report.ai.stageAsk, "AI margin should be reachable as the independent 问 view", report);
assert(report.menu.visibleBelowTopbar, "topbar menu should render below the header instead of being clipped", report);
assert(!/rgba\\(0, 0, 0, 0\\)|transparent/.test(report.editorSurface.after), "the real editor text should remain visible so the caret matches typed text", report);

console.log("Long-goal feature check passed.");
