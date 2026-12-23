import type { Metadata } from "next";
import OfferPage from "../../OfferPage";
import { OG_IMAGE } from "../../site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {absolute: "Web design and online shops for businesses | fixed price"},
  description:
    "Fixed-price websites for businesses in Poland, from 990 PLN with copy, design, SEO, hosting and domain. Three versions in 24 hours, live in 48 hours.",
  keywords: ["web design Poland", "business card website", "company website Poland", "online shop Poland", "fixed price website", "website SEO and hosting", "website maintenance"],
  alternates: {
    canonical: "/en/websites/",
    languages: { en: "/en/websites/", pl: "/strony/", "x-default": "/strony/" },
  },
  openGraph: {
    title: "Web design and online shops for businesses · One Good Engineer",
    description: "Strategy, copy, design, SEO, hosting and domain setup in one service. Static business cards from 990 PLN, three website versions in 24 hours, a company site live in 48 hours, fixed price and ongoing support.",
    locale: "en_US",
    alternateLocale: "pl_PL",
    url: "/en/websites/",
    images: [OG_IMAGE.en],
  },
  twitter: {
    title: "Web design and online shops for businesses · One Good Engineer",
    description: "Strategy, copy, design, SEO, hosting and domain setup in one service. Static business cards from 990 PLN, three website versions in 24 hours, a company site live in 48 hours, fixed price and ongoing support.",
  },
};

export default function Websites() {
  return <OfferPage locale="en" />;
}
