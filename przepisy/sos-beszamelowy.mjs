const NABIAL = 'Nabiał i jajka';
export default {
  nazwa: 'Sos beszamelowy', kategoria: 'Sosy', opis: 'do lasagne, zapiekanek i ryby', plik: 'sosy/sos_beszamelowy.md', marta: true,
  rysunek: 'sos',
  fakty: ['ok. 20 min', 'bez przerwy przy garnku'],
  wstep: 'Gładki sos z masła, mąki i mleka. Cała sztuka to ciepłe mleko i mieszanie bez przerwy.',
  pytanie: 'Ile mleka?', warianty: ['250 ml', '500 ml', '1 litr'], mnoznik: [.5, 1, 2], start: 1,
  skladniki: [
    { grupa: 'Sos', lista: [['mleko', 'mleko 3,2%', 500, 'ml', { sklep: NABIAL }], ['maslo', 'masło', 50, 'g', { sklep: NABIAL }], ['maka', 'mąka pszenna typ 450–550 ({v:1½ łyżki|3 łyżki|6 łyżek} z lekkim czubem)', 45, 'g', { kup: 'mąka pszenna typ 450–550' }],
      ['sol', 'sól', '{v:szczypta|¼ łyżeczki|½ łyżeczki}'], ['pieprz', 'pieprz, biały lub czarny', '{v:szczypta|¼ łyżeczki|½ łyżeczki}'], ['galka', 'gałka muszkatołowa', '{v:szczypta|¼ łyżeczki|½ łyżeczki}']] },
    { grupa: 'Sprzęt', lista: [['garnek', 'rondel z grubym dnem i trzepaczka', '{v:ok. 1 l|ok. 1,5 l|ok. 3 l}', 'g', { sklep: false }]] }
  ],
  etapy: [
    { nazwa: 'Zasmażka', kroki: [
      { tekst: 'Podgrzej mleko do ok. **45°C**. Ma być ciepłe, nie gorące.', uwaga: 'od wrzącego mleka robią się grudki.', daj: ['mleko'], ratunek: 0 },
      { tekst: 'W rondlu rozpuść masło na małym ogniu. Nie może się zrumienić.', daj: ['garnek', 'maslo'], ratunek: 3 },
      { tekst: 'Wsyp całą mąkę i mieszaj trzepaczką **2 minuty** na małym ogniu. Masa ma być gładka, pienić się i **zostać jasna**.', daj: ['maka'], minutnik: [2, 'Zasmażka'], ratunek: 3 }] },
    { nazwa: 'Sos', kroki: [
      { tekst: 'Zdejmij rondel z ognia. Wlej ok. {ml:100} ciepłego mleka i rozmieszaj na gładką pastę. Dopiero wtedy wlej resztę, cały czas mieszając.', ratunek: 0 },
      { tekst: 'Postaw na średnim ogniu i **mieszaj bez przerwy**, także po dnie i w rogach, aż sos zgęstnieje i zacznie bulgotać. Trwa to ok. {v:3–5|5–10|10–15} minut.', uwaga: 'na początku jest bardzo rzadki. Nie dosypuj mąki, zgęstnieje.', ratunek: 2 },
      { tekst: 'Zmniejsz ogień i gotuj na małych bąblach jeszcze **3–5 minut**, dalej mieszając. Wtedy znika smak surowej mąki.', minutnik: [3, 'Sos dochodzi'], ratunek: 1 },
      { tekst: 'Zdejmij z ognia. Wmieszaj sól, pieprz i gałkę, spróbuj i dopraw.', daj: ['sol', 'pieprz', 'galka'] },
      { tekst: 'Gotowy sos powoli spływa z łyżki, jak kisiel. Użyj go od razu albo połóż folię **na samej powierzchni**, żeby nie zrobił się kożuch.', uwaga: 'stygnąc, sos jeszcze gęstnieje.', ratunek: 1 }] }
  ],
  pomoc: [
    ['W sosie są grudki', 'Zdejmij z ognia i energicznie roztrzep. Gdy nie znikną, zblenduj sos albo przetrzyj przez sitko.'],
    ['Sos jest za gęsty', 'Dolewaj po trochu ciepłego mleka i mieszaj, aż będzie taki, jak chcesz.'],
    ['Sos jest za rzadki', 'Gotuj dłużej na małym ogniu i mieszaj. Pamiętaj, że po ostygnięciu będzie gęstszy. Suchej mąki nie dosypuj, bo zrobi grudki.'],
    ['Masło lub mąka zbrązowiały', 'Sos będzie ciemniejszy i orzechowy, ale dobry. Gdy czuć spaleniznę, zacznij od nowa.'],
    ['Sos przywarł do dna', 'Nie zdrapuj. Przelej sos do innego garnka i gotuj dalej na mniejszym ogniu.']],
  wiedz: [
    ['Do czego', 'Do lasagne (także z naszym bolognese), zapiekanek, makaronu, pieczonych warzyw oraz ryby, na przykład łososia i dorsza.'],
    ['Rzadszy albo gęstszy', 'Na tę ilość mleka, rzadszy do zapiekanych warzyw: {g:25} masła i {g:25} mąki. Gęsty do farszów i krokietów: {g:50} masła i {g:50} mąki.'],
    ['Przechowywanie', 'Do 3 dni w lodówce, z folią na samej powierzchni, do 3 miesięcy w zamrażarce. Podgrzewaj na małym ogniu z odrobiną mleka i mieszaj, aż znów będzie gładki.'],
    ['Wersja z serem', 'Zdejmij sos z ognia i wmieszaj garść startego sera. Sól dodaj dopiero potem.']],
  zmiany: ['**Zasmażka smaży się 2 minuty.** W oryginale mleko idzie zaraz po wymieszaniu mąki. Inne przepisy smażą ją dłużej, bo surowa mąka zostawia mączny posmak.',
    '**Jeszcze 3–5 minut gotowania po zgęstnieniu.** Z tego samego powodu.', '**Mleko w dwóch porcjach.** Najpierw gładka pasta, potem reszta. Tak łatwiej uniknąć grudek.', '**Gramy zamiast łyżek.** 3 łyżki mąki z lekkim czubem policzyliśmy jako 45 g. To najbardziej niepewna ilość w oryginale.'],
  zrodla: ['https://aniagotuje.pl/przepis/sos-beszamelowy', 'https://www.dissapore.com/ricette/besciamella-fatta-in-casa/', 'https://www.dissapore.com/cucina/besciamella-5-errori-da-non-fare/', 'https://www.spendwithpennies.com/bechamel/']
};
