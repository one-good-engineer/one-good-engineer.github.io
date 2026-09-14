# Analityka i zgoda

Dwa liczniki, świadomie.

- **GoatCounter** (`krystiangw.goatcounter.com`, prefiks ścieżek `oge`): bez ciasteczek, bez zgody,
  nieblokowany przez uBlocka. Jest punktem odniesienia, o ile PostHog zaniża.
- **PostHog EU Cloud**: klucz projektu `phc_mP3Dj...` w `app/analytics/consent-state.ts`, host
  `https://eu.i.posthog.com`. Klucz jest publiczny z założenia, ląduje w kodzie strony i umie tylko
  zapisywać zdarzenia. Sekretem jest wyłącznie Personal API key `phx_...`, którego tu nie ma.

## Model zgody

Baner na dole strony, decyzja Krystiana z 2026-09-14: **kto nic nie kliknie, ten jest mierzony**.
To jest opt-out i **nie jest zgodą w rozumieniu art. 4 pkt 11 RODO**, który wymaga działania
potwierdzającego. Przełącznik stoi w jednym miejscu:

```ts
// app/analytics/consent-state.ts
export const CONSENT_WITHOUT_ANSWER: Consent = "granted";  // "denied" robi z tego legalny opt-in
```

Zmiana tej stałej na `"denied"` zamienia ten sam baner w opt-in i nie wymaga niczego więcej.
Test `tests/consent.test.mjs` pilnuje aktualnej wartości, więc zmiana jest widoczna w diffie.

Odpowiedź siedzi w `localStorage` pod `oge-analytics-consent`. Wycofanie zgody jest w polityce
prywatności (`/prywatnosc/`, `/en/privacy/`) jako żywy przełącznik, nie jako instrukcja.

## Czego kod NIE ustawia, a polityka obiecuje

Te rzeczy są ustawieniami projektu po stronie PostHoga i **trzeba je włączyć w panelu**, inaczej
polityka prywatności obiecuje coś, czego nie robimy:

1. **Nagrywanie sesji** (Settings → Session replay). Kod go nie wyłącza, ale projekt musi je włączyć.
2. **Okres przechowywania**: polityka mówi o zdarzeniach do 12 miesięcy i nagraniach do 30 dni.
3. **Maskowanie pól formularza** w nagraniach. Domyślnie PostHog maskuje wejścia, ale to trzeba
   potwierdzić w ustawieniach replaya, bo polityka mówi o tym wprost.

## Ograniczenie, o którym warto pamiętać

Strona to statyczny eksport na GitHub Pages, więc nie da się postawić reverse proxy pod własną
domeną. `eu.i.posthog.com` jest na listach blokujących uBlocka i Brave, więc PostHog będzie
zaniżał ruch względem GoatCountera. Rozjazd między licznikami to nie jest błąd, to jest ta blokada.
