import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../site";
import IntegrationsPage from "../../integracje-chatgpt-claude/IntegrationsPage";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {absolute: "ChatGPT plugin, Claude connector and MCP server development"},
  description: "MCP servers, ChatGPT plugins, Claude connectors and MCP Apps for your product. Audit €690, integration from €3,500, net.",
  alternates: {canonical: "/en/chatgpt-claude-integrations/", languages: {pl: "/integracje-chatgpt-claude/", en: "/en/chatgpt-claude-integrations/", "x-default": "/en/chatgpt-claude-integrations/"}},
  openGraph: {title: "ChatGPT plugin, Claude connector and MCP server development", description: "MCP servers, ChatGPT plugins, Claude connectors and MCP Apps for your product. Audit €690, integration from €3,500, net.", locale: "en_US", url: "/en/chatgpt-claude-integrations/", images: [INTEGRATIONS_OG_IMAGE.en]},
  twitter: {card: "summary_large_image", title: "ChatGPT plugin, Claude connector and MCP server development", description: "MCP servers, ChatGPT plugins, Claude connectors and MCP Apps for your product. Audit €690, integration from €3,500, net.", images: [INTEGRATIONS_OG_IMAGE.en.url]},
};

export default function Page() {
  return <IntegrationsPage locale="en" />;
}
