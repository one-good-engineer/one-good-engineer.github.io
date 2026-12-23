import type {Metadata} from "next";
import {articleUrl} from "../../integracje-chatgpt-claude/IntegrationsPage";
import {INTEGRATIONS_OG_IMAGE} from "../../site";
import PlatformGuide, {guideMeta} from "../PlatformGuide";

export const dynamic = "force-static";

const meta = guideMeta("pl");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: articleUrl.pl, languages: {...articleUrl, "x-default": articleUrl.en}},
  openGraph: {...meta, type: "article", locale: "pl_PL", url: articleUrl.pl, images: [INTEGRATIONS_OG_IMAGE.pl]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.pl.url]},
};

export default function Page() {
  return <PlatformGuide locale="pl" />;
}
