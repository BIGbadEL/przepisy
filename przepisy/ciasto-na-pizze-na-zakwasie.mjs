export default {
  nazwa: 'Pizza neapolitana Grzegorza', kategoria: 'Pizza', opis: 'ciasto na zakwasie, bez wyrabiania', plik: 'pizza/ciasto_na_pizze_na_zakwasie.md', marta: true,
  rysunek: 'kulki',
  fakty: ['kulki po ok. 325 g', 'nawodnienie ok. 72%', 'ok. 1,5 dnia, pracy mało'],
  wstep: 'Wszystko zimne, zakwas prosto z lodówki, zero wyrabiania. Ciasto prowadzisz na oko, a nie na zegarek.',
  pytanie: 'Ile pizz?', warianty: ['2', '4', '8'], mnoznik: [.5, 1, 2], start: 1,
  skladniki: [
    { grupa: 'Ciasto', lista: [['maka', 'mąka pszenna typ 00', 655], ['zyto', 'mąka żytnia pełnoziarnista, mielona na kamieniu', 45], ['sol', 'drobna sól morska', 14],
      ['zakwas', 'zakwas, zimny, prosto z lodówki', 100, 'g', { sklep: false }], ['woda', 'woda, zimna', 490, 'g', { sklep: false }]] },
    { grupa: 'Do pracy', lista: [['oliwa', 'oliwa do miski i blachy', 1, 'lyzka'], ['podsyp', 'mąka do podsypania', 'trochę', 'g', { sklep: false }]] }
  ],
  etapy: [
    { nazwa: 'Mieszanie', kroki: [
      { tekst: 'Wymieszaj w dużej misce obie mąki i sól.', daj: ['maka', 'zyto', 'sol'] },
      { tekst: 'Rozmieszaj zakwas w zimnej wodzie i wlej do mąki.', daj: ['zakwas', 'woda'] },
      { tekst: 'Mieszaj ręką tylko do chwili, aż nie będzie suchej mąki. **Nie wyrabiaj.** Przykryj i odczekaj **30 minut**.', uwaga: 'ciasto jest teraz lepkie i postrzępione. Tak ma być.', minutnik: [30, 'Pierwsze składanie'] }] },
    { nazwa: 'Składanie', kroki: [
      { tekst: 'Zwilż dłoń. Złap brzeg ciasta, naciągnij do góry i złóż na środek. Obróć miskę o ćwierć i powtórz, aż obejdziesz całe ciasto.', ratunek: 2 },
      { tekst: 'Przykryj i powtarzaj składanie **co 30 minut**, zwykle 3–4 razy. Skończ, gdy ciasto jest gładkie, sprężyste i trzyma kształt.', minutnik: [30, 'Złóż ciasto'], ratunek: 2 }] },
    { nazwa: 'Wzrost na blacie', kroki: [
      { tekst: 'Zaznacz na misce poziom ciasta, przykryj i zostaw na blacie, **aż wyraźnie urośnie**, mniej więcej o połowę. Orientacyjnie **8–16 godzin**.', uwaga: 'nie czekaj do podwojenia. Ciasto urośnie jeszcze w lodówce i w kulkach.', minutnik: [480, 'Sprawdź ciasto'], ratunek: 0 },
      { tekst: 'Sprawdź: widać bąble, wierzch jest lekko wypukły, a ciasto drży, gdy poruszysz miską.', ratunek: 1 }] },
    { nazwa: 'Noc w lodówce', kroki: [
      { tekst: 'Wyłóż ciasto na blat bez mąki i delikatnie zbierz je skrobką w kulę.' },
      { tekst: 'Włóż do miski posmarowanej oliwą i szczelnie przykryj. Wstaw do lodówki na ok. **14 godzin**.', daj: ['oliwa'], minutnik: [840, 'Ciasto w lodówce'] }] },
    { nazwa: 'Kulki', kroki: [
      { tekst: 'Podziel ciasto na wadze na **{n:4} równe części**, ok. 325 g każda.' },
      { tekst: 'Brzegi każdej części zbierz na środek i zlep. Odwróć zlepieniem w dół i obracaj po blacie, aż kulka będzie napięta.', ratunek: 3 },
      { tekst: 'Ułóż kulki z odstępem na blasze posmarowanej oliwą. Oprósz mąką i przykryj drugą blachą do góry dnem albo folią.', daj: ['podsyp'] },
      { tekst: 'Zostaw w cieple, ok. 24°C, na **4–5 godzin**. Gotowa kulka jest puszysta, a dołek po palcu powoli się wyrównuje.', minutnik: [240, 'Sprawdź kulki'], ratunek: 3 },
      { tekst: 'Ciasto jest gotowe. Rozciągaj je dłońmi od środka, zostawiając brzeg. **Nie wałkuj.**', ratunek: 3 }] }
  ],
  pomoc: [
    ['Ciasto nie rośnie', 'Daj mu czas. Zimne składniki i zakwas z lodówki startują wolno, a w chłodnej kuchni jeszcze wolniej. Przestaw miskę w cieplejsze miejsce. Gdy zakwas nie był dokarmiany od ponad 2 tygodni albo ma na wierzchu ciemny płyn, następnym razem najpierw go dokarm.'],
    ['Ciasto za mocno urosło', 'Od razu złóż je w kulę i wstaw do lodówki. Kulkom daj potem mniej czasu w cieple i pilnuj ich wzrokiem.'],
    ['Ciasto mocno się lepi', 'Zwilżaj dłonie wodą zamiast dosypywać mąki. Dołóż jedno lub dwa składania. Z każdym ciasto robi się mocniejsze.'],
    ['Kulka wraca i nie daje rozciągnąć', 'Jest za zimna albo za krótko stała. Przykryj ją i odczekaj jeszcze 20–30 minut.']],
  wiedz: [
    ['Przykładowy plan', 'Rano o 8:00 mieszasz, do 10:00 składasz. Ciasto rośnie na blacie do wieczora, ok. 22:00 idzie do lodówki. Nazajutrz o 12:00 robisz kulki, a od 16:00 pieczesz.'],
    ['Zakwas z lodówki', 'Działa bez dokarmiania, tylko wolniej, a smak bywa bardziej kwaśny. Najlepiej, żeby był dokarmiany w ostatnim tygodniu. Liczymy zakwas pół na pół z mąki i wody.'],
    ['Przechowywanie', 'Gotowe kulki mogą czekać pod przykryciem 1–2 dni w lodówce. Wyjmij je ok. 1 godziny przed pieczeniem.'],
    ['Pieczenie', 'Kamień nagrzewaj 45 minut na maksimum piekarnika. Pizzę piecz ok. 5 minut, a potem 2 minuty pod grillem.']],
  zmiany: ['**Mąka żytnia zamiast pszennej pełnoziarnistej.** Ta sama ilość, 45 g. Daje więcej smaku.', '**100 g zakwasu zamiast 98 g**, prosto z lodówki, bez dokarmiania.', '**Zimna woda zamiast podgrzanej do 32°C.**',
    '**Bez wyrabiania.** Oryginał każe 5–8 minut uderzać ciastem o miskę. Tu wystarcza samo składanie.', '**Wzrost na oko, a nie 2,5 godziny.** Zimne ciasto z zimnym zakwasem potrzebuje dużo więcej czasu.', '**Samo ciasto.** Sos i dodatki pominęliśmy.'],
  zrodla: ['https://www.joshuaweissman.com/recipes/best-sourdough-pizza-recipe', 'https://alexandracooks.com/2020/05/01/simple-sourdough-pizza-a-step-by-step-guide/', 'https://www.cravethegood.com/sourdough-pizza-dough/', 'https://www.kingarthurbaking.com/blog/2022/05/17/unfed-sourdough-starter']
};
