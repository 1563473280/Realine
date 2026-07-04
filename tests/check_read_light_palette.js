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
  var preview = document.getElementById('preview');
  var api = window.MarginaliaTest || {};
  if(!editor || !preview || !api.setView)throw new Error('Required read palette nodes/hooks are missing.');
  document.documentElement.setAttribute('data-theme', 'light');
  editor.value = [
    '# 阅读标题',
    '',
    '正文应该安静，但不能和标题、引用全部糊在一起。',
    '',
    '## 二级标题',
    '',
    '> 引用内容需要退后一级。',
    '',
    '- 列表内容',
    '',
    '\\\`inline code\\\`',
    '',
    '\\\`\\\`\\\`',
    'block code',
    '\\\`\\\`\\\`',
    '',
    '| 事 | 态 |',
    '| --- | --- |',
    '| 影 | あり |'
  ].join('\\n');
  editor.dispatchEvent(new Event('input', { bubbles: true }));
  api.setView('read');
  api.render && api.render();
  void document.body.offsetHeight;

  function colorOf(sel, prop) {
    var el = preview.querySelector(sel);
    return el ? getComputedStyle(el)[prop || 'color'] : '';
  }
  var h1 = preview.querySelector('h1');
  var p = preview.querySelector('p');
  var bq = preview.querySelector('blockquote');
  var code = preview.querySelector('code');
  var pre = preview.querySelector('pre');
  var th = preview.querySelector('th');
  var td = preview.querySelector('td');
  var styles = {
    bodyClass: document.body.classList.contains('view-read'),
    theme: document.documentElement.getAttribute('data-theme'),
    paper: getComputedStyle(document.body).getPropertyValue('--paper').trim(),
    h1: h1 ? getComputedStyle(h1).color : '',
    p: p ? getComputedStyle(p).color : '',
    blockquote: bq ? getComputedStyle(bq).color : '',
    blockquoteBorder: bq ? getComputedStyle(bq).borderLeftColor : '',
    codeColor: code ? getComputedStyle(code).color : '',
    codeBg: code ? getComputedStyle(code).backgroundColor : '',
    preBg: pre ? getComputedStyle(pre).backgroundColor : '',
    thBg: th ? getComputedStyle(th).backgroundColor : '',
    tdBorder: td ? getComputedStyle(td).borderTopColor : '',
    blue: getComputedStyle(document.body).getPropertyValue('--flow-blue').trim(),
    halo: getComputedStyle(document.body).getPropertyValue('--halo-cyan').trim(),
    text: preview.innerText.slice(0, 120)
  };
  var out = document.createElement('pre');
  out.id = 'read-light-palette-report';
  out.textContent = JSON.stringify(styles);
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'read-light-palette-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-read-light-palette-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(browserPath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=5000",
    "--window-size=1280,820",
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="read-light-palette-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit read-light-palette-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("Read light palette check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(report.bodyClass && report.theme === "light", "read view should be in light theme", report);
assert(report.text.includes("阅读标题"), "preview content should render", report);
assert(report.h1 && report.p && report.blockquote, "heading, body, and quote should exist", report);
assert(report.h1 !== report.p, "read headings should not share the exact same color as body text", report);
assert(report.blockquote !== report.p, "read blockquote text should be visually subordinate to body text", report);
assert(report.codeBg !== "rgba(0, 0, 0, 0)" && report.codeBg !== report.paper, "inline code should have a distinct cream/silver background", report);
assert(report.preBg !== "rgba(0, 0, 0, 0)" && report.preBg !== report.paper, "code block should have a distinct background", report);
assert(report.thBg !== "rgba(0, 0, 0, 0)" && report.thBg !== report.paper, "table header should have a distinct background", report);
assert(report.blockquoteBorder !== report.paper, "blockquote rule should be visible", report);
assert(report.tdBorder !== report.paper, "table borders should be visible", report);
assert(report.h1 !== report.blue && report.p !== report.blue && report.blockquote !== report.blue, "read mode content should not use Flow Blue as a constant text color", report);
assert(report.h1 !== report.halo && report.p !== report.halo && report.blockquote !== report.halo, "read mode content should not use Halo Cyan as a constant text color", report);

console.log("Read light palette check passed.");
