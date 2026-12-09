// The registered App Check debug token must not be committed to the public repo.
// Run: node tests/run-config-debug-token.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const url = new URL("../js/firebase-config.js", import.meta.url);
const source = readFileSync(url, "utf8");
assert.ok(
  !source.includes("19706F62-DE62-456C-B997-4FC8A482E79D"),
  "a registered debug token must not be committed"
);

const engine = readFileSync(new URL("../js/hybrid-engine.js", import.meta.url), "utf8");
assert.ok(
  engine.includes("APPCHECK_DEBUG_TOKEN || true"),
  "an empty runtime token must fall back to SDK token generation"
);

const plain = await import("../js/firebase-config.js");
assert.equal(plain.APPCHECK_DEBUG_TOKEN, "");

globalThis.MOYAN_APPCHECK_DEBUG_TOKEN = "runtime-only-token";
const runtime = await import("../js/firebase-config.js?runtime=1");
assert.equal(runtime.APPCHECK_DEBUG_TOKEN, "runtime-only-token");

console.log("config debug-token guard OK");
