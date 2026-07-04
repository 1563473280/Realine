const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "Marginalia.html");
const source = fs.readFileSync(htmlPath, "utf8");

function edgePath() {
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
  var editor = document.getElementById('editor');
  var key = function(name, extra) {
    extra = extra || {};
    editor.dispatchEvent(new KeyboardEvent('keydown', Object.assign({
      key: name,
      ctrlKey: true,
      bubbles: true,
      cancelable: true
    }, extra)));
  };
  var plainKey = function(name) {
    key(name, { ctrlKey: false });
  };

  window.confirm = function(){ return true; };
  window.prompt = function(){ return '旁白'; };
  editor.focus();
  var tokenColor = function(name) {
    var probe = document.createElement('span');
    probe.style.color = 'var(' + name + ')';
    document.body.appendChild(probe);
    var color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  };
  var luminanceLike = function(color) {
    var nums = (color.match(/[\\d.]+/g) || []).map(Number);
    if (color.indexOf('color(srgb') === 0) nums = nums.slice(0, 3).map(function(v){ return v * 255; });
    return nums.length >= 3 ? (nums[0] * 0.2126 + nums[1] * 0.7152 + nums[2] * 0.0722) : 255;
  };

  var initialMode = document.getElementById('modeBadge').textContent;
  editor.value = '## 啊啊\\n这究竟是为什么\\n## 的';
  editor.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, data: '的' }));
  var compositionPreviewText = document.getElementById('preview').innerText || '';
  var compositionHeadingCount = document.querySelectorAll('#preview h2').length;
  var compositionEditorHeadingCount = document.querySelectorAll('#editorRender h2').length;
  var controlsEl = document.getElementById('windowControls');
  var dragEl = document.querySelector('.pywebview-drag-region.spacer');
  var brand = {
    title: document.title,
    wordmark: (document.querySelector('.wordmark') || {}).textContent || '',
    hasRlineMark: !!document.querySelector('.rline-mark'),
    markWidth: Math.round(((document.querySelector('.brand-mark') || {}).getBoundingClientRect && document.querySelector('.brand-mark').getBoundingClientRect().width) || 0),
    hasGuardStroke: !!document.querySelector('.rline-mark .mark-guard'),
    hasWindowControls: !!controlsEl,
    controlsVisible: !!(controlsEl && getComputedStyle(controlsEl).display !== 'none'),
    dragRegionHeight: Math.round((dragEl && dragEl.getBoundingClientRect().height) || 0),
    readLabel: (document.querySelector('[data-view="read"]') || {}).textContent || ''
  };
  var themeProbe = {
    cream: getComputedStyle(document.documentElement).getPropertyValue('--cream').trim(),
    graphite: getComputedStyle(document.documentElement).getPropertyValue('--graphite').trim(),
    silver: getComputedStyle(document.documentElement).getPropertyValue('--silver').trim(),
    haloCyan: getComputedStyle(document.documentElement).getPropertyValue('--halo-cyan').trim(),
    flowBlue: getComputedStyle(document.documentElement).getPropertyValue('--flow-blue').trim(),
    bianchiBlue: getComputedStyle(document.documentElement).getPropertyValue('--bianchi-blue').trim(),
    warmAmber: getComputedStyle(document.documentElement).getPropertyValue('--warm-amber').trim(),
    motionEase: getComputedStyle(document.documentElement).getPropertyValue('--ease-out').trim(),
    testHookExists: !!(window.MarginaliaTest && window.MarginaliaTest.setView && window.MarginaliaTest.forceWritingElapsed && window.MarginaliaTest.forceWritingIdle)
  };
  if (window.MarginaliaTest && window.MarginaliaTest.setView) {
    window.MarginaliaTest.setView('read');
    themeProbe.readBodyClass = document.body.classList.contains('view-read');
    themeProbe.readStageClass = document.getElementById('stage').classList.contains('view-read');
    window.MarginaliaTest.setView('write');
    themeProbe.writeBodyClass = document.body.classList.contains('view-write');
    themeProbe.writeEditorFontSize = parseFloat(getComputedStyle(editor).fontSize);
    editor.value = 'theme probe';
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    themeProbe.isWriting = document.body.classList.contains('is-writing');
    themeProbe.cursorColor = getComputedStyle(editor).caretColor;
    if (window.MarginaliaTest.forceWritingElapsed) {
      window.MarginaliaTest.forceWritingElapsed(50000);
      themeProbe.depth1 = document.body.classList.contains('writing-depth-1');
      window.MarginaliaTest.forceWritingElapsed(130000);
      themeProbe.depth2 = document.body.classList.contains('writing-depth-2');
    }
    if (window.MarginaliaTest.forceWritingIdle) {
      window.MarginaliaTest.forceWritingIdle();
      themeProbe.idleClearsWriting = !document.body.classList.contains('is-writing');
    }
    var priorBodyTransition = document.body.style.transition;
    document.body.style.transition = 'none';
    document.documentElement.setAttribute('data-theme', 'dark');
    void document.body.offsetHeight;
    editor.value = 'dark writing probe';
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    themeProbe.darkWritingBg = getComputedStyle(document.body).backgroundColor;
    themeProbe.darkWritingPaper = getComputedStyle(document.body).getPropertyValue('--paper').trim();
    themeProbe.darkWritingClasses = document.body.className;
    themeProbe.darkWritingStaysDark = luminanceLike(themeProbe.darkWritingBg) < 80;
    if (window.MarginaliaTest.forceWritingIdle) window.MarginaliaTest.forceWritingIdle();
    document.documentElement.setAttribute('data-theme', 'light');
    document.body.style.transition = priorBodyTransition;
    window.MarginaliaTest.setView('split');
  }

  var splitGutter = document.querySelector('.gutter');
  var splitEditorPane = document.querySelector('.editor-pane');
  var splitPreviewPane = document.querySelector('.preview-pane');
  var priorSplitEditorTransition = splitEditorPane ? splitEditorPane.style.transition : '';
  var priorSplitPreviewTransition = splitPreviewPane ? splitPreviewPane.style.transition : '';
  if (splitEditorPane) splitEditorPane.style.transition = 'none';
  if (splitPreviewPane) splitPreviewPane.style.transition = 'none';
  if (window.MarginaliaTest && window.MarginaliaTest.setSplitRatio) window.MarginaliaTest.setSplitRatio(.5, true);
  void document.body.offsetHeight;
  var splitGutterRect = splitGutter ? splitGutter.getBoundingClientRect() : { width: 0, height: 0, left: 0, top: 0 };
  var splitBefore = splitEditorPane ? splitEditorPane.getBoundingClientRect().width : 0;
  if (splitGutter && splitEditorPane && typeof PointerEvent !== 'undefined') {
    var splitX = splitGutterRect.left + splitGutterRect.width / 2;
    var splitY = splitGutterRect.top + splitGutterRect.height / 2;
    splitGutter.dispatchEvent(new PointerEvent('pointerdown', { pointerId: 7, clientX: splitX, clientY: splitY, bubbles: true, cancelable: true }));
    window.dispatchEvent(new PointerEvent('pointermove', { pointerId: 7, clientX: splitX + 120, clientY: splitY, bubbles: true, cancelable: true }));
    window.dispatchEvent(new PointerEvent('pointerup', { pointerId: 7, clientX: splitX + 120, clientY: splitY, bubbles: true, cancelable: true }));
  }
  var splitAfterRect = splitEditorPane ? splitEditorPane.getBoundingClientRect() : { width: 0 };
  var splitResize = {
    gutterExists: !!splitGutter,
    gutterHitWidth: Math.round(splitGutterRect.width),
    before: Math.round(splitBefore),
    after: Math.round(splitAfterRect.width),
    changed: Math.abs(splitAfterRect.width - splitBefore) > 60,
    stored: !!localStorage.getItem('mm.split'),
    previewStillVisible: !!(splitPreviewPane && splitPreviewPane.getBoundingClientRect().width > 220)
  };
  if (splitEditorPane) splitEditorPane.style.transition = priorSplitEditorTransition;
  if (splitPreviewPane) splitPreviewPane.style.transition = priorSplitPreviewTransition;

  key('2');
  var afterJsonMode = document.getElementById('modeBadge').textContent;
  editor.value = JSON.stringify({
    article_id: '1985',
    article_title: '',
    keyword: '',
    outline: [
      {
        level: 1,
        number: '1',
        title: '封面与声明',
        content: '<p style="text-align:center;">报告内容</p>',
        children: [
          { level: 2, number: '1.1', title: '子级方案', content: '' }
        ]
      }
    ]
  }, null, 2);
  var validJsonSource = editor.value;
  editor.selectionStart = editor.selectionEnd = editor.value.indexOf('封面与声明') + 2;
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  if (window.MarginaliaTest && window.MarginaliaTest.render) window.MarginaliaTest.render();
  var jsonTreeExists = !!document.querySelector('#preview .json-tree');
  var jsonEditorTreeExists = !!document.querySelector('#editorRender .json-tree');
  var jsonFocusedCount = document.querySelectorAll('#preview .json-key.focused').length;
  var jsonCaretTitleFocused = document.querySelectorAll('#preview .json-key.focused[data-json-key="outline/0/title"]').length;
  var outlineKey = document.querySelector('#preview [data-json-key="outline"]');
  if (outlineKey) outlineKey.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  var jsonOutlineFocused = document.querySelectorAll('#preview .json-key.focused[data-json-key="outline"]').length;
  var jsonOutlineDisclosedCount = document.querySelectorAll('#preview .json-key.disclosed').length;
  var outlineToggle = document.querySelector('#preview [data-json-toggle="outline"]');
  if (outlineToggle) outlineToggle.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  var jsonOutlineCollapsed = document.querySelectorAll('#preview .json-row.collapsed[data-path="outline"]').length;
  outlineToggle = document.querySelector('#preview [data-json-toggle="outline"]');
  if (outlineToggle) outlineToggle.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  var childTitleKey = document.querySelector('#preview [data-json-key="outline/0/title"]');
  if (childTitleKey) childTitleKey.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  var jsonChildFocused = document.querySelectorAll('#preview .json-key.focused[data-json-key="outline/0/title"]').length;
  var jsonAncestorColored = document.querySelectorAll('#preview .json-key.in-path[data-json-key="outline"]').length;
  var contentValue = document.querySelector('#preview .json-value[data-json-path="outline/0/content"]');
  if (contentValue) contentValue.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  var jsonValueClickFocused = document.querySelectorAll('#preview .json-key.focused[data-json-key="outline/0/content"]').length;
  var jsonValueSelection = editor.value.slice(editor.selectionStart, editor.selectionEnd);
  var jsonValueSelectionIsValue = jsonValueSelection.indexOf('<p style') !== -1;
  var editorContentValue = document.querySelector('#editorRender .json-value[data-json-path="outline/0/content"]');
  var jsonEditorHitGoesToRender = false;
  if (editorContentValue) {
    var editorValueRect = editorContentValue.getBoundingClientRect();
    var editorValueHit = document.elementFromPoint(editorValueRect.left + editorValueRect.width / 2, editorValueRect.top + editorValueRect.height / 2);
    jsonEditorHitGoesToRender = !!(editorValueHit && editorValueHit.closest('#editorRender'));
    if (editorValueHit) editorValueHit.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  }
  var validJsonEditorRect = editor.getBoundingClientRect();
  var validJsonHit = document.elementFromPoint(validJsonEditorRect.left + 80, validJsonEditorRect.top + 80);
  var validJsonEditorReceivesClick = validJsonHit === editor || !!(validJsonHit && validJsonHit.closest && validJsonHit.closest('#editor'));
  var jsonEditorValueClickFocused = document.querySelectorAll('#preview .json-key.focused[data-json-key="outline/0/content"]').length;
  var jsonEditorValueSelection = editor.value.slice(editor.selectionStart, editor.selectionEnd);
  var jsonEditorValueSelectionIsValue = jsonEditorValueSelection.indexOf('<p style') !== -1;
  var jsonFocusedKeyEl = document.querySelector('#preview .json-key.focused[data-json-key="outline/0/content"]');
  var jsonFocusedKeyColor = jsonFocusedKeyEl ? getComputedStyle(jsonFocusedKeyEl).color : '';
  var jsonNumberEl = document.querySelector('#preview .json-value.number');
  var jsonNumberColor = jsonNumberEl ? getComputedStyle(jsonNumberEl).color : '';
  var bianchiColor = tokenColor('--bianchi-blue');
  var flowColor = tokenColor('--flow-blue');
  var haloColor = tokenColor('--halo-cyan');
  var inkColor = tokenColor('--sumi');
  var jsonFocusUsesGray = jsonFocusedKeyColor && jsonFocusedKeyColor !== bianchiColor && jsonFocusedKeyColor !== flowColor && jsonFocusedKeyColor !== haloColor;
  var jsonNumberUsesInk = jsonNumberColor === inkColor;
  editor.value = '{"article_id": "1985", "outline": [';
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  if (window.MarginaliaTest && window.MarginaliaTest.render) window.MarginaliaTest.render();
  var invalidJsonEditorRect = editor.getBoundingClientRect();
  var invalidJsonHit = document.elementFromPoint(invalidJsonEditorRect.left + 80, invalidJsonEditorRect.top + 80);
  var invalidJsonEditorReceivesClick = invalidJsonHit === editor || !!(invalidJsonHit && invalidJsonHit.closest && invalidJsonHit.closest('#editor'));
  editor.value = validJsonSource;
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  if (window.MarginaliaTest && window.MarginaliaTest.render) window.MarginaliaTest.render();

  var beforeZoom = window.MarginaliaTest.getZoom();
  window.dispatchEvent(new WheelEvent('wheel', { deltaY: -120, ctrlKey: true, bubbles: true, cancelable: true }));
  var afterZoomIn = window.MarginaliaTest.getZoom();
  window.dispatchEvent(new WheelEvent('wheel', { deltaY: 120, ctrlKey: true, bubbles: true, cancelable: true }));
  var afterZoomOut = window.MarginaliaTest.getZoom();

  key('ArrowUp');
  key('Enter');
  var afterJsonCreate = document.getElementById('pageInfo').textContent;

  key('ArrowUp');
  key('Enter');
  var afterJsonSwitch = document.getElementById('pageInfo').textContent;

  key('ArrowDown');
  key('Delete');
  var afterJsonDelete = document.getElementById('pageInfo').textContent;

  key('1');
  var afterMdMode = document.getElementById('modeBadge').textContent;
  var afterMdPages = document.getElementById('pageInfo').textContent;

  key('3');
  var afterTxtMode = document.getElementById('modeBadge').textContent;
  var afterTxtPages = document.getElementById('pageInfo').textContent;

  key('4');
  var afterSrtMode = document.getElementById('modeBadge').textContent;
  editor.value = '你好，镜头开始。';
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  key('ArrowUp');
  key('Enter');
  var afterSrtCreate = document.getElementById('pageInfo').textContent;
  editor.value = '我听见远处的钟声。';
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  key('r');
  var afterRenameLegend = (document.getElementById('srtLegend') || {}).innerText || '';
  var timelineExists = !!document.querySelector('.srt-timeline');
  var previewVerticalTimelineExists = !!document.querySelector('#preview .srt-time-axis');
  var previewRoleLaneCount = document.querySelectorAll('#preview .srt-lane').length;
  var ghostCueCount = document.querySelectorAll('.srt-cue.ghost').length;
  var currentCueCount = document.querySelectorAll('.srt-cue.current').length;
  var exportText = (window.MarginaliaTest && window.MarginaliaTest.exportSrt && window.MarginaliaTest.exportSrt()) || '';

  var blockApiExists = !!(window.MarginaliaTest && window.MarginaliaTest.srtState && window.MarginaliaTest.setSrtTracks);
  var blockReport = {};
  if (blockApiExists) {
    window.MarginaliaTest.setSrtTracks([
      { roleName: '角色1', color: '#C05A3A', blocks: [
        { id: 'a', text: 'A', start: 0, duration: 1 },
        { id: 'b', text: 'B', start: 1.2, duration: 1 }
      ] },
      { roleName: '旁白', color: '#3E5C76', blocks: [
        { id: 'c', text: 'C', start: 1.2, duration: 0.8 }
      ] }
    ], 0, 0);
    editor.focus();
    plainKey('ArrowRight');
    blockReport.afterFine = window.MarginaliaTest.srtState();
    plainKey('ArrowRight');
    blockReport.afterSnap = window.MarginaliaTest.srtState();
    blockReport.snapCueVisual = document.querySelectorAll('#preview .srt-cue.snap-locked').length;
    blockReport.snapMiniVisual = document.querySelectorAll('#srtTimeline .srt-mini-segment.snap-locked').length;
    blockReport.snapSpineVisual = document.querySelectorAll('#spineSnap.locked').length;
    plainKey('ArrowRight');
    blockReport.afterUnlock = window.MarginaliaTest.srtState();
    blockReport.selectedCueCount = document.querySelectorAll('#preview .srt-cue.selected').length;
    blockReport.overlapBackCount = document.querySelectorAll('#preview .srt-cue.overlap-back').length;
    plainKey('ArrowDown');
    blockReport.afterDown = window.MarginaliaTest.srtState();
    blockReport.editorAfterDown = editor.value;
    plainKey('Enter');
    blockReport.afterEnter = window.MarginaliaTest.srtState();
    blockReport.editorAfterEnter = editor.value;
    window.MarginaliaTest.setSrtTracks([
      { roleName: '角色1', color: '#C05A3A', blocks: [
        { id: 'a', text: 'A', start: 0, duration: 1 },
        { id: 'b', text: 'B', start: 1.2, duration: 1 }
      ] },
      { roleName: '旁白', color: '#3E5C76', blocks: [
        { id: 'c', text: 'C', start: 1.2, duration: 0.8 },
        { id: 'd', text: 'D', start: 2.4, duration: 1 }
      ] }
    ], 0, 0);
    var targetCue = document.querySelector('#preview .srt-cue[data-track="1"][data-block="1"]');
    if (targetCue) targetCue.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    blockReport.afterClickCue = window.MarginaliaTest.srtState();
    blockReport.editorAfterClickCue = editor.value;
    blockReport.pageInfoAfterClickCue = document.getElementById('pageInfo').textContent;
    blockReport.timelineLaneCount = document.querySelectorAll('#srtTimeline .srt-mini-lane').length;
    blockReport.timelineSegmentCount = document.querySelectorAll('#srtTimeline .srt-mini-segment').length;
    blockReport.timelineSelectedCount = document.querySelectorAll('#srtTimeline .srt-mini-segment.selected').length;
  }

  var stageRect = document.getElementById('stage').getBoundingClientRect();
  var editorRect = document.getElementById('editor').getBoundingClientRect();
  var previewRect = document.querySelector('.preview-pane').getBoundingClientRect();
  var axisRect = (document.querySelector('#preview .srt-time-axis') || { getBoundingClientRect: function(){ return { width: 0, height: 0, left: 0, right: 0 }; } }).getBoundingClientRect();
  var visibleCueCount = Array.from(document.querySelectorAll('#preview .srt-cue')).filter(function(cue) {
    var rect = cue.getBoundingClientRect();
    return rect.width > 40 && rect.height > 30 && rect.right > previewRect.left && rect.left < previewRect.right;
  }).length;
  var bodyStyle = getComputedStyle(document.body);
  var spineRect = (document.getElementById('pixelSpine') || { getBoundingClientRect: function(){ return { width: 0, height: 0 }; } }).getBoundingClientRect();
  var witnessRect = (document.getElementById('caretWitness') || { getBoundingClientRect: function(){ return { width: 0, height: 0 }; } }).getBoundingClientRect();

  var report = {
    bodyDisplay: bodyStyle.display,
    bodyFlexDirection: bodyStyle.flexDirection,
    stage: { w: Math.round(stageRect.width), h: Math.round(stageRect.height) },
    editor: { w: Math.round(editorRect.width), h: Math.round(editorRect.height) },
    preview: { w: Math.round(previewRect.width), h: Math.round(previewRect.height) },
    edge: {
      pixelSpineExists: !!document.getElementById('pixelSpine'),
      pixelSpineVisible: spineRect.width > 8 && spineRect.height > 120,
      caretWitnessExists: !!document.getElementById('caretWitness'),
      caretWitnessVisible: witnessRect.width > 8 && witnessRect.height > 20,
      saveBitExists: !!document.getElementById('spineSave'),
      recoveryBitExists: !!document.getElementById('spineRecovery')
    },
    brand: brand,
    theme: themeProbe,
    layout: {
      splitResize: splitResize
    },
    composition: {
      previewText: compositionPreviewText,
      headingCount: compositionHeadingCount,
      editorHeadingCount: compositionEditorHeadingCount
    },
    json: {
      treeExists: jsonTreeExists,
      editorTreeExists: jsonEditorTreeExists,
      focusedCount: jsonFocusedCount,
      caretTitleFocused: jsonCaretTitleFocused,
      outlineFocused: jsonOutlineFocused,
      outlineDisclosedCount: jsonOutlineDisclosedCount,
      outlineCollapsed: jsonOutlineCollapsed,
      childFocused: jsonChildFocused,
      ancestorColored: jsonAncestorColored,
      valueClickFocused: jsonValueClickFocused,
      valueSelectionIsValue: jsonValueSelectionIsValue,
      editorHitGoesToRender: jsonEditorHitGoesToRender,
      validJsonEditorReceivesClick: validJsonEditorReceivesClick,
      editorValueClickFocused: jsonEditorValueClickFocused,
      editorValueSelectionIsValue: jsonEditorValueSelectionIsValue,
      focusUsesGray: jsonFocusUsesGray,
      numberUsesInk: jsonNumberUsesInk,
      invalidJsonEditorReceivesClick: invalidJsonEditorReceivesClick
    },
    zoom: {
      before: beforeZoom,
      afterIn: afterZoomIn,
      afterOut: afterZoomOut
    },
    keyboard: {
      initialMode: initialMode,
      afterJsonMode: afterJsonMode,
      afterJsonCreate: afterJsonCreate,
      afterJsonSwitch: afterJsonSwitch,
      afterJsonDelete: afterJsonDelete,
      afterMdMode: afterMdMode,
      afterMdPages: afterMdPages,
      afterTxtMode: afterTxtMode,
      afterTxtPages: afterTxtPages,
      afterSrtMode: afterSrtMode,
      afterSrtCreate: afterSrtCreate,
      afterRenameLegend: afterRenameLegend,
      timelineExists: timelineExists,
      previewVerticalTimelineExists: previewVerticalTimelineExists,
      previewContentWidth: Math.round(document.getElementById('preview').getBoundingClientRect().width),
      previewVerticalTimelineVisible: axisRect.height > 200 && axisRect.right > previewRect.left && axisRect.left < previewRect.right,
      previewRoleLaneCount: previewRoleLaneCount,
      visibleCueCount: visibleCueCount,
      ghostCueCount: ghostCueCount,
      currentCueCount: currentCueCount,
      exportText: exportText,
      blockApiExists: blockApiExists,
      blockReport: blockReport
    }
  };

  var out = document.createElement('pre');
  out.id = 'app-check-report';
  out.textContent = JSON.stringify(report);
  document.body.appendChild(out);
}, 500);
</script>`;

  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `marginalia-check-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(edgePath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=3000",
    "--window-size=1400,900",
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="app-check-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit app-check-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Marginalia app check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(report.brand.title === "R!line", "document title should use the R!line brand", report);
assert(report.brand.wordmark.trim() === "R!line", "topbar wordmark should use R!line", report);
assert(report.brand.hasRlineMark, "topbar should render the R!line internal mark", report);
assert(report.brand.markWidth >= 32, "topbar logo should be enlarged for legibility", report);
assert(report.brand.hasGuardStroke, "topbar logo should include a black/white guard stroke for contrast", report);
assert(report.brand.hasWindowControls, "frameless builds should have in-app window controls", report);
assert(report.brand.controlsVisible, "window controls should remain visible in frameless mode", report);
assert(report.brand.dragRegionHeight >= 48, "topbar drag region should fill the header height", report);
assert(report.layout.splitResize.gutterExists, "split view should include a draggable gutter", report);
assert(report.layout.splitResize.gutterHitWidth >= 8, "split gutter should have a usable hit area", report);
assert(report.layout.splitResize.changed, "dragging the split gutter should resize the panes", report);
assert(report.layout.splitResize.stored, "split gutter position should be persisted", report);
assert(report.layout.splitResize.previewStillVisible, "split resizing should keep the preview pane usable", report);
assert(report.brand.readLabel.trim() === "览", "read mode button should be renamed to 览", report);
assert(report.composition.previewText.includes("这究竟是为什么"), "compositionend should refresh Markdown preview for IME input", report);
assert(report.composition.headingCount >= 2, "compositionend preview should render Markdown headings in real time", report);
assert(report.composition.editorHeadingCount >= 2, "Markdown render cache should refresh while writing", report);
assert(report.json.treeExists, "JSON mode should render a structured tree preview", report);
assert(report.json.editorTreeExists, "left editor surface should render the JSON structure tree", report);
assert(report.json.focusedCount > 0, "JSON preview should infer a focused field from the editor caret", report);
assert(report.json.caretTitleFocused === 1, "typing inside a JSON value should highlight its field name", report);
assert(report.json.outlineFocused === 1, "Clicking a JSON field should focus that field", report);
assert(report.json.outlineDisclosedCount > 0, "JSON preview should progressively disclose child fields for the focused parent", report);
assert(report.json.outlineCollapsed === 1, "JSON object/array fields should be collapsible", report);
assert(report.json.childFocused === 1, "Clicking a JSON child field should focus that child", report);
assert(report.json.ancestorColored === 1, "JSON child focus should keep the parent field colored as context", report);
assert(report.json.valueClickFocused === 1, "Clicking a JSON value should highlight the corresponding field name", report);
assert(report.json.valueSelectionIsValue, "Clicking a JSON value should move the editor selection to that value", report);
assert(!report.json.editorHitGoesToRender, "The raw JSON editor should stay above the hidden render cache for reliable typing", report);
assert(report.json.validJsonEditorReceivesClick, "Valid JSON should keep direct raw-editor pointer interaction", report);
assert(report.json.editorValueClickFocused === 1, "JSON value focus should remain stable after raw-editor hit testing", report);
assert(report.json.editorValueSelectionIsValue, "JSON value selection should remain stable after raw-editor hit testing", report);
assert(report.json.focusUsesGray, "JSON field focus should use gray emphasis rather than Bianchi, Flow, or Halo colors", report);
assert(report.json.numberUsesInk, "JSON scalar values should stay in ink instead of IDE-style type colors", report);
assert(report.json.invalidJsonEditorReceivesClick, "Invalid JSON should fall back to direct raw-editor pointer interaction", report);
assert(report.zoom.afterIn > report.zoom.before, "Ctrl+wheel up should zoom the page in", report);
assert(report.zoom.afterOut < report.zoom.afterIn, "Ctrl+wheel down should zoom the page out", report);
assert(report.theme.cream && report.theme.graphite && report.theme.silver && report.theme.haloCyan && report.theme.flowBlue && report.theme.bianchiBlue && report.theme.warmAmber, "R!line color-charter theme tokens should exist", report);
assert(report.theme.motionEase.includes("cubic-bezier"), "motion timing token should be defined", report);
assert(report.theme.testHookExists, "theme and view test hooks should be exposed", report);
assert(report.theme.readBodyClass && report.theme.readStageClass, "read view should be reflected on body and stage classes", report);
assert(report.theme.writeBodyClass, "write view should be reflected on body classes", report);
assert(report.theme.writeEditorFontSize >= 30, "write view should enter the large quiet writing typography", report);
assert(report.theme.isWriting, "typing should enter the writing color state", report);
assert(report.theme.cursorColor !== "rgb(192, 90, 58)", "writing cursor should no longer use the old akane accent", report);
assert(report.theme.depth1, "sustained writing should enter depth level 1", report);
assert(report.theme.depth2, "long sustained writing should enter depth level 2", report);
assert(report.theme.idleClearsWriting, "idle state should clear the writing color state", report);
assert(report.theme.darkWritingStaysDark, "dark theme should remain dark while writing and during writing-depth states", report);

assert(report.stage.w > 900, "main writing stage should have usable width", report);
assert(report.stage.h > 700, "main writing stage should have usable height", report);
assert(report.editor.w > 500, "editor pane should be visible", report);
assert(report.preview.w > 320, "preview pane should be visible", report);
assert(report.edge.pixelSpineExists && report.edge.pixelSpineVisible, "edge pixel spine should render without changing the main layout", report);
assert(report.edge.caretWitnessExists && report.edge.caretWitnessVisible, "caret witness should render as an edge-only writing marker", report);
assert(report.edge.saveBitExists && report.edge.recoveryBitExists, "save and recovery edge bits should exist", report);

assert(report.keyboard.initialMode === "MD", "app should start in Markdown mode", report);
assert(report.keyboard.afterJsonMode === "JSON", "Ctrl+2 should switch to JSON mode", report);
assert(report.keyboard.afterJsonCreate === "2/2", "Ctrl+Up then Ctrl+Enter on + should create a JSON page", report);
assert(report.keyboard.afterJsonSwitch === "1/2", "Ctrl+Up then Ctrl+Enter should switch pages", report);
assert(report.keyboard.afterJsonDelete === "1/1", "Ctrl+Down then Ctrl+Del should delete the selected page after confirmation", report);
assert(report.keyboard.afterMdMode === "MD", "Ctrl+1 should switch back to Markdown mode", report);
assert(report.keyboard.afterMdPages === "1/1", "Markdown pages should be managed separately from JSON pages", report);
assert(report.keyboard.afterTxtMode === "TXT", "Ctrl+3 should switch to TXT mode", report);
assert(report.keyboard.afterTxtPages === "1/1", "TXT should have its own page set", report);
assert(report.keyboard.afterSrtMode === "SRT", "Ctrl+4 should switch to SRT mode", report);
assert(report.keyboard.afterSrtCreate === "2/2", "SRT Ctrl+Enter on + should create a role track", report);
assert(report.keyboard.afterRenameLegend.includes("旁白"), "Ctrl+R should rename the current SRT role in the legend", report);
assert(report.keyboard.timelineExists, "SRT mode should render a bottom timeline", report);
assert(report.keyboard.previewVerticalTimelineExists, "SRT preview should render a vertical timeline inside the right preview pane", report);
assert(report.keyboard.previewContentWidth > 300, "SRT preview content should occupy the right preview pane width", report);
assert(report.keyboard.previewVerticalTimelineVisible, "SRT vertical timeline should be visible inside the right preview pane", report);
assert(report.keyboard.previewRoleLaneCount >= 2, "SRT preview should spread role tracks horizontally into role lanes", report);
assert(report.keyboard.visibleCueCount >= 2, "SRT preview should render visible cue cards in the right preview pane", report);
assert(report.keyboard.ghostCueCount > 0, "SRT mode should show other role tracks as translucent background cues", report);
assert(report.keyboard.currentCueCount > 0, "SRT mode should show current role cues", report);
assert(report.keyboard.exportText.includes("旁白："), "SRT export should include renamed role labels", report);
assert(report.keyboard.exportText.includes("角色1："), "SRT export should merge multiple role tracks", report);
assert(report.keyboard.blockApiExists, "SRT mode should expose block editor test hooks", report);
assert(report.keyboard.blockReport.afterFine.selectedBlock.duration === 1.1, "ArrowRight should extend selected block by 0.1s on a single tap", report);
assert(report.keyboard.blockReport.afterSnap.selectedBlock.duration === 1.2, "Fast ArrowRight should stop and snap at the next cue boundary", report);
assert(report.keyboard.blockReport.afterSnap.snapLock && report.keyboard.blockReport.afterSnap.snapLock.point === 1.2, "Snapping should set a soft snap lock", report);
assert(report.keyboard.blockReport.snapCueVisual === 1, "SRT snap should mark the selected cue with a latch visual", report);
assert(report.keyboard.blockReport.snapMiniVisual === 1, "SRT snap should mark the bottom timeline segment with a latch visual", report);
assert(report.keyboard.blockReport.snapSpineVisual === 1, "SRT snap should mark the edge spine with a latch visual", report);
assert(report.keyboard.blockReport.afterUnlock.selectedBlock.duration > 1.2, "Pressing the same direction again should unlock the snap point and continue adjusting", report);
assert(report.keyboard.blockReport.selectedCueCount === 1, "SRT preview should mark exactly one selected block", report);
assert(report.keyboard.blockReport.overlapBackCount > 0, "Overlapping SRT blocks should be visually offset behind the current block", report);
assert(report.keyboard.blockReport.afterDown.activeBlock === 1, "ArrowDown should select the next SRT block", report);
assert(report.keyboard.blockReport.editorAfterDown === "B", "ArrowDown should load the next block text into the editor", report);
assert(report.keyboard.blockReport.afterEnter.activeBlock === 2, "Enter should create and select a new SRT block after the current one", report);
assert(report.keyboard.blockReport.editorAfterEnter === "", "New SRT blocks may be empty for pauses or silence", report);
assert(report.keyboard.blockReport.afterClickCue.activeTrack === 1, "Clicking a preview block should switch to that block's role page", report);
assert(report.keyboard.blockReport.afterClickCue.activeBlock === 1, "Clicking a preview block should select the exact block on that role page", report);
assert(report.keyboard.blockReport.editorAfterClickCue === "D", "Clicking a preview block should load that block text into the editor", report);
assert(report.keyboard.blockReport.pageInfoAfterClickCue === "2/2", "Clicking a preview block should update the left tab/page selection", report);
assert(report.keyboard.blockReport.timelineLaneCount >= 2, "Bottom SRT timeline should render separate compact role lanes", report);
assert(report.keyboard.blockReport.timelineSegmentCount >= 4, "Bottom SRT timeline should render visible block segments", report);
assert(report.keyboard.blockReport.timelineSelectedCount === 1, "Bottom SRT timeline should highlight the selected block segment", report);

console.log("Marginalia app check passed.");
