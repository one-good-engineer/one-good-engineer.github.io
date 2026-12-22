// Social images for the ChatGPT and Claude offer: OG 1200x630 and a square post 1080x1080, both languages.
// Run: node docs/marka/integracje.mjs (needs playwright on the path).
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const root = new URL("../../", import.meta.url).pathname;
const dataUrl = (path, type) => `data:${type};base64,${readFileSync(root + path).toString("base64")}`;
const card = dataUrl("public/integrations/mcp-app-card.webp", "image/webp");
const mark = readFileSync(root + "docs/marka/wyniki/znak-przezroczysty-na-ciemne.svg", "utf8");

const copy = {
  pl: { title: "Klient pyta ChatGPT. Niech odpowie <b>Twój produkt.</b>", question: "Jak stoi CD Projekt i ile zarobił?", body: "Serwery MCP, wtyczki i karty w rozmowie", note: "Karta: prawdziwa odpowiedź serwera Agent Rynku, 22.12.2026" },
  en: { title: "Your customer asks ChatGPT. Let <b>your product</b> answer.", question: "How is CD Projekt trading?", body: "MCP servers, plugins and in-chat cards", note: "Card: a real response from the Agent Rynku server, 22 Dec 2026" },
};

const page = ({ title, question, body, note }, square) => `<style>
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap');
* { box-sizing: border-box; margin: 0; }
body { width: ${square ? 1080 : 1200}px; height: ${square ? 1080 : 630}px; padding: ${square ? 60 : 56}px; display: grid; ${square ? "grid-template-rows: auto 1fr" : "grid-template-columns: 1fr 500px"}; gap: ${square ? 40 : 48}px; overflow: hidden; background: #08090a; color: #eef0e9; font-family: Geist, Arial, sans-serif; }
header { display: flex; flex-direction: column; justify-content: space-between; gap: ${square ? 26 : 34}px; }
.brand { display: flex; align-items: center; gap: 12px; font-size: ${square ? 28 : 24}px; font-weight: 600; letter-spacing: -.03em; }
.brand svg { width: 38px; height: 38px; }
h1 { font-size: ${square ? 80 : 66}px; line-height: 1.02; letter-spacing: -.05em; font-weight: 600; text-wrap: balance; }
h1 b { color: #c8ff62; font-weight: 600; }
header p { color: #b4bbb2; font-size: ${square ? 30 : 24}px; letter-spacing: -.02em; }
.chat { align-self: center; border: 1px solid rgba(232,236,226,.28); background: #111513; padding: ${square ? 34 : 22}px; }
.q { width: fit-content; margin: 0 0 22px auto; padding: 13px 18px; background: #262c28; font-size: ${square ? 28 : 20}px; }
img { display: block; width: 100%; ${square ? "height: 348px; object-fit: cover; object-position: top;" : ""} border: 1px solid rgba(232,236,226,.2); }
small { display: block; margin-top: 14px; color: #929891; font-size: ${square ? 18 : 14}px; }
</style><header><div class="brand">${mark}One Good Engineer</div><h1>${title}</h1><p>${body}</p></header><div class="chat"><p class="q">${question}</p><img src="${card}"><small>${note}</small></div>`;

const browser = await chromium.launch();
for (const [locale, text] of Object.entries(copy)) {
  for (const square of [false, true]) {
    const tab = await browser.newPage({ viewport: square ? { width: 1080, height: 1080 } : { width: 1200, height: 630 } });
    await tab.setContent(page(text, square), { waitUntil: "networkidle" });
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: root + (square ? `docs/marka/wyniki/integracje-post-${locale}.png` : `public/integrations/og-${locale}.png`) });
    await tab.close();
  }
}
await browser.close();
