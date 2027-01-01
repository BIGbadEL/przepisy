const NABIAL = 'Nabiał i jajka';
export default {
  nazwa: 'Kajzerki na zakwasie', kategoria: 'Chleb i bułki', opis: 'z miodem, noc w lodówce', plik: 'chleb/kajzerki_na_zakwasie.md', marta: true,
  rysunek: 'kajzerki',
  fakty: ['dwa dni', 'na zakwasie', 'ok. 165 g ciasta na bułkę'],
  wstep: 'Chrupiąca skórka i miękki środek. Zimna woda, a końca wzrostu pilnuje kreska na pojemniku, nie zegarek.',
  pytanie: 'Ile kajzerek?', warianty: ['4', '8', '12'], mnoznik: [.5, 1, 1.5], start: 1,
  skladniki: [
    { grupa: 'Ciasto', lista: [['maka', 'mąka chlebowa', 700], ['sol', 'sól', 15], ['miod', 'miód', 60], ['olej', 'olej o neutralnym smaku', 25], ['jajka', 'jajka, bez skorupek (jedno to ok. 50 g)', 100, 'g', { sklep: NABIAL, kup: 'jajka', kupIle: '{v:1 szt.|2 szt.|3 szt.}' }],
      ['zakwas', 'zakwas, dokarmiony, w szczycie wzrostu', 210, 'g', { sklep: false }], ['woda', 'woda, zimna', 225, 'g', { sklep: false }]] },
    { grupa: 'Na wierzch', lista: [['ziarna', 'mak, sezam albo inne ziarna', 'do posypania']] }
  ],
  etapy: [
    { nazwa: 'Dzień 1, ciasto', kroki: [
      { tekst: 'Wymieszaj w misce mąkę i sól.', daj: ['maka', 'sol'] },
      { tekst: 'Dodaj miód, olej, jajka, zakwas i zimną wodę. Mieszaj, aż się połączy.', daj: ['miod', 'olej', 'jajka', 'zakwas', 'woda'] },
      { tekst: 'Zagnieć ręką tylko tyle, żeby **cała mąka weszła w ciasto**.', uwaga: 'ciasto jest dość twarde. Gluten zrobi się sam podczas długiego wzrostu.' },
      { tekst: 'Przełóż do prostego pojemnika i wyrównaj. Zaznacz poziom ciasta i miejsce, do którego urośnie o **50%**.' },
      { tekst: 'Zostaw na blacie, aż dojdzie **do drugiej kreski**. Z zimną wodą to orientacyjnie **6–10 godzin**.', minutnik: [360, 'Sprawdź kreskę'], ratunek: 0 }] },
    { nazwa: 'Dzień 1, formowanie', kroki: [
      { tekst: 'Podziel na **{n:8} równych części**, ok. 165 g każda.' },
      { tekst: 'Brzegi każdej części zbierz na środek. Odwróć i obracaj dłonią po blacie bez mąki, aż powstanie napięta kulka.' },
      { tekst: 'Przykryj ściereczką na **20 minut**.', minutnik: [20, 'Formuj kajzerki'] },
      { tekst: 'Spłaszcz kulkę i zroluj ją w wałek długości ok. **40 cm**.', ratunek: 1 },
      { tekst: 'Zawiąż luźny supeł z pętlą na środku. Górny koniec przełóż pod spód. Dolny przełóż górą i wciśnij w środek.', ratunek: 2 },
      { tekst: 'Ułóż bułki na papierze **wzorem do dołu**, na blasze, która zmieści się w lodówce. Przykryj folią na **2 godziny**, w ok. 20°C.', minutnik: [120, 'Bułki do lodówki'] },
      { tekst: 'Sprawdź, czy są szczelnie przykryte. Wstaw do lodówki na noc, ok. **8–16 godzin**.', minutnik: [480, 'Można piec'] }] },
    { nazwa: 'Dzień 2, pieczenie', kroki: [
      { tekst: 'Włącz piekarnik na **220°C**. Na dół wstaw metalową blachę na wodę.' },
      { tekst: 'Zagotuj wodę. Wyjmij bułki prosto z lodówki, odwróć wzorem do góry i spryskaj wodą. Zanurz wierzch w ziarnach.', daj: ['ziarna'] },
      { tekst: 'Wstaw bułki, wlej wrzątek na dolną blachę i od razu zamknij. Piecz **15 minut**.', uwaga: 'para bucha w twarz i ręce. Załóż rękawice i odsuń głowę.', minutnik: [15, 'Wyjmij blachę z wodą'] },
      { tekst: 'Wyjmij blachę z wodą i piecz jeszcze ok. **10 minut**, aż skórka będzie mocno chrupiąca.', uwaga: 'miód szybko się rumieni, więc zaglądaj.', minutnik: [10, 'Sprawdź kajzerki'], ratunek: 3 },
      { tekst: 'Wystudź na kratce.' }] }
  ],
  pomoc: [
    ['Ciasto nie dochodzi do kreski', 'Daj mu czas. Zimna woda, miód i jajka spowalniają start, a chłodna kuchnia jeszcze bardziej. Przestaw pojemnik w cieplejsze miejsce. Za krótki wzrost to zbity środek.'],
    ['Wałek się cofa', 'Przykryj go na 5–10 minut, zajmij się następnym i wróć. Nie ciągnij na siłę.'],
    ['Supeł nie wychodzi', 'Zostaw gładką kulkę, lekko spłaszcz i odciśnij wzór stemplem do kajzerek. Smak będzie ten sam.'],
    ['Bułki za szybko ciemnieją', 'Zmniejsz piekarnik do 200°C albo przykryj je luźno folią aluminiową i dopiecz do końca.']],
  wiedz: [
    ['Przykładowy plan', 'Wieczorem dokarm zakwas. Rano o 8:00 mieszasz ciasto, ok. 16:00 formujesz, ok. 18:30 bułki idą do lodówki. Nazajutrz pieczesz je na śniadanie.'],
    ['Przechowywanie', 'Najlepsze są w dniu pieczenia. Wystudzone możesz zamrozić w szczelnym worku. Zamrożone odgrzej 5–8 minut w gorącym piekarniku, znowu będą chrupiące.']],
  zmiany: ['**60 g miodu** zamiast 30 g cukru i 30 g słodu jęczmiennego.', '**Zimna woda i wzrost na blacie.** W oryginale ciasto rośnie ok. 4 godzin w 30°C. Tu trwa to dłużej, ale koniec jest ten sam: o 50% więcej.', '**Noc w lodówce ma podany czas.** Oryginał mówi tylko „do pieczenia”.'],
  zrodla: ['https://foodgeek.io/en/sourdough-kaiser-rolls-recipe/', 'https://www.sourdoughhome.com/sourdough-kaiser-rolls/', 'https://zestfulkitchen.com/homemade-kaiser-rolls-recipe/']
};
