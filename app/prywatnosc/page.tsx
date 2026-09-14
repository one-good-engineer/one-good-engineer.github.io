import type { Metadata } from "next";
import PrivacyPage from "../PrivacyPage";
import { OG_IMAGE } from "../site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Jakie dane zbiera onegoodengineer.pl: formularz briefu przez Formspree i statystyki odwiedzin przez PostHog w Unii Europejskiej. Podstawy prawne, okresy przechowywania, ciasteczka i sposób wycofania zgody.",
  alternates: {
    canonical: "/prywatnosc/",
    languages: { en: "/en/privacy/", pl: "/prywatnosc/", "x-default": "/prywatnosc/" },
  },
  openGraph: {
    title: "Polityka prywatności · One Good Engineer",
    description: "Co zbieram, na jakiej podstawie i jak długo. Zgodę na statystyki możesz wycofać jednym przyciskiem.",
    locale: "pl_PL",
    url: "/prywatnosc/",
    images: [OG_IMAGE.pl],
  },
};

export default function PolishPrivacy() {
  return <PrivacyPage locale="pl" />;
}
