// Spis treści książki. Kolejność tutaj = numeracja.
// wymaga: rozdziały, które czytelnik musi znać wcześniej (test pilnuje, żeby były wcześniej).
// planowane: miejsce na przykłady, których jeszcze nie ma: [nazwa, co pokaże].
Ksiazka.spis([
  { nazwa: 'Część 1. Jak uczy się neuron', rozdzialy: [
    { id: 'prosta', nazwa: 'Prosta', wymaga: [], opis: 'Najprostszy model świata: jedna waga i jedno przesunięcie.', planowane: [
      ['Rachunek za prąd', 'Abonament i cena za kilowatogodzinę, czyli te same a i b w innym przebraniu.'],
      ['Kaloryfer i mróz', 'Ujemna waga: im cieplej na dworze, tym słabiej grzeje.']] },
    { id: 'blad', nazwa: 'Błąd', wymaga: ['prosta'], opis: 'Jak jedną liczbą powiedzieć, że model się myli, i dlaczego wybór miary zmienia wynik.', planowane: [] },
    { id: 'krok', nazwa: 'Nachylenie i krok', wymaga: ['blad'], opis: 'Skąd komputer wie, w którą stronę kręcić pokrętłem, i czym nauka różni się od sprawdzianu i pracy.', planowane: [
      ['Trzy tempa obok siebie', 'Za małe, dobre i za duże tempo na trzech kulkach jednocześnie.'],
      ['Dwa pokrętła naraz', 'Schodzenie po mapie błędu, gdy uczą się i a, i b.']] },
    { id: 'kolano', nazwa: 'Kolano', wymaga: ['prosta'], opis: 'Neuron, czyli prosta, której wolno się raz zgiąć.', planowane: [
      ['Inne zagięcia', 'Próg, S i wygładzone kolano na jednym wykresie.']] },
    { id: 'suma', nazwa: 'Suma neuronów', wymaga: ['kolano'], opis: 'Kilka kolan razem daje kształt, którego jedno nie potrafi.', planowane: [
      ['Fala z odcinków', 'Suwak liczby kolan i gładka krzywa, do której się zbliżają.']] },
    { id: 'lancuch', nazwa: 'Łańcuch', wymaga: ['krok', 'suma'], opis: 'Jak błąd z końca sieci dociera do wagi na jej początku.', planowane: [
      ['Dwa neurony, dwie drogi', 'Błąd rozdziela się na dwie ścieżki i każda waga dostaje swoją część.'],
      ['Pechowy start', 'Ta sama sieć, inne losowe wagi: raz się uczy, raz utyka.']] }] },
  { nazwa: 'Część 2. Od kresek do kształtów', rozdzialy: [
    { id: 'dwie-cechy', nazwa: 'Dwie cechy', wymaga: ['prosta', 'kolano'], opis: 'Neuron z dwoma wejściami to zgięta kartka, a na mapie kreska.', planowane: [
      ['Trzy cechy w sześcianie', 'Kreska zamienia się w płaszczyznę, którą można obracać.']] },
    { id: 'procenty', nazwa: 'Tak czy nie, w procentach', wymaga: ['krok', 'lancuch', 'dwie-cechy'], opis: 'Zamiana sumy na pewność i błąd dla odpowiedzi tak albo nie.', planowane: [
      ['Fałszywy alarm czy przeoczenie?', 'Przesuwasz próg i wybierasz, która pomyłka jest gorsza.']] },
    { id: 'warstwy', nazwa: 'Warstwy', wymaga: ['suma', 'lancuch', 'dwie-cechy', 'procenty'], opis: 'Z kresek powstają wyspy, a z wysp dowolne kształty.', planowane: [
      ['Kula w sześcianie', 'Trzy cechy i bryła z płaskich ścianek.']] },
    { id: 'nowe-dane', nazwa: 'Nowe dane', wymaga: ['warstwy'], opis: 'Skąd wiadomo, że sieć zrozumiała, a nie wykuła na pamięć.', planowane: [
      ['Splątane czy wymieszane', 'Dwa rodzaje bałaganu: jeden da się rozdzielić, drugi nie.'],
      ['Czysty los', 'Etykiety z rzutu monetą: 100% na znanych danych i 50% na nowych.'],
      ['Brakująca cecha', 'Ciśnienie, które nagle rozdziela wymieszane dni.']] },
    { id: 'wiele-odpowiedzi', nazwa: 'Wiele odpowiedzi', wymaga: ['procenty', 'warstwy'], opis: 'Kilka neuronów na końcu i procenty, które sumują się do stu.', planowane: [
      ['Cyfry z kratek', 'Rysujesz cyfrę na siatce, a sieć zgaduje którą.']] },
    { id: 'grupowanie', nazwa: 'Grupowanie bez podpowiedzi', wymaga: ['blad', 'dwie-cechy', 'procenty'], opis: 'Komputer sam znajduje skupiska, gdy nikt nie podpisał danych.', planowane: [
      ['Ile jest grup?', 'Wykres, który pomaga wybrać k, i dlaczego nie ma jednej dobrej odpowiedzi.']] },
    { id: 'rodzaje', nazwa: 'Rodzaje uczenia', wymaga: ['krok', 'wiele-odpowiedzi', 'grupowanie'], opis: 'Z podpisami, bez podpisów, z zakrytym słowem i z nagrodami: skąd model wie, że się pomylił.', planowane: [
      ['Robot w labiryncie', 'Nagroda dopiero na końcu drogi i pytanie, które kroki na nią zapracowały.']] }] },
  { nazwa: 'Część 3. Słowa jako liczby', rozdzialy: [
    { id: 'wektory', nazwa: 'Tokeny i wektory', wymaga: ['krok', 'dwie-cechy'], opis: 'Słowo jako punkt na mapie, którego położenia sieć uczy się sama.', planowane: [
      ['Mapa słów', 'Kot obok psa, daleko od faktury, i zamek w pół drogi.'],
      ['Cięcie na tokeny', 'Jak długie słowo rozpada się na kawałki.']] },
    { id: 'podobienstwo', nazwa: 'Podobieństwo', wymaga: ['dwie-cechy', 'wektory'], opis: 'Znana suma z wagami jako miara tego, jak bliskie są dwa słowa.', planowane: [
      ['Dwie strzałki', 'Obracasz wektory i patrzysz, jak zmienia się ich iloczyn.']] },
    { id: 'uwaga', nazwa: 'Uwaga', wymaga: ['wiele-odpowiedzi', 'podobienstwo'], opis: 'Słowo patrzy na sąsiadów i dopasowuje do nich swoje znaczenie.', planowane: [
      ['Zardzewiały zamek', 'Które słowa przesuwają „zamek” w stronę drzwi, a które w stronę króla.'],
      ['Pytanie, klucz, wartość', 'Trzy role każdego słowa na dwuliczbowych wektorach.']] }] },
  { nazwa: 'Część 4. Mały model językowy', rozdzialy: [
    { id: 'blok', nazwa: 'Blok', wymaga: ['warstwy', 'uwaga'], opis: 'Uwaga i mała sieć razem, blok po bloku.', planowane: [
      ['Od tekstu do wyniku', 'Cały przepływ przez mały prawdziwy model, z rozmiarami.']] },
    { id: 'nastepne-slowo', nazwa: 'Następne słowo', wymaga: ['wiele-odpowiedzi', 'blok'], opis: 'Procenty dla słów, losowanie i temperatura.', planowane: [
      ['Kot śpi na…', 'Zdanie jako punkt, a następne słowo jako obszar mapy.'],
      ['Temperatura', 'Jeden suwak od nudy do chaosu.']] },
    { id: 'mini-llm', nazwa: 'Mini-LLM', wymaga: ['nowe-dane', 'nastepne-slowo'], opis: 'Uczysz mały model na krótkim tekście i zaglądasz do każdej warstwy.', planowane: [
      ['Własny model od zera', 'Wklejasz tekst, naciskasz Run i czytasz, co model dopisuje po kolejnych krokach.']] }] },
]);
