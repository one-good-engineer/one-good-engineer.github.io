export const SITE = "https://onegoodengineer.pl";
export const blogUrl = { pl: "/blog/", en: "/en/blog/" } as const;

// A page-level openGraph replaces the layout's whole object, so each page re-attaches the image.
const ogImage = (alt: string) => ({ url: "/og.png", width: 1200, height: 630, alt });
export const OG_IMAGE = {
  pl: ogImage("One Good Engineer & Co. · jeden inżynier, załoga agentów"),
  en: ogImage("One Good Engineer & Co. · one engineer, a crew of agents"),
};
const integrationsOgImage = (locale: string, alt: string) => ({ url: `/integrations/og-${locale}.png`, width: 1200, height: 630, alt });
export const INTEGRATIONS_OG_IMAGE = {
  pl: integrationsOgImage("pl", "Klient pyta ChatGPT. Niech odpowie Twój produkt."),
  en: integrationsOgImage("en", "Your customer asks ChatGPT. Let your product answer."),
};
