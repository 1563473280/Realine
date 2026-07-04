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
  var topbar = document.querySelector('.topbar');
  var themeBtn = document.getElementById('themeBtn');
  var themeIcon = document.getElementById('themeIcon');
  if(!api.setView || !editor || !preview || !topbar || !themeBtn || !themeIcon)throw new Error('Required theme/audio hooks are missing.');
  var freeze = document.createElement('style');
  freeze.textContent = '*,*::before,*::after{transition:none!important;animation:none!important}';
  document.head.appendChild(freeze);

  function rgbParts(value){
    if(!window.__themeAudioCanvas){
      window.__themeAudioCanvas = document.createElement('canvas');
      window.__themeAudioCanvas.width = 1;
      window.__themeAudioCanvas.height = 1;
    }
    try{
      var c = window.__themeAudioCanvas;
      var ctx = c.getContext('2d');
      ctx.clearRect(0,0,1,1);
      ctx.fillStyle = value;
      ctx.fillRect(0,0,1,1);
      var data = ctx.getImageData(0,0,1,1).data;
      if(data[3] > 0)return [data[0], data[1], data[2]];
    }catch(e){}
    var m = String(value || '').match(/rgba?\\(([-\\d.]+),\\s*([-\\d.]+),\\s*([-\\d.]+)/);
    if(!m)return [0,0,0];
    return [Number(m[1]), Number(m[2]), Number(m[3])];
  }
  function luminance(value){
    var p = rgbParts(value);
    return p[0] * .2126 + p[1] * .7152 + p[2] * .0722;
  }
  function bg(el){ return getComputedStyle(el).backgroundColor; }
  function color(el){ return getComputedStyle(el).color; }
  function hasSun(){ return !!themeIcon.querySelector('circle'); }
  function hasMoon(){
    var path = themeIcon.querySelector('path');
    return !!(path && String(path.getAttribute('d') || '').indexOf('M21 12.8') === 0);
  }
  function renderSample(){
    var tick = String.fromCharCode(96);
    editor.value = [
      '# Title',
      '',
      'Body text should keep contrast in both themes.',
      '',
      '## Section',
      '',
      '> quiet quote',
      '',
      tick + 'inline' + tick,
      '',
      tick + tick + tick,
      'code block',
      tick + tick + tick
    ].join('\\n');
    editor.dispatchEvent(new Event('input', { bubbles: true }));
    api.render && api.render();
    void document.body.offsetHeight;
  }
  function sampleSplit(theme){
    document.documentElement.setAttribute('data-theme', theme);
    document.body.classList.remove('theme-shifting');
    api.forceWritingIdle && api.forceWritingIdle();
    api.setSplitPair ? api.setSplitPair('write-read') : api.setView('split');
    renderSample();
    var editorPane = document.querySelector('.editor-pane');
    var previewPane = document.querySelector('.preview-pane');
    return {
      theme: theme,
      bodyClasses: document.body.className,
      editorBg: bg(editorPane),
      previewBg: bg(previewPane),
      topbarBg: bg(topbar),
      editorLuma: luminance(bg(editorPane)),
      previewLuma: luminance(bg(previewPane)),
      topbarLuma: luminance(bg(topbar))
    };
  }
  function sampleRead(theme){
    document.documentElement.setAttribute('data-theme', theme);
    document.body.classList.remove('theme-shifting');
    api.forceWritingIdle && api.forceWritingIdle();
    api.setView('read');
    renderSample();
    var h1 = preview.querySelector('h1');
    var p = preview.querySelector('p');
    var pre = preview.querySelector('pre');
    return {
      theme: theme,
      bodyClasses: document.body.className,
      bodyBg: bg(document.body),
      previewBg: bg(document.querySelector('.preview-pane')),
      h1Color: h1 ? color(h1) : '',
      bodyColor: p ? color(p) : '',
      preBg: pre ? bg(pre) : '',
      bodyLuma: luminance(bg(document.body)),
      previewLuma: luminance(bg(document.querySelector('.preview-pane'))),
      h1Luma: h1 ? luminance(color(h1)) : 0,
      textLuma: p ? luminance(color(p)) : 0,
      preLuma: pre ? luminance(bg(pre)) : 0
    };
  }

  document.documentElement.setAttribute('data-theme', 'light');
  api.forceWritingIdle && api.forceWritingIdle();
  api.setView('write');
  renderSample();
  var lightIconSun = hasSun();
  themeBtn.click();
  setTimeout(function(){
    try{
      var iconAfterClick = {
        theme: document.documentElement.getAttribute('data-theme'),
        sun: hasSun(),
        moon: hasMoon(),
        title: themeBtn.getAttribute('title') || '',
        aria: themeBtn.getAttribute('aria-label') || ''
      };
      var lightSplit = sampleSplit('light');
      var darkSplit = sampleSplit('dark');
      var lightRead = sampleRead('light');
      var darkRead = sampleRead('dark');

      api.setAudioHalo && api.setAudioHalo(true, true);
      api.setAudioLevel && api.setAudioLevel(.9);
      var canvas = document.getElementById('audioHalo');
      var ctx = canvas && canvas.getContext('2d');
      var alphaCount = 0;
      if(ctx){
        var sample = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        for(var i = 3; i < sample.length; i += 4) if(sample[i] > 0){ alphaCount++; if(alphaCount > 32)break; }
      }
      var audioDebug = api.audioDebug ? api.audioDebug() : null;
      var audioBtn = document.getElementById('audioBtn');

      var report = {
        lightIconSun: lightIconSun,
        iconAfterClick: iconAfterClick,
        lightSplit: lightSplit,
        darkSplit: darkSplit,
        lightRead: lightRead,
        darkRead: darkRead,
        audio: {
          enabled: document.body.classList.contains('audio-halo-on'),
          buttonActive: !!(audioBtn && audioBtn.classList.contains('active')),
          nonBlank: alphaCount > 32,
          debug: audioDebug
        }
      };
      var out = document.createElement('pre');
      out.id = 'theme-audio-regression-report';
      out.textContent = JSON.stringify(report);
      document.body.appendChild(out);
    }catch(err){
      var out = document.createElement('pre');
      out.id = 'theme-audio-regression-report';
      out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
      document.body.appendChild(out);
    }
  }, 560);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'theme-audio-regression-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-theme-audio-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(browserPath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=6000",
    "--window-size=1500,900",
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="theme-audio-regression-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit theme-audio-regression-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Theme/audio regression check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(report.lightIconSun, "light theme should show the sun icon as the current state", report);
assert(report.iconAfterClick.theme === "dark" && report.iconAfterClick.moon && !report.iconAfterClick.sun, "dark theme should show the moon icon as the current state", report);
assert(report.iconAfterClick.title.includes("黑夜") && report.iconAfterClick.aria.includes("黑夜"), "theme button should expose the current theme in title and aria-label", report);

assert(report.lightSplit.editorLuma > 180 && report.lightSplit.previewLuma > 180 && report.lightSplit.topbarLuma > 180, "light split view should be consistently light", report);
assert(Math.abs(report.lightSplit.editorLuma - report.lightSplit.previewLuma) < 34, "light split panes should belong to the same cream palette", report);
assert(report.darkSplit.editorLuma < 85 && report.darkSplit.previewLuma < 85 && report.darkSplit.topbarLuma < 85, "dark split view should be consistently dark", report);
assert(Math.abs(report.darkSplit.editorLuma - report.darkSplit.previewLuma) < 34, "dark split panes should not mix a light editor with a dark preview", report);

assert(report.lightRead.previewLuma > 180 && report.lightRead.textLuma < 110, "light read mode should keep dark readable text on cream", report);
assert(report.darkRead.previewLuma < 85 && report.darkRead.textLuma > 150 && report.darkRead.h1Luma > 160, "dark read mode should keep bright readable text on a dark surface", report);
assert(Math.abs(report.darkRead.previewLuma - report.darkRead.preLuma) > 8, "dark read code block should remain distinguishable from the page", report);

assert(report.audio.enabled && report.audio.buttonActive, "audio halo should enable both body state and button state", report);
assert(report.audio.nonBlank, "audio halo should draw visible response when a level is supplied", report);
assert(report.audio.debug && report.audio.debug.enabled === true && report.audio.debug.level > .5 && report.audio.debug.visibleSegments > 0, "audio debug should expose active level and sequence state", report);

console.log("Theme/audio regression check passed.");
