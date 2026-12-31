export default {
  nazwa: 'Chleb dyniowy', kategoria: 'Chleb i bułki', opis: 'na zakwasie, dwa dni', plik: 'chleb/chleb_dyniowy.md', marta: true,
  fakty: ['dwa dni', 'na zakwasie', 'studź min. 3 h'],
  wstep: '**Nie wlewaj od razu całej wody.** Purée z dyni to w ok. 90% woda i za każdym razem jest inne. Domowe odsącz na sitku.',
  pytanie: 'Ile chleba?', warianty: ['2 bochenki', '3 bochenki'], baza: 'maka', start: 0,
  skladniki: [{ grupa: 'Ciasto', lista: [['maka', 'mąka', [1000, 1500], 'g', { proc: 100 }], ['dynia', 'purée z dyni', [400, 600], 'g', { proc: 40, sklep: 'Owoce i zioła' }], ['woda', 'woda', [560, 840], 'g', { proc: 56, sklep: false }],
    ['zakwas', 'zakwas, aktywny', [200, 300], 'g', { proc: 20, sklep: false }], ['sol', 'sól', [20, 30], 'g', { proc: 2 }], ['miod', 'miód', [40, 60], 'g', { proc: 4 }]] }],
  etapy: [
    { nazwa: 'Ciasto', kroki: [
      { tekst: 'Wymieszaj aktywny zakwas (4–6 h po dokarmieniu) z wodą, purée i miodem.', uwaga: 'to jeszcze nie cała woda.', daj: ['zakwas', ['woda', '{g:450}'], 'dynia', 'miod'] },
      { tekst: 'Dodaj mąkę i mieszaj do zniknięcia suchych miejsc. Przykryj na **45–60 minut**.', daj: ['maka'], minutnik: [45, 'Ciasto odpoczywa'] },
      { tekst: 'Dodaj sól i wyrabiaj **3–5 minut**. Resztę wody dolewaj po trochu, tylko jeśli ciasto to przyjmuje. Ma być lepkie, ale trzymać się w całości.', daj: ['sol', ['reszta wody, w razie potrzeby', '{woda-450}']], minutnik: [3, 'Wyrabianie'] },
      { tekst: 'Fermentacja ok. **4–5 godzin** w 24–26°C. Na początku złóż ciasto 4 razy, co 30 min.', minutnik: [30, 'Złóż ciasto'] },
      { tekst: 'Zakończ, gdy ciasto urośnie o ok. **50%**, jest wypukłe i ma pęcherzyki przy brzegach.' },
      { tekst: 'Podziel na **{v:2|3} części** po ok. 1,1 kg, uformuj wstępnie i odczekaj **20 minut**.', minutnik: [20, 'Ciasto odpoczywa'] },
      { tekst: 'Uformuj ciasno i przełóż do koszyków, złączeniem do góry. Wstaw do lodówki na **12–18 godzin**.', minutnik: [720, 'Chleb w lodówce'] }] },
    { nazwa: 'Pieczenie', kroki: [
      { tekst: 'Nagrzewaj garnek **45 minut w 250°C**.', minutnik: [45, 'Garnek się nagrzewa'] },
      { tekst: 'Ciasto wprost z lodówki natnij i włóż do garnka. Piecz **35 minut pod przykryciem w 230°C**.', minutnik: [35, 'Zdejmij pokrywę'] },
      { tekst: 'Zdejmij pokrywę, zmniejsz do **220°C** i piecz jeszcze **20–25 minut**.', uwaga: 'miód i dynia szybko rumienią skórkę, więc nie oceniaj po kolorze. Gdy ciemnieje za szybko, przykryj folią.', minutnik: [20, 'Sprawdź chleb'] },
      { tekst: 'Gotowy, gdy w środku ma **96–99°C**. Studź co najmniej **3 godziny**, inaczej miękisz będzie gliniasty.', minutnik: [180, 'Chleb stygnie'] }] }],
  pomoc: [], wiedz: [['Wielkości z arkusza', '2 bochenki to ×1 (2220 g ciasta), 3 bochenki to ×1,5 (3330 g).']],
  zrodla: ['https://whattocooktoday.com/pumpkin-sourdough-bread.html', 'https://www.supergoldenbakes.com/pumpkin-sourdough-bread/']
};
