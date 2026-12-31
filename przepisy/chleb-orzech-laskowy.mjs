export default {
  nazwa: 'Chleb z orzechami laskowymi', kategoria: 'Chleb i bułki', opis: 'na zakwasie, dwa dni', plik: 'chleb/chleb_orzech_laskowy.md', marta: true,
  fakty: ['dwa dni', 'na zakwasie', 'studź min. 2 h'],
  wstep: 'Orzechów jest dużo (30%), więc ciasto musi być mocne, **zanim** je dodasz.',
  pytanie: 'Ile chleba?', warianty: ['1 średni', '3 średnie (moje)', '3 małe'], baza: 'maka', start: 0,
  skladniki: [{ grupa: 'Ciasto', lista: [['maka', 'mieszanka mąk', [611, 1500, 1200], 'g', { proc: 100, mieszanka: [['żytnia', 10], ['purpurowa', 5], ['z płaskurki', 5], ['chlebowa', 80]] }], ['woda', 'woda', [489, 1200, 960], 'g', { proc: 80, sklep: false }],
    ['zakwas', 'zakwas, aktywny', [122, 300, 240], 'g', { proc: 20, sklep: false }], ['sol', 'sól', [13, 32, 25.5], 'g', { proc: 2.1 }], ['orzechy', 'orzechy laskowe', [186, 457, 365], 'g', { proc: 30 }], ['olej', 'olej z orzechów laskowych', [25, 61, 49], 'g', { proc: 4 }]] }],
  etapy: [
    { nazwa: 'Dzień 1', kroki: [
      { tekst: 'Praż orzechy **10–15 minut w 175°C**. Gorące potrzyj w ściereczce, żeby zeszły gorzkie skórki. **Wystudź** i grubo posiekaj.', daj: ['orzechy'], minutnik: [10, 'Orzechy w piekarniku'] },
      { tekst: 'Wymieszaj mąkę z wodą. Przykryj na **45–60 minut**.', uwaga: 'to jeszcze nie cała woda.', daj: ['maka', ['woda', '{g:440}']], minutnik: [45, 'Mąka odpoczywa'] },
      { tekst: 'Dodaj aktywny zakwas (4–6 h po dokarmieniu) i wymieszaj. Odczekaj **10 minut**.', daj: ['zakwas'], minutnik: [10, 'Przed solą'] },
      { tekst: 'Dodaj sól i resztę wody, wyrabiaj ok. **5 minut**.', daj: ['sol', ['reszta wody', '{woda-440}']], minutnik: [5, 'Wyrabianie'] },
      { tekst: 'Gdy ciasto jest już gładkie, wlewaj **olej cienkim strumieniem**, cały czas składając ciasto, aż się wchłonie.', daj: ['olej'] },
      { tekst: 'Fermentacja trwa razem **4–5 godzin** w 24–25°C. Po **30 minutach** zrób pierwsze składanie, bez orzechów.', minutnik: [30, 'Pierwsze składanie'] },
      { tekst: 'Po **60 minutach** od początku zrób drugie składanie. Rozsyp **1/4 orzechów** przed każdym z czterech złożeń.', daj: ['orzechy'], minutnik: [30, 'Drugie składanie'] },
      { tekst: 'Zrób jeszcze **1–2 delikatne składania** co 30 min. Zakończ, gdy ciasto urośnie o ok. **50%**.', minutnik: [30, 'Złóż ciasto'] },
      { tekst: '{v:|Podziel na 3 części. |Podziel na 3 części po ok. 950 g. }Uformuj wstępnie i odczekaj **30 minut**.', minutnik: [30, 'Ciasto odpoczywa'] },
      { tekst: 'Uformuj ciasno i przełóż do koszyka. Wstaw do lodówki na **12–18 godzin**.', minutnik: [720, 'Chleb w lodówce'] }] },
    { nazwa: 'Dzień 2', kroki: [
      { tekst: 'Nagrzewaj garnek **45 minut w 240°C**. Natnij chleb i włóż.', minutnik: [45, 'Garnek się nagrzewa'] },
      { tekst: 'Piecz **{v:25|25|20} minut pod przykryciem w 230°C**.', minutnik: [[25, 25, 20], 'Zdejmij pokrywę'] },
      { tekst: 'Zdejmij pokrywę, zmniejsz do **220°C** i piecz jeszcze **{v:30–35|30–35|25–30} minut**.', minutnik: [[30, 30, 25], 'Sprawdź chleb'] },
      { tekst: 'Gotowy, gdy w środku ma **96–98°C**. Studź co najmniej **2 godziny**.', minutnik: [120, 'Chleb stygnie'] }] }],
  pomoc: [], wiedz: [['Wielkość bochenków', 'Średni ma ok. 1,45 kg ciasta, mały 950 g.']],
  zrodla: ['https://www.theperfectloaf.com/walnut-cranberry-sourdough/']
};
