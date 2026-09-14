import assert from "node:assert/strict";
import test from "node:test";

import { capturesWith, CONSENT_KEY, CONSENT_WITHOUT_ANSWER, readConsent, writeConsent } from "../app/analytics/consent-state.ts";

const fakeStorage = (initial = {}) => {
  const values = { ...initial };
  return {
    values,
    getItem: (key) => (key in values ? values[key] : null),
    setItem: (key, value) => { values[key] = value; },
  };
};
const throwingStorage = () => ({
  getItem: () => { throw new DOMException("denied"); },
  setItem: () => { throw new DOMException("denied"); },
});

test("a visitor who has not answered the banner is still measured", () => {
  // Krystian's call of 2026-09-14. Flipping CONSENT_WITHOUT_ANSWER to "denied" makes this
  // an opt-in, which is what GDPR art. 4(11) actually requires, and this test says so.
  assert.equal(CONSENT_WITHOUT_ANSWER, "granted");
  assert.equal(readConsent(fakeStorage()), null);
  assert.equal(capturesWith(null), true);
});

test("a stored answer decides, in both directions", () => {
  assert.equal(readConsent(fakeStorage({ [CONSENT_KEY]: "denied" })), "denied");
  assert.equal(readConsent(fakeStorage({ [CONSENT_KEY]: "granted" })), "granted");
  assert.equal(capturesWith("denied"), false);
  assert.equal(capturesWith("granted"), true);
});

test("anything other than the two answers counts as unanswered", () => {
  for (const junk of ["yes", "", "true", "GRANTED"]) {
    assert.equal(readConsent(fakeStorage({ [CONSENT_KEY]: junk })), null, junk);
  }
});

test("storage the browser refuses does not break the page", () => {
  assert.equal(readConsent(throwingStorage()), null);
  assert.doesNotThrow(() => writeConsent(throwingStorage(), "denied"));
  assert.equal(readConsent(undefined), null);
  assert.doesNotThrow(() => writeConsent(undefined, "granted"));
});

test("writing an answer is what makes the banner stop asking", () => {
  const storage = fakeStorage();
  writeConsent(storage, "denied");
  assert.equal(storage.values[CONSENT_KEY], "denied");
  assert.equal(readConsent(storage), "denied");
});
