import {packageUrl, pluginUrl} from "../integracje-chatgpt-claude/packages.ts";
import {email, Footer, legalCompany, TopBar, type Locale} from "../SiteChrome";
import {SITE} from "../site";
import {surveyUrl} from "../blog/SurveyGuide";

export const endpoint = "https://mcp.onegoodengineer.pl/mcp";
const repository = "https://github.com/one-good-engineer/mcp";
const listings = [["Claude", "https://claude.ai/directory/one-good-engineer"], ["MCP Registry", "https://registry.modelcontextprotocol.io/?q=io.github.one-good-engineer%2Fmcp"], ["Glama", "https://glama.ai/mcp/connectors/io.github.one-good-engineer/mcp"], ["Grok Build Directory", "https://grok-build.directory/plugins/one-good-engineer-mcp-directory-check"]] as const;
const claudeCode = `claude plugin marketplace add one-good-engineer/mcp
claude plugin install one-good-engineer@one-good-engineer`;

const copy = {
  pl: {
    meta: {title: "Wtyczka do ChatGPT i Claude: sprawdź swój serwer MCP", description: "Darmowe narzędzie bez logowania. Sprawdza serwer MCP pod wymagania katalogów Claude i ChatGPT oraz podaje listę braków ze źródłami."},
    nav: [["Instalacja", "#install"], ["Przykłady", "#examples"], ["Dane", "#data"], ["Regulamin", "#terms"], ["Integracje", packageUrl.pl]],
    lead: "Podajesz adres serwera MCP. Asystent sprawdza, których oznaczeń brakuje narzędziom, i podaje wymagania katalogów Claude i ChatGPT. Bez konta i za darmo.",
    install: "Instalacja", address: "Adres serwera MCP:",
    steps: [["Claude", "W ustawieniach konektorów dodaj własny konektor i wklej adres powyżej."], ["ChatGPT", "Jeśli Twój plan pozwala na własne serwery MCP, dodaj go w ustawieniach. Wybierz brak uwierzytelniania."], ["Inne programy", "Dodaj zdalny serwer typu HTTP. Nie potrzebuje klucza."]],
    code: "Claude Code instaluje serwer razem ze skillem, który pomaga poprawić braki w kodzie:",
    listed: "Gdzie nas znajdziesz: ", examples: "O co zapytać", prompts: ["Sprawdź, czy serwer https://example.com/mcp jest gotowy do katalogu Claude.", "Czego potrzebuję, żeby zgłosić wtyczkę do ChatGPT?", "Ile kosztuje zbudowanie serwera MCP przez One Good Engineer?"],
    limits: "Narzędzie widzi tylko to, co serwer pokazuje bez logowania. Gdy serwer wymaga logowania, sprawdza, czy asystent potrafi je znaleźć. Nie wywołuje cudzych narzędzi i nie przewiduje decyzji katalogu.", survey: "Wyniki 455 publicznych serwerów",
    data: "Co dzieje się z danymi", dataBody: "Nie zapisuję pytań, adresów ani wyników. Szczegóły są w ", privacy: "polityce prywatności",
    terms: "Regulamin", termsItems: [`Usługę świadczy ${legalCompany}. Jest bezpłatna i nie wymaga konta.`, "Sprawdzaj serwery, do których masz prawo, i nie obchodź limitów zapytań.", "Wynik opisuje opublikowane zasady z podanego dnia. Platformy mogą je zmienić, a decyzja o przyjęciu należy do nich.", "Mogę zmienić lub wyłączyć usługę. Prawa konsumenta wynikające z ustawy pozostają bez zmian."],
    support: "Pomoc", supportBody: "Błąd lub pytanie wyślij na ", code2: "Kod wtyczki", footer: "Wtyczka · serwer MCP bez logowania",
  },
  en: {
    meta: {title: "Plugin for ChatGPT and Claude: check your MCP server", description: "A free tool without sign-in. Checks an MCP server against Claude and ChatGPT directory requirements and lists what is missing, with sources."},
    nav: [["Install", "#install"], ["Examples", "#examples"], ["Data", "#data"], ["Terms", "#terms"], ["Integrations", packageUrl.en]],
    lead: "Give it the address of an MCP server. Your assistant checks which annotations its tools are missing and lists the Claude and ChatGPT directory requirements. Free, with no account.",
    install: "Install", address: "MCP server address:",
    steps: [["Claude", "In connector settings, add a custom connector and paste the address above."], ["ChatGPT", "If your plan allows custom MCP servers, add it in settings. Choose no authentication."], ["Other clients", "Add a remote HTTP server. It needs no key."]],
    code: "Claude Code installs the server together with a skill that helps fix what is missing in your code:",
    listed: "Also listed in: ", examples: "What to ask", prompts: ["Check whether the server at https://example.com/mcp is ready for the Claude directory.", "What do I need to submit a plugin to ChatGPT?", "How much does One Good Engineer charge to build an MCP server?"],
    limits: "The tool sees only what a server shows without sign-in. If the server requires sign-in, it checks whether an assistant can find it. It never calls other people's tools and does not predict a directory's decision.", survey: "Results for 455 public servers",
    data: "What happens to data", dataBody: "I do not store questions, addresses or results. Details are in the ", privacy: "privacy policy",
    terms: "Terms", termsItems: [`The service is provided by ${legalCompany}. It is free and needs no account.`, "Check servers you have the right to check, and do not work around the rate limits.", "A result describes the published rules on the date shown. Platforms can change them, and acceptance is their decision.", "I may change or switch off the service. Statutory consumer rights are unaffected."],
    support: "Support", supportBody: "Send a bug or question to ", code2: "Plugin source", footer: "Plugin · MCP server without sign-in",
  },
} as const;

export const pluginMeta = (locale: Locale) => copy[locale].meta;

export default function PluginPage({locale}: {locale: Locale}) {
  const c = copy[locale];
  const other = locale === "pl" ? "en" : "pl";
  const schema = {
    "@context": "https://schema.org", "@type": "WebApplication", name: c.meta.title, description: c.meta.description, url: `${SITE}${pluginUrl[locale]}`,
    applicationCategory: "DeveloperApplication", operatingSystem: "Web", isAccessibleForFree: true, offers: {"@type": "Offer", price: 0, priceCurrency: "EUR"},
    sameAs: [repository, ...listings.map(([, href]) => href)], publisher: {"@type": "Organization", name: "One Good Engineer & Co.", url: SITE},
  };
  return (
    <div className="site-shell automation-shell howto-article" lang={locale}>
      <div className="noise" aria-hidden="true" />
      <TopBar locale={locale} nav={c.nav} langHref={pluginUrl[other]} langLabel={other.toUpperCase()} />
      <main className="section-pad">
        <article>
          <header><h1>{c.meta.title}</h1><p className="howto-lead">{c.lead}</p></header>
          <section id="install"><h2>{c.install}</h2><p>{c.address}</p><pre><code>{endpoint}</code></pre><dl>{c.steps.map(([name, body]) => <div key={name}><dt>{name}</dt><dd>{body}</dd></div>)}</dl><p className="plugin-code">{c.code}</p><pre><code>{claudeCode}</code></pre><p>{c.listed}{listings.map(([name, href], index) => <span key={name}>{index > 0 && ", "}<a href={href} target="_blank" rel="noreferrer">{name}</a></span>)}.</p></section>
          <section id="examples"><h2>{c.examples}</h2><ul>{c.prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}</ul><p>{c.limits} <a href={surveyUrl[locale]}>{c.survey}</a>.</p></section>
          <section id="data"><h2>{c.data}</h2><p>{c.dataBody}<a href={locale === "pl" ? "/prywatnosc/" : "/en/privacy/"}>{c.privacy}</a>.</p></section>
          <section id="terms"><h2>{c.terms}</h2><ol>{c.termsItems.map((item) => <li key={item}>{item}</li>)}</ol></section>
          <section id="support"><h2>{c.support}</h2><p>{c.supportBody}<a href={`mailto:${email}`}>{email}</a>. <a href={repository} target="_blank" rel="noreferrer">{c.code2}</a>.</p></section>
        </article>
      </main>
      <Footer locale={locale} line={c.footer} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}} />
    </div>
  );
}
