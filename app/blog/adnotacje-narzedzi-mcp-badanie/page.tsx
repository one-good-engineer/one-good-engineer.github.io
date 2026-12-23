import type {Metadata} from "next";
import {INTEGRATIONS_OG_IMAGE} from "../../site";
import SurveyGuide, {surveyMeta, surveyUrl} from "../SurveyGuide";

export const dynamic = "force-static";

const meta = surveyMeta("pl");

export const metadata: Metadata = {
  ...meta,
  title: {absolute: meta.title},
  alternates: {canonical: surveyUrl.pl, languages: {...surveyUrl, "x-default": surveyUrl.en}},
  openGraph: {...meta, type: "article", locale: "pl_PL", url: surveyUrl.pl, images: [INTEGRATIONS_OG_IMAGE.pl]},
  twitter: {card: "summary_large_image", ...meta, images: [INTEGRATIONS_OG_IMAGE.pl.url]},
};

export default function Page() {
  return <SurveyGuide locale="pl" />;
}
