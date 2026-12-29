// Słowniczek: nazwy angielskie, pojęcia z części, które dopiero powstaną, i znaki we wzorach.
// Same definicje siedzą przy rozdziałach (pole pojecia i matematyka.js).
Ksiazka.slownik({
  ang: {
    'Model': 'model', 'Wejście (cecha)': 'input, feature', 'Parametr': 'parameter', 'Waga': 'weight', 'Przesunięcie (bias)': 'bias',
    'Różnica': 'error, residual', 'Błąd (strata)': 'loss', 'Błąd średniokwadratowy': 'mean squared error, MSE', 'Błąd bezwzględny': 'mean absolute error, MAE', 'Punkt odstający': 'outlier', 'Mapa błędu': 'loss landscape',
    'Nachylenie (pochodna)': 'slope, derivative', 'Tempo nauki': 'learning rate', 'Krok nauki': 'gradient descent step', 'Etap nauki': 'training', 'Sprawdzian': 'test, evaluation', 'Praca modelu': 'inference',
    'Maksimum (max)': 'maximum', 'Neuron': 'neuron, unit', 'Kolano': 'kink', 'Funkcja aktywacji': 'activation function', 'ReLU': 'rectified linear unit',
    'Wartość bezwzględna': 'absolute value', 'Sieć neuronowa': 'neural network', 'Waga do wyniku': 'output weight', 'Warstwa ukryta': 'hidden layer',
    'Propagacja wsteczna': 'backpropagation', 'Reguła łańcuchowa': 'chain rule', 'Martwy neuron': 'dead neuron',
    'Mapa cech': 'feature space', 'Klasyfikacja': 'classification', 'Granica decyzji': 'decision boundary', 'Cecha tak lub nie': 'binary feature',
    'Krzywa S (sigmoid)': 'sigmoid', 'Pewność': 'confidence', 'Kara logarytmiczna': 'log loss, cross-entropy',
    'XOR': 'exclusive or', 'Głębokość sieci': 'depth', 'Szerokość warstwy': 'width', 'Softmax': 'softmax', 'Tabela pomyłek': 'confusion matrix', 'Dobór cech': 'feature selection',
    'Grupowanie': 'clustering', 'K-średnich': 'k-means', 'Uczenie z nadzorem': 'supervised learning', 'Uczenie bez nadzoru': 'unsupervised learning', 'Uczenie samonadzorowane': 'self-supervised learning', 'Uczenie ze wzmocnieniem': 'reinforcement learning', 'Próbowanie i korzystanie': 'exploration and exploitation',
  },
  // [pojęcie, po angielsku, wyjaśnienie, rozdział, który je rozwinie]
  dalej: [
    ['Przeuczenie', 'overfitting', 'Model zapamiętał przykłady zamiast zasady: w nauce prawie się nie myli, a na nowych danych tak.', 'nowe-dane'],
    ['Zbiór uczący i testowy', 'training set, test set', 'Podział danych na te do nauki i te odłożone na sprawdzian.', 'nowe-dane'],
    ['Regularyzacja', 'regularization', 'Sposoby na to, żeby model nie wkuwał, na przykład dopłata do błędu za duże wagi.', 'nowe-dane'],
    ['Token', 'token', 'Kawałek tekstu, na którym pracuje model: słowo, część słowa albo znak.', 'wektory'],
    ['Wektor słowa', 'embedding', 'Lista liczb opisująca token. Tokeny o podobnym użyciu mają podobne listy, a liczby są zwykłymi wagami i też się uczą.', 'wektory'],
    ['Podobieństwo wektorów', 'similarity', 'Jak bardzo dwie listy liczb wskazują w tę samą stronę. Mierzy je iloczyn skalarny.', 'podobienstwo'],
    ['Uwaga', 'attention', 'Token zbiera informacje od innych tokenów, najwięcej od tych, które do niego pasują.', 'uwaga'],
    ['Zapytanie, klucz, wartość', 'query, key, value', 'Trzy wektory każdego tokenu: czego szuka, czym się przedstawia i co przekazuje dalej.', 'uwaga'],
    ['Głowa uwagi', 'attention head', 'Jedna z kilku uwag działających obok siebie. Każda może patrzeć na coś innego.', 'uwaga'],
    ['Blok', 'transformer block', 'Uwaga, a po niej mała sieć. Model językowy to wiele takich bloków po kolei.', 'blok'],
    ['Obejście', 'residual connection', 'Dodanie wejścia bloku do jego wyniku. Dzięki temu nachylenia nie zanikają w długim łańcuchu.', 'blok'],
    ['Transformer', 'transformer', 'Budowa sieci złożona z bloków uwagi i małych sieci. Korzysta z niej większość modeli językowych.', 'blok'],
    ['Temperatura', 'temperature', 'Liczba, przez którą dzieli się sumy przed softmaxem. Niska daje odpowiedzi przewidywalne, wysoka zaskakujące.', 'nastepne-slowo'],
    ['Okno kontekstu', 'context window', 'Najdłuższy tekst, jaki model przyjmuje naraz. Tego, co się nie zmieści, model nie widzi.', 'nastepne-slowo'],
    ['Zmyślenie', 'hallucination', 'Odpowiedź brzmiąca wiarygodnie, ale nieprawdziwa. Model wybiera słowa prawdopodobne, a to nie to samo co prawdziwe.', 'nastepne-slowo'],
    ['Paczka', 'batch', 'Kilka lub wiele przykładów, z których liczy się jeden krok nauki.', 'mini-llm'],
    ['Epoka', 'epoch', 'Jedno przejście nauki przez wszystkie dane.', 'mini-llm'],
    ['Dostrajanie', 'fine-tuning', 'Dalsza nauka gotowego modelu na mniejszym, wybranym zbiorze.', 'mini-llm'],
    ['Model językowy (LLM)', 'large language model', 'Sieć, która dla podanego tekstu liczy szanse każdego następnego tokenu.', 'mini-llm'],
  ],
  // [znak, jak czytać, co znaczy, rozdział]
  znaki: [
    ['x, y', 'iks, igrek', 'Wejście i prawdziwa odpowiedź.', 'prosta'], ['a, b', '', 'W rozdziałach 1–4 waga i przesunięcie. Litera a od rozdziału 6 oznacza wynik neuronu.', 'prosta'],
    ['ŷ', 'igrek z daszkiem', 'Odpowiedź modelu, w odróżnieniu od prawdy y.', 'blad'], ['Σ', 'suma', 'Dodaj po kolei wszystkie składniki.', 'blad'], ['xᵢ', 'iks i-te', 'Mały indeks to numer: przykładu, cechy albo neuronu.', 'blad'], ['|x|', 'wartość bezwzględna z iks', 'Liczba bez znaku. |−3| = 3.', 'blad'], ['L', 'el', 'Błąd, od angielskiego loss.', 'blad'],
    ['∂L/∂w', 'pochodna el po wu', 'Nachylenie błędu względem jednej wagi, gdy reszta stoi.', 'krok'], ['∇', 'nabla', 'Gradient: wszystkie nachylenia razem.', 'krok'], ['η', 'eta', 'Tempo nauki.', 'krok'], ['θ', 'teta', 'Wszystkie parametry modelu naraz.', 'prosta'], ['←', 'podstaw', 'Wstaw nową wartość w miejsce starej. W Javie to zwykłe =.', 'krok'], ['≈', 'w przybliżeniu równe', 'Prawie to samo, po zaokrągleniu.', 'krok'],
    ['max(p; q)', 'maksimum', 'Większa z dwóch liczb.', 'kolano'], ['φ', 'fi', 'Dowolna funkcja aktywacji.', 'kolano'], ['w, v', '', 'Waga przy wejściu i waga do wyniku.', 'suma'], ['z', 'zet', 'Suma neuronu przed zgięciem.', 'kolano'], ['[z > 0]', '', '1, gdy warunek jest spełniony, 0, gdy nie.', 'lancuch'],
    ['w · x', 'iloczyn skalarny', 'Dwie listy liczb: pomnóż parami i dodaj.', 'dwie-cechy'], ['√', 'pierwiastek', 'Liczba, która podniesiona do kwadratu daje to, co pod znakiem. √25 = 5.', 'dwie-cechy'],
    ['e', '', 'Stała, około 2,72.', 'procenty'], ['ln', 'logarytm naturalny', 'Do jakiej potęgi podnieść e. ln(1) = 0.', 'procenty'], ['σ', 'sigma', 'Krzywa S.', 'procenty'], ['p', 'pe', 'Szansa od 0 do 1.', 'procenty'],
    ['W', 'wielkie wu', 'Macierz: tabela wag całej warstwy.', 'warstwy'], ['wⱼᵢ', 'wu jot i', 'Waga od wejścia i do neuronu j.', 'warstwy'], ['‖x‖', 'długość iks', 'Długość wektora z twierdzenia Pitagorasa.', 'grupowanie'], ['P(A | B)', 'pe od A pod warunkiem B', 'Szansa A, gdy wiemy, że zaszło B.', 'rodzaje'],
  ],
});
