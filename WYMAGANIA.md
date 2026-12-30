# Wymagania

Stan: ✅ działa, 🔜 zaplanowane. Numer nie zmienia się nigdy, zmienia się treść i stan.

## Zasady książki

| Nr | Wymaganie | Stan |
|---|---|---|
| K-01 | Rozdział używa tylko wiedzy i matematyki z wcześniejszych rozdziałów i mówi, z których. Kolejność sprawdza test | ✅ |
| K-02 | Wszystko, co istotne, da się przestawić, a wzór liczy się na bieżąco na liczbach czytelnika | ✅ |
| K-03 | Każdy przykład ma zadania sprawdzane automatycznie, a test potwierdza, że są do rozwiązania | ✅ |
| K-04 | Przykład zaczyna się pytaniem do zgadnięcia, a rozdział kończy powodem następnego | ✅ |
| K-05 | Przykłady z życia, na prostych liczbach | ✅ |
| K-06 | Uproszczenia i wymyślone dane są nazwane wprost | ✅ |
| K-07 | Działa na telefonie i komputerze, bez przewijania w bok | ✅ |
| K-08 | Forma książki: okładka, spis treści, rozdziały z tekstem i przykładami, słowniczek, zbiór wzorów | ✅ |
| K-09 | Rozdział mieści dowolnie wiele przykładów, a brakujące widać w spisie jako „w planie” | ✅ |
| K-10 | Odpowiedzi i podpowiedzi są schowane, dopóki czytelnik ich nie odsłoni | ✅ |
| K-11 | Przy każdym przykładzie jest „Zgłoś uwagę”, które otwiera zgłoszenie na GitHubie z numerem przykładu | ✅ |
| K-12 | Każdy gotowy rozdział ma ten sam rachunek w Javie i częstą pomyłkę | ✅ |
| K-13 | Każdy przykład mówi, który to etap (nauka, sprawdzian, praca) i kto ustawia wagi | ✅ |
| K-14 | Każdy gotowy rozdział ma część „Matematyka tego rozdziału”: skąd biorą się wzory, na liczbach z przykładów, i zapis z podręczników | ✅ |
| K-15 | Pojęcie nie pojawia się przed rozdziałem, który je wprowadza, chyba że obok jest do niego odnośnik. Pilnuje tego test | ✅ |
| K-16 | Każde pojęcie jest w słowniku, po polsku i po angielsku | ✅ |
| K-17 | Każdy gotowy rozdział ma krótkie „Skąd to się wzięło” | ✅ |
| K-18 | Strona o teraźniejszości podaje datę stanu wiedzy i źródła, a prognozy oddziela od pomiarów. Do przejrzenia co pół roku | ✅ |

## Rozdziały

Planowane przykłady są w `site/rozdzialy/spis.js`. Większość tych z części 2–4 powstała już jako szkic w rozmowie i czeka na przeniesienie.

| Nr | Rozdział | Opiera się na | Stan |
|---|---|---|---|
| E-01 | Prosta | | ✅ |
| E-02 | Błąd | E-01 | ✅ |
| E-03 | Nachylenie i krok | E-02 | ✅ |
| E-04 | Kolano | E-01 | ✅ |
| E-05 | Suma neuronów | E-04 | ✅ |
| E-06 | Łańcuch | E-03, E-05 | ✅ |
| E-07 | Dwie cechy | E-01, E-04 | ✅ |
| E-08 | Tak czy nie, w procentach | E-02, E-07 | ✅ |
| E-09 | Warstwy | E-05, E-06, E-07, E-08 | ✅ |
| E-10 | Od problemu do decyzji (dawniej „Nowe dane”) | E-03, E-08, E-09 | ✅ |
| E-11 | Wiele odpowiedzi | E-08, E-09 | ✅ |
| E-12 | Tokeny i wektory | E-03, E-07 | 🔜 |
| E-13 | Podobieństwo | E-07, E-12 | 🔜 |
| E-14 | Uwaga | E-11, E-13 | 🔜 |
| E-15 | Blok | E-09, E-14 | 🔜 |
| E-16 | Następne słowo | E-11, E-15 | 🔜 |
| E-17 | Mini-LLM | E-10, E-16 | 🔜 |
| E-18 | Grupowanie bez podpowiedzi (w spisie po E-11) | E-07 | ✅ |
| E-19 | Rodzaje uczenia (w spisie po E-18) | E-03, E-08, E-18 | ✅ |

## Uwagi czytelnika

Tu trafiają uwagi z czytania, każda z numerem rozdziału albo przykładu.

| Nr | Uwaga | Gdzie | Stan |
|---|---|---|---|
| U-01 | Czy kolano robi jeden neuron max(0; x), czy dwie proste a₁x + b₁ i a₂x + b₂? Rozwinąć w interaktywny samouczek | przykłady 4.3, 4.4 i 5.3 | ✅ |
| U-02 | Więcej realnych przykładów z różnymi cechami, grafiki, grupowania i klasyfikowania, więcej rysunków neuronu i sieci | rozdziały 7, 8, 9, 11 i 12, schematy w 4.1 i 5.x | ✅ |
| U-03 | Rozwinąć rozdział „Błąd” | przykłady 2.2, 2.3 i 2.4 | ✅ |
| U-04 | Czy etap uczenia jest wyraźnie oddzielony od dalszych etapów? | przykład 3.2, napis „Etap” przy każdym przykładzie (K-13) | ✅ |
| U-05 | Czy są różne rodzaje uczenia? | rozdział 13 | ✅ |
| U-06 | Dodać słownik pojęć | #slowniczek, „Nowe pojęcia” w każdym rozdziale (K-16) | ✅ |
| U-07 | Matematyka w skali całej sieci i LLM oraz szczegółowo w rozdziałach | #matematyka (M.1–M.4), K-14 | ✅ |
| U-08 | Sprawdzić, czy treść jest spójna i przyrasta po kolei | K-15, poprawki w rozdziałach 1–4, 6, 8, 11 i zależnościach 8, 12, 13 | ✅ |
| U-09 | Tło historyczne, ludzie, oś czasu | #historia (H.1, H.2), K-17 | ✅ |
| U-10 | Perspektywy na przyszłość, główne problemy i wyzwania | #perspektywy (P.1–P.3), K-18 | ✅ |
| U-11 | Z czego wynika kształt krzywej błędu? Czy zawsze kwadrat i parabola, po co styczna, skąd wiadomo, że dolina jest blisko, wpływ wejść i warstw, na prawdziwych danych | #krajobraz (K.1–K.6), odnośniki w rozdziałach 2, 3, 6 i 9 | ✅ |
| U-12 | Czy to powierzchnie 3D, dywany? Podział na liczbę wag i sposób rysowania | #krajobraz, K.7 i K.8 | ✅ |
| U-13 | Jedna miska, dwie, głęboka i płytka, płaskowyż, wiele misek: od czego zależy ich liczba, odległość, głębokość i średnica, dla jednej i dla dwóch wag, na wielu przykładach | #miski (D.1–D.9), odnośniki w rozdziale 2 i w #krajobraz | ✅ |
| U-14 | Czym jest jedna miska, jak zobaczyć teren przy wielu wagach, co dają skróty między warstwami i co znaczy, że miski są połączone dołem | #miski (D.10, D.11) | ✅ |
| U-15 | Literatura i źródła | #literatura | ✅ |
| U-16 | Etapy przyswajania materiału: co już umiem, gdzie jestem i co mnie czeka | #etapy, wiersz na okładce | ✅ |
| U-17 | Złożenie pochodnych i propagacja wsteczna w sieci z wieloma neuronami i warstwami, obok macierze: co przez co, jaki wynik i co z niego wynika | #wstecz (W.1–W.3), odnośnik w rozdziale 6 | ✅ |
| U-18 | Zestawić ReLU, sigmoidę i tangens h: co zastąpiło co i dlaczego | #aktywacje (A.1–A.3), odnośnik w rozdziale 4 | ✅ |
| U-19 | Zamknięte figury z prostych, liczenie „w środku czy na zewnątrz”, porównanie z samymi prostymi bez zgięć | #figury (F.1–F.5), odnośniki w rozdziałach 4 i 9 | ✅ |
| U-20 | Jak może być ułożone kolano: liczenie progu, strona, stromość, w górę i w dół; neuron jak na tablicy | przykład 4.2 | ✅ |
| U-21 | Zamknięta figura razem z jej modelem sieci: ile kolan potrzeba, schemat jak na tablicy, zapis w tabeli wag | F.1, F.2 i F.3 | ✅ |
| U-22 | Kółka w środku, kwadraciki dookoła: jeden przykład opisany od A do Z, z budową sieci z rysunku i z nauką | #kolka (Z.1–Z.4), program w Javie | ✅ |
| U-23 | Rzeczywiste scenariusze dla tego układu i odpowiedź, czy takie sieci mają sens | Z.5 i punkty 8–9 na #kolka | ✅ |
| U-24 | Przechylić kartkę neuronu z widoku z boku (kolano) na widok z góry (prosta) | Z.1 | ✅ |
| U-25 | Skoro znamy kształt paraboli, czy nie można od razu iść do dołka? | #krajobraz, K.9 | ✅ |
| U-26 | Kompletny scenariusz od problemu do decyzji w jednym rozdziale: po co, dane, projekt sieci, nauka, walidacja, koniec nauki, przypadki niedouczenia i przeuczenia z przyczynami, sprawdzian, praca | rozdział 10 (10.1–10.6), odnośnik w rozdziale 3 | ✅ |
| U-27 | Narzędzie, w którym suwakami buduje się dowolną sieć (liczba wejść, warstw i neuronów), z danymi do nauki, walidacji, sprawdzianu i pracy, z nauką i oceną, czy działa | warsztat.html, odnośnik w dodatkach | ✅ |
| U-28 | Jak problem przekłada się na strukturę sieci: zbiór realnych problemów od jednego wejścia i neuronu, stopniowo więcej wejść, neuronów i warstw, żeby zobaczyć, jak złożoność budowy zależy od problemu | #drabina (S.1–S.4) | ✅ |
