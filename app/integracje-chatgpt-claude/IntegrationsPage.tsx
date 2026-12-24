import {apiUrl} from "../blog/ApiGuide";
import {costUrl} from "../blog/CostGuide";
import {brand, email, Footer, TopBar, type Locale} from "../SiteChrome";
import {SITE} from "../site";
import ChatDemo from "./ChatDemo";
import IntegrationForm from "./IntegrationForm";
import {currency, packages, packageUrl, pluginUrl} from "./packages.ts";

type Pair = readonly [string, string];

export const articleUrl = {pl: "/blog/produkt-w-chatgpt-claude-gemini/", en: "/en/blog/product-in-chatgpt-claude-gemini/"} as const;

const curl = `curl -s https://agentrynku.pl/api/mcp \\
  -H 'Content-Type: application/json' \\
  -H 'Accept: application/json, text/event-stream' \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`;

const copy = {
  pl: {
    nav: [["Platformy", "#platformy"], ["Cennik", "#cennik"], ["Dowód", "#dowod"], ["Pytania", "#pytania"], ["Poradnik", articleUrl.pl]] as readonly Pair[],
    eyebrow: "Integracje z ChatGPT, Claude i Gemini", title: "Klient pyta ChatGPT. Niech odpowie Twój produkt.",
    sub: "Buduję serwery MCP, wtyczki i interaktywne karty, dzięki którym asystent AI korzysta z Twoich danych i odsyła klienta do Ciebie.",
    primary: "Opisz swój produkt", secondary: "Zobacz ceny", qualifier: "Audyt 2 900 zł netto, integracja od 14 900 zł netto. Dla SaaS, sklepów, serwisów z danymi i firm z rezerwacją online.",
    surfacesTitle: "Jeden serwer, kilka miejsc, w których może Cię znaleźć agent.", surfacesIntro: "Rdzeń jest wspólny: serwer MCP. Różnią się opakowanie, zasady i to, czy platforma sama zaproponuje Cię użytkownikowi. Stan na 22 grudnia 2026.",
    surfacesHead: ["Gdzie", "Co dostarczam", "Jak trafiasz do użytkownika"],
    surfaces: [
      ["ChatGPT", "Wtyczka: serwer MCP, skille i opcjonalne karty", "Zgłoszenie i weryfikacja OpenAI. Najlepsze wtyczki mogą być proponowane w rozmowie."],
      ["Claude", "Konektor w katalogu oraz wtyczka ze skillami", "Przegląd Anthropic. Konektor z katalogu może być podpowiadany, gdy pasuje do zadania. Dodany ręcznie, nigdy."],
      ["Gemini", "Ten sam serwer MCP, bez osobnej wersji", "W Gemini Enterprise podłącza go administrator. Publicznego zgłoszenia do zwykłej aplikacji Gemini nie znalazłem."],
      ["Cursor, VS Code, Claude Code", "Serwer MCP, skill i instrukcja instalacji", "Oficjalny rejestr MCP i Twoja dokumentacja. Kluczowe, gdy sprzedajesz API."],
    ],
    surfacesLink: "Wymagania każdej platformy, ze źródłami",
    pricesTitle: "Cztery zakresy, ceny netto.", pricesIntro: "Dokładną cenę i termin podaję po obejrzeniu API lub bazy, przed startem. Kod i konta w katalogach należą do Ciebie.", apiLink: "MCP czy API: czego potrzebujesz", costLink: "Od czego zależy cena serwera MCP",
    proofTitle: "Najpierw zrobiłem to na własnym produkcie.", proofBody: "Agent Rynku to mój serwis z danymi giełdowymi. Przeszedł recenzję i jest w katalogu Claude. Jego serwer MCP działa publicznie, więc możesz go sprawdzić bez rozmowy ze mną. Wklej to polecenie do terminala albo podaj adres serwera swojemu asystentowi.",
    proof: [["92", "narzędzia na jednym serwerze"], ["6", "działa bez logowania, reszta po zgodzie OAuth"], ["2", "zwracają interaktywną kartę MCP App"]] as readonly Pair[],
    proofListing: "Zobacz wpis w katalogu Claude", proofLink: "Zobacz serwer Agenta Rynku", pluginLink: "Dodaj wtyczkę tego studia",
    marketTitle: "Mały kanał, który szybko rośnie.",
    market: [["1,18%", "ruchu na stronach pochodziło w listopadzie 2026 z platform AI, o 263% więcej niż rok wcześniej. Próba: 101 574 witryny.", "SE Ranking", "https://seranking.com/blog/ai-traffic-research-study/"], ["94 z 181", "narzędzi dla programistów w moim zestawieniu ma już odpowiadający serwer MCP. Pomiar z 22 grudnia 2026.", "Let Agents In", "https://letagentsin.com/report"]],
    limitsTitle: "Czego nie obiecuję.",
    limits: [["Akceptacji w katalogu", "Decyduje platforma. Poprawki po uwagach recenzenta są w cenie pakietów Start i Pełna integracja."], ["Konkretnego ruchu", "Mierzę wywołania i wejścia z rozmów. Prognozy bez danych nie podam."], ["Sprzedaży subskrypcji w ChatGPT", "OpenAI jej zabrania. Wtyczka obsługuje klienta, a plan kupuje on wcześniej u Ciebie."], ["Sensu w każdej firmie", "Jeśli nie masz danych ani akcji, po które warto wracać, lepsza będzie dobra strona. Powiem to po audycie."]] as readonly Pair[],
    faqTitle: "Pytania przed startem.",
    faq: [
      ["Czym jest serwer MCP?", "To interfejs, przez który asystent AI wywołuje funkcje Twojego produktu: szuka, sprawdza dostępność, pobiera dane albo zapisuje. MCP jest otwartym standardem, więc ten sam serwer działa w ChatGPT, Claude i innych klientach."],
      ["Czym różni się MCP App od zwykłego serwera MCP?", "Serwer zwraca dane, z których model układa tekst. MCP App dodaje interaktywny widok w rozmowie: kartę, wykres, formularz albo przycisk w Twojej marce."],
      ["Czy potrzebuję API?", "Nie musisz go mieć. Serwer może korzystać z bazy danych albo z eksportu, ale istniejące API skraca pracę."],
      ["Czy to bezpieczne?", "Zaczynamy od odczytu danych publicznych. Dane klienta wymagają jego logowania i zgody, a zapis jest osobnym uprawnieniem."],
      ["Czy to zastąpi SEO?", "Nie. Asystenty nadal czytają strony i wyniki wyszukiwania. Integracja działa wtedy, gdy klient potrzebuje świeżych danych albo wykonania czynności, czego sama strona nie da."],
    ] as readonly Pair[],
    formTitle: "O co klient powinien móc zapytać?", formBody: "Podaj adres produktu i jedno takie pytanie. Odpiszę, czy integracja ma sens i od czego bym zaczął.",
    footer: "Integracje z ChatGPT i Claude · MCP · wtyczki · skille", trademarks: "ChatGPT, Claude i Gemini to znaki towarowe ich właścicieli. One Good Engineer jest niezależnym wykonawcą.",
    serviceName: "Integracje z ChatGPT, Claude i Gemini", serviceDescription: "Audyt, serwery MCP, wtyczki, skille i MCP Apps, dzięki którym asystenty AI korzystają z produktu klienta.",
  },
  en: {
    nav: [["Platforms", "#platforms"], ["Pricing", "#pricing"], ["Proof", "#proof"], ["Questions", "#questions"], ["Guide", articleUrl.en]] as readonly Pair[],
    eyebrow: "ChatGPT, Claude and Gemini integrations", title: "Your customer asks ChatGPT. Let your product answer.",
    sub: "I build MCP servers, plugins and interactive cards that let AI assistants use your data and send the customer back to you.",
    primary: "Describe your product", secondary: "See prices", qualifier: "Audit €690, integration from €3,500, net. For SaaS, shops, data services and companies with online booking.",
    surfacesTitle: "One server, several places where an agent can find you.", surfacesIntro: "The core is shared: an MCP server. The packaging, the rules and whether the platform suggests you on its own are different. As of 22 December 2026.",
    surfacesHead: ["Where", "What I deliver", "How you reach the user"],
    surfaces: [
      ["ChatGPT", "A plugin: MCP server, skills and optional cards", "Submission and OpenAI review. The strongest plugins may be suggested in conversation."],
      ["Claude", "A directory connector and a plugin with skills", "Anthropic review. A directory connector can be suggested when it fits the task. A manually added one never is."],
      ["Gemini", "The same MCP server, no separate version", "In Gemini Enterprise an administrator connects it. I found no public submission route for the regular Gemini app."],
      ["Cursor, VS Code, Claude Code", "MCP server, skill and install instructions", "The official MCP registry and your documentation. Essential when you sell an API."],
    ],
    surfacesLink: "Requirements of each platform, with sources",
    pricesTitle: "Four scopes, net prices.", pricesIntro: "You get the exact price and date after I look at the API or database, before work starts. The code and directory accounts belong to you.", apiLink: "MCP vs API: which one you need", costLink: "What an MCP server costs and why",
    proofTitle: "I did it on my own product first.", proofBody: "Agent Rynku is my stock market data service. It passed review and is listed in the Claude directory. Its MCP server is public, so you can check it without talking to me. Paste this command into a terminal, or give the server address to your assistant.",
    proof: [["92", "tools on one server"], ["6", "work without signing in, the rest after OAuth consent"], ["2", "return an interactive MCP App card"]] as readonly Pair[],
    proofListing: "See the Claude directory listing", proofLink: "See the Agent Rynku server", pluginLink: "Add this studio's plugin",
    marketTitle: "A small channel that is growing fast.",
    market: [["1.18%", "of website traffic came from AI platforms in November 2026, up 263% in a year. Sample: 101,574 websites.", "SE Ranking", "https://seranking.com/blog/ai-traffic-research-study/"], ["94 of 181", "developer tools in my corpus already have an MCP server that responds. Measured on 22 December 2026.", "Let Agents In", "https://letagentsin.com/report"]],
    limitsTitle: "What I do not promise.",
    limits: [["Directory approval", "The platform decides. Fixes after reviewer comments are included in Launch and Full integration."], ["A traffic figure", "I measure calls and visits from conversations. I will not give a forecast without data."], ["Selling subscriptions inside ChatGPT", "OpenAI prohibits it. The plugin serves the customer, who buys the plan on your site beforehand."], ["That every company needs this", "If you have no data or actions worth coming back for, a good website is the better buy. I will say so after the audit."]] as readonly Pair[],
    faqTitle: "Questions before we start.",
    faq: [
      ["What is an MCP server?", "An interface through which an AI assistant calls functions of your product: search, check availability, fetch data or save something. MCP is an open standard, so the same server works in ChatGPT, Claude and other clients."],
      ["How is an MCP App different from a plain MCP server?", "A server returns data that the model turns into text. An MCP App adds an interactive view inside the conversation: a card, chart, form or button in your brand."],
      ["Do I need an API?", "Not necessarily. The server can use a database or an export, though an existing API shortens the work."],
      ["Is it safe?", "We start with read access to public data. Customer data requires their sign-in and consent, and writing is a separate permission."],
      ["Does it replace SEO?", "No. Assistants still read pages and search results. An integration works when the customer needs fresh data or an action, which a page alone cannot provide."],
    ] as readonly Pair[],
    formTitle: "What should a customer be able to ask?", formBody: "Give me the product address and one such question. I will reply whether an integration makes sense and where I would start.",
    footer: "ChatGPT and Claude integrations · MCP · plugins · skills", trademarks: "ChatGPT, Claude and Gemini are trademarks of their owners. One Good Engineer is an independent contractor.",
    serviceName: "ChatGPT, Claude and Gemini integrations", serviceDescription: "Audits, MCP servers, plugins, skills and MCP Apps that let AI assistants use a client's product.",
  },
} as const;

const ids = {
  pl: {surfaces: "platformy", prices: "cennik", proof: "dowod", faq: "pytania", form: "kontakt"},
  en: {surfaces: "platforms", prices: "pricing", proof: "proof", faq: "questions", form: "contact"},
} as const;

const schema = (locale: Locale) => {
  const c = copy[locale];
  const url = `${SITE}${packageUrl[locale]}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service", "@id": `${url}#service`, name: c.serviceName, description: c.serviceDescription, url,
        serviceType: ["MCP server development", "ChatGPT plugin development", "Claude connector development", "MCP Apps"],
        provider: {"@type": "ProfessionalService", name: `${brand} & Co.`, url: SITE, email, address: {"@type": "PostalAddress", addressLocality: "Kraków", addressCountry: "PL"}},
        offers: packages[locale].map(({name, amount, startsFrom, monthly, body}) => ({
          "@type": "Offer", name, description: body,
          priceSpecification: {
            "@type": monthly ? "UnitPriceSpecification" : "PriceSpecification", [startsFrom ? "minPrice" : "price"]: amount,
            priceCurrency: currency[locale], valueAddedTaxIncluded: false, ...(monthly ? {unitCode: "MON"} : {}),
          },
        })),
      },
      {"@type": "FAQPage", "@id": `${url}#faq`, mainEntity: c.faq.map(([name, text]) => ({"@type": "Question", name, acceptedAnswer: {"@type": "Answer", text}}))},
    ],
  };
};

export default function IntegrationsPage({locale}: {locale: Locale}) {
  const c = copy[locale];
  const id = ids[locale];
  const other = locale === "pl" ? "en" : "pl";
  return (
    <div className="site-shell automation-shell integrations" lang={locale}>
      <div className="noise" aria-hidden="true" />
      <TopBar locale={locale} nav={c.nav} langHref={packageUrl[other]} langLabel={other.toUpperCase()} />
      <main>
        <section className="integrations-hero section-pad">
          <div>
            <p className="eyebrow"><span className="status-dot" />{c.eyebrow}</p>
            <h1>{c.title}</h1>
            <p className="automation-hero-sub">{c.sub}</p>
            <div className="hero-actions"><a className="button button-primary" href={`#${id.form}`}>{c.primary}<span>↓</span></a><a className="button button-ghost" href={`#${id.prices}`}>{c.secondary}</a></div>
            <p className="automation-qualifier">{c.qualifier}</p>
          </div>
          <ChatDemo locale={locale} />
        </section>

        <section className="integrations-section section-pad" id={id.surfaces}>
          <div className="section-head"><h2>{c.surfacesTitle}</h2><p>{c.surfacesIntro}</p></div>
          <table className="surface-table">
            <thead><tr>{c.surfacesHead.map((label) => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>{c.surfaces.map(([where, what, how]) => <tr key={where}><th scope="row">{where}</th><td data-label={c.surfacesHead[1]}>{what}</td><td data-label={c.surfacesHead[2]}>{how}</td></tr>)}</tbody>
          </table>
          <p className="surface-links"><a className="text-link" href={articleUrl[locale]}>{c.surfacesLink}<span aria-hidden="true">→</span></a><a className="text-link" href={apiUrl[locale]}>{c.apiLink}<span aria-hidden="true">→</span></a></p>
        </section>

        <section className="integrations-section integrations-prices section-pad" id={id.prices}>
          <div className="section-head"><h2>{c.pricesTitle}</h2><p>{c.pricesIntro} <a href={costUrl[locale]}>{c.costLink}</a></p></div>
          <div className="price-list">
            {packages[locale].map((item) => (
              <article key={item.name}>
                <div className="price-name"><h3>{item.name}</h3><p><strong>{item.price}</strong> {item.unit}</p></div>
                <p>{item.body}</p>
                <ul>{item.outputs.map((output) => <li key={output}>{output}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="integrations-section integrations-proof section-pad" id={id.proof}>
          <div><h2>{c.proofTitle}</h2><p>{c.proofBody}</p><a className="text-link" href="https://claude.ai/directory/agent-rynku" target="_blank" rel="noreferrer">{c.proofListing}<span aria-hidden="true">↗</span></a><br /><a className="text-link" href="https://agentrynku.pl/mcp" target="_blank" rel="noreferrer">{c.proofLink}<span aria-hidden="true">↗</span></a><br /><a className="text-link" href={pluginUrl[locale]}>{c.pluginLink}<span aria-hidden="true">→</span></a></div>
          <div className="proof-terminal"><pre><code>{curl}</code></pre><dl>{c.proof.map(([value, label]) => <div key={label}><dt>{value}</dt><dd>{label}</dd></div>)}</dl></div>
        </section>

        <section className="integrations-section integrations-market section-pad">
          <h2>{c.marketTitle}</h2>
          {c.market.map(([value, body, source, href]) => <p key={value}><strong>{value}</strong><span>{body} <a href={href} target="_blank" rel="noreferrer">{source}</a></span></p>)}
        </section>

        <section className="integrations-section integrations-limits section-pad">
          <h2>{c.limitsTitle}</h2>
          <dl>{c.limits.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>
        </section>

        <section className="faq section-pad" id={id.faq}>
          <div className="section-head compact"><h2>{c.faqTitle}</h2></div>
          <dl className="faq-list">{c.faq.map(([question, answer]) => <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>)}</dl>
        </section>

        <section className="automation-consultation section-pad" id={id.form}>
          <div className="consultation-copy"><h2>{c.formTitle}</h2><p>{c.formBody}</p><p className="contact-boundary">{c.trademarks}</p></div>
          <IntegrationForm locale={locale} />
        </section>
      </main>
      <Footer locale={locale} line={c.footer} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema(locale))}} />
    </div>
  );
}
