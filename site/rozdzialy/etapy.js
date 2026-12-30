// Etapy uczenia się czytelnika. rozdzialy: id ze spisu, strony: dodatki z zadaniami, umiem: sprawdziany do odhaczenia [stałe id, treść].
// czas: orientacyjnie, w godzinnych wieczorach.
Ksiazka.etapy([
  { id: 'prosta', nazwa: 'Prosta i błąd', pytanie: 'Jak jedną liczbą powiedzieć, że model się myli?', czas: [1, 2], rozdzialy: ['prosta', 'blad'], umiem: [
    ['waga', 'Mówię własnymi słowami, co robi waga, a co przesunięcie.'], ['kwadrat', 'Liczę na kartce błąd prostej dla trzech punktów.']] },
  { id: 'schodzenie', nazwa: 'Schodzenie w dół', pytanie: 'Skąd komputer wie, w którą stronę zmienić wagę?', czas: [3, 5], rozdzialy: ['krok'], strony: ['krajobraz', 'miski'], umiem: [
    ['styczna', 'Wyznaczam styczną do paraboli i mówię, w którą stronę zrobić krok.'], ['tempo', 'Wyjaśniam, co się dzieje przy za dużym tempie.'], ['miski', 'Mówię, czym jest miska i dlaczego bywa ich wiele.']] },
  { id: 'neuron', nazwa: 'Neuron i kolano', pytanie: 'Po co zginać prostą?', czas: [1, 2], rozdzialy: ['kolano', 'suma'], umiem: [
    ['zgiecie', 'Wyjaśniam, dlaczego suma prostych to nadal prosta.'], ['prog', 'Wyliczam próg neuronu i mówię, po której stronie działa.'], ['ksztalt', 'Rysuję daszek z dwóch albo trzech kolan.']] },
  { id: 'lancuch', nazwa: 'Łańcuch, czyli propagacja wsteczna', pytanie: 'Jak policzyć nachylenie dla wagi schowanej głęboko w sieci?', czas: [3, 6], rozdzialy: ['lancuch'], strony: ['wstecz', 'aktywacje'], umiem: [
    ['iloczyn', 'Liczę na kartce nachylenia w sieci z dwoma neuronami w łańcuchu.'], ['tracenie', 'Sprawdzam wynik, zmieniając wagę o odrobinę.'], ['macierze', 'Mówię, co przez co mnoży się w drodze powrotnej i co znaczy wynik.'], ['aktywacje', 'Wyjaśniam, dlaczego ReLU zastąpiło sigmoidę.']] },
  { id: 'siec', nazwa: 'Cała sieć', pytanie: 'Jak z kresek powstają dowolne kształty i decyzje?', czas: [4, 7], rozdzialy: ['dwie-cechy', 'procenty', 'warstwy', 'wiele-odpowiedzi'], strony: ['figury', 'drabina', 'kolka'], umiem: [
    ['wagi', 'Liczę, ile wag ma sieć o podanych warstwach, i odróżniam wagi od neuronów.'], ['przejscie', 'Przeprowadzam jeden przykład przez małą sieć, od wejścia do procentów.'], ['srodek', 'Wyjaśniam, dlaczego bez zgięć z trzech prostych nie powstanie trójkąt.'], ['kto', 'Mówię, co w sieci ustala człowiek, a czego sieć uczy się sama.']] },
  { id: 'wlasna', nazwa: 'Własna sieć w Javie', pytanie: 'Czy umiem to zbudować bez gotowej biblioteki?', czas: [5, 10], rozdzialy: [], kamien: 'Po tym etapie możesz uczciwie powiedzieć: wiem, jak działa sieć neuronowa.',
    opis: 'Zadanie poza książką, najważniejsze ze wszystkich. Mała sieć napisana od zera: dwa wejścia, jedna warstwa ukryta, jedno wyjście. Kawałki kodu masz w rozdziałach 3, 6 i 9 oraz na stronie o propagacji wstecznej. Cały działający program jest na końcu Kółek i kwadracików, ale zajrzyj do niego dopiero po własnej próbie.', umiem: [
      ['xor', 'Moja sieć uczy się światła na schodach (XOR).'], ['sprawdzone', 'Nachylenia z kodu zgadzają się z tymi z trącania wag.'], ['pingwiny', 'Ta sama sieć rozróżnia dwa gatunki pingwinów.']] },
  { id: 'uczciwie', nazwa: 'Cały cykl i rodzaje uczenia', pytanie: 'Skąd wiadomo, że sieć zrozumiała, a nie wykuła na pamięć?', czas: [2, 4], rozdzialy: ['nowe-dane', 'grupowanie', 'rodzaje'], umiem: [
    ['stop', 'Pokazuję na wykresie dwóch błędów, kiedy przestać uczyć.'],
    ['podzial', 'Wyjaśniam, po co odkłada się część danych na sprawdzian.'], ['cztery', 'Odróżniam cztery rodzaje uczenia na własnych przykładach.']] },
  { id: 'slowa', nazwa: 'Słowa i uwaga', pytanie: 'Jak sieć, która zna tylko liczby, radzi sobie z tekstem?', czas: [4, 7], rozdzialy: ['wektory', 'podobienstwo', 'uwaga'], umiem: [
    ['wektor', 'Mówię, dlaczego słowo zapisuje się jako listę liczb.'], ['uwaga', 'Liczę uwagę dla zdania z trzech słów.']] },
  { id: 'llm', nazwa: 'Mały model językowy', pytanie: 'Co naprawdę dzieje się między pytaniem a odpowiedzią?', czas: [8, 15], rozdzialy: ['blok', 'nastepne-slowo', 'mini-llm'], kamien: 'Po tym etapie wiesz, jak działa model językowy, a nie tylko, że działa.', umiem: [
    ['przeplyw', 'Rysuję z pamięci drogę od tekstu do następnego słowa.'], ['wlasny', 'Uczę mały model na własnym tekście i mówię, dlaczego odpowiada tak, a nie inaczej.']] },
]);
