const Z = { gdy: { dla: 'zwykla' } }, M = { gdy: { dla: 'marta' } }, WARZYWA = 'Owoce i zioła', NABIAL = 'Nabiał i jajka', MIESO = 'Mięso i ryby';
export default {
  nazwa: 'Bolognese', kategoria: 'Obiady', opis: 'gęste ragù z szerokim makaronem', plik: 'obiady/bolognese.md', marta: 'wersja',
  rysunek: 'makaron',
  fakty: ['zwykła: 1 h pracy i 3–4 h w piekarniku', 'dla Marty: ok. 1 h 15 min', 'dobrze się mrozi'],
  wstep: 'To sos na winie i bulionie, a nie pomidorowy. Smak robi mocne rumienienie i spokojne duszenie.',
  pytanie: 'Ile porcji?', warianty: ['4', '8', '12'], mnoznik: [1, 2, 3], start: 0,
  opcje: [{ id: 'makaron', pytanie: 'Jaki makaron?', wybory: [['kupny', 'Kupny'], ['domowy', 'Domowy']] }],
  skladniki: [
    { grupa: 'Mięso', lista: [['wolowe', 'mielona wołowina, najlepiej łopatka lub karkówka', 250, 'g', { ...Z, sklep: MIESO }], ['wieprzowe', 'mielona wieprzowina, łopatka', 125, 'g', { ...Z, sklep: MIESO }],
      ['pancetta', 'pancetta albo surowy boczek, niewędzone', 60, 'g', { ...Z, sklep: MIESO }]] },
    { grupa: 'Tofu zamiast mielonego', lista: [['tofu', 'tofu naturalne, twarde', 360, 'g', { ...M, sklep: NABIAL }], ['sojowy', 'sos sojowy', 2, 'lyzka', M], ['platki', 'płatki drożdżowe', 2, 'lyzka', M],
      ['czosnek', 'czosnek granulowany', 1, 'lyzeczka', M], ['cebulag', 'cebula granulowana', .5, 'lyzeczka', M], ['papryka', 'papryka wędzona, słodka', 1, 'lyzeczka', M]] },
    { grupa: 'Sos', lista: [['cebula', 'cebula', 80, 'g', { sklep: WARZYWA, kupIle: '{v:1 mała|2 małe|3 małe}' }], ['marchew', 'marchew', 50, 'g', { sklep: WARZYWA, kupIle: '{v:1 szt.|2 szt.|3 szt.}' }], ['seler', 'seler naciowy', 50, 'g', { sklep: WARZYWA, kupIle: '{v:1 łodyga|2 łodygi|3 łodygi}' }],
      ['oliwa', 'oliwa', 2, 'lyzka', Z], ['oliwa', 'oliwa', 3, 'lyzka', M], ['koncentrat', 'koncentrat pomidorowy 30%', 40], ['wino', 'białe wino wytrawne', 100, 'ml'],
      ['bulion', 'bulion drobiowy, mało słony', 350, 'ml', Z], ['bulion', 'bulion warzywny, mało słony', 350, 'ml', M], ['mleko', 'mleko 3,2%', 100, 'ml', { sklep: NABIAL }],
      ['lisc', 'liść laurowy', 1, 'szt'], ['skorka', 'skórka od parmezanu, jeśli masz', '{v:1 kawałek|2 kawałki|3 kawałki}', 'g', { sklep: false }], ['galka', 'gałka muszkatołowa', '{v:szczypta|2 szczypty|3 szczypty}'],
      ['sol', 'sól', .5, 'lyzeczka', Z], ['sol', 'sól', 'do smaku', 'g', { ...M, kupIle: '' }], ['smietanka', 'śmietanka 36%', 40, 'ml', { sklep: NABIAL }], ['pieprz', 'pieprz', 'do smaku', 'g', { kupIle: '' }]] },
    { grupa: 'Makaron', lista: [['makaron', 'suche pappardelle lub tagliatelle', 360, 'g', { gdy: { makaron: 'kupny' } }], ['maka', 'mąka pszenna typ 00 lub 500', 400, 'g', { gdy: { makaron: 'domowy' } }],
      ['jajka', 'jajka L', 4, 'szt', { gdy: { makaron: 'domowy' }, sklep: NABIAL }], ['parmezan', 'parmezan, świeżo starty', 60, 'g', { sklep: NABIAL }]] },
    { grupa: 'Sprzęt', lista: [['garnek', 'ciężki garnek z pokrywką, cały do piekarnika', '{v:ok. 3 l|ok. 5 l|ok. 7 l}', 'g', { ...Z, sklep: false }], ['garnek', 'garnek z grubym dnem', '{v:ok. 3 l|ok. 4 l|ok. 6 l}', 'g', { ...M, sklep: false }], ['patelnia', 'duża patelnia, najlepiej nieprzywierająca', '1 szt.', 'g', { ...M, sklep: false }]] }
  ],
  etapy: [
    { nazwa: 'Ciasto na makaron', kroki: [
      { tekst: 'Zrób z mąki kopczyk z dołkiem, wbij jajka i dodaj szczyptę soli. Roztrzep jajka widelcem, powoli zagarniając mąkę.', daj: ['maka', 'jajka'], ratunek: 6, gdy: { makaron: 'domowy' } },
      { tekst: 'Wyrabiaj **8–10 minut**, aż ciasto będzie gładkie i sprężyste. Ma być twardawe i nie może się kleić.', minutnik: [8, 'Wyrabianie ciasta'], ratunek: 6, gdy: { makaron: 'domowy' } },
      { tekst: 'Zawiń szczelnie w folię i włóż do lodówki na co najmniej **30 minut**. Może tam czekać, aż sos będzie prawie gotowy.', minutnik: [30, 'Ciasto odpoczywa'], gdy: { makaron: 'domowy' } }] },
    { nazwa: 'Krojenie', kroki: [
      { tekst: 'Posiekaj cebulę, marchew i seler bardzo drobno, na kawałki ok. **3 mm**.', daj: ['cebula', 'marchew', 'seler'] },
      { tekst: 'Pokrój pancettę w drobną kostkę.', daj: ['pancetta'], gdy: { dla: 'zwykla' } }] },
    { nazwa: 'Rumienienie', kroki: [
      { tekst: 'Wrzuć pancettę do zimnego garnka i wytapiaj na średnim ogniu **6–8 minut**, aż będzie chrupiąca. Wyjmij ją na talerz łyżką cedzakową, **tłuszcz zostaw**.', daj: ['garnek'], minutnik: [6, 'Pancetta się wytapia'], gdy: { dla: 'zwykla' } },
      { tekst: 'Zwiększ ogień i dodaj {v:1 łyżkę|2 łyżki|3 łyżki} oliwy. Smaż mięso {v:w 2 partiach|w 4 partiach|w 6 partiach}, po ok. **5 minut** każda. Rozłóż je cienko i nie ruszaj, aż spód zbrązowieje, dopiero wtedy rozbij.', uwaga: 'gdy dno zaczyna czernieć, zmniejsz ogień i wlej łyżkę wody.', daj: ['wolowe', 'wieprzowe'], minutnik: [5, 'Partia mięsa'], ratunek: 0, gdy: { dla: 'zwykla' } },
      { tekst: 'Posól usmażone mięso i odłóż je do pancetty. Tłuszcz zostaw w garnku. Gdy jest go dużo, zostaw ok. {lyzka:2}.', daj: ['sol'], gdy: { dla: 'zwykla' } }] },
    { nazwa: 'Baza sosu', kroki: [
      { tekst: 'Nagrzej piekarnik do **150°C**, góra–dół.', gdy: { dla: 'zwykla' } },
      { tekst: 'W tym samym garnku na średnim ogniu smaż warzywa z {v:1 łyżką|2 łyżkami|3 łyżkami} oliwy **8–10 minut**, aż zmiękną. Nie muszą się zrumienić.', daj: ['cebula', 'marchew', 'seler'], minutnik: [8, 'Warzywa miękną'], gdy: { dla: 'zwykla' } },
      { tekst: 'W garnku na średnim ogniu smaż warzywa z {v:1 łyżką|2 łyżkami|3 łyżkami} oliwy **8–10 minut**, aż zmiękną. Nie muszą się zrumienić.', daj: ['garnek', 'cebula', 'marchew', 'seler'], minutnik: [8, 'Warzywa miękną'], gdy: { dla: 'marta' } },
      { tekst: 'Dodaj koncentrat i smaż **2 minuty**, cały czas mieszając, aż ściemnieje.', daj: ['koncentrat'], minutnik: [2, 'Koncentrat się smaży'] },
      { tekst: 'Wlej wino i zeskrob drewnianą łyżką wszystko, co przywarło do dna. Gotuj ok. **5 minut**, aż wino prawie całe odparuje.', daj: ['wino'], minutnik: [5, 'Wino odparowuje'] }] },
    { nazwa: 'Duszenie', kroki: [
      { tekst: 'Włóż z powrotem mięso i pancettę razem z sokami. Wlej bulion i mleko, dodaj przyprawy i skórkę od parmezanu. Płyn ma ledwo przykrywać mięso. Zagotuj.', daj: ['bulion', 'mleko', 'lisc', 'galka', 'skorka'], ratunek: 3, gdy: { dla: 'zwykla' } },
      { tekst: 'Wstaw do piekarnika z **lekko uchyloną pokrywką**. Po **1 godzinie** zamieszaj i sprawdź, ile zostało płynu.', uwaga: 'gdy mięso wystaje, dolej trochę gorącego bulionu lub wody.', minutnik: [60, 'Zamieszaj sos'], ratunek: 2, gdy: { dla: 'zwykla' } },
      { tekst: 'Duś jeszcze **2–3 godziny**, razem 3–4 godziny. Co godzinę zamieszaj i sprawdź płyn. Gotowe, gdy mięso jest całkiem miękkie, a sos gęsty i błyszczący.', minutnik: [60, 'Zamieszaj sos'], ratunek: 1, gdy: { dla: 'zwykla' } },
      { tekst: 'Wlej bulion i mleko, dodaj przyprawy i skórkę od parmezanu. Zagotuj.', daj: ['bulion', 'mleko', 'lisc', 'galka', 'skorka'], ratunek: 3, gdy: { dla: 'marta' } },
      { tekst: 'Gotuj na małym ogniu **bez pokrywki ok. 30 minut**, od czasu do czasu mieszając, aż sos zgęstnieje. W tym czasie zrób tofu.', uwaga: 'gdy sos zgęstnieje wcześniej, zdejmij go z ognia.', minutnik: [30, 'Sos gęstnieje'], ratunek: 1, gdy: { dla: 'marta' } }] },
    { nazwa: 'Krojenie makaronu', kroki: [
      { tekst: 'Gdy sos się dusi, podziel ciasto na {n:4} części. Każdą rozwałkuj na posypanym mąką blacie na grubość ok. **1 mm**, maszynką albo wałkiem. Resztę trzymaj w folii.', ratunek: 6, gdy: { makaron: 'domowy' } },
      { tekst: 'Posyp płaty mąką, złóż luźno i potnij na wstążki szerokie na **1,5–2 cm**. Rozwiń je, obtocz w mące i przykryj ściereczką.', gdy: { makaron: 'domowy' } }] },
    { nazwa: 'Tofu', kroki: [
      { tekst: 'Osusz tofu ręcznikiem papierowym i rozgnieć widelcem na drobne, nierówne grudki, ok. **5 mm**.', daj: ['tofu'], gdy: { dla: 'marta' } },
      { tekst: 'Dodaj sos sojowy, płatki drożdżowe i przyprawy. Wymieszaj, aż tofu równo się zabarwi.', daj: ['sojowy', 'platki', 'czosnek', 'cebulag', 'papryka'], gdy: { dla: 'marta' } },
      { tekst: 'Rozgrzej na patelni 2 łyżki oliwy{v:| na każdą partię| na każdą partię}. Smaż tofu {v:cienką warstwą|w 2 partiach, każdą|w 3 partiach, każdą} na średnim ogniu **10–15 minut**, mieszając co 2–3 minuty, aż będzie **karmelowe** i suche z wierzchu.', uwaga: 'czosnek i papryka łatwo się palą. Gdy ciemnieją za szybko, zmniejsz ogień.', daj: ['patelnia'], minutnik: [10, 'Tofu się rumieni'], ratunek: 0, gdy: { dla: 'marta' } },
      { tekst: 'Wrzuć tofu do sosu i gotuj razem **5 minut**, żeby przeszło smakiem.', uwaga: 'gdy robi się za gęsto, dolej trochę gorącej wody.', minutnik: [5, 'Tofu w sosie'], ratunek: 2, gdy: { dla: 'marta' } }] },
    { nazwa: 'Wykończenie', kroki: [
      { tekst: 'Wyjmij garnek z piekarnika. Zbierz łyżką nadmiar tłuszczu, wyjmij liść i skórkę.', uwaga: 'uchwyty i pokrywka parzą jeszcze długo.', ratunek: 5, gdy: { dla: 'zwykla' } },
      { tekst: 'Zdejmij garnek z ognia, wyjmij liść i skórkę.', gdy: { dla: 'marta' } },
      { tekst: 'Wmieszaj śmietankę. **Dopiero teraz** spróbuj i dopraw solą i pieprzem.', daj: ['smietanka', 'pieprz'] },
      { tekst: 'Ugotuj makaron w osolonej wodzie, **2 minuty krócej** niż na opakowaniu. Zanim odcedzisz, odlej **szklankę wody**.', daj: ['makaron'], gdy: { makaron: 'kupny' } },
      { tekst: 'Strząśnij z makaronu mąkę i gotuj go w osolonej wodzie **1–2 minuty**. Zanim odcedzisz, odlej **szklankę wody**.', minutnik: [1, 'Makaron się gotuje'], gdy: { makaron: 'domowy' } },
      { tekst: 'Wrzuć makaron do sosu i wlej ok. {ml:60} wody z makaronu. Mieszaj na małym ogniu **1–2 minuty**, aż sos oblepi makaron. Gdy jest za gęsto, dolej wody.', minutnik: [1, 'Makaron w sosie'], ratunek: 1 },
      { tekst: 'Zdejmij z ognia i wmieszaj połowę parmezanu. Resztą posyp talerze. Podawaj od razu.', daj: ['parmezan'] }] }
  ],
  pomoc: [
    ['Nic się nie rumieni, tylko puszcza wodę', 'W garnku jest za dużo naraz. Zwiększ ogień i poczekaj, aż woda odparuje, a resztę smaż w mniejszych partiach.'],
    ['Sos jest za rzadki', 'Gotuj go na kuchence bez pokrywki i mieszaj, aż zgęstnieje. Mąki nie dodawaj.'],
    ['Sos wysycha albo przywiera', 'Dolewaj gorący bulion lub wodę, po ok. 100 ml. Nie zdrapuj spalonego dna: przełóż sos do innego garnka.'],
    ['Mleko się ścięło', 'Tak bywa i nie szkodzi. Mieszaj, drobinki znikną w czasie duszenia.'],
    ['Tofu jest blade i miękkie', 'Smaż je dłużej i nie mieszaj za często. Mokre tofu najpierw oddaje wodę, a dopiero potem się rumieni. Następnym razem mocniej je odciśnij.'],
    ['Sos jest tłusty', 'Zbierz tłuszcz łyżką z wierzchu. Najłatwiej po nocy w lodówce, gdy zastygnie.'],
    ['Ciasto kruszy się albo klei', 'Kruche: dodawaj wodę po łyżeczce. Klejące: podsypuj mąką. Jajka różnią się wielkością, więc to normalne.']],
  wiedz: [
    ['Przechowywanie', 'Sam sos, bez makaronu: do 3 dni w lodówce, do 3 miesięcy w zamrażarce. Rozmrażaj przez noc w lodówce i podgrzej z odrobiną wody. Odłóż go, zanim wrzucisz makaron.'],
    ['Robisz obie wersje naraz', 'Potrzebne są dwa garnki. Gdy zwykła jest już w piekarniku, zacznij wersję dla Marty na ok. 1 h 15 min przed podaniem. Makaron i wykończenie wypadną razem.'],
    ['Bez piekarnika', 'Zwykłą wersję możesz dusić na kuchence: najmniejszy ogień, uchylona pokrywka, 2–3 godziny. Mieszaj częściej, bo łatwiej przywiera.'],
    ['Bez wina', 'Zastąp je bulionem i dodaj {v:1 łyżkę|2 łyżki|3 łyżki} octu winnego.'],
    ['Słony bulion', 'Kupny bulion gęstnieje razem z sosem i robi się coraz bardziej słony. Weź taki z małą ilością soli albo rozcieńcz go wodą pół na pół.']],
  zmiany: ['**Porcje.** Oryginał podaje 4 porcje, a ma ok. 1,4 kg mięsa i ponad 200 g pancetty. To sos dla kilkunastu osób. Tu jest ok. 110 g mięsa na porcję, podobnie jak w innych przepisach.',
    '**Pancetta idzie pierwsza, do tego samego garnka.** W filmie smaży się osobno i na końcu, a dno głównego garnka zaczyna się w tym czasie palić.',
    '**Mięso w partiach.** Półtora kilo naraz przez 3–5 minut raczej się ugotuje, niż zrumieni.',
    '**Bez jagnięciny.** W oryginale jest do wyboru, a zmielona jest u nas trudna do kupienia. Zastąpiła ją wołowina.',
    '**Więcej koncentratu, wina i płynu na porcję.** W oryginale koncentratu jest bardzo mało na tyle mięsa, a mały garnek szybciej wysycha.',
    '**Gotowy bulion.** Autor gotuje własny ze skrzydełek przez 4–24 godziny. Jeśli masz domowy, użyj go.',
    '**Więcej mąki w makaronie.** W przepisie autora 2 szklanki mąki przypadają na 4 jajka, z czego wychodzi klejące ciasto. Sprawdzona proporcja to 100 g mąki na jajko.'],
  zrodla: ['https://youtu.be/vTEi5FFxMuE', 'https://www.babi.sh/recipes/bolognese', 'https://www.accademiaitalianadellacucina.it/sites/default/files/Rag%C3%B9%20alla%20bolognese%20-%20updated%20recipe_20%20April%202023.pdf', 'https://smittenkitchen.com/2020/05/simple-essential-bolognese/', 'https://www.onceuponachef.com/recipes/pasta-bolognese.html', 'https://simpleveganblog.com/tofu-ground-beef/', 'https://theeburgerdude.com/tofu-ground-beef/', 'https://pastagrammar.com/blogs/recipes/the-complete-guide-to-making-fresh-egg-pasta-homemade-tagliatelle-fettuccine-pappardelle-recipe']
};
