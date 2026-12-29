// Literatura i źródła. Źródła z innych dodatków (listy class="zrodla") zbierają się tu same, więc ten plik ładuje się po nich.
{
const poz = l => `<dl class="lit">${l.map(([t, u, kto, co]) => `<dt><a href="${u}">${t}</a></dt><dd><span class="ui">${kto}</span><br>${co}</dd>`).join('')}</dl>`;
const zebrane = Ksiazka.dodatki.map(d => [d, d.tresc.filter(x => typeof x === 'string').flatMap(x => [...x.matchAll(/<ul class="zrodla">([\s\S]*?)<\/ul>/g)].map(m => m[1])).join('')]).filter(q => q[1]);
Ksiazka.dodatek('literatura', {
  nr: 'L', nazwa: 'Literatura i źródła',
  wstep: 'Co czytać, oglądać i klikać obok tej książki, a na końcu wszystkie źródła, z których korzystamy.',
  tresc: [
    `<p>Nie trzeba czytać wszystkiego. Przy każdej pozycji jest napisane, do którego z <a href="#etapy">etapów uczenia się</a> pasuje. Większość jest po angielsku. Listę sprawdziliśmy w grudniu 2026.</p>
<h2>Jeśli masz wybrać tylko trzy</h2>${poz([
      ['Neural networks, seria filmów', 'https://www.3blue1brown.com/topics/neural-networks', '3Blue1Brown (Grant Sanderson), za darmo', 'Najlepsze obrazki do schodzenia w dół i propagacji wstecznej, dalej także modele językowe. Etapy 2–5, potem 8.'],
      ['Neural Networks and Deep Learning', 'https://neuralnetworksanddeeplearning.com/', 'Michael Nielsen, 2015, książka w internecie, za darmo', 'Spokojnie i od zera, z siecią, która czyta cyfry. Starsza, ale podstawy się nie zmieniły. Etapy 3–7.'],
      ['Neural Networks: Zero to Hero', 'https://karpathy.ai/zero-to-hero.html', 'Andrej Karpathy, osiem wykładów wideo, około 14,5 godziny, za darmo', 'Buduje wszystko w kodzie, od jednego neuronu do małego GPT. Kod jest w Pythonie, więc przepisanie pierwszego wykładu na Javę to świetne zadanie na etap 6. Reszta: etapy 8 i 9.']])}
<h2>Książki po polsku</h2>${poz([
      ['Stwórz własne AI. Jak od podstaw zbudować duży model językowy', 'https://thepolishbookstore.com/en/p/1034325/stworz-wlasne-ai-jak-od-podstaw-zbudowac-duzy-model-jezykowy', 'Sebastian Raschka, Helion 2025', 'Cały model językowy w kodzie, rozdział po rozdziale. Etapy 8 i 9. <a href="https://www.manning.com/books/build-a-large-language-model-from-scratch">Oryginał: Build a Large Language Model (From Scratch)</a>.'],
      ['Deep Learning. Systemy uczące się', 'https://lubimyczytac.pl/ksiazka/deep-learning-systemy-uczace-sie/opinia/58054151', 'Ian Goodfellow, Yoshua Bengio, Aaron Courville, PWN', 'Klasyczny podręcznik akademicki, z dużą ilością matematyki. Raczej do zaglądania niż do czytania od deski do deski. Po etapie 7. Oryginał jest <a href="https://www.deeplearningbook.org/">za darmo w internecie</a>.']])}
<h2>Książki po angielsku</h2>${poz([
      ['Understanding Deep Learning', 'https://github.com/udlbook/udlbook', 'Simon J. D. Prince, MIT Press 2023, PDF za darmo', 'Nowoczesny podręcznik z bardzo dobrymi rysunkami, także krajobrazu błędu i skrótów między warstwami. Etapy 2–9, gdy chcesz więcej matematyki.'],
      ['Hands-On Machine Learning with Scikit-Learn and PyTorch', 'https://oreilly.com/library/view/hands-on-machine-learning/9798341607972/', 'Aurélien Géron, O’Reilly', 'Praktyka z gotowymi bibliotekami w Pythonie. Od etapu 7.']])}
<h2>Dla programisty Javy</h2>${poz([
      ['Dive into Deep Learning, wersja w Javie', 'https://docs.djl.ai/docs/d2l.html', 'na bibliotece Deep Java Library (DJL), za darmo', 'Podręcznik, w którym przykłady da się uruchomić w Javie. Po etapie 6, gdy masz już własną sieć bez biblioteki.']])}
<h2>Do klikania</h2>${poz([
      ['TensorFlow Playground', 'https://playground.tensorflow.org/', 'w przeglądarce, za darmo', 'Mała sieć na mapie dwóch cech. Etap 5.'],
      ['LLM Visualization', 'https://bbycroft.net/llm', 'Brendan Bycroft, w przeglądarce, za darmo', 'Mały GPT w 3D, z każdą liczbą po drodze. Etap 9.'],
      ['Transformer Explainer', 'https://poloclub.github.io/transformer-explainer/', 'Georgia Tech, w przeglądarce, za darmo', 'Prawdziwy GPT-2, któremu wpisujesz własne zdanie. Etapy 8 i 9.']])}
<h2>Prace, które coś zmieniły</h2><p>W kolejności powstania. Czytać ich nie musisz, ale dobrze wiedzieć, skąd co pochodzi. Szersze tło jest w <a href="#historia">Historii i ludziach</a>.</p>
<table><tr><th>rok</th><th>praca</th><th>co wniosła</th></tr>${[
      [1943, 'McCulloch, Pitts', 'A Logical Calculus of the Ideas Immanent in Nervous Activity', '10.1007/BF02478259', 'neuron z progiem'],
      [1958, 'Rosenblatt', 'The Perceptron', '10.1037/h0042519', 'neuron, który uczy się wag'],
      [1986, 'Rumelhart, Hinton, Williams', 'Learning Representations by Back-propagating Errors', '10.1038/323533a0', 'propagacja wsteczna trafia do powszechnego użycia'],
      [1989, 'Cybenko', 'Approximation by Superpositions of a Sigmoidal Function', '10.1007/BF02551274', 'dowód, że jedna warstwa ukryta wystarczy do dowolnego kształtu'],
      [2014, 'Kingma, Ba', 'Adam: A Method for Stochastic Optimization', '1412.6980', 'wygładzone kroki, których używamy w przykładach D.10 i D.11'],
      [2015, 'He i in.', 'Delving Deep into Rectifiers', '1502.01852', 'jak losować wagi pod ReLU'],
      [2015, 'He i in.', 'Deep Residual Learning for Image Recognition', '1512.03385', 'skróty między warstwami'],
      [2016, 'Zoph, Le', 'Neural Architecture Search with Reinforcement Learning', '1611.01578', 'program sam szuka budowy sieci'],
      [2017, 'Vaswani i in.', 'Attention Is All You Need', '1706.03762', 'transformer, podstawa modeli językowych']].map(q => `<tr><td>${q[0]}</td><td>${q[1]}, <a href="https://${q[3].startsWith('10.') ? 'doi.org/' : 'arxiv.org/abs/'}${q[3]}">${q[2]}</a></td><td>${q[4]}</td></tr>`).join('')}</table>
<h2>Źródła tej książki</h2><p>Lista zbiera się sama z pozostałych stron.</p>${zebrane.map(([d, h]) => `<h3><a href="#${d.id}">${d.nazwa}</a></h3><ul class="zrodla">${h}</ul>`).join('')}`],
});
}
