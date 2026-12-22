import type {ReactNode} from "react";
import {articleUrl} from "../integracje-chatgpt-claude/IntegrationsPage";
import {packageUrl} from "../integracje-chatgpt-claude/packages.ts";
import {Footer, TopBar, type Locale} from "../SiteChrome";
import {INTEGRATIONS_OG_IMAGE, SITE} from "../site";

const link = (href: string, label: string) => <a href={href} target="_blank" rel="noreferrer">{label}</a>;

const openaiSubmission = "https://developers.openai.com/plugins/deploy/submission";
const openaiGuidelines = "https://developers.openai.com/apps-sdk/app-submission-guidelines";
const claudeSuggested = "https://claude.com/docs/connectors/building/directory-vs-custom";
const claudeSubmission = "https://claude.com/docs/connectors/building/submission";
const claudeReview = "https://claude.com/docs/connectors/building/review-criteria";
const claudePolicy = "https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy";
const claudePlugins = "https://claude.com/docs/plugins/submit";
const geminiEnterprise = "https://docs.cloud.google.com/gemini/enterprise/docs/connectors/custom-mcp-server/set-up-custom-mcp-server";
const antigravity = "https://developers.googleblog.com/an-important-update-transitioning-gemini-cli-to-antigravity-cli/";
const mcpApps = "https://modelcontextprotocol.io/extensions/apps/overview";
const seRanking = "https://seranking.com/blog/ai-traffic-research-study/";

const toolDescription = `Use this when the user names a company listed on the
Warsaw Stock Exchange (GPW, Poland) and you need its ticker,
ISIN or exact name, for example "Orlen", "PKO", "CD Projekt" ...`;
const trackedLink = `https://agentrynku.pl/asset/KGHM
  ?utm_source=mcp
  &utm_medium=curl
  &utm_content=search_gpw_companies`;

type Copy = {
  title: string; description: string; date: string; lead: string; short: string; shortItems: readonly ReactNode[];
  sections: readonly {id: string; nav?: string; title: string; body: ReactNode}[];
  ctaTitle: string; ctaBody: string; ctaButton: string; ctaPrices: string; footer: string; author: string;
};

const copy: Record<Locale, Copy> = {
  pl: {
    title: "Jak wprowadzić swój produkt do ChatGPT, Claude i Gemini",
    description: "Wymagania katalogów OpenAI i Anthropic, sytuacja w Gemini, MCP Apps i powody odrzuceń. Stan na 22 grudnia 2026, ze źródłami.",
    date: "22 grudnia 2026", author: "Krystian Gwizdała",
    lead: "Potrzebujesz jednego serwera MCP i osobnego zgłoszenia na każdej platformie. Najwięcej zmienia wejście do katalogu, bo dopiero wtedy asystent może zaproponować Twój produkt komuś, kto o nim nie słyszał.",
    short: "W skrócie",
    shortItems: [
      <><strong>Claude:</strong> zgłaszasz konektor do katalogu. Po przyjęciu Claude może go podpowiadać w rozmowie.</>,
      <><strong>ChatGPT:</strong> zgłaszasz wtyczkę z serwerem MCP, skillami albo jednym i drugim. Podpowiadanie jest możliwe, ale OpenAI go nie gwarantuje.</>,
      <><strong>Gemini:</strong> serwer podłącza administrator Gemini Enterprise. Publicznego zgłoszenia do zwykłej aplikacji nie znalazłem.</>,
    ],
    sections: [
      {id: "ruch", nav: "Ruch", title: "Ile jest tego ruchu", body: <>
        <p>W listopadzie 2026 platformy AI odpowiadały za 1,18% ruchu na stronach, o 263% więcej niż rok wcześniej. Tak wynika z {link(seRanking, "badania SE Ranking na 101 574 witrynach")}. To nadal mały kanał i nie zastąpi wyszukiwarki.</p>
        <p>Ta liczba obejmuje kliknięcia w linki. Nie obejmuje sytuacji, w której asystent pobrał dane z Twojego serwera i odpowiedział bez kliknięcia. Takie użycie zobaczysz tylko w logach własnego serwera MCP.</p>
      </>},
      {id: "platformy", nav: "Platformy", title: "Co zgłaszasz i kto decyduje", body: <>
        <h3>Claude</h3>
        <p>Własny serwer MCP każdy może dodać ręcznie, ale dokumentacja Anthropic mówi wprost: {link(claudeSuggested, "konektory spoza katalogu nigdy nie są podpowiadane")}. Te z katalogu mogą być, gdy pasują do zadania użytkownika. Osobnego zapisu nie ma.</p>
        <p>Do {link(claudeSubmission, "zgłoszenia")} przygotuj:</p>
        <ul><li>tytuł i oznaczenie odczytu albo zapisu przy każdym narzędziu,</li><li>OAuth 2.0, jeśli serwer wymaga logowania,</li><li>politykę prywatności, dokumentację i kontakt do wsparcia,</li><li>{link(claudePolicy, "konto testowe z danymi i co najmniej trzy przykłady użycia")}.</li></ul>
        <p>Skille zgłasza się w paczce jako {link(claudePlugins, "wtyczkę")}, z repozytorium na GitHubie, które przed publikacją musi być publiczne. Zdalny serwer MCP zgłaszasz wtedy osobno.</p>
        <h3>ChatGPT</h3>
        <p>W ChatGPT zgłaszasz wtyczkę. Wtyczka może zawierać {link(openaiSubmission, "połączenia MCP, skille albo oba te elementy")}, a interfejs jest opcjonalny. Potrzebujesz:</p>
        <ul><li>zweryfikowanej tożsamości osoby lub firmy oraz domeny,</li><li>pięciu testów pozytywnych i trzech negatywnych,</li><li>nagrania pokazującego działanie,</li><li>polityki prywatności i {link(openaiGuidelines, "konta demo z przykładowymi danymi")}.</li></ul>
        <p>Wtyczki o dużej użyteczności i zadowoleniu użytkowników {link(openaiGuidelines, "mogą dostać lepszą ekspozycję")}, w tym proaktywne podpowiedzi. OpenAI nie podaje progu.</p>
        <h3>Gemini</h3>
        <p>W {link(geminiEnterprise, "Gemini Enterprise")} własny serwer MCP podłącza administrator firmy, dla swojej organizacji. Gemini CLI zostało dla użytkowników indywidualnych {link(antigravity, "zastąpione przez Antigravity CLI")} 18 czerwca 2026, a rozszerzenia działają tam jako wtyczki. Nie znalazłem oficjalnej ścieżki, którą każda firma mogłaby zgłosić produkt do zwykłej aplikacji Gemini.</p>
      </>},
      {id: "warstwy", nav: "Warstwy", title: "Serwer, karta, skill: co do czego służy", body: <>
        <dl><div><dt>Serwer MCP</dt><dd>Udostępnia funkcje i dane. Od niego zaczynasz.</dd></div><div><dt>MCP App</dt><dd>Pokazuje w rozmowie {link(mcpApps, "interaktywny widok HTML")}: kartę, wykres albo formularz. Warto, gdy klient wybiera, porównuje lub ogląda.</dd></div><div><dt>Skill</dt><dd>Uczy agenta kolejności kroków i zasad Twojej branży. Warto, gdy samo wywołanie narzędzia nie wystarcza do dobrego wyniku.</dd></div><div><dt>Wtyczka</dt><dd>Paczka, w której użytkownik instaluje serwer i skille razem.</dd></div></dl>
      </>},
      {id: "odrzucenia", nav: "Odrzucenia", title: "Za co odrzucają zgłoszenia", body: <>
        <p>Anthropic opisuje {link(claudeReview, "kryteria przeglądu")} na podstawie najczęstszych powodów odrzucenia. Wśród nich są:</p>
        <ul><li>jedno narzędzie do wszystkiego, które miesza bezpieczny odczyt z zapisem,</li><li>błędy typu „Internal Server Error” bez wyjaśnienia, co poprawić,</li><li>opisy narzędzi, które reklamują produkt albo każą wywołać narzędzie, o które użytkownik nie prosił.</li></ul>
        <p>OpenAI {link(openaiGuidelines, "zabrania sprzedaży subskrypcji i treści cyfrowych")} we wtyczce, a także pokazywania planów i zachęcania do ich zmiany. Transakcje dotyczą tylko towarów fizycznych. Jeśli zarabiasz na SaaS, wtyczka obsługuje klienta, który ma już konto. Nie może prowadzić go linkiem do zakupu planu.</p>
      </>},
      {id: "praktyka", nav: "Praktyka", title: "Co robię na własnym produkcie", body: <>
        <p>Agent Rynku ma publiczny serwer MCP z danymi warszawskiej giełdy. 22 grudnia 2026 zwracał 92 narzędzia, z czego sześć działało bez logowania. Cztery decyzje przydadzą się w innych produktach.</p>
        <p><strong>Część danych jest dostępna od razu.</strong> Agent dostaje pierwszą odpowiedź bez zakładania konta. Pozostałe narzędzia, od prognoz po portfel, wymagają logowania.</p>
        <p><strong>Opis narzędzia zaczyna się od sytuacji użytkownika.</strong> Model wybiera narzędzie na podstawie opisu, więc nazwa funkcji to za mało:</p>
        <pre><code>{toolDescription}</code></pre>
        <p><strong>Każda odpowiedź niesie link, który da się zmierzyć.</strong> Parametry mówią, z jakiego klienta i narzędzia przyszło wejście:</p>
        <pre><code>{trackedLink}</code></pre>
        <p><strong>Brak danych jest nazwany.</strong> Serwer odróżnia zero od braku informacji. Bez tego model łatwo uzupełni lukę zmyśloną liczbą.</p>
      </>},
      {id: "start", title: "Od czego zacząć", body: <>
        <ol><li>Zapisz dziesięć pytań, które klient zadałby asystentowi, zanim trafi do Ciebie.</li><li>Zadaj je kilka razy w ChatGPT, Claude i Gemini. Zanotuj, kto jest polecany i skąd pochodzą dane.</li><li>Zaznacz te, na które odpowiedzą tylko Twoje świeże dane albo akcja w Twoim systemie.</li><li>Zbuduj narzędzia do trzech najważniejszych. Zacznij od odczytu.</li><li>Dodaj pomiar, potem zgłoś serwer do katalogów.</li></ol>
        <p>Jeśli po trzecim kroku lista jest pusta, nie buduj serwera. Popraw stronę i opisy oferty, bo to je przeczyta asystent.</p>
      </>},
    ],
    ctaTitle: "Mogę to zrobić z Tobą.", ctaBody: "Podaj adres produktu i jedno pytanie, na które powinien odpowiadać. Odpiszę, czy integracja ma sens.", ctaButton: "Opisz swój produkt", ctaPrices: "Zakresy i ceny", footer: "Poradnik · MCP, ChatGPT, Claude i Gemini",
  },
  en: {
    title: "How to get your product into ChatGPT, Claude and Gemini",
    description: "OpenAI and Anthropic directory requirements, the state of Gemini, MCP Apps and rejection reasons. As of 22 December 2026, with sources.",
    date: "22 December 2026", author: "Krystian Gwizdała",
    lead: "You need one MCP server and a separate submission on each platform. Getting into the directory matters most, because only then can an assistant suggest your product to someone who has never heard of it.",
    short: "In short",
    shortItems: [
      <><strong>Claude:</strong> you submit a connector to the directory. Once accepted, Claude can suggest it in conversation.</>,
      <><strong>ChatGPT:</strong> you submit a plugin with an MCP server, skills, or both. Suggestions are possible, but OpenAI does not guarantee them.</>,
      <><strong>Gemini:</strong> a Gemini Enterprise administrator connects the server. I found no public submission route for the regular app.</>,
    ],
    sections: [
      {id: "traffic", nav: "Traffic", title: "How much traffic there is", body: <>
        <p>In November 2026 AI platforms accounted for 1.18% of website traffic, up 263% in a year, according to {link(seRanking, "SE Ranking's study of 101,574 websites")}. It is still a small channel and it will not replace search.</p>
        <p>That figure counts clicks on links. It misses the case where an assistant fetched data from your server and answered without a click. You only see that use in the logs of your own MCP server.</p>
      </>},
      {id: "platforms", nav: "Platforms", title: "What you submit and who decides", body: <>
        <h3>Claude</h3>
        <p>Anyone can add their own MCP server by hand, but Anthropic&apos;s documentation is explicit: {link(claudeSuggested, "connectors outside the directory are never suggested")}. Directory ones can be, when they fit the user&apos;s task. There is no separate opt-in.</p>
        <p>For the {link(claudeSubmission, "submission")}, prepare:</p>
        <ul><li>a title and a read or write annotation on every tool,</li><li>OAuth 2.0 if the server requires sign-in,</li><li>a privacy policy, documentation and a support contact,</li><li>{link(claudePolicy, "a test account with data and at least three usage examples")}.</li></ul>
        <p>Skills are submitted in a bundle as a {link(claudePlugins, "plugin")}, from a GitHub repository that must be public before the listing goes live. A remote MCP server is then submitted separately.</p>
        <h3>ChatGPT</h3>
        <p>In ChatGPT you submit a plugin. It can include {link(openaiSubmission, "MCP connections, skills, or both")}, and the interface is optional. You need:</p>
        <ul><li>a verified individual or business identity, and a verified domain,</li><li>five positive and three negative test cases,</li><li>a video walkthrough,</li><li>a privacy policy and {link(openaiGuidelines, "a demo account with sample data")}.</li></ul>
        <p>Plugins with strong utility and user satisfaction {link(openaiGuidelines, "may be eligible for better distribution")}, including proactive suggestions. OpenAI does not state a threshold.</p>
        <h3>Gemini</h3>
        <p>In {link(geminiEnterprise, "Gemini Enterprise")} a company administrator connects a custom MCP server for their own organisation. For individual users, Gemini CLI was {link(antigravity, "replaced by Antigravity CLI")} on 18 June 2026, and extensions live on there as plugins. I found no official route for any company to submit a product to the regular Gemini app.</p>
      </>},
      {id: "layers", nav: "Layers", title: "Server, card, skill: what each one is for", body: <>
        <dl><div><dt>MCP server</dt><dd>Exposes functions and data. You start here.</dd></div><div><dt>MCP App</dt><dd>Shows an {link(mcpApps, "interactive HTML view")} inside the conversation: a card, chart or form. Worth it when the customer chooses, compares or looks at something.</dd></div><div><dt>Skill</dt><dd>Teaches the agent the order of steps and the rules of your field. Worth it when calling a tool is not enough for a good result.</dd></div><div><dt>Plugin</dt><dd>The package in which a user installs the server and skills together.</dd></div></dl>
      </>},
      {id: "rejections", nav: "Rejections", title: "What gets a submission rejected", body: <>
        <p>Anthropic organises its {link(claudeReview, "review criteria")} around the most common rejection reasons. They include:</p>
        <ul><li>one catch-all tool that mixes safe reads with writes,</li><li>errors such as &quot;Internal Server Error&quot; that do not say what to fix,</li><li>tool descriptions that promote a product or tell the model to call tools the user did not ask for.</li></ul>
        <p>OpenAI {link(openaiGuidelines, "prohibits selling subscriptions and digital content")} inside a plugin, as well as displaying plans and promoting upgrades. Commerce is limited to physical goods. If you earn from SaaS, the plugin serves a customer who already has an account. It cannot link them to a plan checkout.</p>
      </>},
      {id: "practice", nav: "In practice", title: "What I do on my own product", body: <>
        <p>Agent Rynku has a public MCP server with Warsaw Stock Exchange data. On 22 December 2026 it returned 92 tools, six of which worked without signing in. Four decisions carry over to other products.</p>
        <p><strong>Some data is available straight away.</strong> The agent gets a first answer without creating an account. The remaining tools, from forecasts to the portfolio, require sign-in.</p>
        <p><strong>A tool description starts from the user&apos;s situation.</strong> The model picks a tool by its description, so a function name is not enough:</p>
        <pre><code>{toolDescription}</code></pre>
        <p><strong>Every answer carries a link that can be measured.</strong> The parameters say which client and tool a visit came from:</p>
        <pre><code>{trackedLink}</code></pre>
        <p><strong>Missing data is named.</strong> The server separates zero from no information. Without that, a model easily fills the gap with an invented number.</p>
      </>},
      {id: "start", title: "Where to start", body: <>
        <ol><li>Write down ten questions a customer would ask an assistant before reaching you.</li><li>Ask each a few times in ChatGPT, Claude and Gemini. Note who is recommended and where the data comes from.</li><li>Mark the ones that only your fresh data or an action in your system can answer.</li><li>Build tools for the top three. Start with reading.</li><li>Add measurement, then submit the server to the directories.</li></ol>
        <p>If the list is empty after step three, do not build a server. Improve the website and the description of your offer, because that is what the assistant will read.</p>
      </>},
    ],
    ctaTitle: "I can do this with you.", ctaBody: "Give me the product address and one question it should answer. I will reply whether an integration makes sense.", ctaButton: "Describe your product", ctaPrices: "Scopes and prices", footer: "Guide · MCP, ChatGPT, Claude and Gemini",
  },
};

export const guideMeta = (locale: Locale) => ({title: copy[locale].title, description: copy[locale].description});

export default function PlatformGuide({locale}: {locale: Locale}) {
  const c = copy[locale];
  const other = locale === "pl" ? "en" : "pl";
  const url = `${SITE}${articleUrl[locale]}`;
  const offer = packageUrl[locale];
  const schema = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: c.title, description: c.description, datePublished: "2026-12-22", dateModified: "2026-12-22",
    inLanguage: locale === "pl" ? "pl-PL" : "en", image: `${SITE}${INTEGRATIONS_OG_IMAGE[locale].url}`, mainEntityOfPage: url,
    author: {"@type": "Person", name: c.author, url: "https://krystian-gwizdala.github.io/"}, publisher: {"@type": "Organization", name: "One Good Engineer & Co.", url: SITE},
  };
  return (
    <div className="site-shell automation-shell howto-article" lang={locale}>
      <div className="noise" aria-hidden="true" />
      <TopBar locale={locale} nav={[...c.sections.flatMap(({id, nav}) => nav ? [[nav, `#${id}`] as const] : []), [c.ctaPrices, offer]]} langHref={articleUrl[other]} langLabel={other.toUpperCase()} />
      <main className="section-pad">
        <article>
          <header><h1>{c.title}</h1><p className="howto-byline">{c.author} · <time dateTime="2026-12-22">{c.date}</time></p><p className="howto-lead">{c.lead}</p></header>
          <aside className="howto-short"><h2>{c.short}</h2><ul>{c.shortItems.map((item, index) => <li key={index}>{item}</li>)}</ul></aside>
          {c.sections.map(({id, title, body}) => <section id={id} key={id}><h2>{title}</h2>{body}</section>)}
          <footer className="howto-cta"><h2>{c.ctaTitle}</h2><p>{c.ctaBody}</p><div className="hero-actions"><a className="button button-primary" href={`${offer}#${locale === "pl" ? "kontakt" : "contact"}`}>{c.ctaButton}<span>→</span></a><a className="button button-ghost" href={offer}>{c.ctaPrices}</a></div></footer>
        </article>
      </main>
      <Footer locale={locale} line={c.footer} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
    </div>
  );
}
