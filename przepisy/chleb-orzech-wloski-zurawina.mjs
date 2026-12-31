export default {
  nazwa: 'Chleb z orzechami włoskimi i żurawiną', kategoria: 'Chleb i bułki', opis: 'na zakwasie, dwa dni', plik: 'chleb/chleb_orzech_wloski_zurawina.md', marta: true,
  fakty: ['dwa dni', 'na zakwasie', 'studź min. 2 h'],
  wstep: 'Orzechy i żurawina wchodzą dopiero przy pierwszym składaniu.',
  pytanie: 'Ile chleba?', warianty: ['1 średni', '3 średnie', '3 małe'], baza: 'maka', start: 0,
  skladniki: [{ grupa: 'Ciasto', lista: [['maka', 'mieszanka mąk', [611, 1833, 1200], 'g', { proc: 100, mieszanka: [['żytnia', 10], ['purpurowa', 10], ['orkiszowa', 10], ['chlebowa', 70]] }], ['woda', 'woda', [443, 1329, 870], 'g', { proc: 72.5, sklep: false }],
    ['zakwas', 'zakwas, aktywny', [122, 366, 240], 'g', { proc: 20, sklep: false }], ['sol', 'sól', [13, 39, 25.5], 'g', { proc: 2.1 }], ['orzechy', 'orzechy włoskie', [93, 279, 183], 'g', { proc: 15 }], ['zurawina', 'żurawina suszona', [93, 279, 183], 'g', { proc: 15 }]] }],
  etapy: [
    { nazwa: 'Dzień 1', kroki: [
      { tekst: 'Praż orzechy **10–15 minut w 175°C**, aż zapachną. **Wystudź** i grubo posiekaj.', uwaga: 'szybko się przypalają.', daj: ['orzechy'], minutnik: [10, 'Orzechy w piekarniku'] },
      { tekst: 'Namocz żurawinę **10 minut** w ciepłej wodzie, odsącz i dobrze osusz.', daj: ['zurawina'], minutnik: [10, 'Żurawina się moczy'] },
      { tekst: 'Wymieszaj mąkę z wodą. Przykryj na **45–60 minut**.', uwaga: 'to jeszcze nie cała woda.', daj: ['maka', ['woda', '{g:400}']], minutnik: [45, 'Mąka odpoczywa'] },
      { tekst: 'Dodaj aktywny zakwas (4–6 h po dokarmieniu) i wymieszaj. Odczekaj **10 minut**.', daj: ['zakwas'], minutnik: [10, 'Przed solą'] },
      { tekst: 'Dodaj sól i resztę wody, wyrabiaj ok. **5 minut**.', daj: ['sol', ['reszta wody', '{woda-400}']], minutnik: [5, 'Wyrabianie'] },
      { tekst: 'Fermentacja trwa razem **4–5 godzin** w 24–25°C. Pierwsze składanie jest po **30 minutach**.', minutnik: [30, 'Pierwsze składanie'] },
      { tekst: 'Złóż ciasto cztery razy. Przed każdym złożeniem rozsyp **1/4 orzechów i żurawiny**.', daj: ['orzechy', 'zurawina'] },
      { tekst: 'Zrób jeszcze **2 delikatne składania** co 30 min. Zakończ, gdy ciasto urośnie o ok. **50%** i jest sprężyste.', minutnik: [30, 'Złóż ciasto'] },
      { tekst: '{v:|Podziel na 3 części. |Podziel na 3 części po ok. 900 g. }Uformuj wstępnie i odczekaj **30 minut**.', minutnik: [30, 'Ciasto odpoczywa'] },
      { tekst: 'Uformuj ciasno. Wciśnij do środka żurawinę z wierzchu, bo się przypala.' },
      { tekst: 'Przełóż do koszyka **wyłożonego ściereczką**, bo żurawina farbuje. Wstaw do lodówki na **12–18 godzin**.', minutnik: [720, 'Chleb w lodówce'] }] },
    { nazwa: 'Dzień 2', kroki: [
      { tekst: 'Nagrzewaj garnek **45 minut w 240°C**. Natnij chleb i włóż.', minutnik: [45, 'Garnek się nagrzewa'] },
      { tekst: 'Piecz **{v:25|25|20} minut pod przykryciem w 230°C**.', minutnik: [[25, 25, 20], 'Zdejmij pokrywę'] },
      { tekst: 'Zdejmij pokrywę, zmniejsz do **220°C** i piecz jeszcze **{v:30–35|30–35|25–30} minut**.', minutnik: [[30, 30, 25], 'Sprawdź chleb'] },
      { tekst: 'Gotowy, gdy w środku ma **96–98°C**. Studź co najmniej **2 godziny**.', minutnik: [120, 'Chleb stygnie'] }] }],
  pomoc: [], wiedz: [['Wielkość bochenków', 'Średni ma ok. 1,4 kg ciasta, mały 900 g.']],
  zrodla: ['https://www.theperfectloaf.com/walnut-cranberry-sourdough/']
};
