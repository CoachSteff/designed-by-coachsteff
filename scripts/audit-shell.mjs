#!/usr/bin/env node
/* Designed by CoachSteff: run the app shell audit (components/html/shell-audit.js) on a running page,
   in light and dark, at 1440 x 900, and save a screenshot of each beside the template's for comparison.

   node scripts/audit-shell.mjs <url> [--out dir] [--no-assistant] [--no-documents] [--no-account] [--wait ms]

   Needs Google Chrome (or CHROME=/path/to/chrome) and Node 22+. No npm dependencies.
   Exit 0 = the shell is the template's shell in both modes, 1 = failures (listed), 2 = could not run. */

import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const url = args.find((a) => /^(https?|file):/.test(a));
const flag = (f) => args.includes(f);
const val = (f, d) => (args.includes(f) ? args[args.indexOf(f) + 1] : d);
if (!url) {
  console.log("Usage: node scripts/audit-shell.mjs <url> [--out dir] [--no-assistant] [--no-documents] [--no-account] [--wait ms]");
  process.exit(2);
}
const opts = { assistant: !flag("--no-assistant"), documents: !flag("--no-documents"), account: !flag("--no-account") };
const out = val("--out", null);
const wait = Number(val("--wait", 1500));
const auditSrc = readFileSync(join(root, "components/html/shell-audit.js"), "utf8");

const chrome = process.env.CHROME ||
  ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser"]
    .find((p) => existsSync(p));
if (!chrome) { console.log("No Chrome found; set CHROME=/path/to/chrome."); process.exit(2); }

const profile = mkdtempSync(join(tmpdir(), "cs-audit-"));
const proc = spawn(chrome, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run",
  "--hide-scrollbars", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsUrl = await new Promise((res, rej) => {
  let buf = "";
  proc.stderr.on("data", (d) => { buf += d; const m = buf.match(/DevTools listening on (ws:\/\/\S+)/); if (m) res(m[1]); });
  setTimeout(() => rej(new Error("Chrome did not start")), 15000);
});
const port = new URL(wsUrl).port;
const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: "PUT" })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let id = 0;
const pending = new Map();
ws.addEventListener("message", (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
const send = (method, params = {}) => new Promise((res, rej) => {
  const n = ++id;
  pending.set(n, (m) => (m.error ? rej(new Error(`${method}: ${m.error.message}`)) : res(m.result)));
  ws.send(JSON.stringify({ id: n, method, params }));
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let total = 0;
try {
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const mode of ["light", "dark"]) {
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: mode }] });
    await send("Page.navigate", { url });
    await sleep(wait);
    await send("Runtime.evaluate", { expression: `document.documentElement.dataset.theme = ${JSON.stringify(mode)}` });
    await sleep(300);
    const r = await send("Runtime.evaluate", {
      expression: `${auditSrc}\nCoachSteffShellAudit(${JSON.stringify(opts)})`, returnByValue: true,
    });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || "audit threw");
    const { failures } = r.result.value;
    total += failures.length;
    console.log(`\n${mode}: ${failures.length ? failures.length + " failure(s)" : "PASS"}`);
    for (const f of failures) console.log(`  ✗ ${f.rule}  ${f.message}`);
    if (out) {
      mkdirSync(out, { recursive: true });
      const shot = await send("Page.captureScreenshot", { format: "png" });
      writeFileSync(join(out, `app-${mode}.png`), Buffer.from(shot.data, "base64"));
    }
  }
  if (out) console.log(`\nScreenshots in ${out}. Compare them with docs/reference/ (the templates at the same size).`);
} catch (e) {
  console.log("Could not run: " + e.message);
  total = -1;
} finally {
  ws.close();
  proc.kill();
  await new Promise((r) => (proc.exitCode !== null ? r() : proc.once("exit", r)));
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 3 }); } catch {}
}
console.log(total === 0 ? "\nShell audit PASS" : total > 0 ? `\nShell audit FAIL (${total})` : "");
process.exit(total === 0 ? 0 : total > 0 ? 1 : 2);
