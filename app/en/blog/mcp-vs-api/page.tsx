import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../../site";
import ApiGuide, {apiMeta, apiUrl} from "../../../blog/ApiGuide";

export const dynamic = "force-static";

const meta = apiMeta("en");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: apiUrl.en, languages: {...apiUrl, "x-default": apiUrl.en}},
  openGraph: {...meta, type: "article", locale: "en_US", url: apiUrl.en, images: [INTEGRATIONS_OG_IMAGE.en]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.en.url]},
};

export default function Page() {
  return <ApiGuide locale="en" />;
}
