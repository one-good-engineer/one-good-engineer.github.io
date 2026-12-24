import type {Locale} from "../SiteChrome";
import {packages, pluginUrl} from "../integracje-chatgpt-claude/packages.ts";
import {signInUrl} from "./SignInGuide";
import {directoryGuideUrl} from "./DirectoryGuide";
import GuideArticle, {Table, type GuideCopy} from "./GuideArticle";

export const costUrl = {pl: "/blog/ile-kosztuje-serwer-mcp/", en: "/en/blog/mcp-server-cost/"} as const;

const link = (href: string, label: string) => <a href={href} target="_blank" rel="noreferrer">{label}</a>;

const ronas = "https://ronasit.com/services/custom-mcp-servers/";
const groovy = "https://www.groovyweb.co/blog/mcp-development-cost";
const workers = "https://developers.cloudflare.com/workers/platform/pricing/";
const source = "https://github.com/one-good-engineer/mcp";
const directory = "https://claude.ai/directory";

const price = (locale: Locale, wanted: "audit" | "launch" | "full" | "care") => packages[locale].find(({id}) => id === wanted)!.price;

const copy: Record<Locale, GuideCopy> = {
  pl: {
    title: "Ile kosztuje serwer MCP dla firmy",
    description: `Prosty serwer MCP ${price("pl", "launch")} netto, z logowaniem ${price("pl", "full")}. Porównanie z cenami innych firm, koszty utrzymania i kiedy nie budować.`,
    date: "23 grudnia 2026", author: "Krystian Gwizdała",
    lead: `Serwer, który tylko odczytuje dane, kosztuje u mnie ${price("pl", "launch")} netto. Wersja z logowaniem klienta i zapisem ${price("pl", "full")}. Poniżej porównuję to z cennikami innych firm i pokazuję, co podnosi wycenę.`,
    short: "W skrócie",
    shortItems: [
      <>Dwie porównane firmy wyceniają prosty serwer od 3 000 i od 8 000 USD.</>,
      <>Najwięcej zmienia logowanie klienta i zapis danych. Liczba narzędzi ma mniejsze znaczenie.</>,
      <>Hosting małego serwera to zwykle najmniejsza pozycja. Większą są poprawki po zmianach platform.</>,
    ],
    sections: [
      {id: "ceny", nav: "Ceny", title: "Ile biorą firmy, które podają ceny", body: <>
        <Table head={["Firma", "Prosty serwer", "Większy zakres"]} rows={[
          ["One Good Engineer (ja)", price("pl", "launch"), price("pl", "full")],
          ["Ronas IT", "od 3 000 USD", "od 6 000 USD"],
          ["Groovy Web", "8 000-18 000 USD", "15 000-30 000 USD"],
        ]} />
        <p>Źródła: {link(ronas, "cennik Ronas IT")} i {link(groovy, "zestawienie Groovy Web")}, odczytane 23 grudnia 2026. Moje ceny są netto. Obie firmy mają też droższe wdrożenia korporacyjne: Ronas IT od 10 000 USD, Groovy Web 30 000-60 000 USD.</p>
        <p>Porównuj zakres, a nie samą kwotę. Prosty serwer Ronas IT łączy 1-2 zasoby lub narzędzia i ma podstawowe uwierzytelnianie. W Groovy Web to połączenie jednego wewnętrznego systemu.</p>
        <p>U mnie prosty serwer oznacza do ośmiu narzędzi tylko do odczytu na Twoim API lub bazie, testy w ChatGPT i Claude oraz komplet zgłoszeniowy do obu katalogów.</p>
      </>},
      {id: "co-podnosi", nav: "Co podnosi cenę", title: "Co podnosi cenę", body: <>
        <ul>
          <li><strong>Logowanie klienta.</strong> Dochodzi <a href={signInUrl.pl}>OAuth</a>, zakresy uprawnień i pilnowanie, żeby nikt nie zobaczył cudzych danych.</li>
          <li><strong>Zapis.</strong> Rezerwacja albo zmiana zamówienia wymaga potwierdzeń i ochrony przed podwójnym wykonaniem.</li>
          <li><strong>Brak gotowego API.</strong> Serwer może czytać z bazy lub eksportu, ale ktoś musi ustalić, co znaczą dane.</li>
          <li><strong>Karty w rozmowie.</strong> Interaktywny widok w Twojej marce to osobny interfejs do zaprojektowania i sprawdzenia.</li>
        </ul>
        <p>Sam kod bywa krótki. Mój {link(source, "publiczny serwer")} ma cztery narzędzia tylko do odczytu, nie wymaga logowania i mieści się w około 540 wierszach, plus 160 wierszy testów. Reszta pracy to opisy narzędzi, próby na prawdziwych pytaniach i wymagania katalogów.</p>
      </>},
      {id: "utrzymanie", nav: "Utrzymanie", title: "Ile kosztuje utrzymanie", body: <>
        <ul>
          <li><strong>Hosting.</strong> Mój serwer działa na Cloudflare Workers. Darmowy plan w {link(workers, "cenniku")} obejmuje 100 000 zapytań dziennie, a płatny zaczyna się od 5 USD miesięcznie. Twoja baza i API to osobny koszt.</li>
          <li><strong>Model AI.</strong> W ChatGPT i Claude rozmowa idzie z konta użytkownika. Płacisz za model dopiero wtedy, gdy Twój serwer sam go wywołuje.</li>
          <li><strong>Katalogi.</strong> Osobnej opłaty za zgłoszenie do katalogu Claude nie ma, ale potrzebny jest płatny plan Claude. Wpis w oficjalnym rejestrze MCP nic mnie nie kosztował.</li>
          <li><strong>Poprawki.</strong> Zmieniają się protokół, zasady katalogów i sposób, w jaki modele wybierają narzędzia. U mnie comiesięczne testy i poprawki kosztują {price("pl", "care")} miesięcznie. Możesz też robić je samodzielnie, bo kod należy do Ciebie.</li>
        </ul>
      </>},
      {id: "kiedy-nie", nav: "Kiedy nie budować", title: "Kiedy nie budować", body: <>
        <ul>
          <li>Twój system ma już gotowy konektor. Sprawdź {link(directory, "katalog Claude")} i ofertę dostawcy.</li>
          <li>Odpowiedzi rzadko się zmieniają. Wystarczy dobra strona, bo asystenci i tak je czytają.</li>
          <li>Nie umiesz podać trzech pytań, które klient zadałby asystentowi o Twój produkt.</li>
        </ul>
        <p>Jeśli nie wiesz, zacznij od audytu za {price("pl", "audit")}. Zadaję asystentom pytania Twoich klientów i mówię, co warto budować, także gdy odradzam.</p>
      </>},
      {id: "wycena", nav: "Wycena", title: "Co przygotować do wyceny", body: <>
        <ol>
          <li>Trzy do pięciu pytań, na które asystent ma odpowiadać.</li>
          <li>Dokumentację API albo opis bazy.</li>
          <li>Informację, czy dane są publiczne, czy należą do klienta.</li>
          <li>Listę czynności, które asystent ma wykonywać, jeśli sam odczyt nie wystarczy.</li>
        </ol>
        <p>Zapytaj każdego wykonawcę, czy cena obejmuje testy w ChatGPT i Claude, zgłoszenia do katalogów i poprawki po uwagach recenzenta. Gotowy serwer sprawdzisz <a href={pluginUrl.pl}>darmową wtyczką</a>, a samo zgłoszenie opisuje tekst <a href={directoryGuideUrl.pl}>Jak dodać konektor (serwer MCP) do katalogu Claude</a>.</p>
      </>},
    ],
    ctaTitle: "Podam cenę dla Twojego produktu.", ctaBody: "Wystarczy adres i jedno pytanie, które zadałby klient. Odpiszę, czy integracja ma sens i od czego zacząć.", ctaButton: "Zapytaj o cenę", ctaPrices: "Zakresy i ceny", footer: "Poradnik · koszt serwera MCP",
  },
  en: {
    title: "How much does an MCP server cost?",
    description: `A simple MCP server costs ${price("en", "launch")} net, one with sign-in ${price("en", "full")}. Other companies’ prices, running costs and when not to build.`,
    date: "23 December 2026", author: "Krystian Gwizdała",
    lead: `I charge ${price("en", "launch")} net for a server that only reads data, and ${price("en", "full")} for one with customer sign-in and writes. Below I compare that with other published prices and show what raises a quote.`,
    short: "In short",
    shortItems: [
      <>The two companies I compare start a simple server at $3,000 and $8,000.</>,
      <>Customer sign-in and writing data change the price most. The number of tools matters less.</>,
      <>Hosting a small server is usually the smallest item. Fixes after platform changes cost more.</>,
    ],
    sections: [
      {id: "prices", nav: "Prices", title: "What companies with public prices charge", body: <>
        <Table head={["Company", "Simple server", "Larger scope"]} rows={[
          ["One Good Engineer (me)", price("en", "launch"), price("en", "full")],
          ["Ronas IT", "from $3,000", "from $6,000"],
          ["Groovy Web", "$8,000-18,000", "$15,000-30,000"],
        ]} />
        <p>Sources: the {link(ronas, "Ronas IT price list")} and the {link(groovy, "Groovy Web breakdown")}, read on 23 December 2026. My prices exclude VAT. Both companies also sell larger enterprise projects: Ronas IT from $10,000, Groovy Web at $30,000-60,000.</p>
        <p>Compare the scope and not only the figure. A simple server from Ronas IT connects 1-2 resources or tools and includes basic authentication. At Groovy Web it connects one internal system.</p>
        <p>For me a simple server means up to eight read-only tools on your API or database, tests in ChatGPT and Claude, and a submission package for both directories.</p>
      </>},
      {id: "what-raises-it", nav: "What raises it", title: "What raises the price", body: <>
        <ul>
          <li><strong>Customer sign-in.</strong> This adds <a href={signInUrl.en}>OAuth</a>, permission scopes and checks that nobody sees another customer’s data.</li>
          <li><strong>Writing.</strong> A booking or an order change needs confirmation and protection against running twice.</li>
          <li><strong>No existing API.</strong> The server can read a database or an export, but somebody has to establish what the data means.</li>
          <li><strong>Cards in the conversation.</strong> An interactive view in your brand is a separate interface to design and test.</li>
        </ul>
        <p>The code itself can be short. My {link(source, "public server")} has four read-only tools, needs no sign-in and fits in about 540 lines, plus 160 lines of tests. The rest of the work is tool descriptions, trials on real questions and directory requirements.</p>
      </>},
      {id: "running-costs", nav: "Running costs", title: "What it costs to run", body: <>
        <ul>
          <li><strong>Hosting.</strong> My server runs on Cloudflare Workers. The free plan on the {link(workers, "price list")} covers 100,000 requests a day, and the paid one starts at $5 a month. Your database and API are a separate cost.</li>
          <li><strong>The AI model.</strong> In ChatGPT and Claude the conversation runs on the user’s account. You pay for a model only if your server calls one itself.</li>
          <li><strong>Directories.</strong> The Claude directory has no separate submission fee, but you need a paid Claude plan to submit. My entry in the official MCP Registry cost nothing.</li>
          <li><strong>Fixes.</strong> The protocol, the directory rules and the way models pick tools all change. I charge {price("en", "care")} a month for monthly tests and fixes. You can also do them yourself, because the code is yours.</li>
        </ul>
      </>},
      {id: "when-not-to", nav: "When not to", title: "When not to build one", body: <>
        <ul>
          <li>Your system already has a connector. Check the {link(directory, "Claude directory")} and your vendor’s site.</li>
          <li>The answers rarely change. A good website is enough, since assistants read those anyway.</li>
          <li>You cannot name three questions a customer would ask an assistant about your product.</li>
        </ul>
        <p>If you are unsure, start with the {price("en", "audit")} audit. I ask the assistants your customers’ questions and tell you what is worth building, including when the answer is nothing.</p>
      </>},
      {id: "quote", nav: "Quote", title: "What to prepare for a quote", body: <>
        <ol>
          <li>Three to five questions the assistant should answer.</li>
          <li>API documentation or a description of the database.</li>
          <li>Whether the data is public or belongs to a customer.</li>
          <li>The actions the assistant should perform, if reading is not enough.</li>
        </ol>
        <p>Ask every contractor whether the price covers tests in ChatGPT and Claude, directory submissions and fixes after reviewer comments. You can check a finished server with my <a href={pluginUrl.en}>free plugin</a>, and <a href={directoryGuideUrl.en}>How to submit a Claude connector (MCP server) to the directory</a> covers the submission itself.</p>
      </>},
    ],
    ctaTitle: "I will price it for your product.", ctaBody: "Send the address and one question a customer would ask. I will reply whether an integration makes sense and where to start.", ctaButton: "Ask for a price", ctaPrices: "Scope and prices", footer: "Guide · MCP server cost",
  },
};

export const costMeta = (locale: Locale) => ({title: copy[locale].title, description: copy[locale].description});

export default function CostGuide({locale}: {locale: Locale}) {
  return <GuideArticle locale={locale} copy={copy[locale]} urls={costUrl} published="2026-12-23" />;
}
