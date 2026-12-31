export default {
  nazwa: 'Pizza 5-dniowa', kategoria: 'Pizza', opis: '6 pizz, zimna fermentacja', plik: 'pizza/pizza_5_dni.md', marta: true,
  fakty: ['pizze ok. 30 cm', 'kulki po ok. 235 g', 'nawodnienie ok. 65%'],
  wstep: 'Ciasto dojrzewa 3–5 dni w lodówce. Da się też zrobić na ten sam dzień.',
  pytanie: 'Ile pizz?', warianty: ['3', '6', '9', '12'], mnoznik: [.5, 1, 1.5, 2], start: 1,
  opcje: [{ id: 'kiedy', pytanie: 'Na kiedy?', wybory: [['dni', 'Za 3–5 dni'], ['dzis', 'Na dziś']] }, { id: 'piec', pytanie: 'Gdzie pieczesz?', wybory: [['piec', 'Piec do pizzy'], ['piekarnik', 'Zwykły piekarnik']] }],
  skladniki: [
    { grupa: 'Ciasto', lista: [['maka', 'mąka chlebowa', 850], ['drozdze', 'suche drożdże instant', 12], ['woda', 'woda', 550, 'g', { sklep: false }], ['sol', 'sól', 17]] },
    { grupa: 'Na wierzch', lista: [['pomidory', 'całe pomidory San Marzano, puszka', 1, 'szt'], ['sol2', 'sól do sosu', 'szczypta', 'g', { sklep: false }], ['mozzarella', 'świeża mozzarella', 'według uznania', 'g', { sklep: 'Nabiał i jajka', kupIle: '' }], ['bazylia', 'świeża bazylia', 'garść', 'g', { sklep: 'Owoce i zioła' }]] }
  ],
  etapy: [
    { nazwa: 'Ciasto', kroki: [
      { tekst: 'Wymieszaj mąkę z drożdżami.', daj: ['maka', 'drozdze'] },
      { tekst: 'Dodaj wodę i wymieszaj. Dodaj sól i wyrób ciasto.', daj: ['woda', 'sol'] },
      { tekst: 'Przełóż do miski posmarowanej olejem i przykryj folią. Wstaw do lodówki na **3–5 dni**.', gdy: { kiedy: 'dni' } },
      { tekst: 'Przełóż do miski posmarowanej olejem i przykryj folią. Zostaw na **2 godziny** w temperaturze pokojowej.', minutnik: [120, 'Ciasto rośnie'], gdy: { kiedy: 'dzis' } }] },
    { nazwa: 'Kulki', kroki: [
      { tekst: 'Podziel na wadze na **{n:6} równych części**, ok. 235 g każda. Uformuj gładkie, napięte kulki, zbierając brzegi pod spód.' },
      { tekst: 'Ułóż na blasze lekko posypanej mąką lub w pojemniku do wyrastania.' },
      { tekst: 'Przykryj i zostaw na **1,5–2 godziny**, bo ciasto jest prosto z lodówki. Ma się rozluźnić, ale nie podwoić.', minutnik: [90, 'Kulki rosną'], gdy: { kiedy: 'dni' } },
      { tekst: 'Przykryj i zostaw na **1 godzinę**. Ciasto ma się rozluźnić, ale nie podwoić.', minutnik: [60, 'Kulki rosną'], gdy: { kiedy: 'dzis' } },
      { tekst: 'Włącz piekarnik na maksimum, **250–300°C**. Kamień lub stal nagrzewaj co najmniej **45 minut**.', minutnik: [45, 'Kamień się nagrzewa'], gdy: { piec: 'piekarnik' } }] },
    { nazwa: 'Pizza', kroki: [
      { tekst: 'Pomidory grubo zmiksuj z solą. Mozzarellę porwij na kawałki.', daj: ['pomidory', 'sol2', 'mozzarella'] },
      { tekst: 'Oprósz mąką blat i ciasto. Rozciągaj palcami od środka, zostawiając wąski brzeg.' },
      { tekst: 'Rozciągnij na kostkach dłoni do ok. **30 cm**. Przełóż na łopatę dobrze posypaną mąką.' },
      { tekst: 'Nałóż sos i ser, **bardzo oszczędnie**.' },
      { tekst: 'Piecz w **500°C** ok. **1 minuty**. Na koniec dodaj bazylię.', daj: ['bazylia'], minutnik: [1, 'Pizza w piecu'], gdy: { piec: 'piec' } },
      { tekst: 'Piecz ok. **6–9 minut**, aż brzeg się zrumieni. Na koniec dodaj bazylię.', daj: ['bazylia'], minutnik: [6, 'Pizza w piekarniku'], gdy: { piec: 'piekarnik' } }] }
  ],
  pomoc: [], wiedz: [['Zwykły piekarnik', 'Tej wersji nie było w oryginalnym przepisie, jest dopisana.']],
  zrodla: []
};
