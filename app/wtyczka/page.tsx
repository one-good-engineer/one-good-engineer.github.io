import type {Metadata} from "next";
import {pluginUrl} from "../integracje-chatgpt-claude/packages.ts";
import {INTEGRATIONS_OG_IMAGE} from "../site";
import PluginPage, {pluginMeta} from "./PluginPage";

export const dynamic = "force-static";

const meta = pluginMeta("pl");

export const metadata: Metadata = {
  ...meta,
  alternates: {canonical: pluginUrl.pl, languages: {...pluginUrl, "x-default": pluginUrl.en}},
  openGraph: {...meta, locale: "pl_PL", url: pluginUrl.pl, images: [INTEGRATIONS_OG_IMAGE.pl]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.pl.url]},
};

export default function Page() {
  return <PluginPage locale="pl" />;
}
