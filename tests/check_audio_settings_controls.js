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
  var menuBtn = document.getElementById('menuBtn');
  if(!api.audioDebug || !api.setAudioHalo || !api.setAudioLevel || !menuBtn)throw new Error('Required audio/menu hooks are missing.');
  menuBtn.click();
  var amp = document.getElementById('audioAmplitude');
  var speed = document.getElementById('audioSpeed');
  var color = document.getElementById('audioColor');
  var swatch = document.getElementById('audioColorSwatch');
  if(!amp || !speed || !color || !swatch)throw new Error('Audio settings controls are missing.');

  api.setAudioHalo(true, true);
  amp.value = '1.8';
  amp.dispatchEvent(new Event('input', { bubbles: true }));
  speed.value = '1.6';
  speed.dispatchEvent(new Event('input', { bubbles: true }));
  color.value = '#FF3366';
  color.dispatchEvent(new Event('input', { bubbles: true }));
  api.setAudioLevel(.72);

  var debug = api.audioDebug();
  var report = {
    settings: debug.settings,
    storage: {
      amplitude: localStorage.getItem('mm.audioAmplitude'),
      speed: localStorage.getItem('mm.audioSpeed'),
      color: localStorage.getItem('mm.audioColor')
    },
    controlValues: {
      amplitude: amp.value,
      speed: speed.value,
      color: color.value,
      swatch: getComputedStyle(swatch).backgroundColor
    }
  };
  var out = document.createElement('pre');
  out.id = 'audio-settings-report';
  out.textContent = JSON.stringify(report);
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'audio-settings-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-audio-settings-${Date.now()}.html`);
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
  const match = dom.match(/<pre id="audio-settings-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit audio-settings-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Audio settings controls check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(report.settings, "audio debug should expose persisted settings", report);
assert(Math.abs(report.settings.amplitude - 1.8) < .01, "amplitude slider should update audio settings immediately", report);
assert(Math.abs(report.settings.speed - 1.6) < .01, "speed slider should update audio settings immediately", report);
assert(report.settings.color.toLowerCase() === "#ff3366", "color picker should update audio halo color immediately", report);
assert(report.storage.amplitude === "1.8", "amplitude should persist to localStorage", report);
assert(report.storage.speed === "1.6", "speed should persist to localStorage", report);
assert(report.storage.color.toLowerCase() === "#ff3366", "color should persist to localStorage", report);

console.log("Audio settings controls check passed.");
