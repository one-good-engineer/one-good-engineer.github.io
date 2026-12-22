import type {Locale} from "../SiteChrome";

export const packageUrl = {pl: "/integracje-chatgpt-claude/", en: "/en/chatgpt-claude-integrations/"} as const;
export const pluginUrl = {pl: "/wtyczka/", en: "/en/plugin/"} as const;
export const currency = {pl: "PLN", en: "EUR"} as const;

type Package = {id: "audit" | "launch" | "full" | "care"; name: string; amount: number; price: string; startsFrom?: true; monthly?: true; unit: string; body: string; outputs: readonly string[]};

// llms.txt repeats these prices; a test compares the two.
export const packages: Record<Locale, readonly Package[]> = {
  pl: [
    {id: "audit", name: "Audyt", amount: 2900, price: "2 900 zł", unit: "jednorazowo", body: "Zadaję agentom pytania Twoich klientów i zapisuję, kogo polecają, skąd biorą dane i na czym się zatrzymują.", outputs: ["Zapis odpowiedzi z powtórzonych prób", "Lista danych i akcji wartych udostępnienia", "Kolejność prac z wyceną, także gdy odradzam budowę"]},
    {id: "launch", name: "Start", amount: 14900, price: "od 14 900 zł", startsFrom: true, unit: "jednorazowo", body: "Serwer MCP na Twoim API lub bazie, do ośmiu narzędzi tylko do odczytu, działający w ChatGPT i Claude.", outputs: ["Opisy narzędzi pisane pod pytania klientów", "Testy na prawdziwych rozmowach", "Komplet zgłoszeniowy do katalogów OpenAI i Anthropic"]},
    {id: "full", name: "Pełna integracja", amount: 29900, price: "od 29 900 zł", startsFrom: true, unit: "jednorazowo", body: "Użytkownik loguje się na swoje konto i działa w Twoim produkcie bez wychodzenia z rozmowy.", outputs: ["Logowanie OAuth i zakresy uprawnień", "Interaktywne karty MCP Apps w Twojej marce", "Wtyczka ze skillem, który uczy agenta Twojego procesu"]},
    {id: "care", name: "Opieka", amount: 1490, price: "1 490 zł", monthly: true, unit: "miesięcznie", body: "Platformy zmieniają wymagania, a modele sposób wyboru narzędzi. Pilnuję, żeby integracja dalej działała.", outputs: ["Test tych samych pytań co miesiąc", "Poprawki po zmianach w protokole i katalogach", "Raport wywołań i wejść z rozmów"]},
  ],
  en: [
    {id: "audit", name: "Audit", amount: 690, price: "€690", unit: "one-off", body: "I ask the agents your customers' questions and record who they recommend, where the data comes from and where they get stuck.", outputs: ["A record of answers from repeated runs", "The data and actions worth exposing", "Priced next steps, including when I advise against building"]},
    {id: "launch", name: "Launch", amount: 3500, price: "from €3,500", startsFrom: true, unit: "one-off", body: "An MCP server on your API or database, up to eight read-only tools, working in ChatGPT and Claude.", outputs: ["Tool descriptions written for customer questions", "Tests on real conversations", "Submission package for the OpenAI and Anthropic directories"]},
    {id: "full", name: "Full integration", amount: 7000, price: "from €7,000", startsFrom: true, unit: "one-off", body: "Users sign in to their own account and act in your product without leaving the conversation.", outputs: ["OAuth sign-in and permission scopes", "Interactive MCP Apps cards in your brand", "A plugin with a skill that teaches the agent your workflow"]},
    {id: "care", name: "Care", amount: 350, price: "€350", monthly: true, unit: "per month", body: "Platforms change their requirements and models change how they pick tools. I keep the integration working.", outputs: ["The same questions re-tested every month", "Fixes after protocol and directory changes", "A report of calls and visits from conversations"]},
  ],
};
