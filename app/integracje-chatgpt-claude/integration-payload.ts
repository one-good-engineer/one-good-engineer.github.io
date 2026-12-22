import {looksLikeEmail} from "../lead/formspree.ts";
import type {Locale} from "../SiteChrome";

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
