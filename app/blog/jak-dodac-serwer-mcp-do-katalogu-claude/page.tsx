import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../site";
import DirectoryGuide, {directoryGuideMeta, directoryGuideUrl} from "../DirectoryGuide";

export const dynamic = "force-static";

const meta = directoryGuideMeta("pl");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: directoryGuideUrl.pl, languages: {...directoryGuideUrl, "x-default": directoryGuideUrl.en}},
  openGraph: {...meta, type: "article", locale: "pl_PL", url: directoryGuideUrl.pl, images: [INTEGRATIONS_OG_IMAGE.pl]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.pl.url]},
};

export default function Page() {
  return <DirectoryGuide locale="pl" />;
}
