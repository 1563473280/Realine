const childProcess = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");
const zlib = require("zlib");

const root = path.resolve(__dirname, "..");
const htmlPath = path.join(root, "Marginalia.html");
const source = fs.readFileSync(htmlPath, "utf8");

const viewport = { width: 1400, height: 900 };

const scenarios = [
  {
    mode: "md",
    key: "1",
    label: "MD",
    text: "# Pixel visible MD\nTyped markdown ink should stay on the textarea.\nSecond visible line.",
  },
  {
    mode: "txt",
    key: "3",
    label: "TXT",
    text: "Pixel visible TXT\nPlain text ink should stay on the textarea.\nSecond visible line.",
  },
  {
    mode: "json",
    key: "2",
    label: "JSON",
    text: JSON.stringify({
      visible: "Pixel visible JSON",
      note: "The raw textarea text must remain visible.",
      items: ["alpha", "beta", "gamma"],
    }, null, 2),
  },
  {
    mode: "srt",
    key: "4",
    label: "SRT",
    switchFrom: "json",
    text: "Pixel visible SRT after switch\nThe active cue text must stay visible.",
  },
];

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

function fileUrl(file) {
  return `file:///${file.replace(/\\/g, "/")}`;
}

function tempPath(name, ext) {
  const safe = name.replace(/[^a-z0-9_-]+/gi, "-");
  return path.join(os.tmpdir(), `marginalia-${safe}-${process.pid}-${Date.now()}-${Math.random().toString(16).slice(2)}.${ext}`);
}

function injectProbe(html, scenario, text) {
  const clearStorage = "<script>try{localStorage.clear();}catch(e){}</script>";
  const modeKey = JSON.stringify(scenario.key);
  const switchFrom = JSON.stringify(scenario.switchFrom || "");
  const content = JSON.stringify(text);
  const probe = `
<script>
setTimeout(function(){
try{
  var editor = document.getElementById('editor');
  var render = document.getElementById('editorRender');
  var stage = document.getElementById('stage');

  function ctrlKey(name) {
    editor.dispatchEvent(new KeyboardEvent('keydown', {
      key: name,
      ctrlKey: true,
      bubbles: true,
      cancelable: true
    }));
  }

  function alphaOf(color) {
    if (!color || color === 'transparent') return 0;
    var rgba = color.match(/rgba?\\(([^)]+)\\)/);
    if (!rgba) return 1;
    var parts = rgba[1].split(',').map(function(part){ return part.trim(); });
    return parts.length >= 4 ? Number(parts[3]) : 1;
  }

  function styleSnapshot(el) {
    var cs = getComputedStyle(el);
    var fill = cs.getPropertyValue('-webkit-text-fill-color') || cs.color;
    return {
      display: cs.display,
      visibility: cs.visibility,
      opacity: Number(cs.opacity),
      color: cs.color,
      colorAlpha: alphaOf(cs.color),
      textFillColor: fill,
      textFillAlpha: alphaOf(fill),
      caretColor: cs.caretColor,
      caretAlpha: alphaOf(cs.caretColor),
      backgroundColor: cs.backgroundColor,
      pointerEvents: cs.pointerEvents,
      zIndex: cs.zIndex,
      textShadow: cs.textShadow,
      mixBlendMode: cs.mixBlendMode,
      paddingTop: cs.paddingTop,
      paddingRight: cs.paddingRight,
      paddingBottom: cs.paddingBottom,
      paddingLeft: cs.paddingLeft,
      fontSize: cs.fontSize,
      lineHeight: cs.lineHeight
    };
  }

  function rectSnapshot(el) {
    var rect = el.getBoundingClientRect();
    return {
      left: rect.left,
      top: rect.top,
      right: rect.right,
      bottom: rect.bottom,
      width: rect.width,
      height: rect.height
    };
  }

  function writeEditor(value) {
    editor.placeholder = '';
    editor.focus();
    editor.value = '';
    editor.selectionStart = 0;
    editor.selectionEnd = 0;
    try {
      if (value) document.execCommand('insertText', false, value);
    } catch (e) {}
    if (editor.value !== value) {
      editor.value = value;
      editor.selectionStart = value.length;
      editor.selectionEnd = value.length;
    }
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    editor.focus();
  }

  window.confirm = function(){ return true; };
  window.prompt = function(){ return 'Narrator'; };
  if (window.MarginaliaTest && window.MarginaliaTest.setView) window.MarginaliaTest.setView('split');

  editor.focus();
  var prior = ${switchFrom};
  if (prior === 'json') ctrlKey('2');
  if (prior === 'txt') ctrlKey('3');
  if (prior === 'md') ctrlKey('1');
  if (prior === 'srt') ctrlKey('4');
  if (prior) writeEditor('{"before":"mode switch"}');

  ctrlKey(${modeKey});
  writeEditor(${content});

  requestAnimationFrame(function(){
    requestAnimationFrame(function(){
      var editorRect = rectSnapshot(editor);
      var editorStyle = styleSnapshot(editor);
      var renderRect = render ? rectSnapshot(render) : null;
      var renderStyle = render ? styleSnapshot(render) : null;
      var x = Math.min(editorRect.right - 8, editorRect.left + parseFloat(editorStyle.paddingLeft || 0) + 24);
      var y = Math.min(editorRect.bottom - 8, editorRect.top + parseFloat(editorStyle.paddingTop || 0) + 24);
      var hit = document.elementFromPoint(x, y);
      var report = {
        mode: ${JSON.stringify(scenario.mode)},
        expectedLabel: ${JSON.stringify(scenario.label)},
        modeLabel: (document.getElementById('modeBadge') || {}).textContent || '',
        bodyClasses: document.body.className,
        isWriting: document.body.classList.contains('is-writing'),
        activeElementId: document.activeElement ? document.activeElement.id : '',
        editorValueLength: editor.value.length,
        editorValuePrefix: editor.value.slice(0, 32),
        stageRect: stage ? rectSnapshot(stage) : null,
        editorRect: editorRect,
        editorStyle: editorStyle,
        renderRect: renderRect,
        renderStyle: renderStyle,
        hit: {
          x: x,
          y: y,
          id: hit ? hit.id : '',
          className: hit ? String(hit.className || '') : '',
          isEditor: hit === editor,
          isRenderLayer: !!(hit && hit.closest && hit.closest('#editorRender'))
        }
      };
      var out = document.createElement('pre');
      out.id = 'editor-pixel-report';
      out.textContent = JSON.stringify(report);
      document.body.appendChild(out);
    });
  });
}catch(err){
  var out = document.createElement('pre');
  out.id = 'editor-pixel-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 650);
</script>`;

  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadlessDom(scenario, text) {
  const htmlFile = tempPath(`${scenario.mode}-dom`, "html");
  fs.writeFileSync(htmlFile, injectProbe(source, scenario, text), "utf8");
  try {
    return childProcess.execFileSync(browserPath(), [
      "--headless",
      "--disable-gpu",
      "--force-device-scale-factor=1",
      "--virtual-time-budget=4500",
      `--window-size=${viewport.width},${viewport.height}`,
      "--dump-dom",
      fileUrl(htmlFile),
    ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  } finally {
    fs.rmSync(htmlFile, { force: true });
  }
}

function captureScreenshot(scenario, text, suffix) {
  const htmlFile = tempPath(`${scenario.mode}-${suffix}`, "html");
  const screenshotFile = tempPath(`${scenario.mode}-${suffix}`, "png");
  fs.writeFileSync(htmlFile, injectProbe(source, scenario, text), "utf8");
  try {
    childProcess.execFileSync(browserPath(), [
      "--headless",
      "--disable-gpu",
      "--force-device-scale-factor=1",
      "--virtual-time-budget=4500",
      `--window-size=${viewport.width},${viewport.height}`,
      `--screenshot=${screenshotFile.replace(/\\/g, "/")}`,
      fileUrl(htmlFile),
    ], { stdio: ["ignore", "ignore", "ignore"] });
    return fs.readFileSync(screenshotFile);
  } finally {
    fs.rmSync(htmlFile, { force: true });
    fs.rmSync(screenshotFile, { force: true });
  }
}

function parseReport(dom) {
  const match = dom.match(/<pre id="editor-pixel-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit editor-pixel-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Editor pixel nonblank check failed:", message);
    if (report) console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

function readUInt32(buffer, offset) {
  return buffer.readUInt32BE(offset);
}

function decodePng(buffer) {
  const signature = "89504e470d0a1a0a";
  assert(buffer.slice(0, 8).toString("hex") === signature, "screenshot should be a PNG");
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  let interlace = 0;
  const idat = [];

  while (offset < buffer.length) {
    const length = readUInt32(buffer, offset);
    const type = buffer.slice(offset + 4, offset + 8).toString("ascii");
    const data = buffer.slice(offset + 8, offset + 8 + length);
    offset += 12 + length;

    if (type === "IHDR") {
      width = readUInt32(data, 0);
      height = readUInt32(data, 4);
      bitDepth = data[8];
      colorType = data[9];
      interlace = data[12];
    } else if (type === "IDAT") {
      idat.push(data);
    } else if (type === "IEND") {
      break;
    }
  }

  assert(bitDepth === 8, `unsupported PNG bit depth ${bitDepth}`);
  assert(interlace === 0, "interlaced PNG screenshots are not supported");
  assert(colorType === 2 || colorType === 6, `unsupported PNG color type ${colorType}`);

  const channels = colorType === 6 ? 4 : 3;
  const stride = width * channels;
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const rgba = Buffer.alloc(width * height * 4);
  let input = 0;
  let output = 0;
  let previous = Buffer.alloc(stride);

  for (let y = 0; y < height; y++) {
    const filter = raw[input++];
    const row = Buffer.alloc(stride);
    for (let x = 0; x < stride; x++) {
      const value = raw[input++];
      const left = x >= channels ? row[x - channels] : 0;
      const up = previous[x] || 0;
      const upLeft = x >= channels ? previous[x - channels] : 0;
      let predictor = 0;
      if (filter === 1) predictor = left;
      else if (filter === 2) predictor = up;
      else if (filter === 3) predictor = Math.floor((left + up) / 2);
      else if (filter === 4) predictor = paeth(left, up, upLeft);
      else assert(filter === 0, `unsupported PNG row filter ${filter}`);
      row[x] = (value + predictor) & 255;
    }

    for (let x = 0; x < width; x++) {
      const sourceIndex = x * channels;
      rgba[output++] = row[sourceIndex];
      rgba[output++] = row[sourceIndex + 1];
      rgba[output++] = row[sourceIndex + 2];
      rgba[output++] = colorType === 6 ? row[sourceIndex + 3] : 255;
    }
    previous = row;
  }

  return { width, height, data: rgba };
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function numericCss(value) {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : 0;
}

function textCrop(report) {
  const rect = report.editorRect;
  const style = report.editorStyle;
  const left = Math.round(rect.left + numericCss(style.paddingLeft));
  const top = Math.round(rect.top + numericCss(style.paddingTop));
  const right = Math.round(rect.right - numericCss(style.paddingRight));
  const bottom = Math.round(rect.bottom - numericCss(style.paddingBottom));
  return {
    left: Math.max(0, left),
    top: Math.max(0, top),
    width: Math.max(1, Math.min(620, right - left)),
    height: Math.max(1, Math.min(report.mode === "srt" ? 210 : 190, bottom - top)),
  };
}

function luminance(r, g, b) {
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}

function cropStats(typed, blank, crop) {
  const x0 = Math.max(0, Math.min(typed.width - 1, Math.floor(crop.left)));
  const y0 = Math.max(0, Math.min(typed.height - 1, Math.floor(crop.top)));
  const x1 = Math.max(x0 + 1, Math.min(typed.width, Math.ceil(crop.left + crop.width)));
  const y1 = Math.max(y0 + 1, Math.min(typed.height, Math.ceil(crop.top + crop.height)));
  let inkPixels = 0;
  let blankInkPixels = 0;
  let changedPixels = 0;

  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const index = (y * typed.width + x) * 4;
      const br = blank.data[index];
      const bg = blank.data[index + 1];
      const bb = blank.data[index + 2];
      const ba = blank.data[index + 3];
      const tr = typed.data[index];
      const tg = typed.data[index + 1];
      const tb = typed.data[index + 2];
      const ta = typed.data[index + 3];
      if (ta > 160 && luminance(tr, tg, tb) < 175) inkPixels++;
      if (ba > 160 && luminance(br, bg, bb) < 175) blankInkPixels++;
      const diff = Math.abs(tr - br) + Math.abs(tg - bg) + Math.abs(tb - bb) + Math.abs(ta - ba);
      if (diff > 44) changedPixels++;
    }
  }

  return {
    crop: { left: x0, top: y0, width: x1 - x0, height: y1 - y0 },
    inkPixels,
    blankInkPixels,
    inkDelta: inkPixels - blankInkPixels,
    changedPixels,
  };
}

function zIndexValue(value) {
  if (value === "auto") return 0;
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function assertEditorVisible(report) {
  assert(!report.probeError, "probe should run without throwing", report);
  assert(report.modeLabel.trim() === report.expectedLabel, `${report.mode} should switch to ${report.expectedLabel}`, report);
  assert(report.editorValueLength > 0, `${report.mode} editor should contain typed text`, report);
  assert(report.activeElementId === "editor", `${report.mode} editor should keep focus during active editing`, report);
  assert(report.isWriting, `${report.mode} input should enter the active writing state`, report);
  assert(report.editorRect.width > 300 && report.editorRect.height > 240, `${report.mode} editor should have a usable visible rect`, report);
  assert(report.editorStyle.display !== "none", `${report.mode} textarea should not be display:none`, report);
  assert(report.editorStyle.visibility !== "hidden", `${report.mode} textarea should not be hidden`, report);
  assert(report.editorStyle.opacity > 0.9, `${report.mode} textarea should not be transparent by opacity`, report);
  assert(report.editorStyle.colorAlpha > 0.9, `${report.mode} textarea text color should stay visible`, report);
  assert(report.editorStyle.textFillAlpha > 0.9, `${report.mode} textarea text fill should stay visible`, report);
  assert(report.editorStyle.caretAlpha > 0.9, `${report.mode} caret color should stay visible`, report);
  assert(report.editorStyle.textShadow === "none", `${report.mode} textarea should not rely on a text-shadow visibility hack`, report);
  assert(report.hit.isEditor, `${report.mode} typed text point should hit the textarea, not an overlay`, report);
  assert(!report.hit.isRenderLayer, `${report.mode} render overlay should not sit above the active textarea`, report);

  if (report.renderStyle && report.renderStyle.display !== "none" && report.renderStyle.visibility !== "hidden" && report.renderStyle.opacity > 0) {
    assert(report.renderStyle.pointerEvents === "none", `${report.mode} render overlay should not capture editing pointer events`, report);
    assert(
      zIndexValue(report.renderStyle.zIndex) < zIndexValue(report.editorStyle.zIndex),
      `${report.mode} render overlay should stay below the textarea while editing`,
      report
    );
  }
}

for (const scenario of scenarios) {
  const report = parseReport(runHeadlessDom(scenario, scenario.text));
  assertEditorVisible(report);

  const blank = decodePng(captureScreenshot(scenario, "", "blank"));
  const typed = decodePng(captureScreenshot(scenario, scenario.text, "typed"));
  assert(blank.width === typed.width && blank.height === typed.height, `${scenario.mode} screenshots should have matching dimensions`, report);

  const stats = cropStats(typed, blank, textCrop(report));
  const diagnostic = Object.assign({}, report, { pixelStats: stats });
  assert(stats.crop.width > 120 && stats.crop.height > 80, `${scenario.mode} editor text crop should be large enough for pixel checks`, diagnostic);
  assert(stats.changedPixels > 140, `${scenario.mode} typed editor crop should differ from an empty editor crop`, diagnostic);
  assert(stats.inkDelta > 90, `${scenario.mode} typed editor crop should gain visible ink pixels`, diagnostic);
}

console.log("Editor pixel nonblank check passed.");
