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
  const instrumentation = `
<script>
(function(){
  try{
    var descriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    if(!descriptor || !descriptor.set || !descriptor.get)return;
    var counts = window.__perfInnerHtmlCounts = { byId: {} };
    Object.defineProperty(Element.prototype, 'innerHTML', {
      configurable: true,
      enumerable: descriptor.enumerable,
      get: function(){ return descriptor.get.call(this); },
      set: function(value){
        var id = this && this.id ? this.id : '';
        if(id)counts.byId[id] = (counts.byId[id] || 0) + 1;
        return descriptor.set.call(this, value);
      }
    });
  }catch(e){ window.__perfPatchError = String(e && e.stack || e); }
})();
</script>`;
  const probe = `
<script>
setTimeout(function(){
try{
  var api = window.MarginaliaTest || {};
  var editor = document.getElementById('editor');
  if(!api.render || !api.updateScrollMaps || !api.setAudioHalo || !api.setAudioLevel || !api.audioDebug)throw new Error('Required perf/audio hooks are missing.');
  var freeze = document.createElement('style');
  freeze.textContent = '.audio-halo-canvas{transition:none!important}';
  document.head.appendChild(freeze);
  api.setView && api.setView('split');
  editor.value = Array.from({length: 80}, function(_, i){ return '## Section ' + i + '\\n\\nBody ' + i; }).join('\\n\\n');
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  api.render();
  api.updateScrollMaps(true);
  var counts = window.__perfInnerHtmlCounts || { byId: {} };
  var before = {
    editor: counts.byId.editorMinimap || 0,
    preview: counts.byId.previewMinimap || 0
  };
  api.render();
  api.render();
  api.render();
  requestAnimationFrame(function(){
    requestAnimationFrame(function(){
      api.updateScrollMaps(false);
      var after = {
        editor: counts.byId.editorMinimap || 0,
        preview: counts.byId.previewMinimap || 0
      };
      function sampleBrightness(canvas, x, y, radius){
        var ctx = canvas.getContext('2d');
        var left = Math.max(0, Math.floor(x - radius));
        var top = Math.max(0, Math.floor(y - radius));
        var size = Math.max(1, Math.floor(radius * 2));
        if(left + size > canvas.width)size = canvas.width - left;
        if(top + size > canvas.height)size = Math.min(size, canvas.height - top);
        size = Math.max(1, size);
        var data = ctx.getImageData(left, top, size, size).data;
        var total = 0;
        for(var i = 0; i < data.length; i += 4){
          total += (data[i] * .2126 + data[i + 1] * .7152 + data[i + 2] * .0722) * (data[i + 3] / 255);
        }
        return total / Math.max(1, data.length / 4);
      }
      api.setAudioHalo(true, true);
      api.setAudioLevel(.08);
      api.setAudioLevel(.78);
      api.setAudioLevel(.22);
      try{
        api.setAudioLevel(.72);
        var debug = api.audioDebug();
        var canvas = document.getElementById('audioHalo');
        var canvasStyle = getComputedStyle(canvas);
        var bottomBrightness = sampleBrightness(canvas, canvas.width * .5, canvas.height - Math.max(70, canvas.height * .12), canvas.width * .38);
        var centerBrightness = sampleBrightness(canvas, canvas.width * .5, canvas.height * .48, canvas.width * .12);
        var report = {
          patchError: window.__perfPatchError || null,
          minimap: {
            before: before,
            after: after,
            deltaEditor: after.editor - before.editor,
            deltaPreview: after.preview - before.preview
          },
          audio: debug,
          audioDepth: {
            bottomBrightness: bottomBrightness,
            centerBrightness: centerBrightness,
            canvasOpacity: Number(canvasStyle.opacity || 0),
            blendMode: canvasStyle.mixBlendMode || ''
          }
        };
        var out = document.createElement('pre');
        out.id = 'review-perf-audio-report';
        out.textContent = JSON.stringify(report);
        document.body.appendChild(out);
      }catch(innerErr){
        var out = document.createElement('pre');
        out.id = 'review-perf-audio-report';
        out.textContent = JSON.stringify({ probeError: String(innerErr && innerErr.stack || innerErr) });
        document.body.appendChild(out);
      }
    });
  });
}catch(err){
  var out = document.createElement('pre');
  out.id = 'review-perf-audio-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html
    .replace("<body>", `<body>${clearStorage}${instrumentation}`)
    .replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-review-perf-audio-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(browserPath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=10000",
    "--window-size=1400,900",
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="review-perf-audio-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit review-perf-audio-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Review perf/audio check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(!report.patchError, "innerHTML instrumentation should install", report);
assert(report.minimap.deltaEditor === 0, "same-content renders should not rebuild the editor minimap", report);
assert(report.minimap.deltaPreview === 0, "same-content renders should not rebuild the preview minimap", report);
assert(report.audio && report.audio.layers && report.audio.layers.base && report.audio.layers.flow && report.audio.layers.spark, "audio debug should expose base/flow/spark layers", report);
assert(report.audio.layers.flow.visibleSegments > 0, "flow layer should respond to audio level", report);
assert(report.audio.layers.spark.palette === "halo-cyan", "event spark should use Halo Cyan, not Bianchi Blue", report);
assert(report.audio.layout === "bottom-pixel-bars", "audio visualizer should use the bottom pixel-bar layout", report);
assert(report.audio.layers.decay && report.audio.layers.decay.mode === "pixel", "audio visualizer should expose pixel decay state", report);
assert(report.audioDepth.canvasOpacity >= .55, "audio canvas final CSS opacity should remain visibly present", report);
assert(report.audioDepth.blendMode === "normal", "light theme audio canvas should not use multiply, which buries Halo Cyan", report);
assert(report.audioDepth.bottomBrightness > report.audioDepth.centerBrightness * 2, "audio response should be concentrated at the bottom, not the center", report);

console.log("Review perf/audio check passed.");
