import type {Locale} from "../SiteChrome";
import {costUrl} from "./CostGuide";
import GuideArticle, {Table, type GuideCopy} from "./GuideArticle";
import {signInUrl} from "./SignInGuide";
import {surveyUrl} from "./SurveyGuide";

export const apiUrl = {pl: "/blog/mcp-czy-api/", en: "/en/blog/mcp-vs-api/"} as const;

const link = (href: string, label: string) => <a href={href} target="_blank" rel="noreferrer">{label}</a>;

const intro = "https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro";
const toolSearch = "https://code.claude.com/docs/en/mcp#scale-with-mcp-tool-search";
const method = "https://github.com/one-good-engineer/mcp/tree/main/research";
const source = "https://github.com/one-good-engineer/mcp";

const request = `GET /v1/orders/4821
Authorization: Bearer …`;

const tool = `{
  "name": "get_order_status",
  "title": "Order status",
  "description": "Use when a customer asks where an order is. Does not change it.",
  "inputSchema": {
    "type": "object",
    "properties": { "order_number": { "type": "string" } },
    "required": ["order_number"]
  },
  "annotations": {
    "readOnlyHint": true,
    "destructiveHint": false,
    "openWorldHint": false
  }
}`;

const copy: Record<Locale, GuideCopy> = {
  pl: {
    title: "MCP czy API: czego potrzebuje Twój produkt",
    description: "Czym serwer MCP różni się od API, kiedy wystarczy samo API i ile miejsca w rozmowie zajmują narzędzia. Pomiar na 453 serwerach.",
    date: "24 grudnia 2026", author: "Krystian Gwizdała",
    lead: "API wywołuje program, który ktoś wcześniej napisał. Serwer MCP pozwala asystentowi takiemu jak ChatGPT lub Claude samemu znaleźć funkcję i jej użyć. Zwykle działa na Twoim API, więc pytanie brzmi: czy warto go dołożyć.",
    short: "W skrócie",
    shortItems: [
      <>MCP nie zastępuje API. Dodaje do niego opis, z którego korzysta asystent.</>,
      <>Dołóż MCP, gdy klienci chcą używać Twojego produktu w rozmowie z asystentem. Jeśli dane pobiera Twój własny kod, wystarczy API.</>,
      <>Opisy narzędzi zajmują miejsce w rozmowie. Połowa z 453 zbadanych serwerów mieści się w 5,6 tysiąca znaków, ale duże serwery potrzebują kilka razy więcej.</>,
    ],
    sections: [
      {id: "roznice", nav: "Różnice", title: "Czym się różnią", body: <>
        <Table head={["", "API", "Serwer MCP"]} rows={[
          ["Kto wywołuje", "kod programisty", "asystent AI"],
          ["Kto wybiera funkcję", "programista, z góry", "model, w trakcie rozmowy"],
          ["Skąd wiadomo, co robi", "z dokumentacji", "z opisu narzędzia"],
          ["Nowa funkcja", "zmiana w kodzie klienta", "nowe narzędzie na liście"],
          ["Gdzie znajdzie ją klient", "na Twojej stronie", "także w katalogach Claude i ChatGPT"],
        ]} />
        <p>Model może też korzystać z API, jeśli ktoś opisze mu je jako narzędzia w konkretnym programie. {link(intro, "MCP jest otwartym standardem")}, więc robisz to raz dla wielu asystentów. W ChatGPT nowe narzędzie opublikowanej wtyczki działa dopiero po automatycznej kontroli.</p>
      </>},
      {id: "przyklad", nav: "Przykład", title: "Ten sam status zamówienia na dwa sposoby", body: <>
        <p>Przez API programista musi znać adres, numer zamówienia i format odpowiedzi:</p>
        <pre><code>{request}</code></pre>
        <p>W MCP opisujesz funkcję tak, żeby model wiedział, kiedy jej użyć:</p>
        <pre><code>{tool}</code></pre>
        <p>Klient pisze „gdzie jest moja paczka 4821”, a asystent wybiera narzędzie i podaje numer. Pod spodem serwer może wysłać to samo zapytanie do API. Dlatego opis jest tu równie ważny jak kod.</p>
      </>},
      {id: "miejsce", nav: "Koszt opisów", title: "Ile miejsca zajmują narzędzia", body: <>
        <p>Zanim padnie pierwsze pytanie, asystent może dostać nazwy, opisy i parametry wszystkich narzędzi. Zmierzyłem je na 453 publicznych serwerach:</p>
        <Table head={["Liczba narzędzi", "Serwery", "Mediana znaków", "Około tokenów"]} rows={[
          ["1-5", "186", "2 834", "700"],
          ["6-15", "183", "6 985", "1 700"],
          ["16 i więcej", "84", "27 615", "6 900"],
          ["Wszystkie", "453", "5 569", "1 400"],
        ]} />
        <p>Tokeny to przybliżenie: jeden na cztery znaki. Największy serwer miał ponad 425 tysięcy znaków.</p>
        <p>Nie każdy program ładuje wszystko od razu. {link(toolSearch, "Claude Code domyślnie zaczyna od nazw")}, a opisy pobiera, gdy są potrzebne. Mimo to krótsza lista pomaga modelowi wybrać właściwe narzędzie. {link(source, "Mój serwer")} ma cztery narzędzia i około 2,4 tysiąca znaków.</p>
      </>},
      {id: "kiedy", nav: "Kiedy co", title: "Kiedy wystarczy API, a kiedy dołożyć MCP", body: <>
        <p><strong>Zostań przy API, gdy:</strong></p>
        <ul>
          <li>dane pobiera Twoja aplikacja albo system partnera,</li>
          <li>kolejność kroków jest stała i nikt nie musi jej wybierać,</li>
          <li>przesyłasz duże zbiory danych, których nikt nie czyta w rozmowie.</li>
        </ul>
        <p><strong>Dołóż MCP, gdy:</strong></p>
        <ul>
          <li>klienci pytają asystentów o rzeczy, na które odpowiedzą tylko Twoje bieżące dane,</li>
          <li>chcesz, żeby użytkownik wykonał czynność bez wychodzenia z rozmowy,</li>
          <li>zależy Ci na miejscu w katalogach Claude i ChatGPT.</li>
        </ul>
      </>},
      {id: "jak", nav: "Od API do MCP", title: "Jak przejść od API do MCP", body: <>
        <ol>
          <li>Zapisz pięć pytań klientów. Każde narzędzie ma odpowiadać na pytanie, a nie być kopią jednego adresu w API.</li>
          <li>Zacznij od odczytu. Zapis dodaj później, jako osobne narzędzia.</li>
          <li>Zwracaj tylko pola potrzebne do odpowiedzi, a nie całą odpowiedź API.</li>
          <li>Ustaw <a href={surveyUrl.pl}>adnotacje i tytuły</a>. Adnotacji wymagają oba katalogi, a Claude także tytułów.</li>
          <li>Jeśli dane należą do klienta, dodaj <a href={signInUrl.pl}>logowanie OAuth</a>.</li>
        </ol>
        <p>Ceny i to, co je podnosi, opisuje tekst <a href={costUrl.pl}>Ile kosztuje serwer MCP dla firmy</a>.</p>
      </>},
      {id: "metoda", title: "Jak mierzyłem", body: <>
        <p>24 grudnia 2026 pobrałem listy narzędzi z serwerów, które w <a href={surveyUrl.pl}>badaniu adnotacji</a> działały bez logowania. Odpowiedziały 453 z 455. Liczyłem znaki nazwy, opisu i schematu parametrów w zapisie JSON. Nie wywołałem żadnego narzędzia.</p>
        <p>{link(method, "Skrypt i zanonimizowane wyniki")} są na GitHubie.</p>
      </>},
    ],
    ctaTitle: "Sprawdzę, czy MCP ma u Ciebie sens.", ctaBody: "Podaj adres produktu i jedno pytanie, które klient zadałby asystentowi. Odpiszę także wtedy, gdy wystarczy Ci samo API.", ctaButton: "Opisz swój produkt", ctaPrices: "Zakresy i ceny", footer: "Poradnik · MCP czy API",
  },
  en: {
    title: "MCP vs API: which one does your product need?",
    description: "How an MCP server differs from an API, when an API is enough and how much room tools take in a conversation. Measured on 453 servers.",
    date: "24 December 2026", author: "Krystian Gwizdała",
    lead: "An API is called by a program somebody wrote in advance. An MCP server lets an assistant such as ChatGPT or Claude find a function and use it by itself. It usually sits on top of your API, so the question is whether to add one.",
    short: "In short",
    shortItems: [
      <>MCP does not replace an API. It adds a description that an assistant can work from.</>,
      <>Add MCP when customers want to use your product in a conversation with an assistant. If your own code fetches the data, an API is enough.</>,
      <>Tool descriptions take room in the conversation. Half of the 453 servers I measured fit in 5,600 characters, but large servers need several times more.</>,
    ],
    sections: [
      {id: "differences", nav: "Differences", title: "How they differ", body: <>
        <Table head={["", "API", "MCP server"]} rows={[
          ["Who calls it", "a developer’s code", "an AI assistant"],
          ["Who picks the function", "the developer, in advance", "the model, mid-conversation"],
          ["What explains it", "the documentation", "the tool description"],
          ["A new function", "a change in client code", "a new tool in the list"],
          ["Where customers find it", "on your site", "also in the Claude and ChatGPT directories"],
        ]} />
        <p>A model can also use an API if somebody describes it as tools inside one particular program. {link(intro, "MCP is an open standard")}, so you do that once for many assistants. In ChatGPT, a new tool in a published plugin works only after automated checks.</p>
      </>},
      {id: "example", nav: "Example", title: "The same order status, two ways", body: <>
        <p>With an API, a developer has to know the address, the order number and the response format:</p>
        <pre><code>{request}</code></pre>
        <p>In MCP you describe the function so that the model knows when to use it:</p>
        <pre><code>{tool}</code></pre>
        <p>The customer writes “where is my parcel 4821”, and the assistant picks the tool and passes the number. Underneath, the server can send the same request to the API. That is why the description matters as much as the code.</p>
      </>},
      {id: "room", nav: "Cost of descriptions", title: "How much room tools take", body: <>
        <p>Before the first question, an assistant may receive the names, descriptions and parameters of every tool. I measured them on 453 public servers:</p>
        <Table head={["Number of tools", "Servers", "Median characters", "Tokens, roughly"]} rows={[
          ["1-5", "186", "2,834", "700"],
          ["6-15", "183", "6,985", "1,700"],
          ["16 or more", "84", "27,615", "6,900"],
          ["All", "453", "5,569", "1,400"],
        ]} />
        <p>Tokens are an estimate: one for every four characters. The largest server had more than 425,000 characters.</p>
        <p>Not every program loads everything at once. {link(toolSearch, "Claude Code starts with names by default")} and fetches descriptions when it needs them. A shorter list still helps the model pick the right tool. {link(source, "My server")} has four tools and about 2,400 characters.</p>
      </>},
      {id: "when", nav: "When to use which", title: "When an API is enough and when to add MCP", body: <>
        <p><strong>Stay with an API when:</strong></p>
        <ul>
          <li>your own application or a partner’s system fetches the data,</li>
          <li>the steps are fixed and nobody has to choose between them,</li>
          <li>you move large data sets that nobody reads in a conversation.</li>
        </ul>
        <p><strong>Add MCP when:</strong></p>
        <ul>
          <li>customers ask assistants things that only your current data can answer,</li>
          <li>you want users to complete an action without leaving the conversation,</li>
          <li>you want a place in the Claude and ChatGPT directories.</li>
        </ul>
      </>},
      {id: "how", nav: "From API to MCP", title: "How to get from an API to MCP", body: <>
        <ol>
          <li>Write down five customer questions. Each tool should answer a question, not mirror one API address.</li>
          <li>Start with reading. Add writing later, as separate tools.</li>
          <li>Return only the fields the answer needs, not the whole API response.</li>
          <li>Set <a href={surveyUrl.en}>annotations and titles</a>. Both directories require annotations, and Claude also requires titles.</li>
          <li>If the data belongs to a customer, add <a href={signInUrl.en}>OAuth sign-in</a>.</li>
        </ol>
        <p>For prices and what raises them, read <a href={costUrl.en}>How much does an MCP server cost?</a></p>
      </>},
      {id: "method", title: "How I measured", body: <>
        <p>On 24 December 2026 I fetched the tool lists of the servers that worked without sign-in in my <a href={surveyUrl.en}>annotation survey</a>. 453 of 455 answered. I counted the characters of the name, description and input schema as JSON. I called no tools.</p>
        <p>The {link(method, "script and anonymised results")} are on GitHub.</p>
      </>},
    ],
    ctaTitle: "I will check whether MCP makes sense for you.", ctaBody: "Send your product’s address and one question a customer would ask an assistant. I will reply even if an API is all you need.", ctaButton: "Describe your product", ctaPrices: "Scope and prices", footer: "Guide · MCP vs API",
  },
};

export const apiMeta = (locale: Locale) => ({title: copy[locale].title, description: copy[locale].description});

export default function ApiGuide({locale}: {locale: Locale}) {
  return <GuideArticle locale={locale} copy={copy[locale]} urls={apiUrl} published="2026-12-24" />;
}
