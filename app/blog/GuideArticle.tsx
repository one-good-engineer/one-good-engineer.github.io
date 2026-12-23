import type {ReactNode} from "react";
import {packageUrl} from "../integracje-chatgpt-claude/packages.ts";
import {brand, Footer, TopBar, type Locale} from "../SiteChrome";
import {INTEGRATIONS_OG_IMAGE, SITE, blogUrl} from "../site";

export type GuideCopy = {
  title: string; description: string; date: string; lead: string; short: string; shortItems: readonly ReactNode[];
  sections: readonly {id: string; nav?: string; title: string; body: ReactNode}[];
  ctaTitle: string; ctaBody: string; ctaButton: string; ctaPrices: string; footer: string; author: string;
};

export const Table = ({head, rows}: {head: readonly string[]; rows: readonly (readonly string[])[]}) => (
  <div className="howto-table"><table><thead><tr>{head.map((cell) => <th scope="col" key={cell}>{cell}</th>)}</tr></thead><tbody>{rows.map(([name, ...cells]) => <tr key={name}><th scope="row">{name}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div>
);

type Props = {locale: Locale; copy: GuideCopy; urls: Record<Locale, string>; published: string};

export default function GuideArticle({locale, copy: c, urls, published}: Props) {
  const other = locale === "pl" ? "en" : "pl";
  const offer = packageUrl[locale];
  const crumbs = [[brand, locale === "pl" ? "/" : "/en/"], ["Blog", blogUrl[locale]], [c.title, urls[locale]]];
  const breadcrumbs = {"@type": "BreadcrumbList", itemListElement: crumbs.map(([name, path], index) => ({"@type": "ListItem", position: index + 1, name, item: `${SITE}${path}`}))};
  const article = {
    "@type": "BlogPosting", headline: c.title, description: c.description, datePublished: published, dateModified: published,
    inLanguage: locale === "pl" ? "pl-PL" : "en", image: `${SITE}${INTEGRATIONS_OG_IMAGE[locale].url}`, mainEntityOfPage: `${SITE}${urls[locale]}`,
    author: {"@type": "Person", name: c.author, url: "https://krystian-gwizdala.github.io/"}, publisher: {"@type": "Organization", name: "One Good Engineer & Co.", url: SITE},
  };
  return (
    <div className="site-shell automation-shell howto-article" lang={locale}>
      <div className="noise" aria-hidden="true" />
      <TopBar locale={locale} nav={[...c.sections.flatMap(({id, nav}) => nav ? [[nav, `#${id}`] as const] : []), [c.ctaPrices, offer]]} langHref={urls[other]} langLabel={other.toUpperCase()} />
      <main className="section-pad">
        <article>
          <header><p className="howto-crumb"><a href={blogUrl[locale]}>Blog</a></p><h1>{c.title}</h1><p className="howto-byline">{c.author} · <time dateTime={published}>{c.date}</time></p><p className="howto-lead">{c.lead}</p></header>
          <aside className="howto-short"><h2>{c.short}</h2><ul>{c.shortItems.map((item, index) => <li key={index}>{item}</li>)}</ul></aside>
          {c.sections.map(({id, title, body}) => <section id={id} key={id}><h2>{title}</h2>{body}</section>)}
          <footer className="howto-cta"><h2>{c.ctaTitle}</h2><p>{c.ctaBody}</p><div className="hero-actions"><a className="button button-primary" href={`${offer}#${locale === "pl" ? "kontakt" : "contact"}`}>{c.ctaButton}<span>→</span></a><a className="button button-ghost" href={offer}>{c.ctaPrices}</a></div></footer>
        </article>
      </main>
      <Footer locale={locale} line={c.footer} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({"@context": "https://schema.org", "@graph": [article, breadcrumbs]})}} />
    </div>
  );
}
