import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../../site";
import DirectoryGuide, {directoryGuideMeta, directoryGuideUrl} from "../../../blog/DirectoryGuide";

export const dynamic = "force-static";

const meta = directoryGuideMeta("en");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: directoryGuideUrl.en, languages: {...directoryGuideUrl, "x-default": directoryGuideUrl.en}},
  openGraph: {...meta, type: "article", locale: "en_US", url: directoryGuideUrl.en, images: [INTEGRATIONS_OG_IMAGE.en]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.en.url]},
};

export default function Page() {
  return <DirectoryGuide locale="en" />;
}
