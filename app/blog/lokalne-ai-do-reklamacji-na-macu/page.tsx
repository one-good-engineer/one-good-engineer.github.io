import type {Metadata} from "next";
import {Footer, TopBar} from "../../SiteChrome";
import {OG_IMAGE, SITE} from "../../site";

/* The three fixed-size demo photographs are already compressed static assets. */
/* eslint-disable @next/next/no-img-element */

export const dynamic = "force-static";

const path = "/blog/lokalne-ai-do-reklamacji-na-macu/";

export const metadata: Metadata = {
  title: {absolute: "Lokalne AI do reklamacji: PoC na Macu ze zdjęciami, RAG i kontrolą"},
  description: "Jak zbudowaliśmy lokalny PoC obsługi reklamacji na Macu: zdjęcia, wyszukiwanie procedur RAG, ustrukturyzowany wynik, reguły i akceptacja człowieka.",
  keywords: ["AI do reklamacji", "lokalne AI na Macu", "RAG dla firmy", "lokalny LLM", "automatyzacja reklamacji", "proof of concept AI"],
  alternates: {canonical: path, languages: {pl: path, "x-default": path}},
  openGraph: {
    type: "article",
    title: "Lokalne AI do reklamacji: działający PoC na Macu",
    description: "Zdjęcia, RAG, reguły biznesowe, akceptacja człowieka i dziennik audytowy w jednym demonstratorze.",
    locale: "pl_PL",
    url: path,
    images: [OG_IMAGE.pl],
  },
};

const scenarios = [
  {id: "RMA-1042", image: "/blog/lokalne-ai-reklamacje/sterownik.jpg", alt: "Syntetyczne zdjęcie luźnego złącza sterownika użyte w demonstratorze reklamacji", title: "Kompletna sprawa w limicie", body: "Zgłoszenie ma numer zamówienia, dwa zdjęcia i wartość 179 zł. Pracownik może sprawdzić szkic i zatwierdzić dalszy krok."},
  {id: "RMA-1043", image: "/blog/lokalne-ai-reklamacje/wyswietlacz.jpg", alt: "Syntetyczne zdjęcie uszkodzonego wyświetlacza użyte w demonstratorze reklamacji", title: "Kwota wymaga właściciela", body: "Dokumenty są kompletne, ale wartość 349 zł przekracza limit pracownika. Kod blokuje akcję niezależnie od tekstu modelu."},
  {id: "RMA-1044", image: "/blog/lokalne-ai-reklamacje/czujnik.jpg", alt: "Syntetyczne zdjęcie czujnika hamowania użyte w demonstratorze reklamacji", title: "Brakuje dowodów", body: "Nie ma numeru zamówienia i drugiego zdjęcia. System przygotowuje prośbę o uzupełnienie, zamiast zgadywać decyzję."},
] as const;

const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: "Lokalne AI do reklamacji: PoC na Macu ze zdjęciami, RAG i kontrolą",
  description: "Opis lokalnego demonstratora obsługi reklamacji dla małej firmy.",
  datePublished: "2026-09-14",
  dateModified: "2026-09-14",
  inLanguage: "pl-PL",
  image: scenarios.map(item => `${SITE}${item.image}`),
  author: {"@type": "Person", name: "Krystian Gwizdała", url: "https://krystian-gwizdala.github.io/"},
  publisher: {"@type": "Organization", name: "One Good Engineer & Co.", url: SITE},
  mainEntityOfPage: `${SITE}${path}`,
};

export default function LocalComplaintAIArticle() {
  return <div className="site-shell blog-article" lang="pl">
    <div className="noise" aria-hidden="true" />
    <TopBar locale="pl" nav={[["Problem", "#problem"], ["Przepływ", "#przeplyw"], ["Scenariusze", "#scenariusze"], ["Pomiar", "#pomiar"], ["Oferta", "/prywatne-ai/"]]} langHref={path} langLabel="PL" langOf="pl" />
    <main>
      <article>
        <header className="article-hero section-pad">
          <p className="eyebrow"><span className="status-dot" />PoC · prywatne AI · 14 września 2026</p>
          <h1>Lokalne AI do obsługi reklamacji. Co działa poza samym promptowaniem?</h1>
          <p className="article-lead">Zbudowaliśmy demonstrator dla fikcyjnego serwisu, który działa na Macu, czyta zgłoszenie ze zdjęciami, znajduje procedurę, przygotowuje szkic odpowiedzi i zatrzymuje działanie, gdy brakuje dowodów albo uprawnień.</p>
          <div className="article-disclosure"><strong>Ujawnienie</strong><p>To nasz własny demonstrator i materiał opisujący usługę. Dane, osoby, produkty i zdjęcia są syntetyczne. Nie przedstawiamy go jako wdrożenia klienta ani dowodu oszczędności.</p></div>
        </header>

        <section className="article-section section-pad" id="problem">
          <p className="kicker">Punkt wyjścia</p>
          <h2>Reklamacja jest procesem, a nie pytaniem do chatbota.</h2>
          <div className="article-columns"><p>Wiadomość klienta może być niepełna. Zdjęcia trzeba powiązać ze sprawą. Odpowiedź powinna wynikać z aktualnej procedury, a decyzja finansowa z limitu przypisanego do roli. Model językowy może pomóc z tekstem, lecz nie powinien sam ustalać polityki firmy.</p><p>Dlatego PoC rozdziela zadania probabilistyczne od deterministycznych. LLM podsumowuje i redaguje. Wyszukiwarka wskazuje źródło. Zwykły kod sprawdza kompletność, kwotę oraz rolę. Człowiek zatwierdza skutek.</p></div>
        </section>

        <section className="article-section article-flow-section section-pad" id="przeplyw">
          <div><p className="kicker">Architektura demonstratora</p><h2>Sześć kroków, które można osobno testować.</h2><p>PoC używa lokalnego Ollama, modelu Qwen 3.5 4B oraz lokalnych embeddingów. Na MacBooku Pro z M4 Pro i 24 GB pamięci cały profil modeli zajmuje około 4 GB. To informacja o demonstratorze, nie obietnica wydajności produkcyjnej.</p></div>
          <ol className="article-flow"><li><span>01</span><strong>Zgłoszenie i zdjęcia</strong><small>wejście z fikcyjnego helpdesku</small></li><li><span>02</span><strong>RAG</strong><small>właściwy fragment procedury</small></li><li><span>03</span><strong>LLM</strong><small>podsumowanie i szkic w JSON</small></li><li><span>04</span><strong>Policy engine</strong><small>dowody, limit 200 zł, rola</small></li><li><span>05</span><strong>Człowiek</strong><small>zatwierdzenie albo eskalacja</small></li><li><span>06</span><strong>Audyt</strong><small>czas, aktor, sprawa i powód</small></li></ol>
        </section>

        <section className="article-section section-pad" id="scenariusze">
          <p className="kicker">Trzy przypadki testowe</p>
          <h2>System ma umieć powiedzieć „stop”.</h2>
          <p className="article-intro">Każdy scenariusz sprawdza inną granicę procesu. Fotografie zostały wygenerowane na potrzeby demonstratora i nie zawierają danych klientów, marek ani numerów seryjnych.</p>
          <div className="scenario-grid">{scenarios.map(item => <figure key={item.id}><img src={item.image} alt={item.alt} width="508" height="508" loading="lazy" decoding="async" /><figcaption><span>{item.id}</span><h3>{item.title}</h3><p>{item.body}</p></figcaption></figure>)}</div>
        </section>

        <section className="article-section article-boundary section-pad">
          <p className="kicker">Co robi model, a co zwykły kod?</p>
          <div className="boundary-grid"><article><h2>LLM pomaga z językiem.</h2><ul><li>porządkuje wiadomość klienta;</li><li>proponuje kategorię i pilność;</li><li>przygotowuje szkic odpowiedzi;</li><li>pracuje na fragmencie procedury znalezionym przez RAG.</li></ul></article><article><h2>Kod pilnuje zasad.</h2><ul><li>wymaga numeru zamówienia;</li><li>sprawdza liczbę załączników;</li><li>porównuje kwotę z limitem roli;</li><li>blokuje przycisk i zapisuje powód.</li></ul></article></div>
        </section>

        <section className="article-section section-pad" id="pomiar">
          <p className="kicker">Od demo do pilota</p>
          <h2>Bez próbki prawdziwych spraw nie ma wyniku biznesowego.</h2>
          <div className="measure-grid"><article><strong>50 do 100</strong><span>reprezentatywnych spraw ocenianych według jednego klucza</span></article><article><strong>Jakość</strong><span>zgodność ze źródłem, błędy krytyczne i poprawki człowieka</span></article><article><strong>Czas</strong><span>czas całej sprawy przed i po, a nie tylko odpowiedź modelu</span></article><article><strong>Koszt</strong><span>model, infrastruktura, utrzymanie i praca nad poprawkami</span></article></div>
          <p className="article-note">Nie zmierzyliśmy jeszcze oszczędności u klienta, więc nie publikujemy sztucznego procentu. Demo potwierdza przepływ, reguły i możliwość uruchomienia lokalnie. Pilot ma dopiero odpowiedzieć, czy rozwiązanie opłaca się w konkretnym procesie.</p>
        </section>

        <section className="article-cta section-pad"><p className="kicker">Jeden proces, mierzalny pilot</p><h2>Masz podobny proces z dokumentami, zdjęciami lub powtarzalnymi zgłoszeniami?</h2><p>Możemy porównać wersję lokalną, biznesowe API i architekturę hybrydową na tej samej próbce. Wynikiem będzie działający PoC oraz decyzja oparta na jakości, czasie, koszcie i ryzyku.</p><div className="hero-actions"><a className="button button-primary" href="/prywatne-ai/#konsultacja">Opisz proces<span>→</span></a><a className="button button-ghost" href="/lokalne-ai-dla-firm/">Lokalnie czy API?</a></div></section>
      </article>
    </main>
    <Footer locale="pl" line="Prywatne AI · PoC na Macu · RAG · proces reklamacji" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
  </div>;
}
