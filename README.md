# Sieci przez eksperymenty

Interaktywna książka o sieciach neuronowych: od wzoru prostej do małego modelu językowego. Zwykłe strony HTML, bez budowania i bez serwera.

```
site/
  index.html          okładka, spis treści i czytnik
  playground.html     Laboratorium: mała sieć, nauka i sprawdzanie
  warsztat.html       Warsztat: dowolna sieć z suwaków, dane, nauka, sprawdzian i praca
  rozdzialy/
    spis.js           spis treści: części, rozdziały, zależności, planowane przykłady
    01-prosta.js …    treść rozdziałów, każdy w osobnym pliku
    matematyka.js     część matematyczna każdego rozdziału
    matematyka-calosc.js  strona o całej sieci i modelu językowym
    krajobraz.js      skąd kształt krzywej błędu, na prawdziwych danych
    miski.js          ile jest misek błędu, jak głębokich, szerokich i odległych
    wstecz.js         propagacja wsteczna w sieci z warstwami, obok macierze
    aktywacje.js      próg, sigmoida, tangens h, ReLU i następcy
    figury.js         zamknięte figury z prostych, ze zgięciem i bez
    kolka.js          jeden problem od A do Z: od rysunku do programu w Javie
    drabina.js        od problemu do budowy sieci: ile wejść, neuronów, warstw i wyjść
    historia.js       oś czasu, ludzie i tło historyczne rozdziałów
    perspektywy.js    problemy i perspektywy, stan na grudzień 2026
    etapy.js          etapy uczenia się czytelnika i to, co ma umieć po każdym
    literatura.js     co czytać i oglądać, ważne prace, źródła zbierane z innych stron
    slownik.js        nazwy angielskie, pojęcia z planowanych części, znaki we wzorach
    _szablon.js       wzór nowego rozdziału i przykładu
  js/ksiazka.js       silnik: nawigacja, przykłady, zadania, postęp
  js/narzedzia.js     liczby po polsku, wykresy, mapy, schematy sieci, ikony
  js/warsztat.js      silnik warsztatu: sieć o dowolnych rozmiarach, zadania i dane
  css/ksiazka.css
WYMAGANIA.md          zasady, rozdziały, uwagi
tests/                testy w przeglądarce
```

## Jak dodać

**Przykład do gotowego rozdziału**

1. W pliku rozdziału dopisz do `tresc` element `{ przyklad: { … } }`. Wzór: `rozdzialy/_szablon.js`.
2. Usuń go z `planowane` w `spis.js`, jeśli tam był.
3. Dopisz rozwiązanie zadań w `tests/ksiazka.spec.js`. Bez tego test „spójność książki” nie przejdzie.

Numery (na przykład 5.2), spis treści, wyszukiwarka i licznik zadań powstają same.

**Pomysł na przykład:** jedna linia `[nazwa, co pokaże]` w `planowane` w `spis.js`. Pojawi się w spisie jako „w planie”.

**Nowy rozdział:** skopiuj szablon, dodaj `<script>` w `index.html`, a w `spis.js` uzupełnij `wymaga`. Test pilnuje, żeby wymagane rozdziały były wcześniej.

## Uruchomienie

Otwórz `site/index.html` w przeglądarce.

## Testy

```
npm ci
npx playwright install chromium
npm test
```

## Jak wprowadzamy zmiany

1. Uwaga trafia do `WYMAGANIA.md` z numerem rozdziału albo przykładu.
2. Poprawka powstaje na osobnej gałęzi, razem z testem.
3. CI sprawdza wszystkie zadania i doświadczenia na telefonie i komputerze.
4. Po akceptacji scalamy do `main`. Gotową stronę można pobrać z wyniku CI jako `strona`.
