import type {Locale} from "../SiteChrome";

const copy = {
  pl: {
    legend: "Ta sama rozmowa w trzech wersjach", question: "Jak stoi CD Projekt i ile zarobił w ostatnim kwartale?",
    tabs: ["Bez integracji", "Serwer MCP", "MCP App"],
    without: "Nie mam dostępu do bieżących notowań. Aktualny kurs i wyniki znajdziesz w serwisie giełdowym albo na stronie spółki.",
    withoutNote: "Klient wychodzi z rozmowy i szuka sam. Możliwe, że u konkurencji.",
    calls: "Agent Rynku · 2 wywołania", withMcp: "Kurs z 21 grudnia 2026 to 311,50 zł, o 36,3% więcej niż 22 czerwca. Zysk netto w trzecim kwartale wyniósł 109 mln zł.",
    withMcpNote: "Odpowiedź powstaje z Twoich danych i może wskazać Cię jako źródło.",
    alt: "Karta CD Projekt z serwera Agent Rynku: kurs 311,50 zł z 21 grudnia 2026, zmiana +36,3% od 22 czerwca, zysk netto 109 mln zł w 3 kwartale 2026, wykres i przycisk Karta spółki",
    withAppNote: "Twoja marka, Twój wykres i przycisk, który prowadzi do Twojego produktu.",
    caption: "Rozmowa jest ilustracją. Karta i liczby są prawdziwe: zwrócił je publiczny serwer mojego produktu, Agent Rynku, 22 grudnia 2026.",
  },
  en: {
    legend: "The same conversation in three versions", question: "How is CD Projekt trading and what did it earn last quarter?",
    tabs: ["No integration", "MCP server", "MCP App"],
    without: "I do not have access to live quotes. You can find the current price and results on a financial portal or the company's website.",
    withoutNote: "The customer leaves the conversation and searches alone. Possibly at a competitor's.",
    calls: "Agent Rynku · 2 calls", withMcp: "The price on 21 December 2026 was PLN 311.50, up 36.3% from 22 June. Net profit in the third quarter was PLN 109 million.",
    withMcpNote: "The answer is built from your data and can name you as the source.",
    alt: "CD Projekt card from the Agent Rynku server, in Polish: price PLN 311.50 on 21 December 2026, up 36.3% since 22 June, net profit PLN 109 million in Q3 2026, a chart and a link button",
    withAppNote: "Your brand, your chart and a button that leads to your product.",
    caption: "The conversation is an illustration. The card and the figures are real: the public server of my own product, Agent Rynku, returned them on 22 December 2026.",
  },
} as const;

/** Radio inputs instead of client state: all three answers stay in the exported HTML for crawlers and work without JavaScript. */
export default function ChatDemo({locale}: {locale: Locale}) {
  const t = copy[locale];
  return (
    <figure className="chat-demo">
      <fieldset>
        <legend className="visually-hidden">{t.legend}</legend>
        {t.tabs.map((tab, index) => <label key={tab}><input type="radio" name="chat-demo" value={index} defaultChecked={index === 2} /><span>{tab}</span></label>)}
      </fieldset>
      <div className="chat-window">
        <p className="chat-question">{t.question}</p>
        <div className="chat-answer chat-answer-0"><p>{t.without}</p><small>{t.withoutNote}</small></div>
        <div className="chat-answer chat-answer-1"><code>{t.calls}</code><p>{t.withMcp}</p><small>{t.withMcpNote}</small></div>
        <div className="chat-answer chat-answer-2">
          <code>{t.calls}</code>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/integrations/mcp-app-card.webp" alt={t.alt} width={960} height={596} />
          <small>{t.withAppNote}</small>
        </div>
      </div>
      <figcaption>{t.caption}</figcaption>
    </figure>
  );
}
