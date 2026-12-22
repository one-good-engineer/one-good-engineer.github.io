import assert from "node:assert/strict";
import test from "node:test";
import {buildIntegrationPayload, prefillFromHash} from "../app/integracje-chatgpt-claude/integration-payload.ts";

const values = {name: " Anna ", contact: " anna@example.com ", product: " example.com ", package: "Start", question: " wolny termin ", secret: "x", subject: "injected", _gotcha: "bot"};
const source = "https://onegoodengineer.pl/integracje-chatgpt-claude/";

test("integration payload trims its fields, drops injected ones and keeps the honeypot", () => {
  const payload = buildIntegrationPayload(values, source, "pl");
  assert.equal(payload.name, "Anna");
  assert.equal(payload.product, "example.com");
  assert.equal(payload.question, "wolny termin");
  assert.equal(payload.email, "anna@example.com");
  assert.equal(payload.subject, "One Good Engineer - integracja z ChatGPT i Claude");
  assert.equal(payload._gotcha, "bot");
  assert.equal(Object.hasOwn(payload, "secret"), false);
});

test("a phone number is not passed on as a reply address", () => {
  assert.equal(Object.hasOwn(buildIntegrationPayload({...values, contact: "+48 600 000 000"}, source, "en"), "email"), false);
});

test("a link from the MCP server fills the project fields and nothing else", () => {
  const fields = new URLSearchParams({package: "launch", product: "shop.example & co", question: "a?b#c", contact: "x@example.com"});
  assert.deepEqual(prefillFromHash(`#contact?${fields}`), {package: "launch", product: "shop.example & co", question: "a?b#c"});
  assert.equal(prefillFromHash("#contact"), null);
});
