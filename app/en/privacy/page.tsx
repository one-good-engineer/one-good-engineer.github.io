import type { Metadata } from "next";
import PrivacyPage from "../../PrivacyPage";
import { OG_IMAGE } from "../../site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "What onegoodengineer.pl collects: the brief form through Formspree and visit statistics through PostHog in the European Union. Legal bases, retention, cookies and how to withdraw consent.",
  alternates: {
    canonical: "/en/privacy/",
    languages: { en: "/en/privacy/", pl: "/prywatnosc/", "x-default": "/prywatnosc/" },
  },
  openGraph: {
    title: "Privacy policy · One Good Engineer",
    description: "What I collect, on what basis and for how long. Consent to statistics can be withdrawn with one button.",
    locale: "en_US",
    url: "/en/privacy/",
    images: [OG_IMAGE.en],
  },
};

export default function EnglishPrivacy() {
  return <PrivacyPage locale="en" />;
}
