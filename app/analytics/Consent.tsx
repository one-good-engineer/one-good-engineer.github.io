"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { Locale } from "../SiteChrome";
import { capturesWith, readConsent, writeConsent, type Consent } from "./consent-state";
import { startCapture, stopCapture } from "./posthog";

const copy = {
  pl: {
    banner:
      "Liczę odwiedziny przez PostHog na serwerach w Unii Europejskiej. Zapisuje ciasteczka i rejestruje ruch po stronie, żebym widział, co tu działa, a co nie.",
    policy: "Polityka prywatności",
    accept: "W porządku",
    decline: "Nie zbieraj",
    region: "Zgoda na statystyki odwiedzin",
    on: "Statystyki są włączone.",
    off: "Statystyki są wyłączone.",
    turnOff: "Wyłącz statystyki",
    turnOn: "Włącz statystyki",
  },
  en: {
    banner:
      "I measure visits with PostHog on servers in the European Union. It stores cookies and records on-page activity so I can see what works here and what does not.",
    policy: "Privacy policy",
    accept: "That is fine",
    decline: "Do not measure",
    region: "Consent for visit statistics",
    on: "Statistics are on.",
    off: "Statistics are off.",
    turnOff: "Turn statistics off",
    turnOn: "Turn statistics on",
  },
} as const;

const policyHref = { pl: "/prywatnosc/", en: "/en/privacy/" };

/** The export has no answer to show, so the server snapshot is a third state and renders nothing. */
const UNREAD = "unread";
type Answer = Consent | null | typeof UNREAD;

const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  // Another tab answering the same banner counts as the same decision.
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function answer(consent: Consent) {
  writeConsent(window.localStorage, consent);
  for (const notify of [...listeners]) notify();
}

const useAnswer = (): Answer =>
  useSyncExternalStore(subscribe, () => readConsent(window.localStorage), () => UNREAD);

/** Mounted once in the layout, so this is also where the tracker is switched on and off. */
export function ConsentBanner() {
  const given = useAnswer();

  useEffect(() => {
    if (given === UNREAD) return;
    void (capturesWith(given) ? startCapture() : stopCapture());
  }, [given]);

  // Only an unanswered banner is due, and it never renders on the server.
  if (given !== null) return null;
  const locale: Locale = window.location.pathname.startsWith("/en") ? "en" : "pl";
  const text = copy[locale];

  return (
    <aside className="consent" role="region" aria-label={text.region}>
      <p>
        {text.banner} <a href={policyHref[locale]}>{text.policy}</a>
      </p>
      <div className="consent-actions">
        <button type="button" className="button button-ghost" onClick={() => answer("denied")}>
          {text.decline}
        </button>
        <button type="button" className="button button-primary" onClick={() => answer("granted")}>
          {text.accept}
        </button>
      </div>
    </aside>
  );
}

/** Withdrawing consent has to be as easy as giving it, so the policy page carries a live switch. */
export function ConsentSwitch({ locale }: { locale: Locale }) {
  const given = useAnswer();
  const text = copy[locale];

  if (given === UNREAD) return null;
  const capturing = capturesWith(given);

  return (
    <p className="consent-switch">
      <span>{capturing ? text.on : text.off}</span>
      <button type="button" className="button button-ghost" onClick={() => answer(capturing ? "denied" : "granted")}>
        {capturing ? text.turnOff : text.turnOn}
      </button>
    </p>
  );
}
