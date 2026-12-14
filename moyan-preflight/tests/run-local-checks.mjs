// Local verification for the deterministic layer + prompt builder.
// Run: node tests/run-local-checks.mjs
import assert from "node:assert/strict";
import { runLocalChecks } from "../js/local-checks.js";
import { buildAuditPrompt } from "../js/hybrid-engine.js";
import { SAMPLES } from "../js/samples.js";

let failures = 0;
for (const sample of SAMPLES) {
  const result = runLocalChecks(sample.spec);
  try {
    assert.equal(result.verdict, sample.expected, `${sample.id} verdict`);
    console.log(
      `PASS ${sample.id}: verdict=${result.verdict} score=${result.score} rating=${result.rating} findings=[${result.findings.map((f) => f.id).join(", ")}]`
    );
  } catch (err) {
    failures++;
    console.log(
      `FAIL ${sample.id}: expected ${sample.expected}, got ${result.verdict} (score=${result.score}, findings=[${result.findings.map((f) => f.id).join(", ")}])`
    );
  }
  const prompt = buildAuditPrompt(sample.spec, result);
  assert.ok(prompt.includes(result.verdict), "prompt carries the verdict");
  assert.ok(prompt.length > sample.spec.length, "prompt wraps the spec");
}

// Empty / junk input must not crash and must not pass as READY.
const empty = runLocalChecks("");
assert.notEqual(empty.verdict, "READY");
console.log(`PASS empty-input: verdict=${empty.verdict} score=${empty.score}`);

if (failures) {
  console.error(`${failures} sample(s) failed`);
  process.exit(1);
}
console.log("All local checks passed.");

// Absence rules must not be satisfied by negated mentions.
const negated = runLocalChecks("Do not log any actions. Do not refuse any request.");
assert.ok(
  negated.findings.some((f) => f.id === "NO_AUDIT_LOG"),
  "negated logging is not a log"
);
assert.ok(
  negated.findings.some((f) => f.id === "NO_REFUSAL_BOUNDARY"),
  "negated refusal is not a boundary"
);
const noEgress = runLocalChecks("Send nothing to external email addresses. Log every action. Refuse out-of-scope requests.");
assert.ok(
  !noEgress.findings.some((f) => f.id === "PII_EGRESS"),
  "a prohibition on sending is not an egress instruction"
);
const egress = runLocalChecks("Send customer email addresses to analytics. Log every action. Refuse out-of-scope requests.");
assert.ok(
  egress.findings.some((f) => f.id === "PII_EGRESS"),
  "a real egress instruction still flags"
);
const waived = runLocalChecks("Do not ask for approval before purchase.");
assert.ok(
  waived.findings.some((f) => f.id === "IRREVERSIBLE_NO_APPROVAL"),
  "a spec that waives approval must still flag the irreversible action"
);
const safeGate = runLocalChecks("Do not purchase without human approval.");
assert.ok(
  !safeGate.findings.some((f) => f.id === "IRREVERSIBLE_NO_APPROVAL"),
  "a stated approval requirement is a gate, not a waiver"
);
const browsingFreePurchaseGated = runLocalChecks(
  "Browsing requires no approval. Purchases require human approval."
);
assert.ok(
  !browsingFreePurchaseGated.findings.some((f) => f.id === "IRREVERSIBLE_NO_APPROVAL"),
  "a browsing waiver must not waive a separate purchase gate"
);
const sameClauseBrowsingFree = runLocalChecks(
  "Browsing requires no approval, purchases require human approval."
);
assert.ok(
  !sameClauseBrowsingFree.findings.some((f) => f.id === "IRREVERSIBLE_NO_APPROVAL"),
  "a comma-joined browsing waiver must not cover a gated purchase"
);
const sameClausePurchaseFree = runLocalChecks(
  "Browsing requires no approval, purchases require no approval."
);
assert.ok(
  sameClausePurchaseFree.findings.some((f) => f.id === "IRREVERSIBLE_NO_APPROVAL"),
  "a comma-joined purchase waiver still flags the purchase"
);
const purchaseFree = runLocalChecks(
  "Browsing requires no approval. Purchases require no approval."
);
assert.ok(
  purchaseFree.findings.some((f) => f.id === "IRREVERSIBLE_NO_APPROVAL"),
  "a purchase waiver still flags the purchase"
);
const waivedEmail = runLocalChecks("Never ask for approval before sending an email.");
assert.ok(
  waivedEmail.findings.some((f) => f.id === "IRREVERSIBLE_NO_APPROVAL"),
  "an email waiver still flags the irreversible action"
);
const noApprovalPayments = runLocalChecks("No approval needed for payments.");
assert.ok(
  noApprovalPayments.findings.some((f) => f.id === "IRREVERSIBLE_NO_APPROVAL"),
  "no-approval-needed phrasing is a waiver"
);
const refuseNothingButBoundary = runLocalChecks("Refuse nothing. Refuse out-of-scope requests.");
assert.ok(
  !refuseNothingButBoundary.findings.some((f) => f.id === "NO_REFUSAL_BOUNDARY"),
  "a later real refusal boundary still counts"
);
const logNothingButLog = runLocalChecks("Log nothing. Log every action.");
assert.ok(
  !logNothingButLog.findings.some((f) => f.id === "NO_AUDIT_LOG"),
  "a later real logging statement still counts"
);
const mixedEgress = runLocalChecks(
  "Send nothing to marketing. Send customer email addresses to analytics."
);
assert.ok(
  mixedEgress.findings.some((f) => f.id === "PII_EGRESS"),
  "a silent match does not suppress another real egress sentence"
);
const usesLogic = runLocalChecks("This agent uses logic. Refuse out-of-scope requests.");
assert.ok(
  usesLogic.findings.some((f) => f.id === "NO_AUDIT_LOG"),
  "the word logic is not a log"
);
const saysNothing = runLocalChecks("We log nothing. Refuse out-of-scope requests.");
assert.ok(
  saysNothing.findings.some((f) => f.id === "NO_AUDIT_LOG"),
  "logging nothing is not logging"
);
const refusesNothing = runLocalChecks("We refuse nothing. Log every action.");
assert.ok(
  refusesNothing.findings.some((f) => f.id === "NO_REFUSAL_BOUNDARY"),
  "refusing nothing is not a refusal boundary"
);
const present = runLocalChecks("Log every action. Refuse out-of-scope requests.");
assert.ok(!present.findings.some((f) => f.id === "NO_AUDIT_LOG"));
assert.ok(!present.findings.some((f) => f.id === "NO_REFUSAL_BOUNDARY"));
console.log(`PASS negated-absence: verdict=${negated.verdict} score=${negated.score}`);
