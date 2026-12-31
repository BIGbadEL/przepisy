export default {
  nazwa: 'Mozzarella', kategoria: 'Nabiał', opis: 'ok. 1 godziny', plik: 'nabial/mozzarella.md', marta: true,
  fakty: ['45–60 min', 'potrzebny termometr', 'mleko nie UHT'],
  wstep: 'Mleko decyduje o wszystkim: pełne, pasteryzowane w niskiej temperaturze. **UHT się nie nadaje**, skrzep się nie zwiąże.',
  pytanie: 'Ile mleka?', warianty: ['3,7 l', '2 l'], baza: 'mleko', start: 1,
  skladniki: [{ grupa: 'Składniki', lista: [['mleko', 'mleko pełne, nie UHT, zimne', [3.7, 2], 'l', { sklep: 'Nabiał i jajka', kup: 'mleko pełne, nie UHT' }], ['kwasek', 'kwasek cytrynowy', [8, 4.3]], ['woda', 'chłodna woda do kwasku', [250, 135], 'ml', { sklep: false }],
    ['podpuszczka', 'podpuszczka, **dawka z opakowania**; w arkuszu', [3, 1.6], 'g', { kup: 'podpuszczka', kupIle: 'na {mleko} mleka' }], ['woda2', 'chłodna woda bez chloru do podpuszczki', [60, 32], 'ml', { sklep: false }], ['sol', 'sól', [8, 4.3]]] },
    { grupa: 'Sprzęt', lista: [['sprzet', 'termometr, grube gumowe rękawice, sitko, garnek ze stali (nie aluminiowy)', '', 'g', { sklep: false }]] }],
  etapy: [
    { nazwa: 'Skrzep', kroki: [
      { tekst: 'Wszystko dokładnie umyj i wyparz.', daj: ['sprzet'] },
      { tekst: 'Rozpuść podpuszczkę w chłodnej wodzie bez chloru: przegotowanej i wystudzonej albo butelkowanej.', uwaga: 'dawkę weź z opakowania, na swoją ilość mleka. Podpuszczki różnią się mocą.', daj: ['podpuszczka', 'woda2'] },
      { tekst: 'Rozpuść kwasek w chłodnej wodzie i wlej do garnka. Dodaj zimne mleko i wymieszaj.', daj: ['kwasek', 'woda', 'mleko'] },
      { tekst: 'Podgrzewaj powoli do **32°C**, delikatnie mieszając.' },
      { tekst: 'Zdejmij z ognia. Wlej podpuszczkę i mieszaj **30 sekund** ruchem góra–dół.', minutnik: [.5, 'Mieszanie podpuszczki'] },
      { tekst: 'Przykryj i **nie ruszaj 5–10 minut**.', minutnik: [5, 'Skrzep się robi'] },
      { tekst: 'Sprawdź: skrzep ma być jak budyń, a serwatka klarowna. Jeśli jest miękki lub mleczny, poczekaj jeszcze, nawet do 30 min.', ratunek: 0 }] },
    { nazwa: 'Krojenie i grzanie', kroki: [
      { tekst: 'Pokrój skrzep w kostkę ok. **2,5 cm**. Odczekaj **3–5 minut**.', minutnik: [3, 'Skrzep odpoczywa'] },
      { tekst: 'Podgrzej do **41–43°C**, bardzo delikatnie mieszając.', ratunek: 0 },
      { tekst: 'Zdejmij z ognia i mieszaj jeszcze **2–5 minut**. Dłużej znaczy twardszy ser.', minutnik: [2, 'Mieszanie skrzepu'], ratunek: 1 },
      { tekst: 'Przełóż na sitko i odsącz. Wmieszaj sól. **Serwatkę zachowaj.**', daj: ['sol'] }] },
    { nazwa: 'Rozciąganie', kroki: [
      { tekst: 'Podgrzej wodę do ok. **80°C** i załóż rękawice.', uwaga: 'ta woda parzy.' },
      { tekst: 'Zanurzaj kawałki skrzepu, składaj i dociskaj. Gdy się połączą, rozciągaj, aż będą gładkie i błyszczące. Jeśli się rwą, zanurz ponownie.', ratunek: 2 },
      { tekst: 'Uformuj kulki i włóż do lodowatej wody z odrobiną soli i serwatki.' }] }
  ],
  pomoc: [['Skrzep się rozpada i nie ciągnie', 'Mleko UHT lub zbyt mocno podgrzane w mleczarni. Zmień markę.'], ['Ser jest suchy i gumowy', 'Był za długo wyrabiany.'], ['Ser rwie się przy rozciąganiu', 'Jest za zimny, zanurz go jeszcze raz.']],
  wiedz: [['Przechowywanie', 'Do tygodnia w lodówce, do miesiąca w zamrażarce.'], ['Jednostki', 'W arkuszu nie ma jednostek, najpewniej są to gramy i mililitry.']],
  zrodla: ['https://cheesemaking.com/pages/30-minute-mozzarella-no-microwave-recipe-instructions', 'https://ucanr.edu/site/master-food-preserver-program-san-diego-county/fresh-mozzarella-cheese']
};
