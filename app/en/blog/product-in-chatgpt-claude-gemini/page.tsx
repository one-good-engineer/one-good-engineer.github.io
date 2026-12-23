import type {Metadata} from "next";
import {articleUrl} from "../../../integracje-chatgpt-claude/IntegrationsPage";
import {INTEGRATIONS_OG_IMAGE} from "../../../site";
import PlatformGuide, {guideMeta} from "../../../blog/PlatformGuide";

export const dynamic = "force-static";

const meta = guideMeta("en");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: articleUrl.en, languages: {...articleUrl, "x-default": articleUrl.en}},
  openGraph: {...meta, type: "article", locale: "en_US", url: articleUrl.en, images: [INTEGRATIONS_OG_IMAGE.en]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.en.url]},
};

export default function Page() {
  return <PlatformGuide locale="en" />;
}
