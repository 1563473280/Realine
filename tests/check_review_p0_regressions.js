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
  const clearStorage = `<script>
try{localStorage.clear();}catch(e){}
window.__reviewBridge = { loadStateCalled: false, saveStateCalls: [], secretWrites: [] };
window.pywebview = {
  api: {
    load_state: function(){
      window.__reviewBridge.loadStateCalled = true;
      return {
        ok: true,
        state: {
          md: { pages: [{ id: "persisted-md", title: "Persisted MD", value: "# Persisted MD\\n\\nfrom durable bridge" }], active: 0 },
          json: { pages: [{ id: "persisted-json", title: "Persisted JSON", value: "{\\"from\\":\\"bridge\\"}" }], active: 0 },
          txt: { pages: [{ id: "persisted-txt", title: "Persisted TXT", value: "from bridge" }], active: 0 },
          srt: { pages: [], active: 0 },
          recovery: {}
        }
      };
    },
    save_state: function(payload){
      window.__reviewBridge.saveStateCalls.push(payload);
      return { ok: true };
    },
    has_secret: function(){ return { ok: true, configured: false }; },
    save_secret: function(payload){ window.__reviewBridge.secretWrites.push(payload); return { ok: true }; },
    load_secret: function(){ return { ok: true, value: "" }; }
  }
};
</script>`;
  const instrumentation = `
<script>
(function(){
  try{
    var descriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    if(!descriptor || !descriptor.set || !descriptor.get)return;
    var counts = window.__reviewInnerHtmlCounts = { total: 0, byId: {} };
    Object.defineProperty(Element.prototype, 'innerHTML', {
      configurable: true,
      enumerable: descriptor.enumerable,
      get: function(){ return descriptor.get.call(this); },
      set: function(value){
        counts.total++;
        var id = this && this.id ? this.id : '';
        if(id)counts.byId[id] = (counts.byId[id] || 0) + 1;
        return descriptor.set.call(this, value);
      }
    });
  }catch(e){
    window.__reviewInnerHtmlPatchError = String(e && e.stack || e);
  }
})();
</script>`;
  const probe = `
<script>
setTimeout(function(){
try{
  var api = window.MarginaliaTest || {};
  var editor = document.getElementById('editor');
  var preview = document.getElementById('preview');
  var editorRender = document.getElementById('editorRender');
  if(!api.render || !editor || !preview || !editorRender)throw new Error('Required Markdown render hooks are missing.');
  var loadedFromBridge = editor.value.indexOf('Persisted MD') >= 0;

  function absHref(value){
    return String(value || '').trim().toLowerCase();
  }
  function attrInfo(root){
    var links = Array.prototype.slice.call(root.querySelectorAll('a')).map(function(a){
      return {
        text: a.textContent || '',
        raw: a.getAttribute('href') || '',
        resolved: a.href || '',
        protocol: a.protocol || ''
      };
    });
    var images = Array.prototype.slice.call(root.querySelectorAll('img')).map(function(img){
      return {
        alt: img.getAttribute('alt') || '',
        raw: img.getAttribute('src') || '',
        resolved: img.src || '',
        protocol: img.src ? absHref(img.src).split(':')[0] + ':' : ''
      };
    });
    return { links: links, images: images };
  }
  function allowedUrl(value){
    var raw = absHref(value);
    return raw === '' || raw.indexOf('http://') === 0 || raw.indexOf('https://') === 0 ||
      raw.indexOf('mailto:') === 0 || raw.indexOf('#') === 0;
  }
  function unsafeAttrs(info){
    return info.links.filter(function(a){ return !allowedUrl(a.raw); })
      .concat(info.images.filter(function(img){ return !allowedUrl(img.raw); }));
  }

  if(api.setView)api.setView('split');
  if(api.setSplitPair)api.setSplitPair('write-read');
  editor.value = [
    '# Review sanitizer',
    '',
    '[good https](https://example.com/a)',
    '[good mail](mailto:test@example.com)',
    '[good hash](#local)',
    '[bad js](javascript:alert)',
    '[bad mixed case](JaVaScRiPt:alert)',
    '![good image](https://example.com/ok.png)',
    '![bad data](data:image/gif;base64,R0lGODlhAQABAAAAACw=)'
  ].join('\\n');
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  api.render();
  var sanitizer = {
    preview: attrInfo(preview),
    editorRender: attrInfo(editorRender)
  };
  sanitizer.previewUnsafe = unsafeAttrs(sanitizer.preview);
  sanitizer.editorRenderUnsafe = unsafeAttrs(sanitizer.editorRender);

  var counts = window.__reviewInnerHtmlCounts || { total: 0, byId: {} };
  var before = {
    total: counts.total || 0,
    preview: (counts.byId && counts.byId.preview) || 0,
    editorRender: (counts.byId && counts.byId.editorRender) || 0
  };
  var inputCount = 9;
  editor.value = '';
  for(var i = 0; i < inputCount; i++){
    editor.value += '## Coalesced ' + i + '\\n';
    editor.dispatchEvent(new Event('input', { bubbles: true }));
  }

  requestAnimationFrame(function(){
    requestAnimationFrame(function(){
      var after = {
        total: counts.total || 0,
        preview: (counts.byId && counts.byId.preview) || 0,
        editorRender: (counts.byId && counts.byId.editorRender) || 0
      };
      api.setAudioHalo && api.setAudioHalo(true, true);
      api.setAudioLevel && api.setAudioLevel(.92);
      var audioDebug = api.audioDebug ? api.audioDebug() : null;
      var audioHasLayerData = !!(audioDebug && (
        (Array.isArray(audioDebug.segments) && audioDebug.segments.length > 0) ||
        (Array.isArray(audioDebug.layers) && audioDebug.layers.length > 0) ||
        (audioDebug.layered && typeof audioDebug.layered === 'object')
      ));
      var report = {
        probeError: null,
        innerHtmlPatchError: window.__reviewInnerHtmlPatchError || null,
        bridge: {
          loadStateCalled: !!(window.__reviewBridge && window.__reviewBridge.loadStateCalled),
          saveStateCalls: (window.__reviewBridge && window.__reviewBridge.saveStateCalls.length) || 0,
          loadedFromBridge: loadedFromBridge
        },
        sanitizer: sanitizer,
        coalescing: {
          inputCount: inputCount,
          before: before,
          after: after,
          deltaTotal: after.total - before.total,
          deltaPreview: after.preview - before.preview,
          deltaEditorRender: after.editorRender - before.editorRender,
          previewHeadingCount: preview.querySelectorAll('h2').length,
          editorRenderHeadingCount: editorRender.querySelectorAll('h2').length
        },
        audio: {
          debug: audioDebug,
          hasLayerData: audioHasLayerData
        }
      };
      var out = document.createElement('pre');
      out.id = 'review-p0-regression-report';
      out.textContent = JSON.stringify(report);
      document.body.appendChild(out);
    });
  });
}catch(err){
  var out = document.createElement('pre');
  out.id = 'review-p0-regression-report';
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
  const file = path.join(os.tmpdir(), `rline-review-p0-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(browserPath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=6000",
    "--window-size=1400,900",
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="review-p0-regression-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit review-p0-regression-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Review P0 regression check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(!report.innerHtmlPatchError, "innerHTML instrumentation should install before app render", report);
assert(report.bridge.loadStateCalled && report.bridge.loadedFromBridge, "app should load initial page state through pywebview durable bridge when available", report);
assert(report.bridge.saveStateCalls > 0, "app should save page state through pywebview durable bridge when available", report);

assert(report.sanitizer.preview.links.length >= 3, "preview should render allowed Markdown links", report);
assert(report.sanitizer.preview.images.length >= 1, "preview should render allowed Markdown images", report);
assert(report.sanitizer.previewUnsafe.length === 0, "preview Markdown render must remove javascript:/data: href and src attributes", report);
assert(report.sanitizer.editorRenderUnsafe.length === 0, "editor render cache must remove javascript:/data: href and src attributes", report);

assert(report.coalescing.previewHeadingCount === report.coalescing.inputCount, "coalesced render should still render the latest Markdown content", report);
assert(report.coalescing.editorRenderHeadingCount === report.coalescing.inputCount, "coalesced editor surface should still render the latest Markdown content", report);
assert(report.coalescing.deltaPreview < report.coalescing.inputCount, "preview innerHTML rebuilds should be rAF-coalesced below the input event count", report);
assert(report.coalescing.deltaEditorRender < report.coalescing.inputCount, "editorRender innerHTML rebuilds should be rAF-coalesced below the input event count", report);

assert(report.audio.debug && report.audio.debug.enabled === true && report.audio.debug.level > .5, "audio debug should expose enabled state and active level", report);
assert(report.audio.hasLayerData, "audio debug should expose layered/segment data so tests can detect non-Bianchi peak-only rendering", report);

console.log("Review P0 regression check passed.");
