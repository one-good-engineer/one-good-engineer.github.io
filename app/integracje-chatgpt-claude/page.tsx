import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../site";
import IntegrationsPage from "./IntegrationsPage";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Integracja z ChatGPT i Claude: serwer MCP dla firmy",
  description: "Serwery MCP, wtyczki ChatGPT, konektory Claude i MCP Apps dla Twojego produktu. Audyt 2 900 zł, integracja od 14 900 zł netto.",
  alternates: {canonical: "/integracje-chatgpt-claude/", languages: {pl: "/integracje-chatgpt-claude/", en: "/en/chatgpt-claude-integrations/", "x-default": "/en/chatgpt-claude-integrations/"}},
  openGraph: {title: "Integracja z ChatGPT i Claude: serwer MCP dla firmy", description: "Serwery MCP, wtyczki ChatGPT, konektory Claude i MCP Apps dla Twojego produktu. Audyt 2 900 zł, integracja od 14 900 zł netto.", locale: "pl_PL", url: "/integracje-chatgpt-claude/", images: [INTEGRATIONS_OG_IMAGE.pl]},
  twitter: {card: "summary_large_image", title: "Integracja z ChatGPT i Claude: serwer MCP dla firmy", description: "Serwery MCP, wtyczki ChatGPT, konektory Claude i MCP Apps dla Twojego produktu. Audyt 2 900 zł, integracja od 14 900 zł netto.", images: [INTEGRATIONS_OG_IMAGE.pl.url]},
};

export default function Page() {
  return <IntegrationsPage locale="pl" />;
}
