import type {Metadata} from "next";
import {articleUrl} from "../integracje-chatgpt-claude/IntegrationsPage";
import {packageUrl} from "../integracje-chatgpt-claude/packages.ts";
import {Footer, TopBar, type Locale} from "../SiteChrome";
import {OG_IMAGE, blogUrl} from "../site";
import {apiMeta, apiUrl} from "./ApiGuide";
import {costMeta, costUrl} from "./CostGuide";
import {directoryGuideMeta, directoryGuideUrl} from "./DirectoryGuide";
import {guideMeta} from "./PlatformGuide";
import {signInMeta, signInUrl} from "./SignInGuide";
import {surveyMeta, surveyUrl} from "./SurveyGuide";

type Entry = {href: string; date: string; title: string; description: string};

const shared = (locale: Locale): Entry[] => [
  {href: apiUrl[locale], date: "2026-12-24", ...apiMeta(locale)},
  {href: signInUrl[locale], date: "2026-12-24", ...signInMeta(locale)},
  {href: costUrl[locale], date: "2026-12-23", ...costMeta(locale)},
  {href: surveyUrl[locale], date: "2026-12-23", ...surveyMeta(locale)},
  {href: directoryGuideUrl[locale], date: "2026-12-23", ...directoryGuideMeta(locale)},
  {href: articleUrl[locale], date: "2026-12-22", ...guideMeta(locale)},
];

const entries: Record<Locale, Entry[]> = {
  pl: [
    ...shared("pl"),
    {href: "/lokalne-ai-dla-firm/", date: "2026-09-14", title: "Lokalny model AI dla firmy: kiedy wybrać lokalnie, API lub hybrydę", description: "Porównanie lokalnego LLM, prywatnej chmury i biznesowego API: koszt, bezpieczeństwo danych, jakość i sprzęt."},
    {href: "/blog/lokalne-ai-do-reklamacji-na-macu/", date: "2026-09-14", title: "Lokalne AI do reklamacji: PoC na Macu ze zdjęciami, RAG i kontrolą", description: "Demonstrator obsługi reklamacji: zdjęcia, wyszukiwanie procedur, reguły i akceptacja człowieka."},
  ],
  en: shared("en"),
};

const copy = {
  pl: {title: "Blog o serwerach MCP, integracjach z AI i lokalnych modelach", description: "Poradniki i własne pomiary: jak wejść do katalogów ChatGPT i Claude, jak budować serwery MCP i kiedy wybrać lokalny model AI.", heading: "Blog", lead: "Piszę o tym, co sam zbudowałem, zgłosiłem albo zmierzyłem.", offer: "Integracje", footer: "Blog · MCP, integracje i AI w firmie"},
  en: {title: "Blog on MCP servers and AI assistant integrations", description: "Guides and original measurements: how to get into the ChatGPT and Claude directories and how to build MCP servers that pass review.", heading: "Blog", lead: "I write about things I have built, submitted or measured myself.", offer: "Integrations", footer: "Blog · MCP and AI integrations"},
} as const;

export function blogMetadata(locale: Locale): Metadata {
  const {title, description} = copy[locale];
  return {
    title: {absolute: title}, description,
    alternates: {canonical: blogUrl[locale], languages: {...blogUrl, "x-default": blogUrl.en}},
    openGraph: {title, description, type: "website", locale: locale === "pl" ? "pl_PL" : "en_US", url: blogUrl[locale], images: [OG_IMAGE[locale]]},
    twitter: {card: "summary_large_image", title, description, images: [OG_IMAGE[locale].url]},
  };
}

export default function BlogIndex({locale}: {locale: Locale}) {
  const c = copy[locale];
  const other = locale === "pl" ? "en" : "pl";
  const day = new Intl.DateTimeFormat(locale === "pl" ? "pl-PL" : "en-GB", {dateStyle: "long", timeZone: "UTC"});
  return (
    <div className="site-shell automation-shell howto-article" lang={locale}>
      <div className="noise" aria-hidden="true" />
      <TopBar locale={locale} nav={[[c.offer, packageUrl[locale]]]} langHref={blogUrl[other]} langLabel={other.toUpperCase()} />
      <main className="section-pad">
        <article>
          <header><h1>{c.heading}</h1><p className="howto-lead">{c.lead}</p></header>
          {entries[locale].map(({href, date, title, description}) => (
            <section key={href}><h2><a href={href}>{title}</a></h2><p>{description}</p><p className="howto-byline"><time dateTime={date}>{day.format(new Date(date))}</time></p></section>
          ))}
        </article>
      </main>
      <Footer locale={locale} line={c.footer} />
    </div>
  );
}
