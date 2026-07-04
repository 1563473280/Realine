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
  if(!api.setAudioHalo || !api.setAudioLevel || !api.audioDebug)throw new Error('Required audio hooks are missing.');
  function sampleAlpha(canvas, x, y, width, height){
    var ctx = canvas.getContext('2d');
    x = Math.max(0, Math.floor(x));
    y = Math.max(0, Math.floor(y));
    width = Math.max(1, Math.min(Math.floor(width), canvas.width - x));
    height = Math.max(1, Math.min(Math.floor(height), canvas.height - y));
    var data = ctx.getImageData(x, y, width, height).data;
    var sum = 0, count = 0;
    for(var i = 3; i < data.length; i += 4){ sum += data[i]; count++; }
    return sum / Math.max(1, count);
  }
  api.setAudioHalo(true, true);
  api.setAudioLevel(.86);
  var canvas = document.getElementById('audioHalo');
  var debugActive = api.audioDebug();
  var bottomAlpha = sampleAlpha(canvas, 0, canvas.height - Math.max(90, canvas.height * .18), canvas.width, Math.max(80, canvas.height * .16));
  var centerAlpha = sampleAlpha(canvas, canvas.width * .42, canvas.height * .38, canvas.width * .16, canvas.height * .18);
  api.setAudioLevel(0);
  var debugDecay = api.audioDebug();
  var decayBottomAlpha = sampleAlpha(canvas, 0, canvas.height - Math.max(90, canvas.height * .18), canvas.width, Math.max(80, canvas.height * .16));
  var report = {
    active: debugActive,
    decay: debugDecay,
    pixels: {
      bottomAlpha: bottomAlpha,
      centerAlpha: centerAlpha,
      decayBottomAlpha: decayBottomAlpha
    }
  };
  var out = document.createElement('pre');
  out.id = 'audio-bottom-pixel-report';
  out.textContent = JSON.stringify(report);
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'audio-bottom-pixel-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-audio-bottom-${Date.now()}.html`);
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
  const match = dom.match(/<pre id="audio-bottom-pixel-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit audio-bottom-pixel-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Audio bottom pixel visualizer check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(report.active.layout === "bottom-pixel-bars", "audio visualizer should report the bottom pixel-bar layout", report);
assert(report.active.layers && report.active.layers.decay && report.active.layers.decay.mode === "pixel", "audio visualizer should report pixel decay", report);
assert(report.pixels.bottomAlpha > report.pixels.centerAlpha * 2.5, "audio energy should be concentrated near the bottom, not the center", report);
assert(report.decay.layers.decay.visiblePixels > 0, "pixel decay should leave visible blocks briefly after audio drops", report);
assert(report.pixels.decayBottomAlpha > 0, "bottom band should retain a visible pixel tail while dissipating", report);

console.log("Audio bottom pixel visualizer check passed.");
