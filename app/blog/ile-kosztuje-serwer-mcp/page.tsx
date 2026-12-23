import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../site";
import CostGuide, {costMeta, costUrl} from "../CostGuide";

export const dynamic = "force-static";

const meta = costMeta("pl");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: costUrl.pl, languages: {...costUrl, "x-default": costUrl.en}},
  openGraph: {...meta, type: "article", locale: "pl_PL", url: costUrl.pl, images: [INTEGRATIONS_OG_IMAGE.pl]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.pl.url]},
};

export default function Page() {
  return <CostGuide locale="pl" />;
}
