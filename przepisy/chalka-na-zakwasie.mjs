const NABIAL = 'Nabiał i jajka';
export default {
  nazwa: 'Chałka na zakwasie', kategoria: 'Chleb i bułki', opis: 'z miodem, zaczyn wieczorem', plik: 'chleb/chalka_na_zakwasie.md', marta: true,
  rysunek: 'chalka',
  fakty: ['ok. 1 kg ciasta', 'zaczyn dzień wcześniej', 'na zakwasie'],
  wstep: 'Miękka, lekko słodka, bez masła i mleka. Gęsty zaczyn sprawia, że prawie nie jest kwaśna.',
  pytanie: 'Co pieczesz?', warianty: ['1 duża', '2 mniejsze', '16 bułek'], mnoznik: [1, 1, 1], start: 0,
  skladniki: [
    { grupa: 'Gęsty zaczyn, wieczorem', lista: [['zakwas', 'zakwas', 39, 'g', { sklep: false }], ['maka1', 'mąka chlebowa', 111, 'g', { sklep: false }], ['woda1', 'woda', 57, 'g', { sklep: false }]] },
    { grupa: 'Ciasto, rano', lista: [['zaczyn', 'cały zaczyn', 207, 'g', { sklep: false }], ['maka2', 'mąka chlebowa', 413, 'g', { kup: 'mąka chlebowa', kupIle: '524 g' }], ['woda2', 'woda', 62, 'g', { sklep: false }],
      ['jajka', 'jajka, bez skorupek (ok. 4 szt.)', 186, 'g', { sklep: NABIAL, kup: 'jajka', kupIle: '5 szt.' }], ['olej', 'olej o neutralnym smaku', 57], ['miod', 'miód', 67], ['sol', 'sól', 8]] },
    { grupa: 'Na wierzch', lista: [['jajko', 'jajko ze szczyptą soli', '1 szt.', 'g', { sklep: false }], ['sezam', 'sezam albo mak', 'do posypania']] }
  ],
  etapy: [
    { nazwa: 'Wieczorem, zaczyn', kroki: [
      { tekst: 'Wymieszaj zakwas, mąkę i wodę. Zagnieć, aż zaczyn będzie jednolity. Ma być twardy.', daj: ['zakwas', 'maka1', 'woda1'] },
      { tekst: 'Wciśnij płasko do słoika i załóż gumkę na wysokości zaczynu. Zostaw na noc, ok. **8–12 godzin**, aż urośnie najwyżej, jak potrafi.', minutnik: [480, 'Sprawdź zaczyn'] }] },
    { nazwa: 'Rano, ciasto', kroki: [
      { tekst: 'Wymieszaj w dużej misce wodę, jajka, sól, olej i miód, aż sól się rozpuści.', daj: ['woda2', 'jajka', 'sol', 'olej', 'miod'] },
      { tekst: 'Wmieszaj ręką mąkę. Ciasto ma być postrzępione.', daj: ['maka2'] },
      { tekst: 'Dodaj zaczyn i wyrabiaj **8–10 minut**, aż ciasto będzie jędrne i gładkie.', daj: ['zaczyn'], uwaga: 'ma być lekko lepkie, ale nie zostawać na rękach.', minutnik: [8, 'Sprawdź ciasto'], ratunek: 0 },
      { tekst: 'Rozciągnij kawałek w palcach. Jeśli robi się cienka błonka i nie pęka, ciasto jest gotowe. Jeśli pęka, wyrabiaj dalej.', uwaga: 'od tego zależy, czy warkocz zostanie wyraźny.', ratunek: 1 },
      { tekst: 'Przełóż do czystej miski i przykryj. Zostaw w cieple na **2 godziny**.', uwaga: 'ciasto prawie nie urośnie. To normalne.', minutnik: [120, 'Czas zaplatać'] }] },
    { nazwa: 'Zaplatanie', kroki: [
      { tekst: '{v:Podziel ciasto na **3 równe części**, ok. 333 g każda.|Podziel ciasto na **6 równych części**, ok. 166 g każda. Trzy na jedną chałkę.|Podziel ciasto na **16 równych części**, ok. 62 g każda.}' },
      { tekst: '{v:Zroluj każdą w wałek ok. 45 cm, cieńszy na końcach.|Zroluj każdą w wałek ok. 35 cm, cieńszy na końcach.|Zroluj każdą w wałek ok. 20 cm i zawiąż w supełek albo uformuj gładką kulkę.}', ratunek: 2 },
      { tekst: '{v:Zlep trzy wałki na jednym końcu i zapleć luźny warkocz.|Zlep po trzy wałki na jednym końcu i zapleć dwa luźne warkocze.|Końce supełków schowaj pod spód.} Ułóż na papierze do pieczenia{v:, a końce podwiń pod spód|, a końce podwiń pod spód|, z dużymi odstępami}.' },
      { tekst: 'Przykryj folią i zostaw w cieple, aż urośnie **prawie trzykrotnie**. Zwykle ok. **5 godzin**.', minutnik: [270, 'Sprawdź i włącz piekarnik'], ratunek: 3 }] },
    { nazwa: 'Pieczenie', kroki: [
      { tekst: 'Włącz piekarnik na **180°C**. Dotknij ciasta mokrym palcem: gdy dołek nie wraca, można piec. Gdy wraca, poczekaj jeszcze chwilę.', ratunek: 3 },
      { tekst: 'Roztrzep jajko ze szczyptą soli, posmaruj wierzch i posyp sezamem.', daj: ['jajko', 'sezam'] },
      { tekst: 'Piecz ok. **{v:40|30|15} minut**. W połowie obróć blachę.', uwaga: 'gdy wierzch ciemnieje za szybko, przykryj go luźno folią aluminiową.', minutnik: [[40, 30, 15], 'Sprawdź chałkę'] },
      { tekst: 'Zmierz temperaturę w środku. Od **93°C** jest upieczona. Bez termometru: postukana od spodu brzmi głucho.' },
      { tekst: 'Wystudź całkowicie na kratce.' }] }
  ],
  pomoc: [
    ['Ciasto jest za mokre albo za suche', 'Za mokre: wgnieć trochę mąki. Za suche: dodawaj wodę po łyżce i za każdym razem wyrób.'],
    ['Warkocz się rozmył', 'Ciasto było za słabo wyrobione albo rosło za długo. Następnym razem wyrabiaj, aż błonka nie będzie pękać.'],
    ['Wałki się cofają', 'Przykryj je na 10 minut i wróć do rolowania. Posyp blat minimalnie, na mące się ślizgają.'],
    ['Skąd wiadomo, że już urosła', 'Patrz na ciasto, nie na zegarek. W chłodnej kuchni trwa to dłużej, w upał krócej. Przerośnięta chałka opada w piekarniku, więc gdy dołek przestaje wracać, piecz od razu.']],
  wiedz: [
    ['Przykładowy plan', 'Zaczyn ok. 20:00. Ciasto o 8:00, zaplatanie o 10:30, pieczenie ok. 16:00.'],
    ['Przechowywanie', 'W papierowej torbie 3–4 dni. Z czerstwej wychodzą świetne tosty francuskie. Można ją też zamrozić.']],
  zmiany: ['**Proporcje i przebieg są jak w oryginale.**', '**Zwykły warkocz z trzech części.** Autor pokazuje zaplatanie tylko na filmie. Trzy wałki są najprostsze i też się sprawdzają.', '**Pieczenie do 93°C w środku.** Autor podaje ok. 99°C, ale inny sprawdzony przepis kończy już od 88°C, a dłużej pieczona chałka wysycha.'],
  zrodla: ['https://foodgeek.io/en/sourdough-challah-recipe/', 'https://www.kingarthurbaking.com/recipes/sourdough-challah-recipe', 'https://brodandtaylor.com/blogs/recipes/sourdough-challah']
};
