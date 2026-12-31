export default {
  nazwa: 'Chleb z migdałami i czarną porzeczką', kategoria: 'Chleb i bułki', opis: 'na zakwasie, dwa dni', plik: 'chleb/chleb_migdal_czarna_porzeczka.md', marta: true,
  fakty: ['dwa dni', 'na zakwasie', 'studź min. 2 h'],
  wstep: 'Migdały i porzeczka wchodzą dopiero podczas składania.',
  pytanie: 'Ile chleba?', warianty: ['1 średni', '3 średnie', '3 małe'], baza: 'maka', start: 0,
  opcje: [{ id: 'owoc', pytanie: 'Jaka porzeczka?', wybory: [['suszona', 'Suszona'], ['mrozona', 'Mrożona']] }],
  skladniki: [{ grupa: 'Ciasto', lista: [['maka', 'mieszanka mąk', [611, 1500, 1200], 'g', { proc: 100, mieszanka: [['żytnia', 10], ['purpurowa', 10], ['orkiszowa', 10], ['chlebowa', 70]] }], ['woda', 'woda', [490, 1203, 962], 'g', { proc: 80, sklep: false }],
    ['zakwas', 'zakwas, aktywny', [122, 300, 240], 'g', { proc: 20, sklep: false }], ['sol', 'sól', [13, 32, 25.5], 'g', { proc: 2.1 }], ['migdaly', 'migdały', [93, 228, 183], 'g', { proc: 15 }], ['porzeczka', 'czarna porzeczka', [93, 228, 183], 'g', { proc: 15 }]] }],
  etapy: [
    { nazwa: 'Dzień 1', kroki: [
      { tekst: 'Praż migdały **10–15 minut w 175°C**. **Wystudź** i grubo posiekaj.', daj: ['migdaly'], minutnik: [10, 'Migdały w piekarniku'] },
      { tekst: 'Namocz porzeczkę **10 minut** w ciepłej wodzie, odsącz i dobrze osusz.', daj: ['porzeczka'], minutnik: [10, 'Porzeczka się moczy'], gdy: { owoc: 'suszona' } },
      { tekst: 'Wymieszaj mąkę z wodą. Przykryj na **45–60 minut**.', uwaga: 'to jeszcze nie cała woda.', daj: ['maka', ['woda', '{g:440}']], minutnik: [45, 'Mąka odpoczywa'] },
      { tekst: 'Dodaj aktywny zakwas (4–6 h po dokarmieniu) i wymieszaj. Odczekaj **10 minut**.', daj: ['zakwas'], minutnik: [10, 'Przed solą'] },
      { tekst: 'Dodaj sól i resztę wody, wyrabiaj ok. **5 minut**. Jeśli ciasto się rozpływa, nie dolewaj wszystkiego.', daj: ['sol', ['reszta wody', '{woda-440}']], minutnik: [5, 'Wyrabianie'], gdy: { owoc: 'suszona' } },
      { tekst: 'Dodaj sól i wyrabiaj ok. **5 minut**. Pozostałych {woda-440} wody **nie dolewaj**, bo mrożona porzeczka odda swoją.', daj: ['sol'], minutnik: [5, 'Wyrabianie'], gdy: { owoc: 'mrozona' } },
      { tekst: 'Fermentacja trwa razem **4–5 godzin** w 24–25°C. Pierwsze składanie jest po **30 minutach**.', minutnik: [30, 'Pierwsze składanie'] },
      { tekst: 'Złóż ciasto cztery razy. Przed każdym złożeniem rozsyp **1/4 migdałów i porzeczki**.', daj: ['migdaly', 'porzeczka'], gdy: { owoc: 'suszona' } },
      { tekst: 'Złóż ciasto cztery razy. Przed każdym złożeniem rozsyp **1/4 migdałów**. Porzeczka czeka w zamrażarce.', daj: ['migdaly'], gdy: { owoc: 'mrozona' } },
      { tekst: 'Zrób jeszcze **2 delikatne składania** co 30 min. Zakończ, gdy ciasto urośnie o ok. **50%** i jest sprężyste.', minutnik: [30, 'Złóż ciasto'], gdy: { owoc: 'suszona' } },
      { tekst: 'Zrób jeszcze **2 delikatne składania** co 30 min. Przy ostatnim dodaj porzeczkę prosto z zamrażarki, bez moczenia i rozmrażania. Zakończ, gdy ciasto urośnie o ok. **50%**.', daj: ['porzeczka'], minutnik: [30, 'Złóż ciasto'], gdy: { owoc: 'mrozona' } },
      { tekst: '{v:|Podziel na 3 części. |Podziel na 3 części po ok. 930 g. }Uformuj wstępnie i odczekaj **30 minut**.', minutnik: [30, 'Ciasto odpoczywa'] },
      { tekst: 'Uformuj ciasno. Schowaj do środka owoce z wierzchu, bo się przypalają.' },
      { tekst: 'Przełóż do koszyka **wyłożonego ściereczką**, bo porzeczka farbuje. Wstaw do lodówki na **12–18 godzin**.', minutnik: [720, 'Chleb w lodówce'] }] },
    { nazwa: 'Dzień 2', kroki: [
      { tekst: 'Nagrzewaj garnek **45 minut w 240°C**. Natnij chleb i włóż.', minutnik: [45, 'Garnek się nagrzewa'] },
      { tekst: 'Piecz **{v:25|25|20} minut pod przykryciem w 230°C**.', minutnik: [[25, 25, 20], 'Zdejmij pokrywę'] },
      { tekst: 'Zdejmij pokrywę, zmniejsz do **220°C** i piecz jeszcze **{v:30–35|30–35|25–30} minut**.', minutnik: [[30, 30, 25], 'Sprawdź chleb'] },
      { tekst: 'Gotowy, gdy w środku ma **96–98°C**. Studź co najmniej **2 godziny**.', minutnik: [120, 'Chleb stygnie'] }] }],
  pomoc: [], wiedz: [['Wielkość bochenków', 'Średni ma ok. 1,4 kg ciasta, mały 930 g.'], ['Suszona czy mrożona', 'Arkusz tego nie precyzuje. Podstawą jest suszona.']],
  zrodla: ['https://www.theperfectloaf.com/walnut-cranberry-sourdough/']
};
