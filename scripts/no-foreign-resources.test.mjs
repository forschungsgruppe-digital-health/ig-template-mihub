// Guards the rule that this template builds without resources of other
// organisations: no workflow reads a secret other than GITHUB_TOKEN, calls a
// workflow or action of the Medical Informatics Initiative, or contacts
// SU-TermServ. Every third-party action is pinned to a full commit SHA.
//
// Run with:  node --test scripts/no-foreign-resources.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../.github/workflows/", import.meta.url));
const workflows = readdirSync(dir)
  .filter((f) => f.endsWith(".yml"))
  .map((f) => [f, readFileSync(dir + f, "utf8")]);

test("workflows exist", () => assert.ok(workflows.length > 0));

test("no secret other than GITHUB_TOKEN is read", () => {
  for (const [name, text] of workflows) {
    for (const m of text.matchAll(/secrets\.([A-Za-z_]+)/g)) {
      assert.equal(m[1], "GITHUB_TOKEN", `${name} reads secrets.${m[1]}`);
    }
    assert.doesNotMatch(text, /secrets:\s*inherit/, `${name} inherits secrets`);
  }
});

test("no MII workflow, action, download or terminology server is used", () => {
  for (const [name, text] of workflows) {
    const code = text
      .split("\n")
      .filter((line) => !line.trim().startsWith("#"))
      .join("\n");
    assert.doesNotMatch(code, /medizininformatik-initiative/i, name);
    assert.doesNotMatch(code, /termserv|zulip|simplifier/i, name);
  }
});

test("third-party actions are pinned to a commit SHA", () => {
  for (const [name, text] of workflows) {
    for (const m of text.matchAll(/^\s*(?:-\s*)?uses:\s*(\S+)/gm)) {
      if (m[1].startsWith("./")) continue;
      assert.match(m[1], /@[0-9a-f]{40}$/, `${name}: ${m[1]} is not pinned`);
    }
  }
});
