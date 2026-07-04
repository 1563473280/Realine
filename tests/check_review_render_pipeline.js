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
  var api = window.MarginaliaTest || {};
  var editor = document.getElementById('editor');
  var preview = document.getElementById('preview');
  if(!api.render || !api.setSrtTracks || !api.setView)throw new Error('Required render-pipeline hooks are missing.');
  function key(name, extra){
    editor.dispatchEvent(new KeyboardEvent('keydown', Object.assign({ key: name, ctrlKey: true, bubbles: true, cancelable: true }, extra || {})));
  }
  function plainKey(name){
    editor.dispatchEvent(new KeyboardEvent('keyup', { key: name, bubbles: true, cancelable: true }));
  }

  key('2');
  editor.value = JSON.stringify({
    profile: { name: 'Ada', role: 'writer' },
    meta: { status: 'draft' }
  }, null, 2);
  editor.setSelectionRange(editor.value.indexOf('Ada') + 1, editor.value.indexOf('Ada') + 1);
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  api.render();
  var jsonTreeBefore = preview.querySelector('.json-tree');
  var nameFocusedBefore = !!preview.querySelector('.json-key.focused[data-json-key="profile/name"]');
  editor.setSelectionRange(editor.value.indexOf('draft') + 1, editor.value.indexOf('draft') + 1);
  plainKey('ArrowRight');
  var jsonTreeAfter = preview.querySelector('.json-tree');
  var statusFocusedAfter = !!preview.querySelector('.json-key.focused[data-json-key="meta/status"]');

  key('4');
  api.setSrtTracks([
    { roleName: '角色1', blocks: [{ id: 'a', text: 'old text', start: 0, duration: 2 }] }
  ], 0, 0);
  api.render();
  var boardBefore = preview.querySelector('.srt-board');
  var cueBefore = preview.querySelector('.srt-cue[data-track="0"][data-block="0"] .cue-text');
  var cueBeforeText = cueBefore ? cueBefore.textContent : '';
  editor.value = 'new local text';
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  var boardImmediately = preview.querySelector('.srt-board');
  var cueImmediately = preview.querySelector('.srt-cue[data-track="0"][data-block="0"] .cue-text');

  var report = {
    json: {
      treeStable: jsonTreeBefore === jsonTreeAfter,
      nameFocusedBefore: nameFocusedBefore,
      statusFocusedAfter: statusFocusedAfter
    },
    srt: {
      boardStable: boardBefore === boardImmediately,
      cueBefore: cueBeforeText,
      cueImmediately: cueImmediately ? cueImmediately.textContent : ''
    }
  };
  var out = document.createElement('pre');
  out.id = 'review-render-pipeline-report';
  out.textContent = JSON.stringify(report);
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'review-render-pipeline-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-review-render-${Date.now()}.html`);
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
  const match = dom.match(/<pre id="review-render-pipeline-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit review-render-pipeline-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Review render pipeline check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(report.json.nameFocusedBefore, "JSON initial caret should focus the corresponding key", report);
assert(report.json.treeStable, "JSON caret movement should patch focus classes without rebuilding the tree", report);
assert(report.json.statusFocusedAfter, "JSON caret movement should update the focused key class", report);
assert(report.srt.boardStable, "SRT text input should update current cue text without rebuilding the board", report);
assert(report.srt.cueBefore.includes("old text"), "SRT fixture should render the old cue text first", report);
assert(report.srt.cueImmediately.includes("new local text"), "SRT input should patch the visible cue text immediately", report);

console.log("Review render pipeline check passed.");
