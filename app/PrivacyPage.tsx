import { ConsentSwitch } from "./analytics/Consent";
import { email, Footer, legalAddress, legalCompany, legalNip, legalRegon, type Locale, TopBar } from "./SiteChrome";

type Section = {
  h: string;
  p?: readonly string[];
  /** Term and description pairs, rendered as a definition list. */
  items?: readonly (readonly [string, string])[];
  /** The one section that carries the live consent switch, so a choice can be withdrawn here. */
  consent?: true;
};

const copy = {
  pl: {
    nav: [["Strony i sklepy", "/strony/"], ["Automatyzacje", "/automatyzacje/"], ["Studio", "/"]],
    langHref: "/en/privacy/",
    langLabel: "EN",
    footer: "Strony · sklepy · stała opieka · Kraków",
    title: "Polityka prywatności",
    updated: "Ostatnia aktualizacja: 22 grudnia 2026",
    intro:
      "Ta strona zbiera dwie rzeczy: to, co sam wpiszesz w formularzu, i statystyki odwiedzin. Poniżej jest dokładnie, co, po co i jak długo.",
    sections: [
      {
        h: "Kto przetwarza dane",
        p: [
          legalCompany + ", " + legalAddress + ", NIP " + legalNip + ", REGON " + legalRegon + ".",
          "Kontakt w sprawie danych: " + email + ". Nie wyznaczyłem inspektora ochrony danych, bo nie mam takiego obowiązku. Odpowiadam osobiście.",
        ],
      },
      {
        h: "Formularz kontaktowy i brief",
        p: [
          "Formularz przyjmuje imię, nazwę firmy, e-mail lub telefon i wybrany pakiet, a formularz integracji także adres produktu i przykładowe pytanie klienta. Wysyłka idzie przez Formspree, a treść trafia na moją skrzynkę.",
          "Podstawa prawna: art. 6 ust. 1 lit. b RODO, czyli działania przed zawarciem umowy na Twoje żądanie. Przechowuję zapytanie 24 miesiące od ostatniej wiadomości, żeby pamiętać kontekst rozmowy, chyba że wcześniej poprosisz o usunięcie.",
          "Formularz zapisuje też adres podstrony wraz ze znacznikami kampanii z linku, którym trafiłeś na stronę. Nie zapisuje niczego więcej z adresu.",
        ],
      },
      {
        h: "Wtyczka i serwer MCP",
        p: [
          "Serwer mcp.onegoodengineer.pl odpowiada asystentom AI bez logowania. Nie zapisuję pytań, sprawdzanych adresów ani wyników. Adres IP służy do limitu zapytań i nie trafia do żadnej mojej bazy. Podstawa prawna: art. 6 ust. 1 lit. f RODO, ochrona serwera przed nadużyciem.",
          "Przy sprawdzaniu serwera MCP mój serwer łączy się z podanym adresem i pobiera listę narzędzi. Przygotowanie zapytania zwraca tylko link do formularza. Nic nie jest wysyłane, dopóki sam go nie wyślesz.",
        ],
      },
      {
        h: "Statystyki odwiedzin",
        consent: true,
        p: [
          "Używam dwóch liczników. PostHog zapisuje ciasteczka, rozpoznaje powracającą przeglądarkę i rejestruje ruch po stronie, łącznie z nagraniem przewijania i kliknięć. GoatCounter liczy same odsłony i nie zapisuje niczego na Twoim urządzeniu.",
          "Podstawa prawna dla PostHoga: Twoja zgoda, art. 6 ust. 1 lit. a RODO. Możesz ją wycofać w każdej chwili, przyciskiem poniżej, bez wpływu na to, co zebrałem wcześniej. Baner na dole strony domyślnie przyjmuje zgodę, dopóki jej nie odmówisz.",
          "Nagrania nie pokazują tego, co wpisujesz w pola formularza: PostHog maskuje treść pól przed wysłaniem. Zdarzenia przechowuję do 12 miesięcy, nagrania sesji do 30 dni.",
        ],
      },
      {
        h: "Ciasteczka i pamięć przeglądarki",
        items: [
          ["oge-analytics-consent", "Pamięć lokalna przeglądarki. Zapisuje Twoją odpowiedź na baner, żeby nie pytać drugi raz. Zostaje do wyczyszczenia danych strony."],
          ["ph_phc_... oraz pamięć lokalna PostHoga", "Rozpoznaje przeglądarkę między odsłonami i wizytami. Zakładane od razu przy wejściu, dopóki nie odmówisz, i usuwane w chwili odmowy."],
        ],
      },
      {
        h: "Komu dane są przekazywane",
        items: [
          ["PostHog", "Statystyki. Region Unii Europejskiej, dane nie wychodzą poza UE."],
          ["Cloudflare", "Hosting serwera MCP. Przetwarza adres IP klienta, który się z nim łączy."],
          ["Formspree", "Obsługa formularza. Spółka w USA, przekazanie na standardowych klauzulach umownych."],
          ["GitHub Pages", "Hosting strony. W logach serwera zapisuje się Twój adres IP, po stronie GitHuba, poza moim dostępem."],
          ["OVH, Resend i Google", "Poczta, którą prowadzę korespondencję po Twoim zapytaniu."],
        ],
      },
      {
        h: "Twoje prawa",
        p: [
          "Masz prawo dostępu do swoich danych, sprostowania, usunięcia, ograniczenia przetwarzania, przeniesienia oraz sprzeciwu. Zgodę na statystyki możesz wycofać w każdej chwili.",
          "Żądanie wystarczy wysłać na " + email + ". Odpowiadam w ciągu 30 dni. Jeśli uznasz, że przetwarzam dane niezgodnie z prawem, możesz złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa.",
        ],
      },
      {
        h: "Czego nie robię",
        p: [
          "Nie sprzedaję ani nie wymieniam danych. Nie prowadzę reklamy śledzącej, nie ma tu pikseli reklamowych ani remarketingu. Nie profiluję automatycznie w sposób, który wywołuje wobec Ciebie skutki prawne.",
        ],
      },
    ] satisfies readonly Section[],
  },
  en: {
    nav: [["Websites", "/en/websites/"], ["Studio", "/en/"]],
    langHref: "/prywatnosc/",
    langLabel: "PL",
    footer: "Websites · online shops · ongoing support · Kraków",
    title: "Privacy policy",
    updated: "Last updated: 22 December 2026",
    intro:
      "This site collects two things: what you type into the form, and visit statistics. Below is exactly what, why and for how long.",
    sections: [
      {
        h: "Who processes the data",
        p: [
          legalCompany + ", " + legalAddress + ", VAT ID " + legalNip + ", REGON " + legalRegon + ".",
          "Data contact: " + email + ". There is no data protection officer, because none is required here. I answer personally.",
        ],
      },
      {
        h: "Contact form and brief",
        p: [
          "The form takes your name, company, email or phone, and the package you picked. The integrations form also takes the product address and a sample customer question. It is delivered through Formspree and lands in my mailbox.",
          "Legal basis: GDPR art. 6(1)(b), steps taken at your request before a contract. I keep an enquiry for 24 months after the last message so the context of our conversation survives, unless you ask me to delete it sooner.",
          "The form also records the page address together with the campaign tags of the link you arrived through. Nothing else from the address is stored.",
        ],
      },
      {
        h: "Plugin and MCP server",
        p: [
          "The server at mcp.onegoodengineer.pl answers AI assistants without sign-in. I do not store questions, checked addresses or results. The IP address is used for rate limiting and does not enter any database of mine. Legal basis: GDPR art. 6(1)(f), protecting the server from abuse.",
          "When checking an MCP server, my server connects to the address you give and reads its tool list. Preparing an enquiry only returns a link to the form. Nothing is sent until you submit it yourself.",
        ],
      },
      {
        h: "Visit statistics",
        consent: true,
        p: [
          "There are two counters. PostHog stores cookies, recognises a returning browser and records on-page activity, including scrolling and clicks. GoatCounter counts page views only and stores nothing on your device.",
          "Legal basis for PostHog: your consent, GDPR art. 6(1)(a). You can withdraw it at any time with the button below, without affecting what was collected earlier. The banner at the bottom of the page assumes consent until you refuse it.",
          "Recordings do not show what you type into form fields: PostHog masks field content before it is sent. Events are kept for up to 12 months, session recordings for up to 30 days.",
        ],
      },
      {
        h: "Cookies and browser storage",
        items: [
          ["oge-analytics-consent", "Browser local storage. Remembers your answer to the banner so you are not asked twice. Stays until you clear site data."],
          ["ph_phc_... and PostHog local storage", "Recognises the browser across page views and visits. Set on arrival unless you refuse, and removed the moment you do."],
        ],
      },
      {
        h: "Who the data is shared with",
        items: [
          ["PostHog", "Statistics. European Union region, the data does not leave the EU."],
          ["Cloudflare", "Hosting of the MCP server. Processes the IP address of the client that connects to it."],
          ["Formspree", "Form delivery. A US company, transfer under standard contractual clauses."],
          ["GitHub Pages", "Site hosting. Your IP address appears in server logs held by GitHub, outside my access."],
          ["OVH, Resend and Google", "The mail I use to reply to your enquiry."],
        ],
      },
      {
        h: "Your rights",
        p: [
          "You have the right to access your data, to rectify, erase, restrict or port it, and to object. Consent to statistics can be withdrawn at any time.",
          "Send the request to " + email + ". I answer within 30 days. If you believe I process data unlawfully, you can complain to the President of the Personal Data Protection Office, ul. Stawki 2, 00-193 Warsaw, Poland.",
        ],
      },
      {
        h: "What I do not do",
        p: [
          "I do not sell or trade data. There is no advertising tracking here, no ad pixels and no remarketing. I do not run automated profiling that produces legal effects for you.",
        ],
      },
    ] satisfies readonly Section[],
  },
} as const;

export default function PrivacyPage({ locale }: { locale: Locale }) {
  const c = copy[locale];
  return (
    <div className="site-shell" lang={locale}>
      <div className="noise" aria-hidden="true" />
      <TopBar locale={locale} nav={c.nav} langHref={c.langHref} langLabel={c.langLabel} />
      <main className="legal section-pad">
        <h1>{c.title}</h1>
        <p className="legal-updated">{c.updated}</p>
        <p className="legal-intro">{c.intro}</p>
        {c.sections.map((section) => (
          <section key={section.h}>
            <h2>{section.h}</h2>
            {section.p?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.items && (
              <dl>
                {section.items.map(([term, description]) => (
                  <div key={term}>
                    <dt>{term}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            )}
            {section.consent && <ConsentSwitch locale={locale} />}
          </section>
        ))}
      </main>
      <Footer locale={locale} line={c.footer} />
    </div>
  );
}
