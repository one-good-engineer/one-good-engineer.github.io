import type {Locale} from "../SiteChrome";
import {pluginUrl} from "../integracje-chatgpt-claude/packages.ts";
import {directoryGuideUrl} from "./DirectoryGuide";
import GuideArticle, {Table, type GuideCopy} from "./GuideArticle";

export const surveyUrl = {pl: "/blog/adnotacje-narzedzi-mcp-badanie/", en: "/en/blog/mcp-tool-annotations-survey/"} as const;

const link = (href: string, label: string) => <a href={href} target="_blank" rel="noreferrer">{label}</a>;

const claudeReview = "https://claude.com/docs/connectors/building/review-criteria";
const openaiGuidelines = "https://developers.openai.com/plugins/plugin-guidelines";
const registry = "https://registry.modelcontextprotocol.io";
const method = "https://github.com/one-good-engineer/mcp/tree/main/research";

const action = "https://github.com/one-good-engineer/mcp#github-action";

const ciStep = `- run: npm start &
- uses: one-good-engineer/mcp@check-v1
  with:
    url: http://localhost:3000/mcp`;

const readTool = `{
  "name": "search_orders",
  "title": "Search orders",
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "openWorldHint": false
  }
}`;

const copy: Record<Locale, GuideCopy> = {
  pl: {
    title: "Adnotacje narzędzi MCP: 36% serwerów spełnia zasady Claude i ChatGPT",
    description: "Sprawdziłem 455 publicznych serwerów MCP z oficjalnego rejestru. Wyniki, typowe braki i miejsce, w którym zasady Claude i ChatGPT się rozchodzą.",
    date: "23 grudnia 2026", author: "Krystian Gwizdała",
    lead: "Wylosowałem 800 domen z oficjalnego rejestru MCP i sprawdziłem po jednym serwerze z każdej. 455 pokazało narzędzia bez logowania. Na 36% z nich każde narzędzie ma tytuł i adnotacje wymagane przez oba katalogi.",
    short: "W skrócie",
    shortItems: [
      <>Tytuły i adnotacje wymagane przez Claude ma 44% serwerów, adnotacje wymagane przez ChatGPT 67%, a jedno i drugie 36%.</>,
      <>Najgorzej wypadają duże serwery. Przy 16 i więcej narzędziach zasady obu katalogów spełnia 23%.</>,
      <>Claude i ChatGPT inaczej opisują narzędzia, które tylko coś dodają. 26% serwerów ma komplet adnotacji ChatGPT, a mimo to nie spełnia dosłownego brzmienia zasad Claude.</>,
    ],
    sections: [
      {id: "wyniki", nav: "Wyniki", title: "Wyniki", body: <>
        <Table head={["Co sprawdzałem", "Serwery", "Udział", "Przedział 95%"]} rows={[
          ["Tytuł przy każdym narzędziu", "361 z 455", "79%", "75-83%"],
          ["Tytuły i adnotacje wymagane przez Claude", "199 z 455", "44%", "39-48%"],
          ["Trzy adnotacje wymagane przez ChatGPT", "303 z 455", "67%", "62-71%"],
          ["Zasady obu katalogów", "165 z 455", "36%", "32-41%"],
          ["Ani jednej adnotacji na serwerze", "66 z 455", "15%", "12-18%"],
        ]} />
        <p>Liczy się cały serwer. Jeśli brakuje oznaczenia przy jednym narzędziu z czterdziestu, serwer nie spełnia zasady. Często brakuje niewiele: wśród serwerów z co najmniej dwoma narzędziami, które nie przeszły, co siódmy przy żadnej zasadzie nie miał więcej niż jednego błędnego narzędzia.</p>
      </>},
      {id: "rozmiar", title: "Duże serwery wypadają gorzej", body: <>
        <Table head={["Liczba narzędzi", "Spełnia zasady obu katalogów", "Udział"]} rows={[["1-5", "81 z 187", "43%"], ["6-15", "65 z 184", "35%"], ["16 i więcej", "19 z 84", "23%"]]} />
        <p>Przy dużym serwerze nie poprawiaj adnotacji ręcznie. Wymagaj ich w funkcji, która rejestruje narzędzie, a brak niech przerywa testy.</p>
      </>},
      {id: "roznica", nav: "Różnica", title: "Gdzie Claude i ChatGPT się różnią", body: <>
        <p>Obie platformy pytają, czy narzędzie coś niszczy, ale rozumieją to inaczej.</p>
        <ul>
          <li><strong>Claude:</strong> {link(claudeReview, "kryteria przeglądu")} wymagają <code>readOnlyHint: true</code> przy odczycie i <code>destructiveHint: true</code> przy narzędziach, które zmieniają lub usuwają dane.</li>
          <li><strong>ChatGPT:</strong> {link(openaiGuidelines, "zasady wtyczek")} każą ustawić jawnie trzy adnotacje, a <code>destructiveHint: false</code> dopuszczają przy zapisach, które tylko dodają dane.</li>
        </ul>
        <p>Narzędzie „utwórz notatkę” z dwiema wartościami <code>false</code> jest poprawne dla ChatGPT, ale nie spełnia dosłownego brzmienia zasad Claude. Takie adnotacje miało 119 serwerów, czyli 26%. Nie wiem, czy recenzenci Claude za to odrzucają. Jeśli zgłaszasz serwer do obu katalogów, sprawdź narzędzia zapisujące osobno.</p>
      </>},
      {id: "poprawka", nav: "Poprawka", title: "Jak to poprawić", body: <>
        <p>Narzędzie, które tylko odczytuje dane, spełnia zasady obu katalogów w takiej postaci:</p>
        <pre><code>{readTool}</code></pre>
        <p><code>openWorldHint</code> ustaw na <code>true</code>, gdy narzędzie sięga poza zamknięty zbiór danych, na przykład do internetu. Wartości wynikają z tego, co robi kod. Błędne „tylko odczyt” jest gorsze niż brak adnotacji, bo asystent może wtedy pominąć pytanie o zgodę.</p>
        <p>Żeby błąd nie wrócił, dodaj {link(action, "moją akcję GitHub")} do testów. Przerywa je, gdy któreś narzędzie nie spełnia tych zasad:</p>
        <pre><code>{ciStep}</code></pre>
        <p>Pojedynczy serwer sprawdzisz według tych samych zasad w <a href={pluginUrl.pl}>darmowej wtyczce</a>. Dalsze kroki opisuje tekst <a href={directoryGuideUrl.pl}>Jak dodać konektor (serwer MCP) do katalogu Claude</a>.</p>
      </>},
      {id: "metoda", nav: "Metoda", title: "Jak liczyłem i czego to nie mówi", body: <>
        <p>23 grudnia 2026 {link(registry, "oficjalny rejestr")} miał 102 336 aktywnych serwerów, a 66 962 z nich podawały zdalny adres bez wymaganych nagłówków. Należały do 39 683 domen. Wylosowałem 800 domen, każdą z równą szansą, i po jednym serwerze z każdej. 455 pokazało narzędzia, 281 wymagało logowania, a 64 nie odpowiedziały poprawnie.</p>
        <p>Skrypt wysyłał powitanie i prośbę o listę narzędzi. Żadnego narzędzia nie wywołał. Wyniki 40 serwerów powtórzyłem drugim, niezależnym skryptem i wszystkie się zgadzały.</p>
        <ul>
          <li>Wynik opisuje serwery dostępne bez logowania. O pozostałych nic nie mówi.</li>
          <li>Domena to dwa ostatnie człony adresu. Platforma hostingowa z tysiącami serwerów liczy się więc raz, tak samo jak całe <code>co.uk</code>.</li>
          <li>Sprawdzałem, czy adnotacje są, a nie czy są prawdziwe.</li>
          <li>Większość tych serwerów mogła nigdy nie ubiegać się o miejsce w katalogu. To nie jest wskaźnik odrzuceń.</li>
        </ul>
        <p>{link(method, "Skrypty i zanonimizowane wyniki")} są na GitHubie. Możesz je cytować z linkiem do tej strony.</p>
      </>},
    ],
    ctaTitle: "Mogę poprawić Twój serwer.", ctaBody: "Przeglądam narzędzia, poprawiam opisy i adnotacje, a potem przygotowuję zgłoszenia do katalogów.", ctaButton: "Opisz swój serwer", ctaPrices: "Zakresy i ceny", footer: "Badanie · adnotacje narzędzi MCP",
  },
  en: {
    title: "MCP tool annotations: 36% of servers meet Claude and ChatGPT rules",
    description: "I checked 455 public MCP servers from the official registry. Results, common gaps and the point where the Claude and ChatGPT rules disagree.",
    date: "23 December 2026", author: "Krystian Gwizdała",
    lead: "I drew 800 domains at random from the official MCP Registry and checked one server from each. 455 listed their tools without sign-in. On 36% of those, every tool has the title and annotations that both directories require.",
    short: "In short",
    shortItems: [
      <>44% of servers have the titles and annotations Claude requires, 67% have the annotations ChatGPT requires and 36% have both.</>,
      <>Large servers do worst. Among those with 16 or more tools, 23% meet the rules of both directories.</>,
      <>Claude and ChatGPT describe tools that only add something differently. 26% of servers set every annotation ChatGPT asks for and still do not meet the wording of Claude’s rules.</>,
    ],
    sections: [
      {id: "results", nav: "Results", title: "Results", body: <>
        <Table head={["What I checked", "Servers", "Share", "95% interval"]} rows={[
          ["A title on every tool", "361 of 455", "79%", "75-83%"],
          ["Titles and annotations Claude requires", "199 of 455", "44%", "39-48%"],
          ["The three annotations ChatGPT requires", "303 of 455", "67%", "62-71%"],
          ["Rules of both directories", "165 of 455", "36%", "32-41%"],
          ["No annotations anywhere on the server", "66 of 455", "15%", "12-18%"],
        ]} />
        <p>The whole server counts. If one tool out of forty lacks an annotation, the server does not meet the rule. The gap is often small: among servers with at least two tools that fell short, one in seven had no more than one faulty tool under any rule.</p>
      </>},
      {id: "size", title: "Large servers do worse", body: <>
        <Table head={["Number of tools", "Meets both sets of rules", "Share"]} rows={[["1-5", "81 of 187", "43%"], ["6-15", "65 of 184", "35%"], ["16 or more", "19 of 84", "23%"]]} />
        <p>On a large server, do not fix annotations by hand. Require them in the function that registers a tool, and let a missing one fail the tests.</p>
      </>},
      {id: "difference", nav: "Difference", title: "Where Claude and ChatGPT disagree", body: <>
        <p>Both platforms ask whether a tool is destructive, but they mean different things.</p>
        <ul>
          <li><strong>Claude:</strong> the {link(claudeReview, "review criteria")} require <code>readOnlyHint: true</code> for reads and <code>destructiveHint: true</code> for tools that modify or delete data.</li>
          <li><strong>ChatGPT:</strong> the {link(openaiGuidelines, "plugin guidelines")} want three annotations set explicitly, and allow <code>destructiveHint: false</code> for writes that only add data.</li>
        </ul>
        <p>A “create note” tool with both values set to <code>false</code> is correct for ChatGPT and does not literally meet Claude’s wording. 119 servers, or 26%, had annotations like that. I do not know whether Claude’s reviewers reject for it. If you submit to both directories, check your writing tools separately.</p>
      </>},
      {id: "fix", nav: "Fix", title: "How to fix it", body: <>
        <p>A tool that only reads data meets both sets of rules in this form:</p>
        <pre><code>{readTool}</code></pre>
        <p>Set <code>openWorldHint</code> to <code>true</code> when the tool reaches beyond a closed set of data, for example to the internet. The values follow from what the code does. A wrong “read only” is worse than a missing annotation, because the assistant may then skip asking for consent.</p>
        <p>To keep the gap from coming back, add {link(action, "my GitHub Action")} to your tests. It fails them when a tool breaks these rules:</p>
        <pre><code>{ciStep}</code></pre>
        <p>For a one-off check, my <a href={pluginUrl.en}>free plugin</a> tests your server against the same rules. For the next steps, read <a href={directoryGuideUrl.en}>How to submit a Claude connector (MCP server) to the directory</a>.</p>
      </>},
      {id: "method", nav: "Method", title: "How I counted and what this does not say", body: <>
        <p>On 23 December 2026 the {link(registry, "official registry")} held 102,336 active servers, and 66,962 of them gave a remote address with no required headers. They belonged to 39,683 domains. I drew 800 domains with equal chances, and one server from each. 455 listed tools, 281 required sign-in and 64 did not answer correctly.</p>
        <p>The script sent a handshake and asked for the tool list. It called no tools. I repeated 40 servers with a second, independent script and all of them matched.</p>
        <ul>
          <li>The result describes servers open without sign-in. It says nothing about the others.</li>
          <li>A domain is the last two labels of the address. A hosting platform with thousands of servers therefore counts once, and so does all of <code>co.uk</code>.</li>
          <li>I checked whether annotations exist, not whether they are true.</li>
          <li>Most of these servers may never have applied to a directory. This is not a rejection rate.</li>
        </ul>
        <p>The {link(method, "scripts and anonymised results")} are on GitHub. You may quote them with a link to this page.</p>
      </>},
    ],
    ctaTitle: "I can fix your server.", ctaBody: "I review the tools, correct descriptions and annotations, and prepare the directory submissions.", ctaButton: "Describe your server", ctaPrices: "Scope and prices", footer: "Survey · MCP tool annotations",
  },
};

export const surveyMeta = (locale: Locale) => ({title: copy[locale].title, description: copy[locale].description});

export default function SurveyGuide({locale}: {locale: Locale}) {
  return <GuideArticle locale={locale} copy={copy[locale]} urls={surveyUrl} published="2026-12-23" />;
}
