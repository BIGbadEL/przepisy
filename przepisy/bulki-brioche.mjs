export default {
  nazwa: 'Bułki brioche do burgerów', kategoria: 'Chleb i bułki', opis: 'na zakwasie, dwa dni', plik: 'chleb/bulki_brioche_do_burgerow.md', marta: true,
  rysunek: 'bulki',
  fakty: ['dwa dni', 'na zakwasie', 'ok. 97 g ciasta na bułkę'],
  wstep: 'Zakwasu jest niedużo (17%), a masła sporo, więc fermentacja trwa długo.',
  pytanie: 'Ile bułek?', warianty: ['6', '8', '12'], mnoznik: [.75, 1, 1.5], start: 1,
  skladniki: [{ grupa: 'Ciasto', lista: [['maka', 'mieszanka mąk', [262.5, 350, 525], 'g', { mieszanka: [['pełnoziarnista', 20], ['chlebowa', 80]] }], ['jajko', 'jajko, zimne', [67.5, 90, 135], 'g', { sklep: 'Nabiał i jajka', kup: 'jajka, bez skorupek' }], ['mleko', 'mleko, zimne', [94, 125, 187.5], 'g', { sklep: 'Nabiał i jajka', kup: 'mleko' }],
    ['zakwas', 'zakwas, aktywny', [45, 60, 90], 'g', { sklep: false }], ['sol', 'sól', [7.5, 10, 15]], ['maslo', 'masło', [75, 100, 150], 'g', { sklep: 'Nabiał i jajka' }], ['cukier', 'cukier puder lub miód', [30, 40, 60]]] },
    { grupa: 'Na wierzch', lista: [['wierzch', 'jajko z odrobiną mleka', '1 szt.', 'g', { sklep: 'Nabiał i jajka', kup: 'jajko do posmarowania' }], ['sezam', 'sezam', 'do posypania']] }],
  etapy: [
    { nazwa: 'Dzień 1, po południu', kroki: [
      { tekst: 'Pokrój masło w kostkę i zostaw, aż będzie **miękkie, ale nie roztopione**.', daj: ['maslo'] },
      { tekst: 'Wymieszaj zimne jajko, zimne mleko, aktywny zakwas i cukier.', daj: ['jajko', 'mleko', 'zakwas', 'cukier'] },
      { tekst: 'Dodaj mąkę i sól. Mieszaj hakiem **3 minuty** na wolnych obrotach.', daj: ['maka', 'sol'], minutnik: [3, 'Wolne obroty'], ratunek: 0 },
      { tekst: 'Odczekaj **10 minut**.', minutnik: [10, 'Ciasto odpoczywa'] },
      { tekst: 'Wyrabiaj **5–6 minut** na średnich obrotach, aż ciasto zacznie odchodzić od ścianek.', minutnik: [5, 'Średnie obroty'] },
      { tekst: 'Dodawaj masło **po jednym kawałku**, łącznie **8–10 minut**. Gdy ciasto się rozgrzeje i zacznie błyszczeć, wstaw je na 15 min do lodówki.', daj: ['maslo'], minutnik: [8, 'Dodawanie masła'] },
      { tekst: 'Fermentacja **3–5 godzin** w 24–26°C, aż ciasto urośnie o ok. **50%**. Złóż je 2 razy, co 30 min.', minutnik: [30, 'Złóż ciasto'] },
      { tekst: 'Wstaw do lodówki na noc, **8–12 godzin**. Zimne ciasto dużo łatwiej się formuje.', minutnik: [480, 'Ciasto w lodówce'] }] },
    { nazwa: 'Dzień 2', kroki: [
      { tekst: 'Podziel na **{v:6|8|12} kawałków** po ok. 97 g. Uformuj ciasne kulki, ułóż na papierze co 8–10 cm i lekko spłaszcz.' },
      { tekst: 'Przykryj. Wyrastanie **3–5 godzin** w 24–27°C, aż będą wyraźnie napuszone, a ślad po palcu będzie wracał powoli.', uwaga: 'nie cieplej niż 28°C, bo wypłynie masło.', minutnik: [180, 'Bułki wyrastają'] },
      { tekst: 'Posmaruj jajkiem z odrobiną mleka, posyp sezamem.', daj: ['wierzch', 'sezam'] },
      { tekst: 'Piecz **18–20 minut w 200°C**, bez pary. W połowie obróć blachę. W środku mają mieć **90–93°C**.', minutnik: [18, 'Sprawdź bułki'] },
      { tekst: 'Studź na kratce co najmniej **30 minut** przed krojeniem.', minutnik: [30, 'Bułki stygną'] }] }],
  pomoc: [['Czy soli nie jest za dużo', '10 g na 8 bułek to dość dużo. Jeśli wyjdą za słone, następnym razem zejdź do 8 g.']], wiedz: [],
  zrodla: ['https://www.theperfectloaf.com/brioche-hamburger-buns/']
};
