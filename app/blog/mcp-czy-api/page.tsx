import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../site";
import ApiGuide, {apiMeta, apiUrl} from "../ApiGuide";

export const dynamic = "force-static";

const meta = apiMeta("pl");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: apiUrl.pl, languages: {...apiUrl, "x-default": apiUrl.en}},
  openGraph: {...meta, type: "article", locale: "pl_PL", url: apiUrl.pl, images: [INTEGRATIONS_OG_IMAGE.pl]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.pl.url]},
};

export default function Page() {
  return <ApiGuide locale="pl" />;
}
