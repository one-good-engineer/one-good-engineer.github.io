import type {Locale} from "../SiteChrome";
import {pluginUrl} from "../integracje-chatgpt-claude/packages.ts";
import {directoryGuideUrl} from "./DirectoryGuide";
import GuideArticle, {type GuideCopy} from "./GuideArticle";

export const surveyUrl = {pl: "/blog/adnotacje-narzedzi-mcp-badanie/", en: "/en/blog/mcp-tool-annotations-survey/"} as const;

const link = (href: string, label: string) => <a href={href} target="_blank" rel="noreferrer">{label}</a>;

const claudeReview = "https://claude.com/docs/connectors/building/review-criteria";
const openaiSubmission = "https://developers.openai.com/plugins/deploy/submission";
const registry = "https://registry.modelcontextprotocol.io";
const method = "https://github.com/one-good-engineer/mcp/tree/main/research";

const readTool = `{
  "name": "search_orders",
  "title": "Search orders",
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "openWorldHint": false
  }
}`;

const Table = ({head, rows}: {head: readonly string[]; rows: readonly (readonly string[])[]}) => (
  <div className="howto-table"><table><thead><tr>{head.map((cell) => <th scope="col" key={cell}>{cell}</th>)}</tr></thead><tbody>{rows.map(([name, ...cells]) => <tr key={name}><th scope="row">{name}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div>
);

const copy: Record<Locale, GuideCopy> = {
  pl: {
    title: "Adnotacje narzędzi MCP: 37% serwerów spełnia reguły Claude i ChatGPT",
    description: "Sprawdziłem 343 publiczne serwery MCP z oficjalnego rejestru. Wyniki, typowe braki i miejsce, w którym reguły Claude i ChatGPT się rozchodzą.",
    date: "23 grudnia 2026", author: "Krystian Gwizdała",
    lead: "Wylosowałem 600 serwerów z oficjalnego rejestru MCP. Listę narzędzi bez logowania pokazały 343. Tytuły i adnotacje, których wymagają oba katalogi, ma komplet narzędzi na 37% z nich.",
    short: "W skrócie",
    shortItems: [
      <>45% serwerów spełnia reguły Claude dla narzędzi, 64% reguły ChatGPT, a 37% obie.</>,
      <>Im więcej narzędzi, tym gorzej. Przy 16 i więcej narzędziach obie listy reguł spełnia 13% serwerów.</>,
      <>Claude i ChatGPT inaczej opisują narzędzia, które tylko coś dodają. Dlatego 23% serwerów przechodzi u jednego, a u drugiego nie.</>,
    ],
    sections: [
      {id: "wyniki", nav: "Wyniki", title: "Wyniki", body: <>
        <Table head={["Co sprawdzałem", "Serwery", "Udział", "Przedział 95%"]} rows={[
          ["Tytuł przy każdym narzędziu", "271 z 343", "79%", "74-83%"],
          ["Komplet reguł Claude dla narzędzi", "154 z 343", "45%", "40-50%"],
          ["Trzy adnotacje wymagane przez ChatGPT", "220 z 343", "64%", "59-69%"],
          ["Reguły obu katalogów", "127 z 343", "37%", "32-42%"],
          ["Ani jednej adnotacji na serwerze", "64 z 343", "19%", "15-23%"],
        ]} />
        <p>Liczy się cały serwer. Jeśli brakuje oznaczenia przy jednym narzędziu z czterdziestu, serwer nie spełnia reguły. Wśród serwerów, które nie przeszły, co szósty łamał każdą z reguł najwyżej na jednym narzędziu.</p>
      </>},
      {id: "rozmiar", title: "Duże serwery wypadają gorzej", body: <>
        <Table head={["Liczba narzędzi", "Spełnia reguły obu katalogów", "Udział"]} rows={[["1-5", "69 z 151", "46%"], ["6-15", "50 z 131", "38%"], ["16 i więcej", "8 z 61", "13%"]]} />
        <p>Przy dużym serwerze nie poprawiaj adnotacji ręcznie. Wymagaj ich w funkcji, która rejestruje narzędzie, a brak niech przerywa testy.</p>
      </>},
      {id: "roznica", nav: "Różnica", title: "Gdzie Claude i ChatGPT się różnią", body: <>
        <p>Obie platformy pytają, czy narzędzie coś niszczy, ale rozumieją to inaczej.</p>
        <ul>
          <li><strong>Claude:</strong> {link(claudeReview, "kryteria przeglądu")} wymagają <code>readOnlyHint: true</code> przy odczycie i <code>destructiveHint: true</code> przy narzędziach, które zmieniają lub usuwają dane.</li>
          <li><strong>ChatGPT:</strong> {link(openaiSubmission, "instrukcja zgłoszenia")} każe ustawić jawnie trzy adnotacje, a <code>destructiveHint: false</code> dopuszcza przy zapisach, które tylko dodają dane.</li>
        </ul>
        <p>Narzędzie „utwórz notatkę” z dwiema wartościami <code>false</code> jest poprawne dla ChatGPT, a zapisu Claude dosłownie nie spełnia. Taki układ miało 79 serwerów, czyli 23%. Nie wiem, czy recenzenci Claude za to odrzucają. Jeśli zgłaszasz serwer do obu katalogów, sprawdź narzędzia zapisujące osobno.</p>
      </>},
      {id: "poprawka", nav: "Poprawka", title: "Jak to poprawić", body: <>
        <p>Narzędzie, które tylko odczytuje dane, spełnia reguły obu katalogów w takiej postaci:</p>
        <pre><code>{readTool}</code></pre>
        <p><code>openWorldHint</code> ustaw na <code>true</code>, gdy narzędzie sięga poza zamknięty zbiór danych, na przykład do internetu. Wartości wynikają z tego, co robi kod. Błędne „tylko odczyt” jest gorsze niż brak adnotacji, bo asystent może wtedy pominąć pytanie o zgodę.</p>
        <p>Swój serwer sprawdzisz tymi samymi regułami w <a href={pluginUrl.pl}>darmowej wtyczce</a>. Dalsze kroki opisuje tekst <a href={directoryGuideUrl.pl}>Jak dodać serwer MCP do katalogu Claude</a>.</p>
      </>},
      {id: "metoda", nav: "Metoda", title: "Jak liczyłem i czego to nie mówi", body: <>
        <p>23 grudnia 2026 {link(registry, "oficjalny rejestr")} miał 102 336 aktywnych serwerów, a 66 962 z nich podawały zdalny adres bez wymaganych nagłówków. Wylosowałem 600, po jednym na domenę. 343 pokazały narzędzia, 203 wymagały logowania, a 54 nie odpowiedziały poprawnie.</p>
        <p>Skrypt wysyłał powitanie i prośbę o listę narzędzi. Żadnego narzędzia nie wywołał. Wyniki 25 serwerów powtórzyłem drugim, niezależnym skryptem i wszystkie się zgadzały.</p>
        <ul>
          <li>Wynik opisuje serwery dostępne bez logowania. O pozostałych nic nie mówi.</li>
          <li>Platformy hostingowe, na których działa wiele serwerów, liczą się jako jedna domena.</li>
          <li>Sprawdzałem, czy adnotacje są, a nie czy są prawdziwe.</li>
          <li>Większość tych serwerów mogła nigdy nie ubiegać się o miejsce w katalogu. To nie jest wskaźnik odrzuceń.</li>
        </ul>
        <p>{link(method, "Skrypt i zanonimizowane wyniki")} są na GitHubie. Możesz je cytować z linkiem do tej strony.</p>
      </>},
    ],
    ctaTitle: "Mogę poprawić Twój serwer.", ctaBody: "Przeglądam narzędzia, poprawiam opisy i adnotacje, a potem przygotowuję zgłoszenia do katalogów.", ctaButton: "Opisz swój serwer", ctaPrices: "Zakresy i ceny", footer: "Badanie · adnotacje narzędzi MCP",
  },
  en: {
    title: "MCP tool annotations: 37% of servers meet Claude and ChatGPT rules",
    description: "I checked 343 public MCP servers from the official registry. Results, common gaps and the point where the Claude and ChatGPT rules disagree.",
    date: "23 December 2026", author: "Krystian Gwizdała",
    lead: "I drew 600 servers at random from the official MCP Registry. 343 of them list their tools without sign-in. On 37% of those, every tool has the titles and annotations that both directories require.",
    short: "In short",
    shortItems: [
      <>45% of servers meet Claude’s tool rules, 64% meet ChatGPT’s and 37% meet both.</>,
      <>More tools, worse results. Among servers with 16 or more tools, 13% meet both sets of rules.</>,
      <>Claude and ChatGPT describe tools that only add something differently. As a result, 23% of servers pass one and not the other.</>,
    ],
    sections: [
      {id: "results", nav: "Results", title: "Results", body: <>
        <Table head={["What I checked", "Servers", "Share", "95% interval"]} rows={[
          ["A title on every tool", "271 of 343", "79%", "74-83%"],
          ["All of Claude’s tool rules", "154 of 343", "45%", "40-50%"],
          ["The three annotations ChatGPT requires", "220 of 343", "64%", "59-69%"],
          ["Rules of both directories", "127 of 343", "37%", "32-42%"],
          ["No annotations anywhere on the server", "64 of 343", "19%", "15-23%"],
        ]} />
        <p>The whole server counts. If one tool out of forty lacks an annotation, the server does not meet the rule. Among the servers that fell short, one in six broke each rule on one tool at most.</p>
      </>},
      {id: "size", title: "Large servers do worse", body: <>
        <Table head={["Number of tools", "Meets both sets of rules", "Share"]} rows={[["1-5", "69 of 151", "46%"], ["6-15", "50 of 131", "38%"], ["16 or more", "8 of 61", "13%"]]} />
        <p>On a large server, do not fix annotations by hand. Require them in the function that registers a tool, and let a missing one fail the tests.</p>
      </>},
      {id: "difference", nav: "Difference", title: "Where Claude and ChatGPT disagree", body: <>
        <p>Both platforms ask whether a tool is destructive, but they mean different things.</p>
        <ul>
          <li><strong>Claude:</strong> the {link(claudeReview, "review criteria")} require <code>readOnlyHint: true</code> for reads and <code>destructiveHint: true</code> for tools that modify or delete data.</li>
          <li><strong>ChatGPT:</strong> the {link(openaiSubmission, "submission guide")} wants three annotations set explicitly, and allows <code>destructiveHint: false</code> for writes that only add data.</li>
        </ul>
        <p>A “create note” tool with both values set to <code>false</code> is correct for ChatGPT and does not literally meet Claude’s wording. 79 servers, or 23%, were in that position. I do not know whether Claude’s reviewers reject for it. If you submit to both directories, check your writing tools separately.</p>
      </>},
      {id: "fix", nav: "Fix", title: "How to fix it", body: <>
        <p>A tool that only reads data meets both sets of rules in this form:</p>
        <pre><code>{readTool}</code></pre>
        <p>Set <code>openWorldHint</code> to <code>true</code> when the tool reaches beyond a closed set of data, for example to the internet. The values follow from what the code does. A wrong “read only” is worse than a missing annotation, because the assistant may then skip asking for consent.</p>
        <p>Our <a href={pluginUrl.en}>free plugin</a> checks your server against the same rules. For the next steps, read <a href={directoryGuideUrl.en}>How to submit an MCP server to the Claude directory</a>.</p>
      </>},
      {id: "method", nav: "Method", title: "How I counted and what this does not say", body: <>
        <p>On 23 December 2026 the {link(registry, "official registry")} held 102,336 active servers, and 66,962 of them gave a remote address with no required headers. I drew 600, one per domain. 343 listed tools, 203 required sign-in and 54 did not answer correctly.</p>
        <p>The script sent a handshake and asked for the tool list. It called no tools. I repeated 25 servers with a second, independent script and all of them matched.</p>
        <ul>
          <li>The result describes servers open without sign-in. It says nothing about the others.</li>
          <li>Hosting platforms that run many servers count as one domain.</li>
          <li>I checked whether annotations exist, not whether they are true.</li>
          <li>Most of these servers may never have applied to a directory. This is not a rejection rate.</li>
        </ul>
        <p>The {link(method, "script and anonymised results")} are on GitHub. You may quote them with a link to this page.</p>
      </>},
    ],
    ctaTitle: "I can fix your server.", ctaBody: "I review the tools, correct descriptions and annotations, and prepare the directory submissions.", ctaButton: "Describe your server", ctaPrices: "Scope and prices", footer: "Survey · MCP tool annotations",
  },
};

export const surveyMeta = (locale: Locale) => ({title: copy[locale].title, description: copy[locale].description});

export default function SurveyGuide({locale}: {locale: Locale}) {
  return <GuideArticle locale={locale} copy={copy[locale]} urls={surveyUrl} published="2026-12-23" />;
}
