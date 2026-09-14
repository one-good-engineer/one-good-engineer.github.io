import type {Metadata} from "next";
import {OG_IMAGE, SITE} from "../site";
import PrivateAIPage from "./PrivateAIPage";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Prywatne AI dla firm: audyt, PoC i wdrożenie",
  description: "Prywatne AI i asystent do dokumentów, reklamacji oraz obsługi klienta. Audyt, lokalny PoC, RAG, kontrola dostępu i integracja z procesem firmy.",
  keywords: ["prywatne AI dla firm", "lokalny model językowy dla firmy", "asystent AI do dokumentów", "RAG dla firmy", "AI on-premise Polska", "wdrożenie AI dla MŚP", "AI do reklamacji", "lokalny LLM"],
  alternates: {canonical: "/prywatne-ai/", languages: {pl: "/prywatne-ai/", en: "/en/private-ai/", "x-default": "/prywatne-ai/"}},
  openGraph: {title: "Prywatne AI dla firm: audyt, PoC i wdrożenie · One Good Engineer", description: "Asystent AI do dokumentów i procesów z RAG, uprawnieniami, regułami i akceptacją człowieka.", locale: "pl_PL", url: "/prywatne-ai/", images: [OG_IMAGE.pl]},
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${SITE}/prywatne-ai/#service`,
      name: "Prywatne AI dla firm: audyt, PoC i wdrożenie",
      description: "Audyt procesu, mierzalny PoC lokalnego AI lub RAG, integracja, kontrola dostępu i akceptacja człowieka.",
      serviceType: ["Audyt AI", "Proof of concept AI", "RAG", "Integracja AI"],
      areaServed: {"@type": "Country", name: "Polska"},
      provider: {"@type": "Organization", name: "One Good Engineer & Co.", url: SITE},
      url: `${SITE}/prywatne-ai/`,
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE}/prywatne-ai/#faq`,
      mainEntity: [
        ["Czy prywatne AI musi działać na naszym serwerze?", "Nie. Może działać lokalnie, w prywatnej chmurze albo przez biznesowe API. Wybór zależy od danych, jakości, wolumenu i kosztu utrzymania."],
        ["Czy dane wysyłane do AI służą do trenowania modelu?", "To zależy od dostawcy, produktu, umowy i konfiguracji. Audyt obejmuje przepływ danych, retencję, region przetwarzania i funkcje zapisujące stan."],
        ["Co to jest RAG?", "RAG wyszukuje właściwe fragmenty firmowych dokumentów przed przygotowaniem odpowiedzi, dzięki czemu system może wskazać źródło i uwzględnić uprawnienia użytkownika."],
        ["Czy można uruchomić model AI na Macu?", "Tak. Mały lub średni model może działać na współczesnym Macu i nadaje się do demonstracji lub pracy jednej osoby. Produkcja wymaga osobnego pomiaru."],
        ["Ile trwa pierwszy pilot?", "Pilot jednego dobrze ograniczonego procesu można zwykle przygotować w kilka tygodni. Termin zależy od materiałów, integracji i kryteriów odbioru."],
      ].map(([name, text]) => ({"@type": "Question", name, acceptedAnswer: {"@type": "Answer", text}})),
    },
  ],
};

export default function PrivateAI() {
  return <><PrivateAIPage locale="pl" /><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} /></>;
}
