const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

function assert(condition, message) {
  if (!condition) {
    console.error("Release asset check failed:", message);
    process.exit(1);
  }
}

const iconPath = path.join(root, "assets", "brand", "rline.ico");
const iconPngPath = path.join(root, "assets", "brand", "rline-icon-256.png");
const buildPy = fs.readFileSync(path.join(root, "build.py"), "utf8");
const assetScript = fs.readFileSync(path.join(root, "tools", "generate_rline_assets.py"), "utf8");

assert(fs.existsSync(iconPath), "rline.ico should exist for the Windows exe icon");
assert(fs.statSync(iconPath).size > 10000, "rline.ico should contain real multi-size icon data");
assert(fs.existsSync(iconPngPath), "256px app icon png should exist for QA/reference");
assert(assetScript.includes("extracted transparent high-contrast glyph"), "brand icon generator should create the transparent high-contrast glyph icon");
assert(buildPy.includes("'--icon', ICON_SRC"), "build.py should pass the R!line icon to PyInstaller");
assert(buildPy.includes('title="R!line"'), "pywebview window title should use R!line");
assert(buildPy.includes("frameless=True"), "pywebview build should remove the native white title bar");
assert(buildPy.includes("DRAG_REGION_DIRECT_TARGET_ONLY"), "frameless build should constrain dragging to explicit topbar drag regions");
assert(buildPy.includes("easy_drag=False"), "frameless build should avoid making the editor canvas draggable");
assert(buildPy.includes("js_api=api"), "frameless build should expose window controls to the app UI");
assert(buildPy.includes("def begin_resize"), "frameless build should expose custom edge resize start");
assert(buildPy.includes("def resize_window"), "frameless build should expose custom edge resizing");
assert(buildPy.includes("FixPoint"), "custom resizing should anchor the opposite window edge");

const html = fs.readFileSync(path.join(root, "Marginalia.html"), "utf8");
assert(html.includes('id="splitGutter"'), "split view should have a dedicated draggable gutter");
assert(html.includes("window-resize-zone"), "frameless app should include transparent window resize handles");
assert(html.includes("beginWindowResize"), "window resize handles should be wired to JS events");

const packageScriptPath = path.join(root, "tools", "package_release.py");
assert(fs.existsSync(packageScriptPath), "release packaging script should exist");
const packageScript = fs.readFileSync(packageScriptPath, "utf8");
assert(packageScript.includes("VERSION.json"), "release package should include VERSION.json");
assert(packageScript.includes("README.txt"), "release package should include README.txt");
assert(packageScript.includes("THIRD_PARTY_NOTICES.txt"), "release package should include third-party notices");
assert(packageScript.includes('PRODUCT = "Rline"'), "release zip should use the Rline product name");
assert(packageScript.includes("PACKAGE_NAME"), "release script should build a stable package name");

console.log("Release asset check passed.");
