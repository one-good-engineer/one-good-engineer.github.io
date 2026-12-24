import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../../site";
import SignInGuide, {signInMeta, signInUrl} from "../../../blog/SignInGuide";

export const dynamic = "force-static";

const meta = signInMeta("en");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: signInUrl.en, languages: {...signInUrl, "x-default": signInUrl.en}},
  openGraph: {...meta, type: "article", locale: "en_US", url: signInUrl.en, images: [INTEGRATIONS_OG_IMAGE.en]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.en.url]},
};

export default function Page() {
  return <SignInGuide locale="en" />;
}
