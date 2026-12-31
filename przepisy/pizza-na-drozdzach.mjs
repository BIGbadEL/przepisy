export default {
  nazwa: 'Pizza na drożdżach', kategoria: 'Pizza', opis: 'także wersja z zakwasem', plik: 'pizza/pizza_na_drozdzach.md', marta: true,
  fakty: ['6 pizz po 30 cm z dużej porcji', 'nawodnienie ok. 71%'],
  wstep: 'Na dziś w kilka godzin albo smaczniej, po 1–3 dniach w lodówce.',
  pytanie: 'Ile ciasta?', warianty: ['×1', '×4', '×4 z zakwasem'], mnoznik: [1, 4, 4], start: 1,
  opcje: [{ id: 'kiedy', pytanie: 'Na kiedy?', wybory: [['dzis', 'Na dziś'], ['dni', 'Za 1–3 dni, smaczniej']] }, { id: 'piec', pytanie: 'Na czym pieczesz?', wybory: [['kamien', 'Kamień lub stal'], ['blacha', 'Blacha']] }],
  skladniki: [{ grupa: 'Ciasto', lista: [['maka', 'mąka', [240, 960, 810]], ['drozdze', 'drożdże suche instant', [1.5, 6, 6]], ['woda', 'woda, letnia', [170, 680, 530], 'g', { sklep: false }], ['oliwa', 'oliwa', [15, 60, 60]], ['sol', 'sól', [5, 20, 20]], ['zakwas', 'zakwas, aktywny', [null, null, 300], 'g', { sklep: false }]] },
    { grupa: 'Na wierzch', lista: [['sos', 'sos pomidorowy', 'mało', 'g', { kupIle: '' }], ['ser', 'mozzarella, odsączona', 'mało', 'g', { sklep: 'Nabiał i jajka', kup: 'mozzarella', kupIle: '' }]] }],
  etapy: [
    { nazwa: 'Ciasto', kroki: [
      { tekst: 'Wymieszaj mąkę z drożdżami. Dodaj letnią wodę{v:|| i aktywny zakwas (300 g)}. Mieszaj, aż nie będzie suchej mąki. Odczekaj **20 minut**.', daj: ['maka', 'drozdze', 'woda'], minutnik: [20, 'Ciasto odpoczywa'] },
      { tekst: 'Dodaj sól, potem oliwę. Wyrabiaj **5–8 minut**, aż ciasto będzie gładkie. Jest dość luźne, więc zwilżaj dłonie zamiast dosypywać mąki.', daj: ['sol', 'oliwa'], minutnik: [5, 'Wyrabianie'] },
      { tekst: 'Zostaw do podwojenia na **2–4 godziny** w 22–24°C. Po 30 min złóż ciasto jeden raz.', minutnik: [30, 'Złóż ciasto'], gdy: { kiedy: 'dzis' } },
      { tekst: 'Zostaw na **1 godzinę** w cieple, potem wstaw do lodówki na **1–3 dni**.', minutnik: [60, 'Ciasto do lodówki'], gdy: { kiedy: 'dni' } }] },
    { nazwa: 'Kulki', kroki: [
      { tekst: '{v:Uformuj ciasną kulę, ok. 430 g. To jedna duża pizza na blachę|Podziel na 6 kulek po ok. 285 g i uformuj ciasno|Podziel na 6 kulek po ok. 285 g i uformuj ciasno}. Przykryj i odczekaj **1–2 godziny**.', minutnik: [60, 'Kulki rosną'], gdy: { kiedy: 'dzis' } },
      { tekst: '{v:Uformuj ciasną kulę, ok. 430 g. To jedna duża pizza na blachę|Podziel na 6 kulek po ok. 285 g i uformuj ciasno|Podziel na 6 kulek po ok. 285 g i uformuj ciasno}. Przykryj i odczekaj **2–3 godziny**, bo ciasto jest prosto z lodówki.', minutnik: [120, 'Kulki rosną'], gdy: { kiedy: 'dni' } },
      { tekst: 'Kamień lub stal nagrzewaj **45–60 minut na maksimum** (250–275°C), na górnej półce.', minutnik: [45, 'Kamień się nagrzewa'], gdy: { piec: 'kamien' } },
      { tekst: 'Włącz piekarnik na **maksimum** (250–275°C) i nagrzej w nim odwróconą blachę, na górnej półce.', gdy: { piec: 'blacha' } }] },
    { nazwa: 'Pizza', kroki: [
      { tekst: 'Rozciągnij ciasto dłońmi od środka, zostawiając brzeg. **Nie wałkuj.**' },
      { tekst: 'Nałóż mało sosu i sera. Mokrą mozzarellę wcześniej odsącz.', daj: ['sos', 'ser'], ratunek: 0 },
      { tekst: 'Piecz **6–8 minut**.', minutnik: [6, 'Pizza w piekarniku'], ratunek: 0, gdy: { piec: 'kamien' } },
      { tekst: 'Piecz **10–12 minut**.', minutnik: [10, 'Pizza w piekarniku'], ratunek: 0, gdy: { piec: 'blacha' } }] }
  ],
  pomoc: [['Spód jest mokry', 'Za dużo dodatków, za zimny kamień albo za krótkie pieczenie. Pomaga podpieczenie samego ciasta 1–2 min.']],
  wiedz: [['Świeże drożdże', 'Daj 3 razy więcej niż suchych, czyli 18 g na ×4.'], ['Wersja z zakwasem', 'Ma też drożdże. Zakwas liczony jest jako pół mąki, pół wody (100% nawodnienia).'], ['Ile wychodzi', '×1 to ok. 430 g ciasta, czyli jedna duża pizza na blachę. Z ×4 (ok. 1,7 kg) wychodzi 6 pizz po 30 cm.']],
  zrodla: ['https://bakingsteel.com/blogs/recipes/quick-pizza-dough-recipe-i-want-pizza-today-recipe', 'https://alexandracooks.com/2019/01/31/homemade-pizza-dough-recipe/', 'https://www.recipetineats.com/pizza-dough-recipe/']
};
