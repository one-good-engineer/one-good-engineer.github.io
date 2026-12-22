import {looksLikeEmail} from "../lead/formspree.ts";
import type {Locale} from "../SiteChrome";

/** The studio's MCP server links to #contact?package=launch&product=...&question=... so the user only adds contact details. */
export function prefillFromHash(hash: string) {
  const query = hash.split("?").slice(1).join("?");
  if (!query) return null;
  const fields = new URLSearchParams(query);
  const field = (name: string, limit: number) => (fields.get(name) || "").slice(0, limit);
  return {package: field("package", 20), product: field("product", 200), question: field("question", 1000)};
}

export function buildIntegrationPayload(values: Record<string, string>, source: string, locale: Locale) {
  const field = (name: string) => (values[name] || "").trim();
  const contact = field("contact");
  return {
    name: field("name"),
    contact,
    ...(looksLikeEmail(contact) ? {email: contact} : {}),
    product: field("product"),
    package: field("package"),
    question: field("question"),
    subject: locale === "pl" ? "One Good Engineer - integracja z ChatGPT i Claude" : "One Good Engineer - ChatGPT and Claude integration",
    _gotcha: values._gotcha || "",
    source,
    submittedAt: new Date().toISOString(),
  };
}
