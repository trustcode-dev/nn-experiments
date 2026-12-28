# Sieci przez eksperymenty

Interaktywny kurs sieci neuronowych: od wzoru prostej do małego modelu językowego. Zwykłe strony HTML, bez budowania i bez serwera.

- `site/index.html`: kurs, etapy 1–6 i plan całości
- `site/playground.html`: symulator małej sieci, nauka i sprawdzanie
- `WYMAGANIA.md`: zasady, etapy, uwagi
- `tests/`: testy w przeglądarce

## Uruchomienie

Otwórz `site/index.html` w przeglądarce.

## Testy

```
npm ci
npx playwright install chromium
npm test
```

## Jak wprowadzamy zmiany

1. Uwaga trafia do `WYMAGANIA.md` z numerem etapu.
2. Poprawka powstaje na osobnej gałęzi, razem z testem.
3. CI sprawdza wszystkie zadania i doświadczenia na telefonie i komputerze.
4. Po akceptacji scalamy do `main`. Gotową stronę można pobrać z wyniku CI jako `strona`.
