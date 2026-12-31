export default {
  nazwa: 'Tiramisu żurawinowo-pomarańczowe', kategoria: 'Desery', opis: '10–12 porcji, na noc do lodówki', plik: 'desery/tiramisu_zurawina_pomarancza.md', marta: true,
  rysunek: 'zurawina',
  fakty: ['1 h 15 min pracy', '2 h studzenia sosu', 'min. 6 h w lodówce'],
  wstep: 'Bez surowych jajek i bez kawy. Dzień wcześniej zrób wszystko do lodówki na noc, w dniu podania tylko sos na wierzch i dekorację.',
  pytanie: 'Ile porcji?', warianty: ['5–6', '10–12', '15–18', '20–24'], mnoznik: [.5, 1, 1.5, 2], start: 1,
  skladniki: [
    { grupa: 'Sos żurawinowy', lista: [['zurawina', 'żurawina, świeża lub mrożona', 300], ['sok', 'sok z pomarańczy', 100, 'ml'], ['woda', 'woda', 80, 'ml'], ['cukier', 'cukier', 140], ['skorka', 'skórka otarta z pomarańczy, sama pomarańczowa część', '{v:z ½ szt.|z 1 szt.|z 1½ szt.|z 2 szt.}']] },
    { grupa: 'Krem', lista: [['mascarpone', 'mascarpone, zimne', 500], ['smietanka', 'śmietanka 36%, zimna', 330, 'ml'], ['puder', 'cukier puder', 100], ['wanilia', 'ekstrakt waniliowy', 1, 'lyzeczka'], ['sol', 'sól', 'szczypta'], ['sos', 'sos żurawinowy, zimny', 180]] },
    { grupa: 'Warstwy', lista: [['biszkopty', 'podłużne biszkopty, ok. {n:36} sztuk', 300], ['sok2', 'sok z pomarańczy, przecedzony', 300, 'ml'], ['likier', 'likier pomarańczowy lub ciemny rum (opcja)', 40, 'ml'],
      ['naczynie', 'naczynie, głębokość min. 6 cm', '{v:ok. 1,5 l|20 × 28 cm (ok. 3 l)|ok. 4,5 l|ok. 6 l}']] },
    { grupa: 'Dekoracja', lista: [['plasterki', 'plasterki pomarańczy', 'kilka'], ['zur2', 'żurawiny', 'kilka'], ['rozmaryn', 'gałązki rozmarynu, tylko do ozdoby', 'kilka']] }
  ],
  etapy: [
    { nazwa: 'Sos żurawinowy', kroki: [
      { tekst: 'Zagotuj żurawinę z sokiem i wodą. Gotuj na małym ogniu **10–12 minut**, aż owoce popękają i się rozpadną.', daj: ['zurawina', 'sok', 'woda'], minutnik: [10, 'Żurawina się gotuje'] },
      { tekst: 'Gorące przetrzyj przez sitko, mocno dociskając łyżką. Zeskrob też to, co zostaje pod sitkiem. Wyrzuć tylko skórki i pestki.' },
      { tekst: 'Dodaj cukier i skórkę, podgrzewaj **1–2 minuty**, aż cukier się rozpuści.', daj: ['cukier', 'skorka'], minutnik: [1, 'Cukier się rozpuszcza'] },
      { tekst: 'Zważ sos. **Ma być ok. {g:450}.** Jest więcej, to odparuj. Jest mniej, to dolej wody.', ratunek: 2 },
      { tekst: 'Spróbuj. Ma być wyraźnie kwaśny, ale przyjemny. W razie czego dosłódź.' },
      { tekst: 'Przykryj folią przy samej powierzchni i schłodź w lodówce co najmniej **2 godziny**. Ma być gęsty jak rzadki dżem.', uwaga: 'sos musi być zimny, zanim trafi do kremu.', minutnik: [120, 'Sos w lodówce'], ratunek: 2 }] },
    { nazwa: 'Krem', kroki: [
      { tekst: 'Ubij śmietankę do **miękkich szczytów**: trzyma kształt, ale czubek się zagina. Nie na sztywno.', daj: ['smietanka'] },
      { tekst: 'W drugiej misce połącz te składniki szpatułką lub mikserem na najniższych obrotach. Tylko do gładkości, **maks. 30 sekund**.', daj: ['mascarpone', 'puder', 'wanilia', 'sol'], minutnik: [.5, 'Mieszanie mascarpone'], ratunek: 0 },
      { tekst: 'Rozmieszaj odważony sos na gładko i wmieszaj do mascarpone w 2–3 partiach, **ręcznie**.', daj: ['sos'], ratunek: 0 },
      { tekst: 'Wmieszaj szpatułką ubitą śmietankę w 3 partiach. Skończ, gdy znikną smugi.', ratunek: 0 },
      { tekst: 'Przeciągnij łyżką po kremie. **Ślad ma zostać.** Jeśli krem jest za luźny, wstaw go na 30 min do lodówki.', uwaga: 'nie ubijaj dalej.' }] },
    { nazwa: 'Składanie', kroki: [
      { tekst: 'Wlej sok do płaskiego naczynia. Jeśli używasz alkoholu, dodaj go teraz.', daj: ['sok2', 'likier'] },
      { tekst: 'Maczaj biszkopty krótko: **ok. 1 sekundy z każdej strony**. Środek ma zostać twardawy, zmięknie przez noc.', daj: ['biszkopty'] },
      { tekst: 'Ułóż warstwę biszkoptów, na to połowę kremu. Powtórz i wygładź wierzch.', daj: ['naczynie'] },
      { tekst: 'Przykryj i wstaw do lodówki na co najmniej **6 godzin**, najlepiej na całą noc.', minutnik: [360, 'Tiramisu w lodówce'] }] },
    { nazwa: 'Wykończenie', kroki: [
      { tekst: 'Wymieszaj resztę sosu na gładko. Na zimno mocno gęstnieje, więc dodaj soku lub wody, aż będzie się powoli lał.', daj: [['reszta sosu', 'ok. {g:270}'], ['sok lub woda', '{v:½–1½ łyżki|1–3 łyżki|1½–4½ łyżki|2–6 łyżek}']], ratunek: 1 },
      { tekst: 'Wylej **zimny** sos na schłodzone tiramisu i rozprowadź.' },
      { tekst: 'Udekoruj tuż przed podaniem, bo pomarańcza puszcza sok.', daj: ['plasterki', 'zur2', 'rozmaryn'] }] }
  ],
  pomoc: [
    ['Krem robi się grudkowaty', 'Natychmiast przestań mieszać. Wlej 2–3 łyżki zimnej, płynnej śmietanki i delikatnie połącz ręcznie. Pomaga tylko na samym początku warzenia.'],
    ['Sos zrobił się galaretką', 'To naturalna pektyna. Rozmieszaj z łyżką soku albo zblenduj.'],
    ['Sos jest wodnisty', 'Odparuj go i schłodź jeszcze raz, zanim trafi do kremu.']],
  wiedz: [
    ['Ile pomarańczy', 'Na podstawową porcję potrzeba na cały sok ok. 5–6 pomarańczy. Może też być dobry sok 100% z lodówki.'],
    ['Żurawina w cukrze (opcja)', 'Zagotuj 100 ml wody ze 100 g cukru, zdejmij z ognia, włóż garść żurawin na 10 min. Osusz na kratce ok. 1 h i obtocz w cukrze.'],
    ['Przechowywanie', '2–3 dni w lodówce, pod przykryciem.']],
  zmiany: ['**Gęsty przecier zamiast soku w kremie.** W oryginale cały rzadki sok trafia do kremu, a to najprostsza droga do brei. Tu wody jest dużo mniej, a smaku więcej.', '**Jeden sos zamiast dwóch.** Oryginał robi osobno sok do kremu i sos na wierzch.',
    '**Sama skórka otarta, bez albedo.** Biała część pomarańczy gotowana w sosie daje gorycz.', '**Śmietanka do miękkich szczytów, nie na sztywno.** Mieszanie i tak ją dalej ubija, a mascarpone łatwo się warzy.',
    '**Owoc najpierw do mascarpone, śmietanka na końcu.** Gotowy krem miesza się tylko raz.', '**1 sekunda maczania, nie 10.** W przecedzonym soku po 10 sekundach biszkopt się rozpada.'],
  zakupy: [
    { dzial: 'Owoce i zioła', nazwa: 'żurawina, świeża lub mrożona', ile: '{zurawina} + kilka' }, { dzial: 'Owoce i zioła', nazwa: 'pomarańcze na skórkę i dekorację', ile: '2 szt.' }, { dzial: 'Owoce i zioła', nazwa: 'rozmaryn', ile: 'kilka gałązek' },
    { dzial: 'Nabiał i jajka', nazwa: 'mascarpone', ile: '{mascarpone}' }, { dzial: 'Nabiał i jajka', nazwa: 'śmietanka 36%', ile: '{smietanka}' },
    { dzial: 'Półki', nazwa: 'sok z pomarańczy 100% albo pomarańcze na sok', ile: '{ml:400}' }, { dzial: 'Półki', nazwa: 'podłużne biszkopty, paczka 200 g', razem: 300, paczka: 200 }, { dzial: 'Półki', nazwa: 'cukier', ile: '{cukier}' }, { dzial: 'Półki', nazwa: 'cukier puder', ile: '{puder}' }, { dzial: 'Półki', nazwa: 'ekstrakt waniliowy', ile: '{wanilia}' }, { dzial: 'Półki', nazwa: 'likier pomarańczowy lub rum (opcja)', ile: '{likier}' }],
  zrodla: ['https://youtube.com/shorts/viHYRE9c64k', 'https://simshomekitchen.com/cranberry-and-orange-tiramisu/', 'https://carolinagelen.substack.com/p/no-bake-cranberry-tiramisu', 'https://boroughmarket.org.uk/recipes/cranberrymisu/', 'https://www.nigella.com/ask/curdled-mascarpone-when-making-tiramisini']
};
