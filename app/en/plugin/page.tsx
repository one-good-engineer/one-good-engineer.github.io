import type {Metadata} from "next";
import {pluginUrl} from "../../integracje-chatgpt-claude/packages.ts";
import {INTEGRATIONS_OG_IMAGE} from "../../site";
import PluginPage, {pluginMeta} from "../../wtyczka/PluginPage";

export const dynamic = "force-static";

const meta = pluginMeta("en");

export const metadata: Metadata = {
  ...meta,
  alternates: {canonical: pluginUrl.en, languages: {...pluginUrl, "x-default": pluginUrl.en}},
  openGraph: {...meta, locale: "en_US", url: pluginUrl.en, images: [INTEGRATIONS_OG_IMAGE.en]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.en.url]},
};

export default function Page() {
  return <PluginPage locale="en" />;
}
