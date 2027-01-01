const NABIAL = 'Nabiał i jajka', OWOCE = 'Owoce i zioła';
export default {
  nazwa: 'Ciasto marchewkowe', kategoria: 'Desery', opis: 'z waniliowym kremem z serka', plik: 'desery/ciasto_marchewkowe.md', marta: true,
  rysunek: 'marchewkowe',
  fakty: ['duża forma: ok. 12 kawałków', 'praca ok. 50 min', 'pieczenie 30–35 min'],
  wstep: 'Wilgotne, korzenne ciasto w dwóch warstwach. Nie ubijasz jajek, wystarczy łyżka i miska.',
  pytanie: 'Jaka forma?', warianty: ['35 × 25 cm', '25 × 18 cm'], mnoznik: [1, .5], start: 0,
  skladniki: [
    { grupa: 'Ciasto', lista: [['maka', 'mąka pszenna tortowa', 250], ['proszek', 'proszek do pieczenia', '{v:2 płaskie łyżeczki|1 płaska łyżeczka}'], ['soda', 'soda oczyszczona', '{v:1 płaska łyżeczka|½ łyżeczki}'],
      ['cynamon', 'cynamon', '{v:1½ łyżeczki|¾ łyżeczki}'], ['imbir', 'imbir mielony', '{v:½ łyżeczki|¼ łyżeczki}'], ['galka', 'gałka muszkatołowa', '{v:¼ łyżeczki|szczypta}'], ['sol', 'sól', '{v:½ łyżeczki|¼ łyżeczki}'],
      ['marchew', 'marchewka, starta na grubych oczkach', 300, 'g', { sklep: OWOCE, kup: 'marchewka' }], ['jajka', 'duże jajka, w temperaturze pokojowej', 4, 'szt', { sklep: NABIAL, kup: 'duże jajka' }],
      ['trzcinowy', 'cukier trzcinowy', 150], ['cukier', 'cukier', 100], ['olej', 'olej roślinny', 180, 'ml'], ['mus', 'mus jabłkowy bez cukru', 120], ['wanilia', 'ekstrakt waniliowy', '{v:1 łyżeczka|½ łyżeczki}']] },
    { grupa: 'Krem', lista: [['serek', 'serek kremowy typu Philadelphia albo mascarpone', 250, 'g', { sklep: NABIAL }], ['maslo', 'masło, bardzo miękkie', 150, 'g', { sklep: NABIAL, kup: 'masło' }], ['puder', 'cukier puder', 150],
      ['wanilia2', 'ekstrakt waniliowy do kremu', '{v:1 łyżeczka|½ łyżeczki}', 'g', { sklep: false }]] },
    { grupa: 'Na wierzch', lista: [['orzechy', 'orzechy włoskie', 'garść']] }
  ],
  etapy: [
    { nazwa: 'Ciasto', kroki: [
      { tekst: 'Wyjmij z lodówki jajka, serek i masło. Muszą się ogrzać, masło ma być **całkiem miękkie**.', uwaga: 'przy zimnym maśle krem wychodzi z grudkami.', ratunek: 0 },
      { tekst: 'Włącz piekarnik na **175°C**, góra i dół (z termoobiegiem 160°C). Dno formy wyłóż papierem, boki posmaruj olejem.' },
      { tekst: 'Przesiej mąkę do miski. Dodaj proszek, sodę, sól i przyprawy. Wymieszaj.', daj: ['maka', 'proszek', 'soda', 'sol', 'cynamon', 'imbir', 'galka'] },
      { tekst: 'W drugiej misce miej startą marchewkę. Jeśli puściła dużo soku, odciśnij ją.', daj: ['marchew'] },
      { tekst: 'Dodaj do marchewki jajka, oba cukry, olej, mus i wanilię. Wymieszaj łyżką.', daj: ['jajka', 'trzcinowy', 'cukier', 'olej', 'mus', 'wanilia'] },
      { tekst: 'Wsyp suche składniki. Mieszaj **tylko do zniknięcia mąki** i wlej do formy.', uwaga: 'ciasto jest dość rzadkie. Tak ma być.', ratunek: 2 }] },
    { nazwa: 'Pieczenie', kroki: [
      { tekst: 'Piecz na środkowej półce **30–35 minut**, do suchego patyczka.', uwaga: 'ciasto jest niskie i mocno nie urośnie.', minutnik: [30, 'Sprawdź patyczkiem'] },
      { tekst: 'Wyłącz piekarnik i uchyl drzwi. Po **10 minutach** wyjmij ciasto.', minutnik: [10, 'Wyjmij ciasto'] },
      { tekst: 'Wystudź ciasto **do końca**, ok. 1,5 godziny. Potem przekrój je w poprzek na dwa równe prostokąty.', uwaga: 'na ciepłym cieście krem się rozpuści.', minutnik: [90, 'Ciasto wystygło'] }] },
    { nazwa: 'Krem i składanie', kroki: [
      { tekst: 'Ubijaj serek krótko, aż będzie gładki. Dodawaj po kawałku masło i ubijaj ok. **1 minuty**, aż krem będzie puszysty.', daj: ['serek', 'maslo'], ratunek: 0 },
      { tekst: 'Dodaj cukier puder i wanilię. Ubijaj tylko do połączenia.', daj: ['puder', 'wanilia2'], uwaga: 'mascarpone ubijane za długo się warzy.', ratunek: 1 },
      { tekst: 'Na pierwszym prostokącie rozsmaruj połowę kremu. Połóż drugi i rozsmaruj resztę.' },
      { tekst: 'Posyp pokruszonymi orzechami. Wstaw do lodówki na co najmniej **20 minut**, wtedy równo się kroi.', daj: ['orzechy'], minutnik: [20, 'Można kroić'] }] }
  ],
  pomoc: [
    ['Krem ma grudki', 'Masło było za zimne. Zmiksuj krem blenderem ręcznym. Zrobi się rzadki, ale gładki, a w lodówce zgęstnieje.'],
    ['Krem jest za rzadki', 'Wstaw go na 30 minut do lodówki i dopiero wtedy smaruj ciasto.'],
    ['Ciasto wyszło zbite', 'Najczęściej było za długo mieszane po dodaniu mąki albo marchewka miała za dużo soku.']],
  wiedz: [
    ['Dwie tortownice', 'Zamiast dużej blachy możesz użyć dwóch tortownic 22 cm. Piecz je obok siebie, na jednej półce. Masz wtedy od razu dwa blaty.'],
    ['Mus jabłkowy', 'Nada się mus dla dzieci z tubki lub słoiczka, byle bez cukru. Domowy: zetrzyj jabłko, podgotuj kilka minut i wystudź.'],
    ['Przechowywanie', 'W lodówce, pod przykryciem, do 5 dni. Wyjmij ciasto wcześniej, żeby krem zmiękł.']],
  zmiany: ['**Ciasto stygnie do końca przed krojeniem i kremem.** W oryginale kroi się je lekko przestudzone. Zimne mniej się kruszy, a krem nie spływa.', '**Krótkie mieszanie po dodaniu mąki.** Dwa inne przepisy mówią to wprost, bo długo mieszane ciasto robi się zbite.', '**Mniejsza forma.** Połowa porcji i wymiar 25 × 18 cm są policzone przeze mnie.'],
  zrodla: ['https://aniagotuje.pl/przepis/ciasto-marchewkowe', 'https://www.livewellbakeoften.com/the-best-carrot-cake/', 'https://sallysbakingaddiction.com/my-favorite-carrot-cake-recipe/']
};
