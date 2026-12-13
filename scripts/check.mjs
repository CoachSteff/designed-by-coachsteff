#!/usr/bin/env node
/* Designed by CoachSteff: design-system check. Run `npm run check`.
   Checks (1) token groups present, (2) WCAG AA contrast on the pairings we
   actually ship, in light AND dark mode, (2b) brand exceptions reported,
   (5) no undefined var() references, (6) the one-accent rule.
   Pure Node, no deps. Exit 0 = pass, 1 = fail. */

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => (existsSync(join(dir, f)) ? readFileSync(join(dir, f), "utf8") : "");

const tokensCss = read("tokens/variables.css");
const baseCss = read("components/html/base.css") + "\n" + read("components/html/app.css");
const html = read("docs/index.html");

let fails = 0;
const fail = (m) => { console.log("  ✗ " + m); fails++; };
const ok = (m) => console.log("  ✓ " + m);

/* ---- parse --color-*: #hex and generic --name: value from :root --------- */
const tokens = {};
for (const m of tokensCss.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
  tokens[m[1].trim()] = m[2].trim();
}
// mode: 0 = light, 1 = dark. light-dark(a, b) picks a or b; one var() alias is followed.
const hexOf = (name, mode = 0) => {
  let v = tokens[name];
  const alias = v && v.match(/^var\(\s*(--[\w-]+)\s*\)$/); // e.g. --color-accent -> --color-signature
  if (alias) return hexOf(alias[1], mode);
  const hexes = v ? [...v.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0]) : [];
  if (!hexes.length) return null;
  return /light-dark\(/.test(v) ? hexes[mode] : hexes[0];
};

/* ---- (1) required token groups ------------------------------------------ */
console.log("[1] Token groups present");
const required = [
  "--color-ink", "--color-paper", "--color-surface", "--color-border",
  "--color-accent", "--color-on-accent",
  "--color-paper-alt", "--color-purple", "--gradient-organic", "--gradient-technic",
  "--color-crimson", "--color-lime", "--color-orange", "--color-leaf", "--color-sunflower",
  "--font-display", "--font-body",
  "--text-base", "--text-4xl", "--space-4", "--radius-md", "--shadow-md",
  "--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5", "--chart-6", "--chart-7", "--chart-8",
  "--chart-muted", "--chart-grid", "--chart-axis", "--chart-label", "--chart-title", "--chart-gap",
];
for (const t of required) tokens[t] ? ok(t) : fail(`missing token ${t}`);

/* ---- WCAG contrast maths ------------------------------------------------ */
const lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const lum = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

/* ---- (2) contrast on shipped pairings ----------------------------------- */
console.log("[2] WCAG AA contrast (body ≥ 4.5, large ≥ 3.0)");
const pairs = [
  // [fg, bg, min, label, mode]  mode 0 = light, 1 = dark
  ["--color-ink", "--color-paper", 4.5, "body text on page"],
  ["--color-ink", "--color-paper-alt", 4.5, "body text on alternating tint"],
  ["--color-ink", "--color-surface", 4.5, "body text on card"],
  ["--color-ink-soft", "--color-paper", 4.5, "secondary text on page"],
  ["--color-ink-soft", "--color-paper-alt", 4.5, "secondary text on alternating tint"],
  ["--color-ink", "--color-signature-soft", 4.5, "callout text on sky tint"],
  ["--color-success", "--color-surface", 4.5, "success text on card"],
  ["--color-error", "--color-surface", 4.5, "error text on card"],
  ["--color-on-crimson", "--color-crimson", 4.5, "white on crimson fill"],
  ["--color-on-purple", "--color-purple", 4.5, "white on purple fill"],
  ["--color-on-sunflower", "--color-sunflower", 4.5, "ink on sunflower fill"],
  ["--color-ink", "--color-paper", 4.5, "DARK: body text on page", 1],
  ["--color-ink", "--color-paper-alt", 4.5, "DARK: body text on alternating tint", 1],
  ["--color-ink", "--color-surface", 4.5, "DARK: body text on card", 1],
  ["--color-ink-soft", "--color-paper", 4.5, "DARK: secondary text on page", 1],
  ["--color-ink-soft", "--color-surface", 4.5, "DARK: secondary text on card", 1],
  ["--color-accent", "--color-paper", 4.5, "DARK: blue link on page", 1],
  ["--color-accent", "--color-paper-alt", 4.5, "DARK: blue link on alternating tint", 1],
  ["--color-ink", "--color-signature-soft", 4.5, "DARK: callout text on sky tint", 1],
  ["--color-accent", "--color-signature-soft", 4.5, "DARK: badge label on sky tint", 1],
  ["--color-success", "--color-surface", 4.5, "DARK: success text on card", 1],
  ["--color-error", "--color-surface", 4.5, "DARK: error text on card", 1],
  ["--color-on-sunflower", "--color-sunflower", 4.5, "DARK: ink on sunflower fill", 1],
];
for (const [fg, bg, min, label, mode = 0] of pairs) {
  const a = hexOf(fg, mode), b = hexOf(bg, mode);
  if (!a || !b) { fail(`${label}: missing hex (${fg}/${bg})`); continue; }
  const r = ratio(a, b);
  const line = `${label}: ${r.toFixed(2)}:1 (need ${min})`;
  r >= min ? ok(line) : fail(line);
}

/* ---- (2b) owner-approved brand exceptions — REPORTED, not gated --------- */
/* Steff's call: the signature CTA + logo lockup carry WHITE on #00BFFF. This
   is below AA and cannot reach it at this hue; recorded honestly, scoped tight. */
console.log("[2b] Brand exceptions (owner-approved, below AA — reported, not gated)");
const exceptions = [
  ["--color-on-signature", "--color-signature", "white on signature CTA (Steff-approved)"],
  ["--color-accent", "--color-paper", "blue link/eyebrow on light page (one-accent rule, 2026-10-09)"],
  ["--color-accent", "--color-paper-alt", "blue link on light alternating tint (one-accent rule)"],
  ["--color-accent", "--color-signature-soft", "blue badge label on light sky tint (one-accent rule)"],
  ["--color-on-lime", "--color-lime", "white on lime fill (Steff-approved 2026-10-09)"],
  ["--color-on-orange", "--color-orange", "white on orange fill (Steff-approved 2026-10-09)"],
  ["--color-on-leaf", "--color-leaf", "white on leaf fill (Steff-approved 2026-10-09)"],
];
for (const [fg, bg, label] of exceptions) {
  const a = hexOf(fg), b = hexOf(bg);
  if (!a || !b) { console.log(`  · ${label}: missing hex`); continue; }
  const r = ratio(a, b);
  console.log(`  ⚠ ${label}: ${r.toFixed(2)}:1 (below AA 4.5 — accepted brand exception)`);
}

/* ---- (5) no undefined var() refs ---------------------------------------- */
console.log("[5] All var() references are defined");
const used = new Set();
for (const css of [baseCss, tokensCss]) {
  for (const m of css.matchAll(/var\(\s*(--[\w-]+)/g)) used.add(m[1]);
}
if (used.size === 0) ok("no var() refs yet (pre-components pass)");
// Component-local custom properties (e.g. --dot on .status) are defined in base.css itself.
const local = new Set([...baseCss.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1]));
const defined = (u) => tokens[u] || local.has(u);
for (const u of used) defined(u) ? null : fail(`undefined token referenced: ${u}`);
if (used.size && ![...used].some((u) => !defined(u))) ok(`${used.size} references, all defined`);

/* ---- (6) one accent: #00BFFF everywhere ----------------------------------- */
console.log("[6] One accent: --color-accent resolves to #00BFFF; #0A6E8F is retired");
const sigHex = hexOf("--color-signature");
(sigHex && sigHex.toUpperCase() === "#00BFFF")
  ? ok("--color-signature = #00BFFF")
  : fail(`--color-signature must be #00BFFF (is ${sigHex || "missing"})`);
(hexOf("--color-accent") || "").toUpperCase() === "#00BFFF"
  ? ok("--color-accent = #00BFFF")
  : fail("--color-accent must resolve to #00BFFF");
/#0A6E8F|10,\s*110,\s*143/i.test(tokensCss + baseCss)
  ? fail("retired accent #0A6E8F still present")
  : ok("no trace of retired #0A6E8F");

/* ---- (7) chart palette: aliases of brand tokens only -------------------- */
console.log("[7] Chart palette: every --chart-* is a var() of a brand token, no colour of its own");
const chartTokens = Object.keys(tokens).filter((t) => t.startsWith("--chart-"));
for (const t of chartTokens) {
  const m = tokens[t].match(/^var\(\s*(--color-[\w-]+)\s*\)$/);
  m && tokens[m[1]] ? ok(`${t} -> ${m[1]}`) : fail(`${t} must be var(--color-…) of a defined token (is ${tokens[t]})`);
}
const series = chartTokens.filter((t) => /^--chart-\d+$/.test(t)).map((t) => tokens[t]);
new Set(series).size === series.length ? ok(`${series.length} series, all distinct`) : fail("two chart series share a colour");
hexOf("--chart-1") === "#00BFFF" ? ok("--chart-1 is the signature blue") : fail("--chart-1 must be the signature blue");

/* ---- coverage hint (item 3) — informational, not gating this pass ------- */
if (html) {
  console.log("[3] Component coverage in system.html (informational)");
  const need = ["hero", "ladder", "btn", "input", "footer", "card", "badge", "status", "segmented", "designed-by", "media-card", "media-thumb", "chart-1"];
  for (const n of need) new RegExp(n, "i").test(html) ? ok(n) : console.log("  · not yet: " + n);
}

console.log(fails === 0 ? "\nRESULT: PASS" : `\nRESULT: FAIL (${fails})`);
process.exit(fails === 0 ? 0 : 1);
