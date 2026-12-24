import assert from "node:assert/strict";
import { access, readdir, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../dist/client/", import.meta.url);
import { SITE } from "../app/site.ts";
import { currency, packages, packageUrl } from "../app/integracje-chatgpt-claude/packages.ts";
const readPages = () =>
  Promise.all([
    readFile(new URL("index.html", root), "utf8"),
    readFile(new URL("en/index.html", root), "utf8"),
  ]);
const readAutomation = () => readFile(new URL("automatyzacje/index.html", root), "utf8");
const readPrivateAI = () => readFile(new URL("prywatne-ai/index.html", root), "utf8");
const readPrivateAIEnglish = () => readFile(new URL("en/private-ai/index.html", root), "utf8");
const readLocalAIGuide = () => readFile(new URL("lokalne-ai-dla-firm/index.html", root), "utf8");
const readComplaintAIArticle = () => readFile(new URL("blog/lokalne-ai-do-reklamacji-na-macu/index.html", root), "utf8");
const readOfferPages = () =>
  Promise.all([
    readFile(new URL("en/websites/index.html", root), "utf8"),
    readFile(new URL("strony/index.html", root), "utf8"),
  ]);
const readRoutes = (...routes) => Promise.all(routes.map((route) => readFile(new URL(`${route}/index.html`, root), "utf8")));
const readIntegrations = () => readRoutes("integracje-chatgpt-claude", "en/chatgpt-claude-integrations");
const readPlatformGuides = () => readRoutes("blog/produkt-w-chatgpt-claude-gemini", "en/blog/product-in-chatgpt-claude-gemini");
const readPrivacyPages = () =>
  Promise.all([
    readFile(new URL("prywatnosc/index.html", root), "utf8"),
    readFile(new URL("en/privacy/index.html", root), "utf8"),
  ]);

test("exports the Polish and English pages for GitHub Pages", async () => {
  const [polish, english] = await readPages();

  assert.match(english, /You don't need a software house/);
  assert.match(english, /Krystian Gwizdała/);
  assert.match(english, /hreflang="pl"/i);
  assert.match(polish, /Nie potrzebujesz software house/);
  assert.match(polish, /Krystian Gwizdała/);
  assert.match(polish, /hreflang="en"/i);
});

test("exports the Polish automation offer with a diagnostic form", async () => {
  const [polish, automation] = await Promise.all([
    readFile(new URL("index.html", root), "utf8"),
    readAutomation(),
  ]);

  assert.match(polish, /href="\/automatyzacje\/"/);
  assert.match(automation, /Porządkuję procesy i automatyzuję pracę między systemami/);
  assert.match(automation, /name="companyIndustry"/);
  assert.match(automation, /name="contact"/);
  assert.match(automation, /name="process"/);
  assert.match(automation, /name="volume"/);
  assert.match(automation, /name="service"/);
});

test("describes four process areas and three separately purchasable services", async () => {
  const page = await readAutomation();
  for (const label of ["Realizacja usług i zleceń", "Dokumenty i administracja", "Raportowanie i integracje", "Audyt i plan usprawnień", "Wdrożenie i integracje", "Przegląd i plan napraw", "Samodzielna, płatna usługa", "opieka jest opcjonalna"]) assert.ok(page.includes(label), label);
  assert.doesNotMatch(page, /0<\/strong><span>uzależnienia|nie bezpłatny warsztat/);
  assert.match(page, /audyt procesów/i);
});

test("ships a real demo and downloadable materials with explicit limits", async () => {
  const page = await readAutomation();
  assert.match(page, /<video[^>]*controls/);
  assert.match(page, /preload="none"/);
  assert.match(page, /Demonstracja na fikcyjnych danych, nie wdrożenie klienta/);
  assert.match(page, /Bez klasyfikacji AI, pełnego CRM i follow-upów/);
  for (const file of ["media/formularz-demo.mp4", "media/formularz-poster.png", "media/formularz-demo.vtt", "materialy/formularz-baza-email.json", "materialy/formularz-instrukcja.txt"]) await access(new URL(file, root));
  const workflow = await readFile(new URL("materialy/formularz-baza-email.json", root), "utf8");
  assert.doesNotMatch(workflow, /"credentials"|"password"|"apiKey"/i);
  assert.ok(JSON.parse(workflow).nodes.length > 0);
});

test("contact form submits to Formspree without opening an email client", async () => {
  const page = await readAutomation();
  assert.match(page, /Wyślij opis procesu/);
  assert.match(page, /action="https:\/\/formspree.io\/f\/xnogenpm" method="POST"/);
  assert.match(page, /name="_gotcha"/);
  assert.doesNotMatch(page, /Przygotuj wiadomość|Otwórz pocztę|Kopiuj wiadomość/);
  assert.doesNotMatch(page, /Ten formularz przygotowuje wiadomość do|Niczego nie wysyła ani nie zapisuje automatycznie/);
  assert.doesNotMatch(page, /Zapytanie zostało zapisane/);
});

test("carries the One Good Engineer brand and no trace of the old one", async () => {
  const [polish, english] = await readPages();

  for (const page of [english, polish]) {
    assert.match(page, /One Good Engineer/);
    assert.doesNotMatch(page, /AptLayer/i);
  }
});

test("points every canonical, sitemap and robots entry at the live host", async () => {
  const [polish, english, automation, privateAI, privateAIEnglish] = await Promise.all([...await readPages(), readAutomation(), readPrivateAI(), readPrivateAIEnglish()]);
  const [robots, sitemap] = await Promise.all([
    readFile(new URL("robots.txt", root), "utf8"),
    readFile(new URL("sitemap.xml", root), "utf8"),
  ]);

  assert.match(polish, new RegExp(`rel="canonical" href="${SITE}"`));
  assert.match(english, new RegExp(`rel="canonical" href="${SITE}/en/"`));
  assert.match(automation, new RegExp(`rel="canonical" href="${SITE}/automatyzacje/"`));
  assert.match(privateAI, new RegExp(`rel="canonical" href="${SITE}/prywatne-ai/"`));
  assert.match(privateAIEnglish, new RegExp(`rel="canonical" href="${SITE}/en/private-ai/"`));
  assert.match(robots, new RegExp(`Sitemap: ${SITE}/sitemap\\.xml`));
  assert.match(sitemap, new RegExp(`${SITE}/automatyzacje/`));
  assert.doesNotMatch(sitemap, /aptlayer/i);
});

test("exports a browser-readable XML sitemap with every public page exactly once", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");

  // XHTML elements disable the browser's native XML tree viewer. Language
  // alternates belong in the HTML head instead; do not duplicate them here.
  assert.doesNotMatch(sitemap, /xhtml|<\?xml-stylesheet/i);
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>\s*<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">(?:\s*<url>\s*<loc>https:\/\/[^<>&\s]+<\/loc>\s*<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>\s*<\/url>)+\s*<\/urlset>\s*$/);
  for (const lastmod of sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)) {
    assert.ok(Date.parse(lastmod[1]) <= Date.now(), `lastmod ${lastmod[1]} is in the future`);
  }
  const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(locations, [`${SITE}/`, `${SITE}/en/`, `${SITE}/en/websites/`, `${SITE}/strony/`, `${SITE}/automatyzacje/`, `${SITE}/prywatne-ai/`, `${SITE}/lokalne-ai-dla-firm/`, `${SITE}/blog/`, `${SITE}/en/blog/`, `${SITE}/blog/mcp-czy-api/`, `${SITE}/en/blog/mcp-vs-api/`, `${SITE}/blog/logowanie-oauth-serwer-mcp/`, `${SITE}/en/blog/mcp-oauth-claude-chatgpt/`, `${SITE}/blog/ile-kosztuje-serwer-mcp/`, `${SITE}/en/blog/mcp-server-cost/`, `${SITE}/blog/adnotacje-narzedzi-mcp-badanie/`, `${SITE}/en/blog/mcp-tool-annotations-survey/`, `${SITE}/blog/lokalne-ai-do-reklamacji-na-macu/`, `${SITE}/en/private-ai/`, `${SITE}/integracje-chatgpt-claude/`, `${SITE}/en/chatgpt-claude-integrations/`, `${SITE}/blog/produkt-w-chatgpt-claude-gemini/`, `${SITE}/blog/jak-dodac-serwer-mcp-do-katalogu-claude/`, `${SITE}/en/blog/product-in-chatgpt-claude-gemini/`, `${SITE}/en/blog/submit-mcp-server-to-claude-directory/`, `${SITE}/wtyczka/`, `${SITE}/en/plugin/`, `${SITE}/prywatnosc/`, `${SITE}/en/privacy/`]);
  for (const location of locations) {
    await access(new URL(`${new URL(location).pathname.slice(1)}index.html`, root));
  }
});

test("retains language alternates in each page head without relying on the sitemap", async () => {
  const pages = [...await readPages(), await readAutomation(), ...await readOfferPages(), await readPrivateAI(), await readPrivateAIEnglish()];
  const alternatives = [
    { en: `${SITE}/en/`, pl: SITE, "x-default": SITE },
    { en: `${SITE}/en/`, pl: SITE, "x-default": SITE },
    { pl: `${SITE}/automatyzacje/`, "x-default": `${SITE}/automatyzacje/` },
    { en: `${SITE}/en/websites/`, pl: `${SITE}/strony/`, "x-default": `${SITE}/strony/` },
    { en: `${SITE}/en/websites/`, pl: `${SITE}/strony/`, "x-default": `${SITE}/strony/` },
    { en: `${SITE}/en/private-ai/`, pl: `${SITE}/prywatne-ai/`, "x-default": `${SITE}/prywatne-ai/` },
    { en: `${SITE}/en/private-ai/`, pl: `${SITE}/prywatne-ai/`, "x-default": `${SITE}/prywatne-ai/` },
  ];
  for (const [index, page] of pages.entries()) {
    const head = page.slice(0, page.indexOf("</head>"));
    for (const [language, href] of Object.entries(alternatives[index])) {
      assert.ok(head.includes(`rel="alternate" hrefLang="${language}" href="${href}"`), `${language}: ${href}`);
    }
  }
});

test("shows every case study as a real screenshot, not a decoration", async () => {
  const [polish, english] = await readPages();
  const shots = ["agent-rynku", "let-agents-in", "meet-live-assist", "muster"];

  for (const shot of shots) {
    await access(new URL(`work/${shot}.webp`, root));
    assert.match(english, new RegExp(`/work/${shot}\\.webp`));
    assert.match(polish, new RegExp(`/work/${shot}\\.webp`));
  }
});

test("describes the delivery loop with the human review step intact", async () => {
  const [polish, english] = await readPages();

  assert.match(english, /how a change reaches production/);
  assert.match(english, /I read it, and I sign it/);
  assert.match(polish, /jak zmiana trafia na produkcję/);
  assert.match(polish, /czytam i podpisuję/);
  for (const page of [english, polish]) {
    assert.doesNotMatch(page, /€0\.014|quality<\/span><strong>0\.96/);
  }
});

test("exports the private AI business profile with its guardrails", async () => {
  const [page, english] = await Promise.all([readPrivateAI(), readPrivateAIEnglish()]);

  assert.match(page, /Prywatne AI dla firm/);
  assert.match(page, /Audyt danych i procesu/);
  assert.match(page, /PoC asystenta wiedzy/);
  assert.match(page, /kontrolą dostępu/);
  assert.match(page, /akceptacji człowieka/);
  assert.match(page, /model lokalny.*europejską chmurę.*gotowe API/s);
  assert.match(page, /href="\/automatyzacje\/"/);
  assert.match(page, /href="\/strony\/"/);
  assert.match(page, /Asystent AI do dokumentów/);
  assert.match(page, /Reklamacje i gwarancje/);
  assert.match(page, /Działający proof of concept/);
  assert.match(page, /href="\/lokalne-ai-dla-firm\/"/);
  assert.match(page, /href="\/blog\/lokalne-ai-do-reklamacji-na-macu\/"/);
  assert.match(page, /"@type":"Service"/);
  assert.match(page, /"@type":"FAQPage"/);
  assert.match(page, /action="https:\/\/formspree\.io\/f\/xnogenpm" method="POST"/);
  assert.match(english, /Private AI for businesses/);
  assert.match(english, /Data and process audit/);
  assert.match(english, /name="companyIndustry"/);
  assert.match(english, /Send process description/);
  assert.match(english, /action="https:\/\/formspree\.io\/f\/xnogenpm" method="POST"/);
});

test("publishes the complaint AI case study with real demo images and honest limits", async () => {
  const [article, sitemap, llms] = await Promise.all([
    readComplaintAIArticle(),
    readFile(new URL("sitemap.xml", root), "utf8"),
    readFile(new URL("llms.txt", root), "utf8"),
  ]);

  assert.match(article, /Lokalne AI do obsługi reklamacji/);
  for (const phrase of ["RMA-1042", "RMA-1043", "RMA-1044", "Policy engine", "Nie zmierzyliśmy jeszcze oszczędności u klienta"]) assert.match(article, new RegExp(phrase));
  for (const image of ["sterownik", "wyswietlacz", "czujnik"]) assert.match(article, new RegExp(`/blog/lokalne-ai-reklamacje/${image}\\.jpg`));
  assert.match(article, /"@type":"BlogPosting"/);
  assert.match(article, /href="\/prywatne-ai\/#konsultacja"/);
  assert.match(sitemap, /blog\/lokalne-ai-do-reklamacji-na-macu/);
  assert.match(llms, /Studium PoC lokalnego AI do reklamacji/);
});

test("exports a useful local AI decision guide and links it to the service", async () => {
  const [guide, privateAI, llms, sitemap] = await Promise.all([
    readLocalAIGuide(),
    readPrivateAI(),
    readFile(new URL("llms.txt", root), "utf8"),
    readFile(new URL("sitemap.xml", root), "utf8"),
  ]);

  assert.match(guide, /Lokalny model AI dla firmy: kiedy ma sens/);
  for (const phrase of ["Model lokalny lub on-premise", "Biznesowe API", "Architektura hybrydowa", "Porównuj koszt skończonej sprawy", "50 do 100"]) assert.match(guide, new RegExp(phrase));
  assert.match(guide, /rel="canonical" href="https:\/\/onegoodengineer\.pl\/lokalne-ai-dla-firm\/"/);
  assert.match(guide, /href="\/prywatne-ai\/#konsultacja"/);
  assert.match(privateAI, /href="\/lokalne-ai-dla-firm\/"/);
  assert.match(llms, /lokalne-ai-dla-firm/);
  assert.match(sitemap, /lokalne-ai-dla-firm/);
});

test("keeps the copy free of em dashes and en dashes", async () => {
  const pages = [...(await readPages()), ...(await readOfferPages()), ...(await readPrivacyPages()), await readAutomation(), await readPrivateAI(), await readPrivateAIEnglish(), await readComplaintAIArticle(), ...await readIntegrations(), ...await readPlatformGuides(), ...await readRoutes("wtyczka", "en/plugin")];
  const bodyOf = (page) => page.slice(page.indexOf("<body"));

  for (const page of pages) {
    assert.doesNotMatch(bodyOf(page), /[—–]/);
  }
});

test("exports the offer page in both languages as directory indexes with cross links", async () => {
  const [english, polish] = await readOfferPages();
  const [homePl, home] = await readPages();

  assert.match(english, /A website that earns its keep/);
  assert.match(english, new RegExp(`rel="canonical" href="${SITE}/en/websites/"`));
  assert.match(english, /hreflang="pl" href="[^"]*\/strony\/"/i);
  assert.match(polish, /Strona, która pomaga sprzedawać/);
  assert.match(polish, new RegExp(`rel="canonical" href="${SITE}/strony/"`));
  assert.match(polish, /hreflang="en" href="[^"]*\/en\/websites\/"/i);
  assert.match(home, /href="\/en\/websites\/"/);
  assert.match(homePl, /href="\/strony\/"/);
});

test("presents the full-service offer and SEO language in both locales", async () => {
  const [english, polish] = await readOfferPages();
  for (const page of [english, polish]) {
    assert.match(page, /full pack|Pełna obsługa/);
    assert.match(page, /SEO/);
    assert.match(page, /hosting/i);
    assert.match(page, /domain|domen/i);
  }
  assert.match(english, /name="description" content="Fixed-price websites for businesses in Poland/);
  assert.match(polish, /name="description" content="Strona dla firmy ze stałą ceną/);
});

test("prints the same prices on the offer page, in llms.txt and in the structured data", async () => {
  const [english, polish] = await readOfferPages();
  const llms = await readFile(new URL("llms.txt", root), "utf8");
  const prices = ["990", "2 990", "7 900", "1 490", "290", "590"];

  for (const price of prices) {
    assert.match(english, new RegExp(`${price} PLN`));
    assert.match(polish, new RegExp(`${price} zł`));
    assert.match(llms, new RegExp(`${price} PLN`));
  }
  for (const page of [english, polish]) {
    const schema = JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    assert.equal(schema["@type"], "Service");
    assert.deepEqual(schema.offers.map((offer) => offer.price), [990, 2990, 7900, 1490, 290, 590, 990]);
  }
});

test("sells the care plan by request, never by the hour or the token", async () => {
  const [english, polish] = await readOfferPages();
  const llms = await readFile(new URL("llms.txt", root), "utf8");

  assert.match(english, /one request at a time/);
  assert.match(polish, /jedno zgłoszenie naraz/);
  assert.match(llms, /one request at a time/);
  for (const page of [english, polish, llms]) {
    assert.doesNotMatch(page, /hours? of changes|godzin(y)? zmian|PLN per (hour|token)|zł za (godzinę|token)/i);
  }
});

test("renders the brief form on both offer pages, posting to the shared Formspree address", async () => {
  const [english, polish] = await readOfferPages();
  const automation = await readAutomation();
  const [privateAI, privateAIEnglish] = await Promise.all([readPrivateAI(), readPrivateAIEnglish()]);

  for (const page of [english, polish, automation, privateAI, privateAIEnglish]) {
    assert.match(page, /<form class="lead-form"[^>]*action="https:\/\/formspree\.io\/f\/xnogenpm" method="POST"/);
    assert.match(page, /name="_gotcha"/);
  }
  for (const page of [english, polish]) {
    assert.equal((page.match(/<(input|select|textarea) [^>]*name="(?!_gotcha)/g) || []).length, 4, "four fields, the rest is asked in the reply");
  }
  assert.match(polish, /href="#brief\?plan=Sklep%20internetowy"/);
  assert.match(polish, /href="#brief\?plan=Rozw%C3%B3j"/);
  assert.match(polish, /<option>Audyt zgodności sklepu<\/option>/);
  assert.match(polish, /<option>Sklep<\/option>/);
  assert.doesNotMatch(polish, /mailto:[^"]*body=/);
});

test("links the two Polish offers to each other and both to the shared chrome", async () => {
  const [, polish] = await readOfferPages();
  const automation = await readAutomation();

  assert.match(polish, /href="\/automatyzacje\/"/);
  assert.match(automation, /href="\/strony\/"/);
  assert.match(automation, /href="\/strony\/#care"/);
  for (const page of [polish, automation]) {
    assert.equal((page.match(/class="mark" aria-hidden="true"/g) || []).length, 2, "one mark in the header, one in the footer");
  }
});

test("ships machine-readable discovery and social assets", async () => {
  const [llms, polish] = await Promise.all([
    readFile(new URL("llms.txt", root), "utf8"),
    readFile(new URL("index.html", root), "utf8"),
  ]);

  assert.match(llms, /Model Context Protocol/);
  for (const product of ["Agent Rynku", "Let Agents In", "Meet Live Assist", "Muster"]) {
    assert.match(llms, new RegExp(product));
  }
  assert.match(polish, /og:image:width" content="1200"/);
  assert.match(polish, /og:image:height" content="630"/);
  await access(new URL("og.png", root));
  await access(new URL("favicon.svg", root));
  await access(new URL(".nojekyll", root));
});

test("exports old paths as noindex redirects and excludes them from the sitemap", async () => {
  const redirects = {
    "pl/index.html": `${SITE}/`,
    "pl/strony/index.html": `${SITE}/strony/`,
    "pl/automatyzacje/index.html": `${SITE}/automatyzacje/`,
    "websites/index.html": `${SITE}/en/websites/`,
  };
  const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");

  for (const [path, url] of Object.entries(redirects)) {
    const page = await readFile(new URL(path, root), "utf8");
    assert.match(page, new RegExp(`<meta http-equiv="refresh" content="0; url=${url}">`));
    assert.match(page, /<meta name="robots" content="noindex">/);
    assert.doesNotMatch(sitemap, new RegExp(`<loc>${SITE}/${path.replace("index.html", "")}</loc>`));
  }
});

test("does not retain starter preview metadata or content", async () => {
  const polish = await readFile(new URL("index.html", root), "utf8");
  assert.doesNotMatch(polish, /codex-preview|Your site is taking shape|SkeletonPreview/i);
});

test("publishes the privacy policy in both languages, linked from every page", async () => {
  const [polish, english] = await readPrivacyPages();
  const pages = [...(await readPages()), ...(await readOfferPages()), await readAutomation(), await readPrivateAI(), await readPrivateAIEnglish()];

  assert.match(polish, new RegExp(`rel="canonical" href="${SITE}/prywatnosc/"`));
  assert.match(english, new RegExp(`rel="canonical" href="${SITE}/en/privacy/"`));
  assert.match(polish, /hrefLang="en" href="[^"]*\/en\/privacy\/"/);
  assert.match(english, /hrefLang="pl" href="[^"]*\/prywatnosc\/"/);
  for (const page of pages) assert.match(page, /href="\/(prywatnosc|en\/privacy)\/"/);
});

test("names in the policy what the analytics actually do, including the recordings", async () => {
  const [polish, english] = await readPrivacyPages();

  assert.match(polish, /PostHog/);
  assert.match(polish, /GoatCounter/);
  assert.match(polish, /art\. 6 ust\. 1 lit\. a RODO/);
  assert.match(polish, /rejestruje ruch po stronie/);
  assert.match(polish, /wycofać/);
  assert.match(english, /GDPR art\. 6\(1\)\(a\)/);
  assert.match(english, /records on-page activity/);
  for (const page of [polish, english]) assert.match(page, /Formspree/);
});

test("decides consent in the browser, never in the exported HTML", async () => {
  const pages = [...(await readPages()), ...(await readPrivacyPages())];

  // A banner baked into the export would be wrong for everyone who already answered.
  for (const page of pages) assert.doesNotMatch(page, /class="consent"/);
});

test("ships the PostHog key and the EU host the policy promises", async () => {
  const chunks = new URL("_next/static/chunks/", root);
  const bundles = await Promise.all(
    (await readdir(chunks)).filter((name) => name.endsWith(".js")).map((name) => readFile(new URL(name, chunks), "utf8")),
  );
  const withPostHog = bundles.filter((bundle) => bundle.includes("phc_mP3DjKTPq4PPGy5rmih7PJikukbXyNJSe98mfsQz3swA"));

  // posthog-js carries the US host as its own built-in default, so the EU host is only
  // real if our own init passes it. That is what this asserts, next to our key.
  assert.equal(withPostHog.length, 1, "the project key ships exactly once");
  assert.match(withPostHog[0], /https:\/\/eu\.i\.posthog\.com/);
});

test("prints one set of integration prices on the page, in its structured data and in llms.txt", async () => {
  const pages = await readIntegrations();
  const llms = await readFile(new URL("llms.txt", root), "utf8");
  const section = llms.slice(llms.indexOf("## ChatGPT, Claude and Gemini integrations"));
  const grouped = (amount) => String(amount).replace(/\B(?=(\d{3})+$)/g, " ");

  for (const [index, locale] of ["pl", "en"].entries()) {
    const schema = JSON.parse(pages[index].match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    const service = schema["@graph"].find((node) => node["@type"] === "Service");
    assert.deepEqual(service.offers.map((offer) => offer.priceSpecification.price), packages[locale].map((item) => item.startsFrom ? undefined : item.amount));
    assert.deepEqual(service.offers.map((offer) => offer.priceSpecification.minPrice), packages[locale].map((item) => item.startsFrom ? item.amount : undefined));
    assert.deepEqual(service.offers.map((offer) => offer.priceSpecification.unitCode), [undefined, undefined, undefined, "MON"]);
    for (const { amount, price } of packages[locale]) {
      assert.equal(Number(price.replace(/\D/g, "")), amount);
      assert.ok(pages[index].includes(price), price);
      assert.ok(section.includes(`${grouped(amount)} ${currency[locale]}`), `llms.txt: ${amount} ${currency[locale]}`);
    }
    const [audit, launch] = packages[locale];
    const description = pages[index].match(/<meta name="description" content="([^"]*)"/)[1];
    const qualifier = pages[index].match(/class="automation-qualifier">([^<]*)</)[1];
    for (const text of [description, qualifier]) for (const { price } of [audit, launch]) assert.ok(text.includes(price), `${text} lacks ${price}`);
  }
});

test("keeps all three demo answers in the HTML and labels what is illustration and what is real", async () => {
  const [polish, english] = await readIntegrations();
  for (const phrase of ["Nie mam dostępu do bieżących notowań", "Zysk netto w trzecim kwartale wyniósł 109 mln zł", "Karta CD Projekt z serwera Agent Rynku"]) assert.ok(polish.includes(phrase), phrase);
  for (const page of [polish, english]) assert.match(page, /href="https:\/\/claude\.ai\/directory\/agent-rynku"/);
  for (const phrase of ["I do not have access to live quotes", "Net profit in the third quarter was PLN 109 million", "CD Projekt card from the Agent Rynku server"]) assert.ok(english.includes(phrase), phrase);
  assert.match(polish, /Rozmowa jest ilustracją\. Karta i liczby są prawdziwe/);
  assert.match(english, /The conversation is an illustration\. The card and the figures are real/);
  await access(new URL("integrations/mcp-app-card.webp", root));
});

test("links the Claude directory guide from the platform guide and to the free checker", async () => {
  const urls = { pl: "/blog/jak-dodac-serwer-mcp-do-katalogu-claude/", en: "/en/blog/submit-mcp-server-to-claude-directory/" };
  const [guides, platformGuides] = await Promise.all([readRoutes(urls.pl.slice(1, -1), urls.en.slice(1, -1)), readPlatformGuides()]);
  for (const [index, locale] of ["pl", "en"].entries()) {
    const other = locale === "pl" ? "en" : "pl";
    assert.ok(platformGuides[index].includes(`href="${urls[locale]}"`));
    assert.ok(guides[index].includes(`rel="canonical" href="${SITE}${urls[locale]}"`));
    assert.ok(guides[index].includes(`rel="alternate" hrefLang="${other}" href="${SITE}${urls[other]}"`));
    assert.ok(guides[index].includes(`href="${locale === "pl" ? "/wtyczka/" : "/en/plugin/"}"`));
    const [article, breadcrumbs] = JSON.parse(guides[index].match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])["@graph"];
    assert.equal(article.mainEntityOfPage, `${SITE}${urls[locale]}`);
    assert.equal(article.datePublished, "2026-12-23");
    assert.deepEqual(breadcrumbs.itemListElement.map((crumb) => crumb.item), [`${SITE}${locale === "pl" ? "/" : "/en/"}`, `${SITE}${locale === "pl" ? "/blog/" : "/en/blog/"}`, `${SITE}${urls[locale]}`]);
  }
});

test("tags every page with its own language and links the blog index from it", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
  for (const [, location] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const path = new URL(location).pathname;
    const locale = path.startsWith("/en/") ? "en" : "pl";
    const page = await readFile(new URL(`${path.slice(1)}index.html`, root), "utf8");
    assert.match(page, new RegExp(`<html lang="${locale}"`), path);
    assert.ok(page.includes(`href="${locale === "pl" ? "/blog/" : "/en/blog/"}"`), path);
  }
});

test("keeps page titles short enough for a search result", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
  for (const [, path] of sitemap.matchAll(/<loc>https:\/\/[^/]+\/([^<]*)<\/loc>/g)) {
    const page = await readFile(new URL(`${path}index.html`, root), "utf8");
    const title = page.match(/<title>([^<]*)<\/title>/)[1];
    assert.ok(title.length <= 75, `${path}: ${title.length} characters`);
  }
});

test("points every in-page link at an element that exists", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
  for (const [, path] of sitemap.matchAll(/<loc>https:\/\/[^/]+\/([^<]*)<\/loc>/g)) {
    const page = await readFile(new URL(`${path}index.html`, root), "utf8");
    // The brief form reads #brief?plan=<name> itself.
    for (const [, id] of page.matchAll(/<a [^>]*href="#([^"?]+)/g)) assert.ok(page.includes(`id="${id}"`), `${path}#${id}`);
  }
});

test("lists every article on its language's blog index", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", root), "utf8");
  const [polish, english] = await readRoutes("blog", "en/blog");
  const articles = [...sitemap.matchAll(/<loc>[^<]*?((?:\/en)?\/blog\/[^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.ok(articles.length >= 7);
  for (const path of articles) assert.ok((path.startsWith("/en/") ? english : polish).includes(`href="${path}"`), path);
});

test("quotes the current package prices in the cost guide", async () => {
  const pages = await readRoutes("blog/ile-kosztuje-serwer-mcp", "en/blog/mcp-server-cost");
  for (const [index, locale] of ["pl", "en"].entries()) {
    const article = pages[index].slice(pages[index].indexOf("<article>"), pages[index].indexOf("</article>"));
    for (const {price} of packages[locale]) assert.ok(article.includes(price), `${locale} ${price}`);
  }
});

test("prints the same survey figures in both languages", async () => {
  const pages = await readRoutes("blog/adnotacje-narzedzi-mcp-badanie", "en/blog/mcp-tool-annotations-survey");
  for (const [page, of] of [[pages[0], "z"], [pages[1], "of"]]) {
    for (const [count, total] of [[361, 455], [199, 455], [303, 455], [165, 455], [66, 455], [81, 187], [65, 184], [19, 84]]) assert.ok(page.includes(`<td>${count} ${of} ${total}</td>`), `${count} ${of} ${total}`);
  }
});

test("links the integrations offer, its guide and the home page in both languages", async () => {
  const [offers, guides, homes] = await Promise.all([readIntegrations(), readPlatformGuides(), readPages()]);
  for (const [index, locale] of ["pl", "en"].entries()) {
    const other = locale === "pl" ? "en" : "pl";
    const signature = homes[index].slice(homes[index].indexOf("signature-copy"), homes[index].indexOf("signature-steps"));
    assert.ok(signature.includes(`href="${packageUrl[locale]}"`));
    assert.ok(guides[index].includes(`href="${packageUrl[locale]}#${locale === "pl" ? "kontakt" : "contact"}"`));
    assert.ok(offers[index].includes(`id="${locale === "pl" ? "kontakt" : "contact"}"`));
    assert.ok(offers[index].includes(`rel="alternate" hrefLang="${other}" href="${SITE}${packageUrl[other]}"`));
    assert.match(guides[index], /"@type":"BlogPosting"/);
    for (const page of [offers[index], guides[index]]) {
      const image = page.match(/property="og:image" content="([^"]*)"/)[1];
      assert.equal(image, `${SITE}/integrations/og-${locale}.png`);
      await access(new URL(new URL(image).pathname.slice(1), root));
    }
  }
});

test("publishes the offer the MCP server quotes and the plugin pages the directories ask for", async () => {
  const offer = JSON.parse(await readFile(new URL("offer.json", root), "utf8"));
  assert.deepEqual(offer, JSON.parse(JSON.stringify(packages)));
  for (const locale of ["pl", "en"]) assert.deepEqual(offer[locale].map(({ id }) => id), ["audit", "launch", "full", "care"]);
  const llms = await readFile(new URL("llms.txt", root), "utf8");
  for (const page of await readRoutes("wtyczka", "en/plugin")) {
    for (const id of ["terms", "support", "data"]) assert.ok(page.includes(`id="${id}"`), id);
    assert.ok(page.includes("https://mcp.onegoodengineer.pl/mcp"));
  }
  assert.ok(llms.includes("https://mcp.onegoodengineer.pl/mcp"));
  for (const page of await readPrivacyPages()) assert.ok(page.includes("mcp.onegoodengineer.pl") && page.includes("Cloudflare"));
});
