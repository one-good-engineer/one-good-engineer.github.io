import type {Metadata} from "next";
import {Footer, TopBar} from "../SiteChrome";
import {OG_IMAGE, SITE} from "../site";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: {absolute: "Lokalny model AI dla firmy: kiedy wybrać lokalnie, API lub hybrydę"},
  description: "Praktyczne porównanie lokalnego LLM, prywatnej chmury i biznesowego API. Koszt, bezpieczeństwo danych, jakość, sprzęt i sposób wykonania pilota AI w firmie.",
  keywords: ["lokalny AI dla firm", "lokalny LLM", "AI on-premise", "model językowy na własnym serwerze", "prywatne AI", "LLM dla firmy", "lokalne AI czy API"],
  alternates: {canonical: "/lokalne-ai-dla-firm/", languages: {pl: "/lokalne-ai-dla-firm/", "x-default": "/lokalne-ai-dla-firm/"}},
  openGraph: {title: "Lokalny model AI dla firmy: lokalnie, API czy hybrydowo?", description: "Porównanie kosztu, jakości i bezpieczeństwa trzech architektur AI dla firmy.", locale: "pl_PL", url: "/lokalne-ai-dla-firm/", images: [OG_IMAGE.pl]},
};

const options = [
  {name: "Model lokalny lub on-premise", when: "Twardy wymóg pozostawienia danych w infrastrukturze, praca offline albo duży i stabilny wolumen prostych zadań.", tradeoff: "Pełna odpowiedzialność za sprzęt, aktualizacje, monitoring, wydajność i jakość modelu."},
  {name: "Biznesowe API", when: "Najważniejsza jest jakość, szybki start, obsługa obrazów i mały lub zmienny wolumen.", tradeoff: "Trzeba sprawdzić umowę, retencję, region przetwarzania i zachowanie każdego używanego endpointu."},
  {name: "Architektura hybrydowa", when: "Dokumenty, uprawnienia i reguły mają pozostać lokalnie, ale trudniejsze zadania wymagają mocniejszego modelu.", tradeoff: "System potrzebuje klasyfikacji danych, redakcji wrażliwych pól i jawnego routingu między modelami."},
] as const;

const questions = [
  ["Czy dane mogą opuścić infrastrukturę?", "Jeżeli nie, wybór lokalny może wynikać z umowy lub polityki, niezależnie od kosztu."],
  ["Czy zadanie jest wąskie i testowalne?", "Klasyfikacja, ekstrakcja pól i odpowiedzi z procedur są łatwiejsze dla małego modelu niż złożone rozumowanie."],
  ["Ile operacji wykonamy miesięcznie?", "Przy małym wolumenie API zwykle wygrywa brakiem kosztu bezczynnego sprzętu. Przy dużym i stałym obciążeniu warto policzyć on-premise."],
  ["Jaki błąd jest dopuszczalny?", "Im większy koszt błędu, tym ważniejsze są źródła, deterministyczne reguły, testy i zgoda człowieka."],
  ["Kto będzie utrzymywał system?", "Serwer lokalny potrzebuje właściciela aktualizacji, backupu, monitoringu, bezpieczeństwa i procedury awarii."],
] as const;

const schema = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "Lokalny model AI dla firmy: kiedy wybrać lokalnie, API lub hybrydę",
  description: "Praktyczne porównanie lokalnego LLM, prywatnej chmury i biznesowego API dla firm.",
  inLanguage: "pl-PL",
  author: {"@type": "Person", name: "Krystian Gwizdała", url: "https://krystian-gwizdala.github.io/"},
  publisher: {"@type": "Organization", name: "One Good Engineer & Co.", url: SITE},
  mainEntityOfPage: `${SITE}/lokalne-ai-dla-firm/`,
};

export default function LocalAIForBusiness() {
  return <div className="site-shell local-ai-guide" lang="pl">
    <div className="noise" aria-hidden="true" />
    <TopBar locale="pl" nav={[["Porównanie", "#porownanie"], ["Koszt", "#koszt"], ["Test", "#test"], ["Oferta prywatnego AI", "/prywatne-ai/"], ["Automatyzacje", "/automatyzacje/"]]} langHref="/lokalne-ai-dla-firm/" langLabel="PL" langOf="pl" />
    <main>
      <article>
        <header className="guide-hero section-pad">
          <p className="eyebrow"><span className="status-dot" />Poradnik dla firm · aktualizacja 2026</p>
          <h1>Lokalny model AI dla firmy: kiedy ma sens, a kiedy lepiej użyć API?</h1>
          <p className="guide-lead">Dla większości małych firm biznesowe API jest na początku tańsze i daje lepszą jakość. Lokalny LLM wygrywa przy twardym wymogu danych, pracy offline albo dużym, przewidywalnym wolumenie zadania, które mały model wykonuje wystarczająco dobrze.</p>
          <div className="guide-verdict"><strong>Najczęstsza dobra odpowiedź</strong><p>Hybryda: dokumenty, uprawnienia, reguły i audyt pozostają po stronie firmy. Zewnętrzny model dostaje tylko minimalny kontekst, jeżeli polityka danych na to pozwala.</p></div>
        </header>

        <section className="guide-section section-pad" id="porownanie">
          <div className="section-head"><div><p className="kicker">Trzy architektury</p><h2>Wybór wynika z procesu, nie z hasła „prywatne”.</h2></div><p>Lokalność nie gwarantuje bezpieczeństwa, a chmura nie oznacza automatycznie używania danych do trenowania. Liczy się pełny przepływ danych i odpowiedzialność operacyjna.</p></div>
          <div className="architecture-grid">{options.map((option, index) => <article key={option.name}><span>0{index + 1}</span><h3>{option.name}</h3><h4>Kiedy ma sens</h4><p>{option.when}</p><h4>Koszt wyboru</h4><p>{option.tradeoff}</p></article>)}</div>
        </section>

        <section className="guide-section guide-dark section-pad">
          <div className="section-head compact"><div><p className="kicker">Szybka decyzja</p><h2>Kiedy wybrać lokalny LLM?</h2></div></div>
          <ul className="decision-list"><li><strong>Dane nie mogą opuścić sieci.</strong><span>Wymaga tego umowa, polityka klienta albo odseparowane środowisko.</span></li><li><strong>System musi działać bez internetu.</strong><span>Na hali, w terenie lub w sieci bez dostępu do usług zewnętrznych.</span></li><li><strong>Zadanie jest powtarzalne.</strong><span>Model klasyfikuje, wyciąga pola, porządkuje tekst lub odpowiada z ograniczonej procedury.</span></li><li><strong>Wolumen jest duży i stabilny.</strong><span>Sprzęt jest rzeczywiście wykorzystywany, a nie czeka przez większość miesiąca.</span></li><li><strong>Firma ma właściciela infrastruktury.</strong><span>Ktoś odpowiada za aktualizacje, logi, backup, bezpieczeństwo i awarie.</span></li></ul>
        </section>

        <section className="guide-section section-pad" id="koszt">
          <div className="section-head"><div><p className="kicker">Ekonomia</p><h2>Porównuj koszt skończonej sprawy.</h2></div><p>Cena tokena jest tylko jednym składnikiem. Najpierw zmierz liczbę spraw, długość kontekstu, wymagany model i czas człowieka poświęcony na poprawki.</p></div>
          <div className="cost-equations"><article><span>API</span><code>liczba spraw × tokeny wejścia i wyjścia + narzędzia + storage</code></article><article><span>Lokalnie</span><code>sprzęt ÷ okres użycia + energia + administracja + monitoring + awarie + redundancja</code></article></div>
          <p className="guide-callout">Mac lub mały komputer dobrze nadaje się do PoC i pracy jednej osoby. Nie staje się przez to produkcyjnym serwerem dla wielu użytkowników. Wydajność, równoległość i procedurę awarii trzeba zmierzyć osobno.</p>
        </section>

        <section className="guide-section guide-questions section-pad">
          <div className="section-head compact"><div><p className="kicker">Pięć pytań</p><h2>Co ustalić przed zakupem sprzętu lub wyborem dostawcy?</h2></div></div>
          <ol>{questions.map(([title, body], index) => <li key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></li>)}</ol>
        </section>

        <section className="guide-section section-pad" id="test">
          <div className="section-head"><div><p className="kicker">Benchmark zamiast opinii</p><h2>Przetestuj wszystkie warianty na tych samych sprawach.</h2></div><p>Dobry pilot używa 50 do 100 legalnie udostępnionych, reprezentatywnych przypadków i jednego sposobu oceny dla każdego modelu.</p></div>
          <div className="benchmark-grid"><article><strong>Jakość</strong><p>Poprawność, zgodność ze źródłem, błędy krytyczne i odsetek szkiców zaakceptowanych bez poprawek.</p></article><article><strong>Operacje</strong><p>Czas odpowiedzi p50 i p95, równoległość, dostępność, zachowanie po błędzie i czas obsługi człowieka.</p></article><article><strong>Dane</strong><p>Zakres wysyłanych informacji, retencja, region, uprawnienia, logi oraz możliwość usunięcia danych.</p></article><article><strong>Koszt</strong><p>Koszt jednej zakończonej sprawy razem ze sprzętem, API, utrzymaniem i pracą potrzebną do poprawienia wyniku.</p></article></div>
        </section>

        <section className="guide-sources section-pad"><h2>Źródła i dalsza lektura</h2><p>Warunki usług zmieniają się. Przed wdrożeniem trzeba sprawdzić aktualną dokumentację konkretnego produktu i endpointu.</p><ul><li><a href="https://docs.ollama.com/faq" target="_blank" rel="noreferrer">Ollama: lokalne przetwarzanie i wyłączenie funkcji chmurowych</a></li><li><a href="https://developers.openai.com/api/docs/guides/your-data" target="_blank" rel="noreferrer">OpenAI API: retencja, Zero Data Retention i regiony</a></li><li><a href="https://docs.cloud.google.com/vertex-ai/generative-ai/docs/vertex-ai-zero-data-retention" target="_blank" rel="noreferrer">Google Vertex AI: warunki zerowej retencji</a></li><li><a href="https://privacy.anthropic.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data" target="_blank" rel="noreferrer">Anthropic API: standardowa retencja danych</a></li><li><a href="https://ai.google.dev/gemma/docs/core" target="_blank" rel="noreferrer">Gemma: rozmiary modeli i orientacyjne wymagania pamięci</a></li></ul></section>

        <section className="guide-cta section-pad"><p className="kicker">Audyt jednego procesu</p><h2>Sprawdźmy lokalnie, API i hybrydowo na tych samych danych.</h2><p>Wynikiem jest rekomendacja architektury, kryteria pilota i sposób pomiaru. Rekomendacją może być także gotowe narzędzie lub rezygnacja z wdrożenia.</p><div className="hero-actions"><a className="button button-primary" href="/prywatne-ai/#konsultacja">Opisz proces<span>→</span></a><a className="button button-ghost" href="/prywatne-ai/">Zobacz ofertę prywatnego AI</a></div></section>
      </article>
    </main>
    <Footer locale="pl" line="Lokalne AI · prywatne LLM · RAG · audyt i wdrożenie · Polska" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
  </div>;
}
