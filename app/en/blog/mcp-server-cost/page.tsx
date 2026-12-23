import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../../site";
import CostGuide, {costMeta, costUrl} from "../../../blog/CostGuide";

export const dynamic = "force-static";

const meta = costMeta("en");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: costUrl.en, languages: {...costUrl, "x-default": costUrl.en}},
  openGraph: {...meta, type: "article", locale: "en_US", url: costUrl.en, images: [INTEGRATIONS_OG_IMAGE.en]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.en.url]},
};

export default function Page() {
  return <CostGuide locale="en" />;
}
