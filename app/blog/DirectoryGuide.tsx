import type {Locale} from "../SiteChrome";
import {pluginUrl} from "../integracje-chatgpt-claude/packages.ts";
import GuideArticle, {type GuideCopy} from "./GuideArticle";

export const directoryGuideUrl = {pl: "/blog/jak-dodac-serwer-mcp-do-katalogu-claude/", en: "/en/blog/submit-mcp-server-to-claude-directory/"} as const;

const link = (href: string, label: string) => <a href={href} target="_blank" rel="noreferrer">{label}</a>;

const portal = "https://claude.ai/directory/manage";
const listing = "https://claude.ai/directory/one-good-engineer";
const submission = "https://claude.com/docs/connectors/building/submission";
const review = "https://claude.com/docs/connectors/building/review-criteria";
const suggested = "https://claude.com/docs/connectors/building/directory-vs-custom";
const policy = "https://support.claude.com/en/articles/13145358-anthropic-software-directory-policy";
const registry = "https://registry.modelcontextprotocol.io";
const glama = "https://glama.ai/mcp/faq";
const pulse = "https://www.pulsemcp.com/submit";
const skills = "https://github.com/one-good-engineer/skills";

const checkPrompt = `Check whether https://mcp.example.com/mcp
is ready for the Claude directory.`;

const copy: Record<Locale, GuideCopy> = {
  pl: {
    title: "Jak dodać konektor (serwer MCP) do katalogu Claude",
    description: "Formularz zgłoszenia krok po kroku, trzy pułapki i lista rzeczy do przygotowania. Z własnego zgłoszenia z 23 grudnia 2026.",
    date: "23 grudnia 2026", author: "Krystian Gwizdała",
    lead: "23 grudnia 2026 zgłosiłem do katalogu Claude własny serwer MCP. Formularz zapowiadał kilka tygodni czekania, a zgoda przyszła w niecałe 20 minut. Opisuję, o co pytają i co po drodze poszło nie tak.",
    short: "W skrócie",
    shortItems: [
      <>Zgłasza się w {link(portal, "panelu na claude.ai")}, z płatnego konta Claude. Formularz ma siedem kroków.</>,
      <>Popraw opisy narzędzi, zanim podłączysz serwer. Po podłączeniu formularz długo pokazuje starą wersję.</>,
      <>Zgoda to nie publikacja. Trzeba jeszcze kliknąć „Publish”.</>,
    ],
    sections: [
      {id: "po-co", nav: "Po co", title: "Po co być w katalogu", body: <>
        <p>Serwer MCP każdy może dodać do Claude ręcznie, wklejając adres. Taki serwer {link(suggested, "nigdy nie jest podpowiadany innym")}. Konektor z katalogu Claude może zaproponować w rozmowie, gdy pasuje do zadania.</p>
      </>},
      {id: "przygotuj", nav: "Przygotuj", title: "Co przygotować przed otwarciem formularza", body: <>
        <ul>
          <li>Publiczny adres serwera, zaczynający się od https.</li>
          <li>Tytuł i oznaczenie <code>readOnlyHint</code> albo <code>destructiveHint</code> przy każdym narzędziu. {link(submission, "Bez tego zgłoszenie nie przejdzie")}.</li>
          <li>Nazwę, jednozdaniowe streszczenie do 200 znaków i opis do 2000 znaków. Ja pisałem po angielsku.</li>
          <li>Publiczne strony: dokumentację i politykę prywatności, a do tego kontakt do wsparcia.</li>
          <li>Trzy przykłady użycia razem z poleceniem, które wpisze recenzent.</li>
          <li>Jeśli serwer wymaga logowania: OAuth 2.0 i {link(policy, "konto testowe z przykładowymi danymi")}.</li>
          <li>Ikonę. Domyślnie katalog bierze faviconę z adresu serwera.</li>
          <li>Adres e-mail, który naprawdę odbiera pocztę. Na niego odpisze zespół katalogu.</li>
        </ul>
        <p>Tytuły i oznaczenia sprawdzisz naszym darmowym serwerem. <a href={pluginUrl.pl}>Dodaj go do Claude</a> i napisz:</p>
        <pre><code>{checkPrompt}</code></pre>
      </>},
      {id: "formularz", nav: "Formularz", title: "Siedem kroków formularza", body: <>
        <ol>
          <li><strong>Source.</strong> Dodajesz serwer jako własny konektor i wskazujesz sposób logowania.</li>
          <li><strong>Content.</strong> Widzisz narzędzia odczytane z serwera, z opisami i oznaczeniami. To samo zobaczy recenzent.</li>
          <li><strong>Listing.</strong> Nazwa, opis, od jednej do pięciu kategorii i linki.</li>
          <li><strong>Test & launch.</strong> Przykłady użycia i potwierdzenie, że każde narzędzie zostało uruchomione. Formularz przyjmuje test w MCP Inspectorze, ale sprawdź serwer także w samym Claude.</li>
          <li><strong>Data handling.</strong> Czyje jest API, czy serwer przetwarza dane o zdrowiu i czy pokazuje treści promocyjne.</li>
          <li><strong>Compliance.</strong> Dane firmy i siedem oświadczeń.</li>
          <li><strong>Review and submit.</strong> Podsumowanie. Przeczytaj je w całości, bo tu wyszedł nasz błąd.</li>
        </ol>
        <p>Szkic istnieje tylko w otwartej karcie przeglądarki. Przeżył odświeżenie strony, ale formularz ostrzega, że znika po zamknięciu karty.</p>
      </>},
      {id: "pulapki", nav: "Pułapki", title: "Trzy rzeczy, które poszły nie tak", body: <>
        <p><strong>Formularz zapamiętał stary opis narzędzia.</strong> Po podłączeniu poprawiłem jedno zdanie na serwerze. Ponowne połączenie i odświeżenie strony nie pomogły. Prawdopodobna przyczyna to nasz własny serwer, który pozwala przechowywać listę narzędzi przez godzinę.</p>
        <p><strong>Ponowne podłączenie zmieniło sposób logowania.</strong> Serwer działa bez konta, a w podsumowaniu pojawiło się wymagane logowanie OAuth. Recenzent szukałby wtedy ekranu logowania, którego nie ma.</p>
        <p><strong>W opisie było polecenie dla modelu.</strong> Napisałem „Do not include personal data”. Jedno z oświadczeń mówi, że opisy nie zawierają instrukcji zachowania modelu, więc usunąłem to zdanie. {link(review, "Kryteria przeglądu")} wymieniają takie instrukcje wśród powodów odrzucenia.</p>
      </>},
      {id: "uslugi", title: "Serwer, który mówi też o Twoich usługach", body: <>
        <p>Katalog zabrania treści reklamowych. Nasz serwer sprawdza cudze serwery, ale zapytany podaje też ofertę studia. W pytaniu o treści promocyjne wybrałem „Other” i napisałem to wprost. Zgłoszenie przeszło.</p>
        <p>To jeden przypadek, a nie reguła. Ujawnienie niczego nie usprawiedliwia: {link(policy, "zasady")} zabraniają reklam i serwerów, które służą głównie promocji. U nas główna funkcja przydaje się bez kupowania czegokolwiek, a oferta pojawia się tylko na pytanie.</p>
      </>},
      {id: "potem", nav: "Potem", title: "Co zrobić po zgodzie", body: <>
        <ol>
          <li>Kliknij „Publish”. Wpis może pojawić się w katalogu dopiero po godzinie. {link(listing, "Nasz wygląda tak")}.</li>
          <li>Opublikuj serwer w {link(registry, "oficjalnym rejestrze MCP")}. Pod nazwą <code>io.github.*</code> zrobisz to z GitHub Actions bez dodatkowych kluczy.</li>
          <li>Poczekaj na Glamę. {link(glama, "Importuje wpisy z rejestru")}, zwykle w ciągu godziny.</li>
          <li>PulseMCP na razie pomiń. {link(pulse, "Nie przyjmuje nowych zgłoszeń")} i sam odsyła do rejestru.</li>
          <li>Zaglądaj do panelu. Pokazuje, ile kont użyło narzędzi i jaki procent wywołań kończy się błędem.</li>
        </ol>
        <p>Całą procedurę zapisałem też jako {link(skills, "darmowy skill dla agentów")}, który przygotuje zgłoszenie w Twoim repozytorium.</p>
      </>},
    ],
    ctaTitle: "Mogę to zrobić za Ciebie.", ctaBody: "Podaj adres serwera albo produktu. Odpiszę, czego brakuje do zgłoszenia.", ctaButton: "Opisz swój produkt", ctaPrices: "Zakresy i ceny", footer: "Poradnik · katalog Claude i serwery MCP",
  },
  en: {
    title: "How to submit a Claude connector (MCP server) to the directory",
    description: "The submission form step by step, three traps and a list of what to prepare. From my own submission on 23 December 2026.",
    date: "23 December 2026", author: "Krystian Gwizdała",
    lead: "On 23 December 2026 I submitted my own MCP server to the Claude directory. The form warned of a few weeks of waiting, and approval came in under 20 minutes. Here is what it asks and what went wrong on the way.",
    short: "In short",
    shortItems: [
      <>You submit in {link(portal, "the claude.ai portal")}, from a paid Claude account. The form has seven steps.</>,
      <>Fix your tool descriptions before you connect the server. Afterwards the form keeps showing the old version for a long time.</>,
      <>Approval is not publication. You still have to click “Publish”.</>,
    ],
    sections: [
      {id: "why", nav: "Why", title: "Why be in the directory", body: <>
        <p>Anyone can add an MCP server to Claude by pasting its address. Such a server is {link(suggested, "never suggested to other people")}. Claude can propose a connector from the directory when it fits the task.</p>
      </>},
      {id: "prepare", nav: "Prepare", title: "What to prepare before opening the form", body: <>
        <ul>
          <li>A public server address that starts with https.</li>
          <li>A title and a <code>readOnlyHint</code> or <code>destructiveHint</code> annotation on every tool. {link(submission, "They are required")}.</li>
          <li>A name, a one-liner of up to 200 characters and a description of up to 2,000. I wrote mine in English.</li>
          <li>Public pages for documentation and privacy, plus a support contact.</li>
          <li>Three use cases, each with the prompt a reviewer will type.</li>
          <li>If the server requires sign-in: OAuth 2.0 and {link(policy, "a test account with sample data")}.</li>
          <li>An icon. By default the directory takes the favicon from the server’s address.</li>
          <li>An email address that really receives mail. The directory team replies there.</li>
        </ul>
        <p>Our free server checks the titles and annotations. <a href={pluginUrl.en}>Add it to Claude</a> and type:</p>
        <pre><code>{checkPrompt}</code></pre>
      </>},
      {id: "form", nav: "The form", title: "The seven steps of the form", body: <>
        <ol>
          <li><strong>Source.</strong> You add the server as a custom connector and state how people sign in.</li>
          <li><strong>Content.</strong> You see the tools read from the server, with descriptions and annotations. The reviewer sees the same.</li>
          <li><strong>Listing.</strong> Name, description, one to five categories and links.</li>
          <li><strong>Test & launch.</strong> Use cases, and a confirmation that every tool has been run. The form accepts a test in MCP Inspector, but check the server in Claude itself too.</li>
          <li><strong>Data handling.</strong> Who owns the API, whether the server handles health data and whether it shows promoted content.</li>
          <li><strong>Compliance.</strong> Company details and seven acknowledgements.</li>
          <li><strong>Review and submit.</strong> A summary. Read all of it, because this is where our mistake showed up.</li>
        </ol>
        <p>The draft exists only in the open browser tab. Mine survived a page reload, but the form warns that closing the tab loses it.</p>
      </>},
      {id: "traps", nav: "Traps", title: "Three things that went wrong", body: <>
        <p><strong>The form remembered an old tool description.</strong> I corrected one sentence on the server after connecting it. Reconnecting and reloading the page did not help. The likely cause is our own server, which allows the tool list to be cached for an hour.</p>
        <p><strong>Reconnecting changed the sign-in setting.</strong> The server needs no account, yet the summary said OAuth sign-in was required. A reviewer would have looked for a sign-in screen that does not exist.</p>
        <p><strong>A description gave the model an order.</strong> I had written “Do not include personal data”. One acknowledgement states that descriptions contain no instructions about model behavior, so I removed the sentence. The {link(review, "review criteria")} list such instructions among rejection reasons.</p>
      </>},
      {id: "services", title: "A server that also mentions your services", body: <>
        <p>The directory prohibits advertising. Our server checks other people’s servers, but when asked it also returns the studio’s offer. For the promoted content question I chose “Other” and said so plainly. The submission was approved.</p>
        <p>That is one case, not a rule. Disclosure excuses nothing: the {link(policy, "policy")} bans advertising and servers that exist mainly to promote. Our main function is useful without buying anything, and the offer appears only when someone asks.</p>
      </>},
      {id: "next", nav: "Next", title: "What to do after approval", body: <>
        <ol>
          <li>Click “Publish”. The listing can take up to an hour to appear. {link(listing, "Ours looks like this")}.</li>
          <li>Publish the server in the {link(registry, "official MCP Registry")}. Under an <code>io.github.*</code> name, GitHub Actions can do it without extra keys.</li>
          <li>Wait for Glama. It {link(glama, "imports registry entries")}, usually within the hour.</li>
          <li>Skip PulseMCP for now. It {link(pulse, "is not accepting submissions")} and points to the registry itself.</li>
          <li>Check the portal regularly. It shows how many accounts used your tools and what share of calls fail.</li>
        </ol>
        <p>I also wrote the whole procedure down as a {link(skills, "free agent skill")} that prepares the submission in your repository.</p>
      </>},
    ],
    ctaTitle: "I can do this for you.", ctaBody: "Send the address of your server or product. I will reply with what is missing for a submission.", ctaButton: "Describe your product", ctaPrices: "Scope and prices", footer: "Guide · Claude directory and MCP servers",
  },
};

export const directoryGuideMeta = (locale: Locale) => ({title: copy[locale].title, description: copy[locale].description});

export default function DirectoryGuide({locale}: {locale: Locale}) {
  return <GuideArticle locale={locale} copy={copy[locale]} urls={directoryGuideUrl} published="2026-12-23" />;
}
