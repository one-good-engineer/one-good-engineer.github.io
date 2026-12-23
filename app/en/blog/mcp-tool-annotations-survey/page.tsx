import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../../site";
import SurveyGuide, {surveyMeta, surveyUrl} from "../../../blog/SurveyGuide";

export const dynamic = "force-static";

const meta = surveyMeta("en");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: surveyUrl.en, languages: {...surveyUrl, "x-default": surveyUrl.en}},
  openGraph: {...meta, type: "article", locale: "en_US", url: surveyUrl.en, images: [INTEGRATIONS_OG_IMAGE.en]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.en.url]},
};

export default function Page() {
  return <SurveyGuide locale="en" />;
}
