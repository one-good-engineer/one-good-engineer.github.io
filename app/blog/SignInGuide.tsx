import type {Locale} from "../SiteChrome";
import {pluginUrl} from "../integracje-chatgpt-claude/packages.ts";
import {directoryGuideUrl} from "./DirectoryGuide";
import GuideArticle, {Table, type GuideCopy} from "./GuideArticle";
import {surveyUrl} from "./SurveyGuide";

export const signInUrl = {pl: "/blog/logowanie-oauth-serwer-mcp/", en: "/en/blog/mcp-oauth-claude-chatgpt/"} as const;

const link = (href: string, label: string) => <a href={href} target="_blank" rel="noreferrer">{label}</a>;

const claude = "https://claude.com/docs/connectors/building/authentication";
const openai = "https://developers.openai.com/plugins/build/auth";
const spec = "https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization";
const method = "https://github.com/one-good-engineer/mcp/tree/main/research";

const challenge = `HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer resource_metadata=
  "https://mcp.example.com/.well-known/oauth-protected-resource/mcp"`;

const resource = `{
  "resource": "https://mcp.example.com/mcp",
  "authorization_servers": ["https://auth.example.com"]
}`;

const authorization = `{
  "issuer": "https://auth.example.com",
  "authorization_endpoint": "https://auth.example.com/authorize",
  "token_endpoint": "https://auth.example.com/token",
  "response_types_supported": ["code"],
  "registration_endpoint": "https://auth.example.com/register",
  "code_challenge_methods_supported": ["S256"],
  "token_endpoint_auth_methods_supported": ["none"],
  "client_id_metadata_document_supported": true
}`;

const commands = `curl -si -X POST https://mcp.example.com/mcp \\
  -H 'content-type: application/json' \\
  -H 'accept: application/json, text/event-stream' \\
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{
    "protocolVersion":"2025-11-25","capabilities":{},
    "clientInfo":{"name":"test","version":"1"}}}' | grep -i www-authenticate

curl -s https://mcp.example.com/.well-known/oauth-protected-resource/mcp

curl -s https://auth.example.com/.well-known/oauth-authorization-server`;

const copy: Record<Locale, GuideCopy> = {
  pl: {
    title: "Logowanie OAuth w serwerze MCP dla Claude i ChatGPT",
    description: "Co serwer MCP musi udostępnić, żeby użytkownik mógł się zalogować z Claude i ChatGPT. Trzy odpowiedzi, test w terminalu i dane z 276 serwerów.",
    date: "24 grudnia 2026", author: "Krystian Gwizdała",
    lead: "Asystent musi sam znaleźć Twoje logowanie, zanim pokaże je użytkownikowi. Sprawdziłem, co udostępnia 276 publicznych serwerów MCP, które wymagają logowania. 98% ma komplet informacji potrzebnych na start.",
    short: "W skrócie",
    shortItems: [
      <>Potrzebujesz odpowiedzi 401 i dwóch publicznych dokumentów JSON.</>,
      <>Najczęstsza niezgodność z dokumentacją Claude to pole <code>resource</code> inne niż adres serwera. Dotyczy 15 z 276 serwerów.</>,
      <>Nowszą metodę przedstawiania się klienta (CIMD) obsługuje 41% serwerów. OpenAI ją zaleca, a Anthropic radzi ją wybrać przy dużym ruchu.</>,
    ],
    sections: [
      {id: "co-udostepnic", nav: "Co udostępnić", title: "Co musi udostępnić serwer", body: <>
        <p><strong>1. Odpowiedź 401 ze wskazówką.</strong> Zapytanie bez tokena dostaje status 401 i adres pierwszego dokumentu. W prawdziwej odpowiedzi nagłówek jest w jednym wierszu:</p>
        <pre><code>{challenge}</code></pre>
        <p><strong>2. Opis zasobu.</strong> Mówi, do którego serwera jest token i gdzie się logować:</p>
        <pre><code>{resource}</code></pre>
        <p><strong>3. Opis serwera logowania.</strong> Zwykle wystawia go dostawca logowania, a Ty sprawdzasz, czy ma te pola:</p>
        <pre><code>{authorization}</code></pre>
        <p>Szczegóły opisują {link(spec, "specyfikacja MCP")}, {link(claude, "dokumentacja Claude")} i {link(openai, "dokumentacja OpenAI")}.</p>
      </>},
      {id: "wyniki", nav: "Wyniki", title: "Co ma 276 serwerów", body: <>
        <Table head={["Co sprawdzałem", "Serwery", "Udział"]} rows={[
          ["Adres opisu zasobu w odpowiedzi 401", "269 z 276", "97%"],
          ["Opis zasobu", "273 z 276", "99%"],
          ["Pole resource równe adresowi serwera", "258 z 276", "93%"],
          ["PKCE z metodą S256", "272 z 276", "99%"],
          ["Dynamiczna rejestracja klienta (DCR)", "256 z 276", "93%"],
          ["Dokument klienta (CIMD)", "112 z 276", "41%"],
          ["Wszystko, by zacząć logowanie", "271 z 276", "98%"],
        ]} />
        <p>Ostatni wiersz oznacza oba dokumenty, S256 oraz DCR lub CIMD. Nie obejmuje zgodności pola <code>resource</code>. Z nią komplet ma 256 serwerów, czyli 93%. Na 3 serwerach z kompletem <code>issuer</code> różni się też od adresu w opisie zasobu końcowym ukośnikiem, a powinien być identyczny.</p>
        <p>To znacznie lepiej niż przy <a href={surveyUrl.pl}>adnotacjach narzędzi</a>, gdzie zasady obu katalogów spełnia 36%. Moim zdaniem powód jest prosty: bez logowania serwer nie działa i autor od razu to widzi. Brakującej adnotacji nie widać.</p>
      </>},
      {id: "resource", nav: "Pole resource", title: "Pole resource musi być dokładnym adresem", body: <>
        <p>Claude wymaga, żeby <code>resource</code> było takie samo jak adres, który wpisuje użytkownik, razem ze ścieżką. Na 15 serwerach, które mają opis zasobu, było inne:</p>
        <ul>
          <li>10 podawało samą domenę, bez ścieżki takiej jak <code>/mcp</code>,</li>
          <li>3 różniły się tylko ukośnikiem na końcu, w tym 2 miały adres bez ścieżki, a tam oba zapisy oznaczają to samo miejsce,</li>
          <li>2 różniły się inaczej: inną ścieżką albo brakiem parametru z adresu.</li>
        </ul>
        <p>Porównywałem z adresem z oficjalnego rejestru. Nie próbowałem się logować, więc nie wiem, ile z tych połączeń naprawdę się nie udaje.</p>
      </>},
      {id: "cimd-dcr", nav: "CIMD czy DCR", title: "CIMD czy DCR", body: <>
        <p>Asystent musi się przedstawić Twojemu serwerowi logowania. Bez ręcznego zakładania klienta może to zrobić na dwa sposoby:</p>
        <ul>
          <li><strong>DCR:</strong> rejestruje się automatycznie i dostaje własny identyfikator. Claude robi to przy każdym nowym połączeniu, więc liczba zapisanych klientów szybko rośnie.</li>
          <li><strong>CIMD:</strong> podaje adres publicznego dokumentu, w którym opisuje siebie. Rejestracji nie ma.</li>
        </ul>
        <p>Jeśli Twój dostawca logowania obsługuje CIMD, włącz je i zostaw DCR dla innych programów. Oba naraz miało 97 serwerów. Claude zwykle wybiera CIMD tylko wtedy, gdy metadane zawierają <code>client_id_metadata_document_supported: true</code> i <code>none</code> w <code>token_endpoint_auth_methods_supported</code>.</p>
        <p>Sam klucz API nie wystarczy na obu platformach. Claude przyjmuje go we własnych konektorach, a ChatGPT według dokumentacji nie wysyła własnych kluczy API.</p>
      </>},
      {id: "test", nav: "Test", title: "Jak sprawdzić swój serwer", body: <>
        <p>Najszybciej zrobisz to <a href={pluginUrl.pl}>darmową wtyczką</a>. Podajesz adres, a ona sprawdza odpowiedź 401, pole <code>resource</code> i S256.</p>
        <p>To samo w terminalu, po podstawieniu swoich adresów. Pierwsze polecenie ma pokazać nagłówek z <code>resource_metadata</code>, a dwa pozostałe dokumenty JSON. Jeśli trzecie zwraca 404, spróbuj <code>/.well-known/openid-configuration</code>:</p>
        <pre><code>{commands}</code></pre>
        <p>Porównaj <code>resource</code> z adresem serwera znak po znaku. Potem zaloguj się naprawdę z Claude i ChatGPT, bo te polecenia nie sprawdzają samego logowania. Przed zgłoszeniem przeczytaj, <a href={directoryGuideUrl.pl}>jak dodać konektor (serwer MCP) do katalogu Claude</a>.</p>
      </>},
      {id: "metoda", nav: "Metoda", title: "Jak liczyłem", body: <>
        <p>To ciąg dalszy badania adnotacji. Z 800 wylosowanych domen 281 serwerów wymagało logowania. 24 grudnia 2026 wysłałem do nich powitanie bez tokena, a 276 odpowiedziało statusem 401. Potem odczytałem ich publiczne dokumenty. Nie rejestrowałem klientów i nie zaczynałem logowania.</p>
        <p>Drugi, niezależny skrypt potwierdził S256, DCR, CIMD i zgodność <code>resource</code> na wszystkich 276 serwerach.</p>
        <ul>
          <li>Losowanie pominęło serwery, które w rejestrze wymagają własnego nagłówka, na przykład klucza API. Wynik ich nie opisuje.</li>
          <li>Pełne metadane nie dowodzą, że logowanie działa do końca.</li>
        </ul>
        <p>{link(method, "Skrypty i zanonimizowane wyniki")} są na GitHubie.</p>
      </>},
    ],
    ctaTitle: "Mogę dodać logowanie do Twojego serwera.", ctaBody: "Łączę serwer MCP z Twoim systemem kont, ustalam zakresy uprawnień i sprawdzam całe logowanie w Claude i ChatGPT.", ctaButton: "Opisz swój produkt", ctaPrices: "Zakresy i ceny", footer: "Poradnik · logowanie w serwerze MCP",
  },
  en: {
    title: "MCP OAuth for Claude and ChatGPT: what your server must serve",
    description: "What an MCP server must publish so users can sign in from Claude and ChatGPT. Three responses, a terminal test and data from 276 servers.",
    date: "24 December 2026", author: "Krystian Gwizdała",
    lead: "An assistant has to find your sign-in by itself before it can show it to a user. I checked what 276 public MCP servers that require sign-in publish. 98% have everything needed to start.",
    short: "In short",
    shortItems: [
      <>You need a 401 response and two public JSON documents.</>,
      <>The most common mismatch with Claude’s documentation is a <code>resource</code> field that differs from the server address. It affects 15 of 276 servers.</>,
      <>41% of servers support CIMD, the newer way for a client to identify itself. OpenAI recommends it, and Anthropic advises it for high traffic.</>,
    ],
    sections: [
      {id: "what-to-serve", nav: "What to serve", title: "What the server must serve", body: <>
        <p><strong>1. A 401 with a pointer.</strong> A request without a token gets status 401 and the address of the first document. In a real response the header is on one line:</p>
        <pre><code>{challenge}</code></pre>
        <p><strong>2. Resource metadata.</strong> It says which server the token is for and where to sign in:</p>
        <pre><code>{resource}</code></pre>
        <p><strong>3. Authorization server metadata.</strong> Your identity provider usually publishes it, and you check that it has these fields:</p>
        <pre><code>{authorization}</code></pre>
        <p>The details are in the {link(spec, "MCP specification")}, the {link(claude, "Claude documentation")} and the {link(openai, "OpenAI documentation")}.</p>
      </>},
      {id: "results", nav: "Results", title: "What 276 servers have", body: <>
        <Table head={["What I checked", "Servers", "Share"]} rows={[
          ["Metadata address in the 401 response", "269 of 276", "97%"],
          ["Resource metadata", "273 of 276", "99%"],
          ["resource field equal to the server address", "258 of 276", "93%"],
          ["PKCE with S256", "272 of 276", "99%"],
          ["Dynamic client registration (DCR)", "256 of 276", "93%"],
          ["Client ID metadata documents (CIMD)", "112 of 276", "41%"],
          ["Everything needed to start sign-in", "271 of 276", "98%"],
        ]} />
        <p>The last row means both documents, S256, and either DCR or CIMD. It does not include a matching <code>resource</code> field. With that, 256 servers have the full set, or 93%. On 3 servers with everything else in place, <code>issuer</code> also differs by a final slash from the address in the resource metadata, though the two should be identical.</p>
        <p>This is far better than for <a href={surveyUrl.en}>tool annotations</a>, where 36% meet the rules of both directories. I think the reason is simple: without sign-in the server does not work and its author notices at once. A missing annotation is invisible.</p>
      </>},
      {id: "resource", nav: "The resource field", title: "The resource field must be the exact address", body: <>
        <p>Claude requires <code>resource</code> to equal the address the user enters, including the path. On 15 of the servers with resource metadata it did not:</p>
        <ul>
          <li>10 gave only the domain, without a path such as <code>/mcp</code>,</li>
          <li>3 differed only by a final slash, and 2 of those had an address without a path, where both spellings mean the same place,</li>
          <li>2 differed in another way: a different path or a missing query string.</li>
        </ul>
        <p>I compared it with the address in the official registry. I did not try to sign in, so I do not know how many of these connections really fail.</p>
      </>},
      {id: "cimd-dcr", nav: "CIMD or DCR", title: "CIMD or DCR", body: <>
        <p>The assistant has to identify itself to your authorization server. Without a client created by hand, there are two ways:</p>
        <ul>
          <li><strong>DCR:</strong> it registers automatically and receives its own identifier. Claude does this on every fresh connection, so the number of stored clients grows quickly.</li>
          <li><strong>CIMD:</strong> it gives the address of a public document that describes it. There is no registration.</li>
        </ul>
        <p>If your identity provider supports CIMD, turn it on and keep DCR for other clients. 97 servers had both. Claude normally picks CIMD only when the metadata contains <code>client_id_metadata_document_supported: true</code> and <code>none</code> in <code>token_endpoint_auth_methods_supported</code>.</p>
        <p>An API key alone does not cover both platforms. Claude accepts one in custom connectors, while ChatGPT, according to its documentation, does not send custom API keys.</p>
      </>},
      {id: "test", nav: "Test", title: "How to check your server", body: <>
        <p>The quickest way is my <a href={pluginUrl.en}>free plugin</a>. Give it the address and it checks the 401 response, the <code>resource</code> field and S256.</p>
        <p>The same in a terminal, with your own addresses put in. The first command should print a header with <code>resource_metadata</code>, and the other two should print JSON documents. If the third returns 404, try <code>/.well-known/openid-configuration</code>:</p>
        <pre><code>{commands}</code></pre>
        <p>Compare <code>resource</code> with the server address character by character. Then sign in for real from Claude and ChatGPT, because these commands do not test the sign-in itself. Before you submit, read <a href={directoryGuideUrl.en}>how to submit a Claude connector (MCP server) to the directory</a>.</p>
      </>},
      {id: "method", nav: "Method", title: "How I counted", body: <>
        <p>This continues the annotation survey. Of the 800 domains drawn there, 281 servers required sign-in. On 24 December 2026 I sent them a handshake without a token, and 276 answered with status 401. I then read their public documents. I registered no clients and started no sign-in.</p>
        <p>A second, independent script confirmed S256, DCR, CIMD and the <code>resource</code> match on all 276 servers.</p>
        <ul>
          <li>The draw left out servers whose registry entry requires a custom header, such as an API key. The result does not describe them.</li>
          <li>Complete metadata does not prove that sign-in works to the end.</li>
        </ul>
        <p>The {link(method, "scripts and anonymised results")} are on GitHub.</p>
      </>},
    ],
    ctaTitle: "I can add sign-in to your server.", ctaBody: "I connect the MCP server to your account system, set the permission scopes and test the whole sign-in in Claude and ChatGPT.", ctaButton: "Describe your product", ctaPrices: "Scope and prices", footer: "Guide · sign-in for MCP servers",
  },
};

export const signInMeta = (locale: Locale) => ({title: copy[locale].title, description: copy[locale].description});

export default function SignInGuide({locale}: {locale: Locale}) {
  return <GuideArticle locale={locale} copy={copy[locale]} urls={signInUrl} published="2026-12-24" />;
}
