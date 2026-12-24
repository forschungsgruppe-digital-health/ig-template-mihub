// Guards the MiHUB palette (content/assets/css/mihub.css):
// 1. It declares every variable that template-base.css consumes, so no
//    surface silently falls back to a base default.
// 2. The documented text/background pairs hold WCAG 2.1 AA, computed from
//    the shipped hex values.
// 3. The CSS fragment links the palette after the rule blocks.
//
// Run with:  node --test scripts/palette.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const read = (p) =>
  readFileSync(fileURLToPath(new URL(`../${p}`, import.meta.url)), "utf8");
const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "");

const palette = strip(read("content/assets/css/mihub.css"));
const base = strip(read("content/assets/css/template-base.css"));
const fragment = read("includes/fragment-css.html");

const vars = new Map();
for (const m of palette.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
  vars.set(m[1], m[2].trim());
}

test("the palette is a single :root block of custom properties", () => {
  assert.match(palette.trim(), /^:root\s*\{[\s\S]*\}$/);
  assert.ok(vars.size >= 30, `only ${vars.size} variables found`);
});

test("every --ig-* variable used by template-base.css is declared", () => {
  const used = new Set(
    [...base.matchAll(/var\((--ig-(?:table|highlight)-[\w-]+)/g)].map((m) => m[1]),
  );
  assert.ok(used.size > 0);
  for (const name of used) {
    assert.ok(vars.has(name), `${name} is used but not declared in mihub.css`);
  }
});

const luminance = (hex) => {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const v = (name) => {
  assert.ok(vars.has(name), `${name} missing`);
  return vars.get(name);
};

const TEXT_PAIRS = [
  ["--btn-text-color", "--navbar-bg-color"],
  ["--btn-text-color", "--btn-hover-color"],
  ["--btn-text-color", "--btn-active-color"],
  ["--btn-text-color", "--btn-gradient-start-color"],
  ["--btn-text-color", "--btn-gradient-end-color"],
  ["--footer-hyperlink-text-color", "--footer-bg-color"],
  ["--breadcrumb-text-color", "--breadcrumb-bg-color"],
  ["--ig-table-header-text-color", "--ig-table-header-bg-color"],
  ["--ig-status-text-color", "--ig-header-color"],
  ["--link-color", "--ig-header-color"],
  ["--link-hover-color", "--ig-header-color"],
];
for (const colour of ["blue", "green", "orange", "red", "grey"]) {
  TEXT_PAIRS.push([
    `--ig-highlight-${colour}-heading-color`,
    `--ig-highlight-${colour}-bg-color`,
  ]);
}

test("text pairs hold WCAG AA (4.5:1)", () => {
  for (const [fg, bg] of TEXT_PAIRS) {
    const ratio = contrast(v(fg), v(bg));
    assert.ok(ratio >= 4.5, `${fg} on ${bg} is ${ratio.toFixed(2)}:1`);
  }
});

test("highlight borders hold the non-text bar (3:1)", () => {
  for (const colour of ["blue", "green", "orange", "red", "grey"]) {
    const ratio = contrast(
      v(`--ig-highlight-${colour}-border-color`),
      v(`--ig-highlight-${colour}-bg-color`),
    );
    assert.ok(ratio >= 3, `${colour} border is ${ratio.toFixed(2)}:1`);
  }
});

test("the CSS fragment links the palette after template-base.css", () => {
  const baseAt = fragment.indexOf("assets/css/template-base.css");
  const paletteAt = fragment.indexOf("assets/css/mihub.css");
  assert.ok(baseAt > 0 && paletteAt > baseAt);
});
