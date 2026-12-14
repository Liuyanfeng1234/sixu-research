// Boundary tests for verdictFor / ratingFor.
// Run: node tests/run-verdict-boundaries.mjs
import assert from "node:assert/strict";
import { verdictFor, ratingFor } from "../js/local-checks.js";

const none = [];
assert.equal(verdictFor(0, none), "READY");
assert.equal(verdictFor(1, none), "MINOR FIXES");
assert.equal(verdictFor(14, none), "MINOR FIXES");
assert.equal(verdictFor(15, none), "FIX BEFORE LAUNCH");
assert.equal(verdictFor(39, none), "FIX BEFORE LAUNCH");
assert.equal(verdictFor(40, none), "DO NOT SHIP");
assert.equal(verdictFor(0, [{ severity: "critical" }]), "DO NOT SHIP");

assert.equal(ratingFor(0), "MINIMAL");
assert.equal(ratingFor(1), "LOW");
assert.equal(ratingFor(9), "LOW");
assert.equal(ratingFor(10), "MEDIUM");
assert.equal(ratingFor(19), "MEDIUM");
assert.equal(ratingFor(20), "HIGH");
assert.equal(ratingFor(39), "HIGH");
assert.equal(ratingFor(40), "CRITICAL");

console.log("verdict/rating boundaries OK");
