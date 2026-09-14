# Reddit: lokalne AI do reklamacji

## Rekomendowane miejsce

Najpierw sprawdzić aktualne zasady i napisać do moderacji `r/Polska`, jeżeli zapis o autopromocji nie jest jednoznaczny. Alternatywnie opublikować pełny tekst bez linku, a link do technicznego opisu dodać dopiero w komentarzu, jeśli ktoś o niego poprosi.

Nie publikować tej samej treści jednocześnie w wielu subredditach. Konto powinno wcześniej normalnie uczestniczyć w dyskusjach. W każdym wariancie ujawnić, że demonstrator i artykuł są nasze.

## Tytuł

Zrobiłem lokalny PoC obsługi reklamacji na Macu. LLM pisze szkic, ale zwykły kod może go zatrzymać

## Treść posta

Od jakiegoś czasu sprawdzam, gdzie lokalny LLM ma sens w małej firmie, a gdzie jest tylko drogim chatbotem. Zamiast kolejnego okna do promptowania zrobiłem demonstrator procesu reklamacji.

Przykładowa sprawa ma wiadomość klienta, numer zamówienia, kwotę i syntetyczne zdjęcia usterki. Lokalnie działający model porządkuje opis i przygotowuje szkic odpowiedzi. RAG znajduje właściwy fragment procedury. Następnie osobny, deterministyczny kod sprawdza:

- czy jest numer zamówienia;
- czy są co najmniej dwa zdjęcia;
- czy kwota mieści się w limicie 200 zł;
- czy zalogowana rola może wykonać działanie.

Przy sprawie za 349 zł pracownik dostaje blokadę i musi przekazać ją właścicielowi. Przy braku numeru lub zdjęcia system prosi o uzupełnienie niezależnie od roli. Model nigdy sam nie wysyła odpowiedzi. Każda analiza, blokada i akceptacja trafia do lokalnego dziennika.

Całość działa na MacBooku z Ollama. To PoC, nie produkcja i nie case study klienta. Nie mam jeszcze uczciwego procentu oszczędności. Taki wynik można policzyć dopiero na 50-100 prawdziwych, reprezentatywnych sprawach.

Najciekawszy wniosek: „lokalne AI” nie rozwiązuje samo problemu prywatności ani odpowiedzialności. Liczą się źródła, uprawnienia, jawne reguły i moment, w którym człowiek podejmuje decyzję.

Czy w Waszej firmie istnieje proces, w którym taki podział miałby sens? A może macie przykład, gdzie lokalny model tylko dołożył utrzymanie i niczego nie poprawił?

Pełny opis ze zdjęciami i architekturą: https://onegoodengineer.pl/blog/lokalne-ai-do-reklamacji-na-macu/?utm_source=reddit&utm_medium=organic&utm_campaign=private_ai_poc

## Zasady odpowiedzi

- odpowiadać technicznie i konkretnie;
- nie proponować konsultacji każdej osobie w komentarzach;
- podać sprzęt, modele i ograniczenia, jeśli ktoś zapyta;
- nie nazywać syntetycznych scenariuszy klientami;
- zanotować pytania i wykorzystać je do aktualizacji FAQ.
