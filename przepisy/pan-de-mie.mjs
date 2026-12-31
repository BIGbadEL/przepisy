export default {
  nazwa: 'Pan de mie, chleb tostowy', kategoria: 'Chleb i bułki', opis: 'na zakwasie, dwa dni', plik: 'chleb/pan_de_mie.md', marta: true,
  rysunek: 'tostowy',
  fakty: ['dwa dni', 'na zakwasie', 'forma 30 × 13 × 12 cm'],
  wstep: 'Miękki chleb na tosty, z masłem i mlekiem. Z pokrywką wychodzi kwadratowy.',
  pytanie: 'Ile form?', warianty: ['1 forma', '2 formy'], baza: 'maka', start: 0,
  opcje: [{ id: 'pokrywka', pytanie: 'Forma z pokrywką?', wybory: [['nie', 'Bez pokrywki'], ['tak', 'Z pokrywką']] }],
  skladniki: [
    { grupa: 'Ciasto', lista: [['maka', 'mąka', [687, 1373], 'g', { proc: 100 }], ['woda', 'woda', [305, 610], 'g', { proc: 44.4, sklep: false }], ['zaczyn', 'zaczyn', [114, 229], 'g', { proc: 16.7, sklep: false }], ['sol', 'sól', [16, 32], 'g', { proc: 2.4 }],
      ['maslo', 'masło', [76, 153], 'g', { proc: 11.1, sklep: 'Nabiał i jajka' }], ['cukier', 'cukier puder lub miód', [46, 92], 'g', { proc: 6.7 }], ['mleko', 'mleko', [153, 305], 'g', { proc: 22.2, sklep: 'Nabiał i jajka' }]] },
    { grupa: 'Zaczyn', lista: [['z_zakwas', 'zakwas', [23, 46], 'g', { sklep: false }], ['z_woda', 'woda', [46, 91.5], 'g', { sklep: false }], ['z_maka', 'mąka pszenna', [46, 91.5]]] }],
  etapy: [
    { nazwa: 'Dzień 1, wieczór', kroki: [
      { tekst: 'Wymieszaj zaczyn. Zostaw na noc, ok. **12 godzin**, w 23–24°C.', daj: ['z_zakwas', 'z_woda', 'z_maka'], minutnik: [720, 'Zaczyn rośnie'] }] },
    { nazwa: 'Dzień 2, ciasto', kroki: [
      { tekst: 'Pokrój masło w kostkę i zostaw, aż będzie **miękkie, ale nie roztopione**.', daj: ['maslo'] },
      { tekst: 'Wymieszaj mąkę, mleko, zaczyn i wodę. Przykryj na **30 minut**.', uwaga: 'to jeszcze nie cała woda.', daj: ['maka', 'mleko', 'zaczyn', ['woda', '{g:280}']], minutnik: [30, 'Ciasto odpoczywa'] },
      { tekst: 'Dodaj cukier lub miód, sól i resztę wody. Wyrabiaj mikserem **6–10 minut**, aż ciasto będzie gładkie.', daj: ['cukier', 'sol', ['reszta wody', '{woda-280}']], minutnik: [6, 'Wyrabianie'] },
      { tekst: 'Dodawaj masło **po jednym kawałku**. Następny dopiero, gdy poprzedni się wchłonie, razem **5–8 minut**. Ciasto pozostanie miękkie.', daj: ['maslo'], minutnik: [5, 'Dodawanie masła'] },
      { tekst: 'Fermentacja ok. **4 godzin** w 23–25°C. Złóż ciasto 3 razy, co 30 min.', minutnik: [30, 'Złóż ciasto'] },
      { tekst: 'Zakończ, gdy ciasto jest puszyste i ma pęcherzyki. W razie potrzeby daj mu więcej czasu.' },
      { tekst: 'Podziel na **3 równe kulki**{v:| na każdą formę}. Odczekaj **30 minut**.', minutnik: [30, 'Kulki odpoczywają'] },
      { tekst: 'Uformuj ciasno i ułóż obok siebie w natłuszczonej formie, złączeniem w dół.' },
      { tekst: 'Wyrastanie **3–4 godziny** w 24°C, aż ciasto dojdzie do ok. **2–3 cm pod krawędź**.', uwaga: 'niedorośnięte popęka na wierzchu.', minutnik: [180, 'Chleb wyrasta'] }] },
    { nazwa: 'Pieczenie', kroki: [
      { tekst: 'Posmaruj wierzch jajkiem z odrobiną mleka.', gdy: { pokrywka: 'nie' } },
      { tekst: 'Nałóż pokrywkę. Jeśli ciasto do niej nie sięga, chleb nie będzie całkiem kwadratowy.', ratunek: 1, gdy: { pokrywka: 'tak' } },
      { tekst: 'Piecz w dolnej części piekarnika **15 minut w 220°C**.', minutnik: [15, 'Zmniejsz do 175°C'] },
      { tekst: 'Zmniejsz do **175°C** i piecz jeszcze **35–45 minut**, aż w środku będzie **93–96°C**.', minutnik: [35, 'Sprawdź chleb'], ratunek: 0 },
      { tekst: 'Zostaw na **10 minut** w formie, wyjmij i studź **2 godziny**.', minutnik: [10, 'Wyjmij chleb z formy'], ratunek: 0 }] }],
  pomoc: [['Boki się zapadają', 'Następnym razem daj ok. 20 g wody mniej na formę i piecz 5–10 min dłużej.'], ['Ciasto nie sięga pokrywki', 'Na formę o tych wymiarach ciasta jest trochę mało. Następnym razem zrób wszystko ×1,15, czyli ok. 1600 g.']],
  wiedz: [['Jajko', 'Do posmarowania wierzchu przyda się 1 jajko.']],
  zrodla: ['https://www.theperfectloaf.com/pain-de-mie/']
};
