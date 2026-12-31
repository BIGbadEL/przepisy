export default {
  nazwa: 'Pumpernikiel', kategoria: 'Chleb i bułki', opis: 'na zakwasie, krój po 1–2 dniach', plik: 'chleb/pumpernikiel.md', marta: true,
  rysunek: 'razowy',
  fakty: ['dwa dni pracy', '24–48 h odpoczynku', 'na zakwasie'],
  wstep: 'Po upieczeniu musi odczekać 24–48 godzin. Wcześniej będzie się kleił.',
  pytanie: 'Jaka forma?', warianty: ['900 g', '2 × 900 g', 'moja', '2 × moja'], baza: 'maka', start: 0,
  skladniki: [{ grupa: 'Ciasto', lista: [['maka', 'mąka żytnia razowa', [350, 700, 482, 964]], ['zakwas', 'zakwas, aktywny', [100, 200, 138, 275], 'g', { sklep: false }], ['sol', 'sól', [7, 14, 9.6, 19.3]], ['cukier', 'cukier puder lub miód', [23, 47, 32, 64]],
    ['ziarna', 'ziarna, np. słonecznik, dynia, siemię', [150, 300, 207, 413]], ['platki', 'płatki żytnie', [150, 300, 207, 413]], ['woda', 'woda', [350, 700, 482, 964], 'g', { sklep: false }]] },
    { grupa: 'Forma', lista: [['forma', '{v:27,5 × 12 × 5,5 cm|27,5 × 12 × 5,5 cm|25 × 10 × 10 cm|25 × 10 × 10 cm}', '{v:1 szt.|2 szt.|1 szt.|2 szt.}', 'g', { sklep: false }]] }],
  etapy: [
    { nazwa: 'Dzień 1, wieczór', kroki: [
      { tekst: 'Praż ziarna **10–15 minut w 175°C**, raz przemieszaj.', daj: ['ziarna'], minutnik: [10, 'Ziarna w piekarniku'] },
      { tekst: 'Zalej ziarna i płatki gorącą wodą, dodaj sól. Przykryj na **10–12 godzin**.', uwaga: 'nie odcedzaj, ta woda jest wliczona w przepis.', daj: ['platki', 'sol', ['gorąca woda', '{g:250}']], minutnik: [600, 'Ziarna się moczą'] },
      { tekst: 'Dokarm zakwas, żeby rano był aktywny.' }] },
    { nazwa: 'Dzień 2, ciasto', kroki: [
      { tekst: 'Wymieszaj zakwas, pozostałą wodę i cukier lub miód. Dodaj mąkę i namoczone ziarna.', daj: ['zakwas', ['pozostała woda', '{woda-250}'], 'cukier', 'maka'] },
      { tekst: 'Mieszaj łyżką **3–5 minut**. Nie wyrabiaj, żyto tego nie potrzebuje. Ma być jak gęste błoto. Jeśli jest suche i zbite, dodaj do {g:50} wody.', minutnik: [3, 'Mieszanie'] },
      { tekst: 'Przykryj na **30 minut**.', minutnik: [30, 'Ciasto odpoczywa'] },
      { tekst: 'Przełóż do natłuszczonej formy, dociśnij mokrą łyżką, żeby nie było dziur, i wygładź.', daj: ['forma'] },
      { tekst: 'Wyrastanie **3–5 godzin** w 24–26°C. Gotowe, gdy ciasto podniesie się o ok. **1/3** i na wierzchu pojawią się drobne dziurki lub pęknięcia.', uwaga: 'nie wstawiaj na noc do lodówki, żyto łatwo przefermentować.', minutnik: [180, 'Pumpernikiel wyrasta'] }] },
    { nazwa: 'Pieczenie', kroki: [
      { tekst: 'Przykryj formę pokrywką lub szczelnie folią. Piecz **35 minut w 200°C**.', minutnik: [35, 'Zmniejsz do 175°C'] },
      { tekst: 'Zmniejsz do **175°C** i piecz jeszcze ok. **{v:50–75|50–75|90–120|90–120} minut**.', minutnik: [[50, 50, 90, 90], 'Sprawdź pumpernikiel'] },
      { tekst: 'Gotowy dopiero, gdy w środku ma **97–98°C**.' },
      { tekst: 'Wystudź, zawiń w ściereczkę i odczekaj **24–48 godzin** przed krojeniem.' }] }],
  pomoc: [], wiedz: [['Mąka', 'Arkusz podaje tylko „flour”. Założyliśmy żytnią razową.'], ['Ile ciasta', 'Moja forma mieści 1,56 kg ciasta.']],
  zrodla: ['https://www.theperfectloaf.com/rye-sourdough-and-smorrebrod/', 'https://www.kingarthurbaking.com/recipes/vollkornbrot-recipe']
};
