const NABIAL = 'Nabiał i jajka', OWOCE = 'Owoce i zioła';
export default {
  nazwa: 'Ciasto drożdżowe z jabłkami', kategoria: 'Desery', opis: 'bez rozczynu, z cynamonem', plik: 'desery/ciasto_drozdzowe_z_jablkami.md', marta: true,
  rysunek: 'jablkowe',
  fakty: ['ok. 2,5 godziny', 'praca ok. 30 min', 'bez rozczynu'],
  wstep: 'Wilgotne drożdżowe z dwiema warstwami jabłek. Wszystko trafia do jednej miski.',
  pytanie: 'Jaka forma?', warianty: ['24 × 24 cm', '30 × 40 cm'], mnoznik: [1, 2], start: 0,
  opcje: [{ id: 'drozdze', pytanie: 'Jakie drożdże?', wybory: [['swieze', 'Świeże'], ['suche', 'Suche']] }],
  skladniki: [
    { grupa: 'Ciasto', lista: [['maka', 'mąka pszenna uniwersalna', 500], ['cukier', 'cukier', 100], ['sol', 'sól', 'szczypta', 'g', { sklep: false }],
      ['swieze', 'świeże drożdże', 30, 'g', { sklep: NABIAL, gdy: { drozdze: 'swieze' } }], ['suche', 'suche drożdże', 7, 'g', { gdy: { drozdze: 'suche' } }],
      ['zoltka', 'żółtka', 3, 'szt', { sklep: NABIAL, kup: 'jajka' }], ['maslo', 'masło', 100, 'g', { sklep: NABIAL }], ['mleko', 'mleko', 250, 'ml', { sklep: NABIAL }]] },
    { grupa: 'Jabłka', lista: [['jablka', 'jabłka, ważone przed obraniem', 800, 'g', { sklep: OWOCE, kup: 'jabłka' }], ['cynamon', 'cynamon albo przyprawa do piernika, najwyżej', 10, 'g', { kup: 'cynamon' }]] }
  ],
  etapy: [
    { nazwa: 'Ciasto', kroki: [
      { tekst: 'Rozpuść masło i odstaw, aż będzie **ledwo ciepłe**. Mleko lekko podgrzej, ma być letnie.', daj: ['maslo', 'mleko'], uwaga: 'gorące masło lub mleko zabija drożdże i wychodzi zakalec.' },
      { tekst: 'Wsyp suche drożdże do letniego mleka i wymieszaj.', daj: ['suche'], gdy: { drozdze: 'suche' } },
      { tekst: 'Wsyp do dużej miski mąkę, cukier i sól.', daj: ['maka', 'cukier', 'sol'] },
      { tekst: 'Dodaj żółtka, pokruszone drożdże i przestudzone masło. Wlej mleko.', daj: ['zoltka', 'swieze'], gdy: { drozdze: 'swieze' } },
      { tekst: 'Dodaj żółtka i przestudzone masło. Wlej mleko z drożdżami.', daj: ['zoltka'], gdy: { drozdze: 'suche' } },
      { tekst: 'Wyrabiaj hakiem albo ręką co najmniej **5 minut**.', uwaga: 'ciasto zostaje luźne i klei się do miski. Nie dosypuj mąki.', minutnik: [5, 'Ciasto wyrobione'] },
      { tekst: 'Przykryj i zostaw w cieple na **1–2 godziny**, aż wyraźnie urośnie, mniej więcej dwukrotnie.', minutnik: [60, 'Sprawdź ciasto'], ratunek: 0 }] },
    { nazwa: 'Składanie', kroki: [
      { tekst: 'Pod koniec wyrastania obierz jabłka, wytnij gniazda i pokrój w kostkę, najwyżej **2 cm**.', daj: ['jablka'], ratunek: 2 },
      { tekst: 'Formę wyłóż papierem. Zwilżonymi dłońmi rozprowadź na dnie połowę ciasta, cienko.' },
      { tekst: 'Rozłóż połowę jabłek i oprósz cynamonem.', daj: ['cynamon'] },
      { tekst: 'Wyłóż resztę ciasta kawałkami, potem resztę jabłek. Lekko dociśnij i oprósz cynamonem.', uwaga: 'druga warstwa nie musi zakryć wszystkiego. Dziury się zrosną.' },
      { tekst: 'Przykryj na **15 minut**. Włącz piekarnik na **175°C**, góra i dół, z kratką tuż poniżej środka.', minutnik: [15, 'Ciasto do piekarnika'] }] },
    { nazwa: 'Pieczenie', kroki: [
      { tekst: 'Postaw formę na gorącej kratce. Piecz ok. **{v:40–45|45–55} minut**, do suchego patyczka.', uwaga: 'patyczek wbij z boku, w ciasto, a nie w jabłko.', minutnik: [[40, 45], 'Sprawdź patyczkiem'], ratunek: 1 },
      { tekst: 'Wyłącz piekarnik i uchyl drzwi. Po **10 minutach** wyjmij ciasto i przełóż na kratkę.', uwaga: 'wyjęte od razu może opaść.', minutnik: [10, 'Wyjmij ciasto'] }] }
  ],
  pomoc: [
    ['Ciasto nie rośnie', 'Poczekaj, w chłodnej kuchni trwa to nawet 2 godziny. Przestaw miskę w cieplejsze miejsce. Gdy po tym czasie nic się nie dzieje, drożdże były stare albo się sparzyły i trzeba zacząć od nowa.'],
    ['Patyczek jest mokry', 'Dopiekaj po 5 minut i sprawdzaj. Gdy wierzch jest już ciemny, przykryj go luźno folią aluminiową.'],
    ['Jabłka są bardzo soczyste', 'Pokrojone osusz ręcznikiem papierowym. Za dużo soku obciąża ciasto i robi się zakalec.']],
  wiedz: [
    ['Z kruszonką', 'Rozetrzyj w palcach po 50 g masła, mąki i cukru. Posyp jabłka tuż przed pieczeniem. Na dużą formę weź dwa razy tyle.'],
    ['Termoobieg', 'Ustaw 160°C i sprawdzaj już po 35 minutach.'],
    ['Przechowywanie', 'Zawinięte w papier i woreczek: do następnego dnia w szafce, do 5 dni w lodówce. W zamrażarce do 3 miesięcy.']],
  zmiany: ['**15 minut wyrastania w formie.** U Ani jest to dodatek dla chętnych. Inne przepisy robią tak zawsze, a ciasto wychodzi bardziej puszyste.', '**Jabłka ważone przed obraniem.** Ania nie podaje, jak je waży. Tak jest bezpieczniej, bo za dużo owoców daje zakalec.'],
  zrodla: ['https://aniagotuje.pl/przepis/ciasto-drozdzowe-z-jablkami', 'https://wypiekibeaty.com.pl/en/yeast-cake-with-roasted-apples/', 'https://www.radiokrakow.pl/aktualnosci/ciasto-drozdzowe-ktore-zawsze-sie-udaje/']
};
