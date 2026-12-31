export default {
  nazwa: 'Chleb orkiszowy z płatkami owsianymi', kategoria: 'Chleb i bułki', opis: 'na zakwasie, dwa dni', plik: 'chleb/chleb_orkisz_owies.md', marta: true,
  fakty: ['dwa dni', 'na zakwasie', 'krój po min. 3 h'],
  wstep: 'To ciasto z mąk o słabym glutenie: wyrabiaj krótko i nie przefermentuj.',
  pytanie: 'Ile chleba?', warianty: ['1 średni', '2 średnie'], baza: 'maka', start: 0,
  opcje: [{ id: 'forma', pytanie: 'W czym pieczesz?', wybory: [['keks', 'Keksówki, pewniej'], ['garnek', 'Bochenek w garnku']] }],
  skladniki: [
    { grupa: 'Ciasto', lista: [['maka', 'mieszanka mąk', [750, 1500], 'g', { proc: 100, mieszanka: [['żytnia', 20], ['z płaskurki', 20], ['z kamutu', 20], ['orkiszowa', 40]] }], ['woda', 'woda', [544, 1088], 'g', { proc: 72.5, sklep: false }],
      ['zaczyn', 'zaczyn', [112.5, 225], 'g', { proc: 15, sklep: false }], ['sol', 'sól', [15, 30], 'g', { proc: 2 }], ['platki', 'płatki owsiane', [75, 150], 'g', { proc: 10 }]] },
    { grupa: 'Zaczyn', lista: [['z_zakwas', 'zakwas', [10, 20.5], 'g', { sklep: false }], ['z_woda', 'woda', [51, 102], 'g', { sklep: false }], ['z_maka', 'ta sama mieszanka mąk', [51, 102], 'g', { mieszanka: [['żytnia', 20], ['z płaskurki', 20], ['z kamutu', 20], ['orkiszowa', 40]] }]] }],
  etapy: [
    { nazwa: 'Dzień 1, wieczór', kroki: [
      { tekst: 'Wymieszaj zaczyn. Zostaw na **8–12 godzin** w 22–24°C, aż podwoi objętość.', daj: ['z_zakwas', 'z_woda', 'z_maka'], minutnik: [480, 'Zaczyn rośnie'] }] },
    { nazwa: 'Dzień 2, ciasto', kroki: [
      { tekst: 'Zalej płatki gorącą wodą, **odjętą z ilości w przepisie**. Zostaw do całkowitego wystudzenia.', daj: ['platki', ['gorąca woda', '{g:150}']] },
      { tekst: 'Wymieszaj mąkę z wodą. Ostatnie {g:50} wody zostaw na później. Przykryj na **30–45 minut**.', daj: ['maka', ['woda', '{woda-200}']], minutnik: [30, 'Mąka odpoczywa'] },
      { tekst: 'Dodaj zaczyn i sól, wymieszaj ręcznie **2–3 minuty**. Wmieszaj płatki. Resztę wody dolej tylko, jeśli ciasto jest sztywne.', daj: ['zaczyn', 'sol', ['woda, w razie potrzeby', '{g:50}']], minutnik: [2, 'Mieszanie'] },
      { tekst: 'Fermentacja **3–4 godziny** w 24–25°C. W pierwszej godzinie złóż ciasto delikatnie 2–3 razy, co 30 min.', minutnik: [30, 'Złóż ciasto'] },
      { tekst: 'Zakończ, gdy ciasto urośnie o **30–40%**.', uwaga: 'nie czekaj na podwojenie.' },
      { tekst: 'Uformuj krótko i delikatnie, mokrymi dłońmi. Przełóż do **{v:2|4} keksówek**, po ok. 750 g ciasta.', gdy: { forma: 'keks' } },
      { tekst: 'Uformuj krótko i delikatnie, mokrymi dłońmi. Przełóż do {v:**dużego koszyka**, dobrze wysypanego|**2 dużych koszyków**, dobrze wysypanych} mąką ryżową.', gdy: { forma: 'garnek' } },
      { tekst: 'Wyrastanie: **1–2 godziny** w cieple albo **8–12 godzin** w lodówce.', minutnik: [60, 'Chleb wyrasta'] }] },
    { nazwa: 'Pieczenie', kroki: [
      { tekst: 'Piecz **15 minut w 220°C** z parą.', minutnik: [15, 'Zmniejsz do 200°C'], gdy: { forma: 'keks' } },
      { tekst: 'Zmniejsz do **200°C** i piecz jeszcze **30–35 minut**.', minutnik: [30, 'Sprawdź chleb'], gdy: { forma: 'keks' } },
      { tekst: 'Nagrzej garnek do **240°C**. Piecz chleb **25 minut pod przykryciem**.', minutnik: [25, 'Zdejmij pokrywę'], gdy: { forma: 'garnek' } },
      { tekst: 'Zdejmij pokrywę, zmniejsz do **220°C** i piecz jeszcze **30–35 minut**.', minutnik: [30, 'Sprawdź chleb'], gdy: { forma: 'garnek' } },
      { tekst: 'Gotowy, gdy w środku ma **96–98°C**. Krój po co najmniej 3 godzinach, najlepiej następnego dnia.' }] }],
  pomoc: [], wiedz: [],
  zrodla: ['https://www.theperfectloaf.com/oat-porridge-sourdough/']
};
