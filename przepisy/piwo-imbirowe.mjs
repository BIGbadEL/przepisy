export default {
  nazwa: 'Piwo imbirowe', kategoria: 'Napoje', opis: 'zaczyn 6–8 dni wcześniej', plik: 'napoje/piwo_imbirowe.md', marta: true,
  fakty: ['zaczyn 6–8 dni', 'fermentacja 1–3 dni', 'butelki 2–10 dni'],
  wstep: 'Napój zawiera trochę alkoholu. Im dłużej fermentuje, tym więcej.',
  ostrzezenie: 'W przepisie jest ok. 70 g cukru na litr. Gdyby przefermentował w zamkniętej butelce, ciśnienie rozsadzi każde szkło. Używaj PET albo butelek ciśnieniowych z pałąkiem, nigdy zwykłych szklanych ani słoików. Nie zostawiaj ich w cieple bez kontroli.',
  pytanie: 'Ile piwa?', warianty: ['2,4 l', '4,8 l', '7,5 l', '9 l', '14,5 l', '21,7 l'], baza: 'woda', start: 0,
  skladniki: [{ grupa: 'Piwo', lista: [['woda', 'woda', [1900, 3794, 5928, 7113, 11460, 17166], 'g', { sklep: false }], ['cukier', 'cukier', [170, 339, 530, 636, 1025, 1536]], ['imbir', 'imbir', [54, 108, 168, 202, 326, 488], 'g', { sklep: 'Owoce i zioła' }],
    ['zaczyn', 'zaczyn imbirowy, przecedzony', [220, 439, 686, 824, 1327, 1988], 'g', { sklep: false }], ['cytryna', 'sok z cytryny', [60, 120, 187, 225, 362, 542], 'g', { sklep: 'Owoce i zioła' }]] },
    { grupa: 'Zaczyn, 6–8 dni wcześniej', lista: [['z_woda', 'woda niechlorowana', 1, 'szklanka', { sklep: false }], ['z_imbir', 'starty imbir ekologiczny, ze skórką', '{v:1 łyżeczka|2 łyżeczki|4 łyżeczki|4 łyżeczki|7 łyżeczek|10 łyżeczek} + dokarmianie', 'g', { sklep: 'Owoce i zioła', kup: 'imbir ekologiczny na zaczyn' }], ['z_cukier', 'cukier', '{v:1 łyżeczka|2 łyżeczki|4 łyżeczki|4 łyżeczki|7 łyżeczek|10 łyżeczek} + dokarmianie', 'g', { sklep: false }]] }],
  etapy: [
    { nazwa: 'Zaczyn imbirowy', kroki: [
      { tekst: 'Wymieszaj w słoiku wodę, starty imbir **ze skórką** i cukier.', daj: ['z_woda', ['imbir', '{v:1 łyżeczka|2 łyżeczki|4 łyżeczki|4 łyżeczki|7 łyżeczek|10 łyżeczek}'], ['cukier', '{v:1 łyżeczka|2 łyżeczki|4 łyżeczki|4 łyżeczki|7 łyżeczek|10 łyżeczek}']], uwaga: 'weź imbir ekologiczny. Importowany bywa napromieniany i zaczyn może nie ruszyć.' },
      { tekst: 'Przykryj ściereczką i trzymaj w ok. **24°C**. Codziennie mieszaj.' },
      { tekst: 'Co drugi dzień dokarmiaj, przez **6–8 dni**.', daj: [['imbir', '{v:1 łyżeczka|2 łyżeczki|4 łyżeczki|4 łyżeczki|7 łyżeczek|10 łyżeczek}'], ['cukier', '{v:1 łyżeczka|2 łyżeczki|4 łyżeczki|4 łyżeczki|7 łyżeczek|10 łyżeczek}']] },
      { tekst: 'Zaczyn jest gotowy, gdy mocno bąbelkuje, a imbir pływa.' }] },
    { nazwa: 'Napar', kroki: [
      { tekst: 'Zetrzyj imbir i gotuj **15 minut** pod przykryciem w ok. 1/4–1/2 wody z przepisu.', daj: ['imbir', ['cała woda w przepisie', '{woda}']], minutnik: [15, 'Imbir się gotuje'] },
      { tekst: 'Przecedź. W gorącym rozpuść cukier.', daj: ['cukier'] },
      { tekst: 'Dolej resztę zimnej wody. Wystudź **poniżej 27°C**.', uwaga: 'gorące zabije zaczyn.' },
      { tekst: 'Dodaj sok z cytryny i przecedzony zaczyn. Najpierw go zamieszaj, bo w osadzie są drożdże.', daj: ['cytryna', 'zaczyn'] }] },
    { nazwa: 'Fermentacja', kroki: [
      { tekst: 'Napełnij pojemnik **najwyżej w 80%** i przykryj ściereczką. Zostaw w temperaturze pokojowej.' },
      { tekst: 'Mieszaj 1–2 razy dziennie, zwykle przez **1–3 dni**, aż będzie wyraźnie bąbelkować.' }] },
    { nazwa: 'Butelki', kroki: [
      { tekst: 'Przelej do butelek, zostaw co najmniej **2,5 cm** wolnego miejsca.', uwaga: 'tylko PET albo butelki ciśnieniowe z pałąkiem. Zwykłe szkło i słoiki mogą wybuchnąć.' },
      { tekst: 'Jedną porcję zawsze wlej do **plastikowej butelki po napoju**. To Twój wskaźnik ciśnienia.' },
      { tekst: 'Trzymaj w temperaturze pokojowej, w zamkniętym kartonie. Plastikową butelkę sprawdzaj **codziennie**, także w pierwszych dniach.', uwaga: 'nie zostawiaj butelek w cieple bez kontroli.' },
      { tekst: 'Gdy plastikowa butelka jest twarda i nie daje się ścisnąć, przenieś **wszystkie** butelki do lodówki. Trwa to od 2 do 10 dni, w cieple krócej.', uwaga: 'nie zwlekaj, ciśnienie dalej rośnie.' },
      { tekst: 'Otwieraj dopiero dobrze schłodzone, powoli, nad zlewem. Wypij w **2–3 tygodnie**, bo w lodówce wolno fermentuje dalej.' }] }
  ],
  pomoc: [],
  wiedz: [['Pojemnik', 'Napełniaj do ok. 75–80%, np. pojemnik 10 l na 7,5 l piwa.'], ['Butelki na 21,7 l', 'Twój zestaw: 10 × 850 ml, 17 × 420 ml, 16 × 380 ml.'], ['Jednostki', 'W arkuszu nie ma jednostek. Z przeliczeń wynika, że to gramy: 1900 to 1,9 l wody.'], ['Zaczyn', 'Założyliśmy, że „zaczyn” z arkusza to zakwas imbirowy, a „cytryna” to sok. 1 szklanka zaczynu starcza na 2,4 l piwa.']],
  zrodla: ['https://www.kqed.org/bayareabites/88274/feed-your-ginger-bug-and-brew-some-diy-ginger-beer', 'https://grist.org/food/ginger-beer-recipe', 'https://en.wikibooks.org/wiki/Cookbook:Ginger_Beer']
};
