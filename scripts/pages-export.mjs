// GitHub Pages serves routes from <route>/index.html, while vinext exports each as
// <route>.html. The sitemap is generated here too, so a new route cannot be forgotten
// in it, and every entry carries the date of the last commit that touched its sources.
import { execFileSync } from "node:child_process";
import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";

import { packages } from "../app/integracje-chatgpt-claude/packages.ts";
import { SITE } from "../app/site.ts";
const root = new URL("../dist/client/", import.meta.url).pathname;
const sharedSources = ["app/SiteChrome.tsx", "app/layout.tsx", "app/globals.css"];
const routeSources = {
  "": ["app/page.tsx", "app/LandingPage.tsx"],
  en: ["app/en/page.tsx", "app/LandingPage.tsx"],
  "en/websites": ["app/en/websites", "app/OfferPage.tsx", "app/lead"],
  strony: ["app/strony", "app/OfferPage.tsx", "app/lead"],
  automatyzacje: ["app/automatyzacje"],
  "prywatne-ai": ["app/prywatne-ai"],
  "lokalne-ai-dla-firm": ["app/lokalne-ai-dla-firm"],
  blog: ["app/blog"],
  "en/blog": ["app/en/blog", "app/blog"],
  "blog/mcp-czy-api": ["app/blog/mcp-czy-api", "app/blog/ApiGuide.tsx"],
  "en/blog/mcp-vs-api": ["app/en/blog/mcp-vs-api", "app/blog/ApiGuide.tsx"],
  "blog/logowanie-oauth-serwer-mcp": ["app/blog/logowanie-oauth-serwer-mcp", "app/blog/SignInGuide.tsx"],
  "en/blog/mcp-oauth-claude-chatgpt": ["app/en/blog/mcp-oauth-claude-chatgpt", "app/blog/SignInGuide.tsx"],
  "blog/ile-kosztuje-serwer-mcp": ["app/blog/ile-kosztuje-serwer-mcp", "app/blog/CostGuide.tsx", "app/integracje-chatgpt-claude/packages.ts"],
  "en/blog/mcp-server-cost": ["app/en/blog/mcp-server-cost", "app/blog/CostGuide.tsx", "app/integracje-chatgpt-claude/packages.ts"],
  "blog/adnotacje-narzedzi-mcp-badanie": ["app/blog/adnotacje-narzedzi-mcp-badanie", "app/blog/SurveyGuide.tsx"],
  "en/blog/mcp-tool-annotations-survey": ["app/en/blog/mcp-tool-annotations-survey", "app/blog/SurveyGuide.tsx"],
  "blog/lokalne-ai-do-reklamacji-na-macu": ["app/blog/lokalne-ai-do-reklamacji-na-macu"],
  "en/private-ai": ["app/en/private-ai", "app/prywatne-ai"],
  "integracje-chatgpt-claude": ["app/integracje-chatgpt-claude"],
  "en/chatgpt-claude-integrations": ["app/en/chatgpt-claude-integrations", "app/integracje-chatgpt-claude"],
  "blog/produkt-w-chatgpt-claude-gemini": ["app/blog/produkt-w-chatgpt-claude-gemini", "app/blog/PlatformGuide.tsx"],
  "blog/jak-dodac-serwer-mcp-do-katalogu-claude": ["app/blog/jak-dodac-serwer-mcp-do-katalogu-claude", "app/blog/DirectoryGuide.tsx"],
  "en/blog/product-in-chatgpt-claude-gemini": ["app/en/blog/product-in-chatgpt-claude-gemini", "app/blog/PlatformGuide.tsx"],
  "en/blog/submit-mcp-server-to-claude-directory": ["app/en/blog/submit-mcp-server-to-claude-directory", "app/blog/DirectoryGuide.tsx"],
  wtyczka: ["app/wtyczka"],
  "en/plugin": ["app/en/plugin", "app/wtyczka"],
  prywatnosc: ["app/prywatnosc", "app/PrivacyPage.tsx", "app/analytics"],
  "en/privacy": ["app/en/privacy", "app/PrivacyPage.tsx", "app/analytics"],
};
const redirects = {
  pl: "",
  "pl/strony": "strony",
  "pl/automatyzacje": "automatyzacje",
  websites: "en/websites",
};

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith(".html")) yield path;
  }
}

const routes = [""];
for await (const file of htmlFiles(root)) {
  const route = relative(root, file).slice(0, -".html".length);
  // The root layout is shared, so every page is rendered with the Polish language tag.
  if (route === "en" || route.startsWith("en/")) await writeFile(file, (await readFile(file, "utf8")).replace('<html lang="pl"', '<html lang="en"'));
  if (route === "index" || route === "404" || route.endsWith("/index")) continue;
  await mkdir(join(root, route), { recursive: true });
  await copyFile(file, join(root, route, "index.html"));
  routes.push(route);
}

const lastCommitDate = (paths) =>
  execFileSync("git", ["log", "-1", "--format=%cs", "--", ...paths], { encoding: "utf8" }).trim();

const unknown = routes.filter((route) => !(route in routeSources));
if (unknown.length) throw new Error(`Add these routes to routeSources in scripts/pages-export.mjs: ${unknown.join(", ")}`);

const entries = Object.keys(routeSources)
  .filter((route) => routes.includes(route))
  .map((route) => {
    const lastmod = lastCommitDate([...routeSources[route], ...sharedSources]);
    return `  <url>\n    <loc>${SITE}/${route ? `${route}/` : ""}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  });
await writeFile(
  join(root, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`,
);
for (const [route, destination] of Object.entries(redirects)) {
  const url = `${SITE}/${destination ? `${destination}/` : ""}`;
  await mkdir(join(root, route), { recursive: true });
  await writeFile(
    join(root, route, "index.html"),
    `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=${url}"><link rel="canonical" href="${url}"><meta name="robots" content="noindex"><title>Przekierowanie</title></head><body><p>Przejdź do <a href="${url}">${url}</a>.</p></body></html>`,
  );
}
// The studio's MCP server reads its prices from here.
await writeFile(join(root, "offer.json"), JSON.stringify(packages));
await writeFile(join(root, ".nojekyll"), "");
