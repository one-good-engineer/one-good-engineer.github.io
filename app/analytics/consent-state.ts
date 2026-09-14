// The project key is public by design: it ships in the page source and can only write events.
export const POSTHOG_KEY = "phc_mP3DjKTPq4PPGy5rmih7PJikukbXyNJSe98mfsQz3swA";
export const POSTHOG_HOST = "https://eu.i.posthog.com";

export const CONSENT_KEY = "oge-analytics-consent";

export type Consent = "granted" | "denied";

/**
 * What an unanswered banner means. "granted" is opt-out, Krystian's decision of 2026-09-14:
 * a visitor who ignores the banner is measured. That is NOT valid consent under GDPR
 * art. 4(11), which requires an affirmative act. Setting this to "denied" turns the same
 * banner into a lawful opt-in without touching anything else.
 */
export const CONSENT_WITHOUT_ANSWER: Consent = "granted";

type ConsentStorage = Pick<Storage, "getItem" | "setItem">;

const isConsent = (value: unknown): value is Consent => value === "granted" || value === "denied";

/** null means the visitor has not answered yet, so the banner is still due. */
export function readConsent(storage: ConsentStorage | undefined): Consent | null {
  try {
    const answer = storage?.getItem(CONSENT_KEY);
    return isConsent(answer) ? answer : null;
  } catch {
    // Safari in private mode throws on access, and an unreadable answer is not an answer.
    return null;
  }
}

export function writeConsent(storage: ConsentStorage | undefined, consent: Consent) {
  try {
    storage?.setItem(CONSENT_KEY, consent);
  } catch {
    // The choice still holds for this page view; the banner simply returns on the next visit.
  }
}

export const capturesWith = (answer: Consent | null) => (answer ?? CONSENT_WITHOUT_ANSWER) === "granted";
