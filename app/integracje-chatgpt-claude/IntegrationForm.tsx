"use client";

import {FormEvent, useEffect, useRef, useState} from "react";
import FormDone from "../lead/FormDone";
import {LEAD_ENDPOINT, sourceOf, submitLead} from "../lead/formspree.ts";
import {email, type Locale} from "../SiteChrome";
import {buildIntegrationPayload, prefillFromHash} from "./integration-payload.ts";
import {packages} from "./packages.ts";

type Status = "idle" | "sending" | "sent" | "error";

const copy = {
  pl: {name: "Imię", contact: "E-mail lub telefon", product: "Adres produktu", productHint: "np. twojafirma.pl", package: "Co Cię interesuje?", undecided: "Nie wiem jeszcze", question: "O co klient mógłby zapytać ChatGPT, żeby trafić do Ciebie?", questionHint: "np. znajdź mi wolny termin u fizjoterapeuty w Krakowie", trap: "Strona internetowa", send: "Wyślij", sending: "Wysyłam...", note: "Odpowiadam osobiście. Nie wysyłaj haseł ani kluczy API.", sentTitle: "Wysłane.", again: "Wyślij kolejne zgłoszenie", sent: "Dziękuję. Odezwę się na podany kontakt.", error: "Nie udało się potwierdzić wysyłki. Dane zostały w formularzu. Spróbuj ponownie albo", emailLink: "napisz e-mail"},
  en: {name: "Name", contact: "Email or phone", product: "Product address", productHint: "e.g. yourcompany.com", package: "What are you interested in?", undecided: "I do not know yet", question: "What could a customer ask ChatGPT that should lead to you?", questionHint: "e.g. find me a free physiotherapy slot in Kraków", trap: "Website", send: "Send", sending: "Sending...", note: "I reply personally. Do not send passwords or API keys.", sentTitle: "Sent.", again: "Send another enquiry", sent: "Thank you. I will get back to you at the contact you gave.", error: "The submission was not confirmed. Your answers are still in the form. Try again or", emailLink: "send an email"},
} as const;

export default function IntegrationForm({locale}: {locale: Locale}) {
  const t = copy[locale];
  const [status, setStatus] = useState<Status>("idle");
  const inFlight = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const form = formRef.current;
    const prefill = prefillFromHash(window.location.hash);
    if (!form || !prefill) return;
    const set = (name: string, value: string) => {
      const field = form.elements.namedItem(name);
      if (value && (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement || field instanceof HTMLSelectElement)) field.value = value;
    };
    set("product", prefill.product);
    set("question", prefill.question);
    set("package", packages[locale].find(({id}) => id === prefill.package)?.name ?? "");
    form.scrollIntoView({block: "start"});
  }, [locale]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const values = Object.fromEntries(Array.from(new FormData(form).entries(), ([key, value]) => [key, String(value)]));
    if (values._gotcha) {
      setStatus("sent");
      return;
    }
    inFlight.current = true;
    setStatus("sending");
    try {
      await submitLead(buildIntegrationPayload(values, sourceOf(window.location.href), locale));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  };

  return (
    <form ref={formRef} className="lead-form" action={LEAD_ENDPOINT} method="POST" onSubmit={handleSubmit} onChange={() => {if (!inFlight.current) setStatus("idle");}} aria-busy={status === "sending"}>
      {status === "sent" ? <FormDone title={t.sentTitle} again={{label: t.again, onClick: () => setStatus("idle")}}>{t.sent}</FormDone> : (
        <fieldset className="lead-fields" disabled={status === "sending"}>
          <div className="form-grid">
            <label><span>{t.name}</span><input name="name" autoComplete="given-name" maxLength={120} required /></label>
            <label><span>{t.contact}</span><input name="contact" autoComplete="email" maxLength={160} required /></label>
          </div>
          <div className="form-grid">
            <label><span>{t.product}</span><input name="product" autoComplete="url" placeholder={t.productHint} maxLength={200} required /></label>
            <label><span>{t.package}</span><select name="package" defaultValue={t.undecided}><option>{t.undecided}</option>{packages[locale].map(({name}) => <option key={name}>{name}</option>)}</select></label>
          </div>
          <label><span>{t.question}</span><textarea name="question" rows={3} maxLength={1000} placeholder={t.questionHint} /></label>
          <label className="form-trap" aria-hidden="true"><span>{t.trap}</span><input name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
          <div className="form-submit-row">
            <button className="button button-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send}<span>↗</span></button>
            <p>{t.note}</p>
          </div>
        </fieldset>
      )}
      <div className={`form-status ${status}`} aria-live="polite">
        {status === "error" ? <>{t.error} <a href={`mailto:${email}`}>{t.emailLink}</a>.</> : null}
      </div>
    </form>
  );
}
