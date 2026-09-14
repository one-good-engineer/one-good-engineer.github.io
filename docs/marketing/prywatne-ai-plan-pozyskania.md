# Prywatne AI dla firm: plan pozyskania pierwszych klientów

## Cel i oferta wejściowa

Sprzedajemy krótki, mierzalny pilotaż jednego procesu, a nie ogólne „wdrożenie AI”. Dobry punkt wejścia to proces oparty na dokumentach, który dziś zajmuje ludziom dużo czasu: reklamacje, wyszukiwanie wiedzy, obsługa zgłoszeń, przygotowanie ofert albo onboarding.

Obietnica: w 2-4 tygodnie sprawdzimy na danych klienta, czy prywatny asystent skraca pracę i zachowuje wymagany poziom kontroli. Wynikiem pilota są działający PoC, pomiar jakości na uzgodnionym zestawie spraw, rekomendacja architektury i koszt dalszego wdrożenia.

Pierwsza rozmowa powinna kończyć się wyborem jednego procesu i ustaleniem trzech liczb:

- ile spraw lub dokumentów firma obsługuje miesięcznie;
- ile minut zajmuje dziś jedna sprawa;
- jaki błąd jest niedopuszczalny i kto zatwierdza wynik.

## Idealni pierwsi odbiorcy

| Segment | Sygnał problemu | Przykładowy pilot | Osoba kontaktowa |
| --- | --- | --- | --- |
| e-commerce i dystrybutorzy | dużo reklamacji, zdjęć i maili | klasyfikacja reklamacji i szkic odpowiedzi | COO, Head of Customer Service, właściciel |
| serwis i utrzymanie | instrukcje, protokoły, powtarzalne zgłoszenia | asystent wiedzy dla techników | dyrektor serwisu, operacyjny |
| produkcja i hurt B2B | katalogi, specyfikacje, oferty | wyszukiwanie parametrów i szkic oferty | dyrektor handlowy, CTO |
| biura usługowe | dużo dokumentów klientów | wyszukiwanie, ekstrakcja i kontrolowana odpowiedź | partner, właściciel, operations |
| firmy 20-200 osób | wiedza rozproszona w plikach | wewnętrzny asystent dokumentów | CEO, COO, IT manager |

Najlepszy lead ma właściciela procesu, co najmniej kilkadziesiąt podobnych spraw miesięcznie, dostęp do przykładowych danych i gotowość do porównania wyniku z pracą człowieka.

## Strony i intencje wyszukiwania

| Intencja | Docelowy adres | Główne sformułowanie |
| --- | --- | --- |
| zakup lub konsultacja | `/prywatne-ai/` | prywatne AI dla firm, lokalne AI dla firmy, wdrożenie RAG |
| porównanie architektury | `/lokalne-ai-dla-firm/` | lokalny model AI czy API, koszt lokalnego LLM |
| problem operacyjny | kolejne studium przypadku | AI do reklamacji, asystent dokumentów, AI dla serwisu |

Kolejne treści powinny odpowiadać na realne pytania, pokazywać wejście, wynik, ograniczenia i sposób oceny. Nie publikujemy wielu prawie identycznych tekstów pod odmiany jednego słowa kluczowego.

## Plan na pierwsze 6 tygodni

1. **Tydzień 1:** opublikować ofertę i poradnik, zgłosić sitemapę w Google Search Console, poprosić o indeksację obu adresów i oznaczyć każde źródło linku parametrami UTM.
2. **Tydzień 2:** nagrać 60-90 sekund demo reklamacji: mail i zdjęcie, wyszukanie procedury, wynik z cytatem, reguła biznesowa, akceptacja pracownika i ślad audytowy.
3. **Tydzień 3:** opublikować techniczny opis PoC z ekranami, czasem odpowiedzi, wynikami na 50-100 sprawach i listą błędów. Rozesłać go do 20 dobrze dobranych firm.
4. **Tydzień 4:** opublikować materiał „kiedy lokalny model się nie opłaca” i zaprosić partnerów IT, software house'y oraz firmy bezpieczeństwa do wspólnego pilota.
5. **Tydzień 5:** przeprowadzić krótkie rozmowy diagnostyczne, zebrać powtarzające się obiekcje i dodać je do FAQ oraz scenariusza demo.
6. **Tydzień 6:** opublikować pierwsze studium przypadku, nawet z własnego procesu, z tabelą przed i po oraz opisem ograniczeń.

Rytm tygodniowy: jeden materiał z dowodem działania, dwa krótkie posty pokazujące fragment procesu i dziesięć spersonalizowanych kontaktów. Każdy materiał prowadzi do konsultacji dotyczącej jednego procesu.

## Scenariusz filmu demo

**0-10 s:** „Firma dostaje reklamację z opisem i zdjęciami. Pracownik musi znaleźć procedurę, sprawdzić warunki i odpisać.”

**10-30 s:** pokazujemy import wiadomości i zdjęcia. System lokalnie odczytuje dane, klasyfikuje sprawę i szuka właściwego fragmentu procedury.

**30-50 s:** na ekranie pojawia się ustrukturyzowany wynik: typ sprawy, brakujące informacje, rekomendowany następny krok, cytat ze źródła i poziom pewności.

**50-70 s:** deterministyczna reguła oznacza przypadek wymagający ręcznej kontroli. Pracownik poprawia szkic i zatwierdza odpowiedź.

**70-90 s:** pokazujemy zapis audytowy i komunikat: „PoC na danych firmy, pomiar na 50-100 sprawach, decyzja lokalnie/API po benchmarku. Umów konsultację.”

## Gotowe wiadomości

### Kontakt bezpośredni

> Dzień dobry, zauważyłem, że Państwa zespół obsługuje [konkretny proces]. Budujemy małe, prywatne asystenty AI do pracy na dokumentach, zdjęciach i regułach firmy. Zaczynamy od jednego procesu i mierzymy wynik na 50-100 historycznych sprawach, zanim zaproponujemy większe wdrożenie. Czy 20-minutowa rozmowa o [procesie] miałaby sens? Mogę wcześniej wysłać krótkie demo i listę danych potrzebnych do testu.

### Partner wdrożeniowy

> Szukamy partnerów, którzy mają klientów z dużą liczbą dokumentów lub zgłoszeń, ale nie chcą przekazywać wrażliwych danych do przypadkowych narzędzi AI. My dostarczamy audyt, PoC, RAG, integrację i pomiar jakości; partner zachowuje relację z klientem i swoją część wdrożenia. Zacznijmy od jednej wspólnie wybranej firmy i jednego procesu.

### Wiadomość po rekomendacji

> [Imię] zasugerował, że warto porozmawiać o [procesie]. Przygotowujemy kontrolowane wdrożenia AI, w których wynik ma źródła, reguły biznesowe i akceptację człowieka. Proponuję krótką diagnozę: wolumen, czas jednej sprawy, dane i koszt błędu. Po niej powiemy wprost, czy lokalny model ma sens, czy tańsze i lepsze będzie biznesowe API.

## Kwalifikacja i pomiar

Formularz i CRM powinny przechowywać: branżę, proces, miesięczny wolumen, średni czas sprawy, format danych, wymagania dotyczące miejsca przetwarzania, właściciela decyzji, termin i źródło/UTM.

Mierzymy co tydzień:

- liczbę wejść na stronę oferty i poradnik z wyszukiwarki;
- kliknięcia w konsultację i wysłane formularze;
- liczbę spersonalizowanych kontaktów, odpowiedzi i rozmów;
- rozmowy zakwalifikowane do pilota;
- czas oraz koszt pozyskania jednego zakwalifikowanego pilota.

Nie oceniamy kanału wyłącznie po ruchu. Główny wskaźnik na początku to liczba rozmów z firmami mającymi konkretny proces, dane i właściciela decyzji.

## Checklista publikacji i indeksacji

- wdrożyć stronę i sprawdzić publiczne adresy;
- dodać domenę do Google Search Console oraz przesłać `https://onegoodengineer.pl/sitemap.xml`;
- poprosić o indeksację `/prywatne-ai/` i `/lokalne-ai-dla-firm/`;
- dodać bezpośredni link do oferty z profilu założyciela, opisów filmu i profili firmowych;
- używać osobnych UTM dla LinkedIn, partnerów, maili i katalogów;
- po 2-4 tygodniach sprawdzić zapytania, CTR i pozycje, a następnie poprawić tytuły i fragmenty odpowiadające na pytania klientów;
- po pierwszych rozmowach dodać anonimowe wyniki benchmarku i studium przypadku.
