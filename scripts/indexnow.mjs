// Announces every sitemap URL to IndexNow (Bing, Yandex, Seznam, Naver). Run after a deploy that adds or changes pages.
import { readdir } from "node:fs/promises";
import { SITE } from "../app/site.ts";

const key = (await readdir(new URL("../public/", import.meta.url))).find((name) => /^[0-9a-f]{32}\.txt$/.test(name)).slice(0, -4);
const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
});
console.log(`IndexNow answered ${response.status} for ${urlList.length} URLs`);
if (!response.ok) process.exitCode = 1;
