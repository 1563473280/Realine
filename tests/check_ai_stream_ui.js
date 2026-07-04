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
  if(!api.setView || !api.beginAiStreamForTest || !api.aiStreamEvent)throw new Error('AI stream test hooks missing.');
  api.setView('ask');
  var id1 = api.beginAiStreamForTest('stream_direct');
  api.aiStreamEvent({ stream_id: id1, type: 'start' });
  api.aiStreamEvent({ stream_id: id1, type: 'delta', part: 'reasoning', text: '先判断保留点。' });
  api.aiStreamEvent({ stream_id: id1, type: 'delta', part: 'content', text: '保留第一句。' });
  api.aiStreamEvent({ stream_id: id1, type: 'done' });

  var id2 = api.beginAiStreamForTest('stream_think_tag');
  api.aiStreamEvent({ stream_id: id2, type: 'start' });
  api.aiStreamEvent({ stream_id: id2, type: 'delta', part: 'content', text: '<thi' });
  api.aiStreamEvent({ stream_id: id2, type: 'delta', part: 'content', text: 'nk>拆分标签里的思考' });
  api.aiStreamEvent({ stream_id: id2, type: 'delta', part: 'content', text: '</think>拆分后的文本' });
  api.aiStreamEvent({ stream_id: id2, type: 'done' });

  var cards = Array.prototype.slice.call(document.querySelectorAll('#aiLog .ai-response'));
  var report = {
    cardCount: cards.length,
    direct: {
      reasoning: (document.querySelector('[data-stream-id="stream_direct"] .ai-section.reasoning .ai-section-body') || {}).textContent || '',
      answer: (document.querySelector('[data-stream-id="stream_direct"] .ai-section.answer .ai-section-body') || {}).textContent || '',
      streaming: !!document.querySelector('[data-stream-id="stream_direct"].streaming'),
      reasoningHidden: !!(document.querySelector('[data-stream-id="stream_direct"] .ai-section.reasoning') || {}).hidden
    },
    thinkTag: {
      reasoning: (document.querySelector('[data-stream-id="stream_think_tag"] .ai-section.reasoning .ai-section-body') || {}).textContent || '',
      answer: (document.querySelector('[data-stream-id="stream_think_tag"] .ai-section.answer .ai-section-body') || {}).textContent || '',
      streaming: !!document.querySelector('[data-stream-id="stream_think_tag"].streaming'),
      titles: Array.prototype.slice.call(document.querySelectorAll('[data-stream-id="stream_think_tag"] .ai-section-title')).map(function(n){return n.textContent;})
    },
    hasGlobalHandler: !!(window.RlineAiStream && window.RlineAiStream.onEvent),
    askVisible: document.getElementById('stage').classList.contains('view-ask')
  };
  var out = document.createElement('pre');
  out.id = 'ai-stream-ui-report';
  out.textContent = JSON.stringify(report);
  document.body.appendChild(out);
}catch(err){
  var out = document.createElement('pre');
  out.id = 'ai-stream-ui-report';
  out.textContent = JSON.stringify({ probeError: String(err && err.stack || err) });
  document.body.appendChild(out);
}
}, 700);
</script>`;
  return html.replace("<body>", `<body>${clearStorage}`).replace("</body>", `${probe}</body>`);
}

function runHeadless(html) {
  const file = path.join(os.tmpdir(), `rline-ai-stream-ui-${Date.now()}.html`);
  fs.writeFileSync(file, html, "utf8");
  const stdout = childProcess.execFileSync(browserPath(), [
    "--headless",
    "--disable-gpu",
    "--virtual-time-budget=5000",
    "--window-size=1180,820",
    "--dump-dom",
    `file:///${file.replace(/\\/g, "/")}`,
  ], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
  fs.rmSync(file, { force: true });
  return stdout;
}

function parseReport(dom) {
  const match = dom.match(/<pre id="ai-stream-ui-report">([^<]+)<\/pre>/);
  if (!match) throw new Error("Headless browser did not emit ai-stream-ui-report.");
  return JSON.parse(match[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
}

function assert(condition, message, report) {
  if (!condition) {
    console.error("AI stream UI check failed:", message);
    console.error(JSON.stringify(report, null, 2));
    process.exit(1);
  }
}

const report = parseReport(runHeadless(injectProbe(source)));

assert(!report.probeError, "probe should run without throwing", report);
assert(report.hasGlobalHandler, "global stream handler should be available", report);
assert(report.askVisible, "AI ask view should be visible", report);
assert(report.cardCount >= 2, "streaming should create assistant response cards", report);
assert(report.direct.reasoning === "先判断保留点。", "reasoning_content deltas should render in the reasoning section", report);
assert(report.direct.answer === "保留第一句。", "content deltas should render in the text section", report);
assert(!report.direct.streaming, "direct stream should leave streaming state after done", report);
assert(!report.direct.reasoningHidden, "reasoning section should be revealed when reasoning arrives", report);
assert(report.thinkTag.reasoning === "拆分标签里的思考", "split <think> tags should render as reasoning", report);
assert(report.thinkTag.answer === "拆分后的文本", "text after </think> should render as final text", report);
assert(!report.thinkTag.streaming, "think-tag stream should leave streaming state after done", report);
assert(report.thinkTag.titles.includes("思考过程") && report.thinkTag.titles.includes("文本"), "AI response should label reasoning and text separately", report);

console.log("AI stream UI check passed.");
