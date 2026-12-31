export default {
  nazwa: 'Tiramisu mango', kategoria: 'Desery', opis: '10–12 porcji, na noc do lodówki', plik: 'desery/tiramisu_mango.md', marta: true,
  rysunek: 'mango',
  fakty: ['45 min pracy', '2 h studzenia mango', 'min. 6 h w lodówce'],
  wstep: 'Bez surowych jajek i bez kawy. Dzień wcześniej zrób wszystko do lodówki na noc, w dniu podania tylko wierzch i dekorację.',
  pytanie: 'Ile porcji?', warianty: ['5–6', '10–12', '15–18', '20–24'], mnoznik: [.5, 1, 1.5, 2], start: 1,
  opcje: [{ id: 'mango', pytanie: 'Jakie mango?', wybory: [['puszka', 'Pulpa z puszki'], ['swieze', 'Świeże']] }],
  skladniki: [
    { grupa: 'Gęste mango', lista: [['mango_sw', 'duże, bardzo dojrzałe mango na pulpę', '{v:1½–2 szt.|3–4 szt.|4½–6 szt.|6–8 szt.}', 'g', { gdy: { mango: 'swieze' } }], ['pulpa', 'pulpa mango', 450], ['skrobia', 'skrobia kukurydziana (ok. {lyzka:1.5} na płasko)', 12], ['limonka', 'sok z limonki lub cytryny', 1, 'lyzka']] },
    { grupa: 'Krem', lista: [['mascarpone', 'mascarpone, zimne', 500], ['smietanka', 'śmietanka 36%, zimna', 330, 'ml'],
      ['cukier', 'cukier puder', 80, 'g', { gdy: { mango: 'puszka' } }], ['cukier', 'cukier puder', 110, 'g', { gdy: { mango: 'swieze' } }],
      ['wanilia', 'ekstrakt waniliowy', 1, 'lyzeczka'], ['sol', 'sól', 'szczypta'], ['geste', 'gęste mango, zimne', 180]] },
    { grupa: 'Warstwy', lista: [['biszkopty', 'podłużne biszkopty, ok. {n:36} sztuk', 300], ['pulpa2', 'pulpa mango', 300], ['sok', 'sok z pomarańczy lub woda', 100, 'ml'], ['limonka2', 'sok z limonki', 1, 'lyzka'],
      ['naczynie', 'naczynie, głębokość min. 6 cm', '{v:ok. 1,5 l|20 × 28 cm (ok. 3 l)|ok. 4,5 l|ok. 6 l}']] },
    { grupa: 'Dekoracja', lista: [['roze', 'mango na róże', '1 szt.'], ['mieta', 'listki mięty', 'kilka']] }
  ],
  etapy: [
    { nazwa: 'Gęste mango', kroki: [
      { tekst: 'Zblenduj mango i przetrzyj przez sitko. Potrzebujesz razem **{g:750}** pulpy.', daj: ['mango_sw'], gdy: { mango: 'swieze' } },
      { tekst: 'Rozmieszaj skrobię **na zimno** z kilkoma łyżkami pulpy, bez grudek. Dodaj resztę pulpy.', daj: ['skrobia', 'pulpa'], ratunek: 1 },
      { tekst: 'Podgrzewaj na średnim ogniu i cały czas mieszaj. Od zagotowania gotuj **1 minutę**.', uwaga: 'gęsta pulpa pryska.', minutnik: [1, 'Mango się gotuje'], ratunek: 1 },
      { tekst: 'Zdejmij z ognia i dodaj sok z limonki. Spróbuj, w razie potrzeby dosłódź.', daj: ['limonka'], ratunek: 2 },
      { tekst: 'Przykryj folią przy samej powierzchni i schłodź w lodówce co najmniej **2 godziny**. Ma mieć gęstość budyniu.', uwaga: 'mango musi być zimne, zanim trafi do kremu.', minutnik: [120, 'Mango w lodówce'] }] },
    { nazwa: 'Krem', kroki: [
      { tekst: 'Ubij śmietankę do **miękkich szczytów**: trzyma kształt, ale czubek się zagina. Nie na sztywno.', daj: ['smietanka'] },
      { tekst: 'W drugiej misce połącz te składniki szpatułką lub mikserem na najniższych obrotach. Tylko do gładkości, **maks. 30 sekund**.', daj: ['mascarpone', 'cukier', 'wanilia', 'sol'], minutnik: [.5, 'Mieszanie mascarpone'], ratunek: 0 },
      { tekst: 'Rozmieszaj odważone mango na gładko i wmieszaj do mascarpone w 2–3 partiach, **ręcznie**.', daj: ['geste'], ratunek: 0 },
      { tekst: 'Wmieszaj szpatułką ubitą śmietankę w 3 partiach. Skończ, gdy znikną smugi.', ratunek: 0 },
      { tekst: 'Przeciągnij łyżką po kremie. **Ślad ma zostać.** Jeśli krem jest za luźny, wstaw go na 30 min do lodówki.', uwaga: 'nie ubijaj dalej.' }] },
    { nazwa: 'Składanie', kroki: [
      { tekst: 'Wymieszaj pulpę z sokami. Ma być rzadka jak sok przecierowy, bo gęstsza nie wsiąknie.', daj: ['pulpa2', 'sok', 'limonka2'] },
      { tekst: 'Maczaj biszkopty **3–4 sekundy z każdej strony** i strząśnij nadmiar. Środek ma zostać twardawy, zmięknie przez noc.', daj: ['biszkopty'] },
      { tekst: 'Ułóż warstwę biszkoptów, na to połowę kremu. Powtórz i wygładź wierzch.', daj: ['naczynie'] },
      { tekst: 'Przykryj i wstaw do lodówki na co najmniej **6 godzin**, najlepiej na całą noc.', minutnik: [360, 'Tiramisu w lodówce'] }] },
    { nazwa: 'Wykończenie', kroki: [
      { tekst: 'Wymieszaj resztę gęstego mango trzepaczką lub zblenduj na gładko. Rozluźnij pulpą, aż będzie się powoli lało.', daj: [['reszta gęstego mango', 'ok. {g:270}'], ['pulpa mango', '{v:½–1½ łyżki|1–3 łyżki|1½–4½ łyżki|2–6 łyżek}']], ratunek: 1 },
      { tekst: 'Rozprowadź mango na schłodzonym tiramisu.' },
      { tekst: 'Tuż przed podaniem dodaj róże i miętę. **Róże:** mango ma być dojrzałe, ale jędrne. Pokrój połówkę na bardzo cienkie plasterki, ułóż w rządek na zakładkę i zwiń.', daj: ['roze', 'mieta'] }] }
  ],
  pomoc: [
    ['Krem robi się grudkowaty', 'Natychmiast przestań mieszać. Wlej 2–3 łyżki zimnej, płynnej śmietanki i delikatnie połącz ręcznie. Pomaga tylko na samym początku warzenia.'],
    ['W mango są grudki', 'Zblenduj je albo przetrzyj przez sitko.'],
    ['Smak jest mdły', 'Brakuje kwasu. Dodaj limonki do mango, nie do gotowego kremu.']],
  wiedz: [
    ['Jaka pulpa', 'Razem potrzeba {g:750}, na podstawową porcję wystarczy 1 puszka 850 g. Szukaj Kesar lub Alphonso w sklepach z kuchnią indyjską. Zimą puszka jest pewniejsza niż świeże mango.'],
    ['Przechowywanie', '2–3 dni w lodówce, pod przykryciem. Świeże mango na wierzchu ładnie wygląda tylko pierwszego dnia.']],
  zmiany: ['**Mango lekko zagęszczone skrobią.** Pulpy bardzo różnią się wodnistością. Skrobia wiąże wodę: krem jest stabilny, a wierzch nie spływa przy krojeniu.',
    '**Mniej cukru.** Oryginał daje ok. 150 g cukru do kremu, a pulpa z puszki zwykle jest już słodzona.', '**Limonka.** Bez kwasu mango z mascarpone jest płaskie i ciężkie.',
    '**Rozcieńczona pulpa do maczania.** Gęsta oblepia biszkopt z wierzchu, a w środku zostaje suchy.', '**Śmietanka do miękkich szczytów i owoc najpierw do mascarpone.** Gotowy krem miesza się tylko raz, więc trudniej go zwarzyć.'],
  zakupy: [
    { dzial: 'Owoce i zioła', nazwa: 'duże, bardzo dojrzałe mango na pulpę', ile: '{v:1½–2|3–4|4½–6|6–8} szt.', gdy: { mango: 'swieze' } },
    { dzial: 'Owoce i zioła', nazwa: 'mango na róże', ile: '1 szt.' }, { dzial: 'Owoce i zioła', nazwa: 'limonka, na sok', ile: '{lyzka:2}' }, { dzial: 'Owoce i zioła', nazwa: 'mięta', ile: 'kilka listków' },
    { dzial: 'Nabiał i jajka', nazwa: 'mascarpone', ile: '{mascarpone}' }, { dzial: 'Nabiał i jajka', nazwa: 'śmietanka 36%', ile: '{smietanka}' },
    { dzial: 'Półki', nazwa: 'pulpa mango, puszka 850 g', razem: 750, paczka: 850, gdy: { mango: 'puszka' } }, { dzial: 'Półki', nazwa: 'podłużne biszkopty, paczka 200 g', razem: 300, paczka: 200 },
    { dzial: 'Półki', nazwa: 'sok z pomarańczy', ile: '{sok}' }, { dzial: 'Półki', nazwa: 'cukier puder', ile: '{cukier}' }, { dzial: 'Półki', nazwa: 'skrobia kukurydziana', ile: '{skrobia}' }, { dzial: 'Półki', nazwa: 'ekstrakt waniliowy', ile: '{wanilia}' }],
  zrodla: ['https://youtube.com/shorts/1LS-uq6sSvw', 'https://simshomekitchen.com/mango-tiramisu/', 'https://flouringkitchen.com/mango-tiramisu/', 'https://www.notquitenigella.com/2026/01/19/mango-tiramisu/', 'https://www.cookwithmanali.com/mango-tiramisu/', 'https://www.nigella.com/ask/curdled-mascarpone-when-making-tiramisini']
};
