# Format przepisu

Jeden przepis = jeden plik `przepisy/<id>.mjs` z `export default { ... }`. Nazwa pliku to `id`, małe litery ASCII i myślniki. Po zmianie: `node narzedzia/buduj.mjs`, `node narzedzia/sprawdz.mjs` i `node --test`. Podgląd na komputerze: `node narzedzia/serwer.mjs`, w jednym pliku na telefon: `node narzedzia/podglad.mjs`.

| Pole | Znaczenie |
|---|---|
| `nazwa`, `kategoria`, `opis` | tytuł, jedna z kategorii z `przepisy.mjs`, krótki dopisek na liście |
| `fakty`, `wstep` | 2-4 krótkie informacje pod tytułem i jedno, dwa zdania |
| `pytanie`, `warianty`, `start` | „Ile porcji?”, nazwy wielkości i numer domyślnej (od 0) |
| `mnoznik` albo `baza` | mnożniki wielkości **albo** składnik, z którego się je liczy (zwykle `maka`) |
| `opcje` | `[{ id, pytanie, wybory: [[id, etykieta], ...] }]`, np. pulpa z puszki albo świeże mango |
| `skladniki` | `[{ grupa, lista: [[id, nazwa, ile, jednostka, dodatki], ...] }]` |
| `etapy` | `[{ nazwa, kroki: [...] }]` |
| `pomoc`, `wiedz`, `zmiany` | `[pytanie, odpowiedź]` na ratunek, `[tytuł, tekst]` na resztę, lista zmian względem oryginału |
| `ostrzezenie` | bezpieczeństwo, zawsze widoczne w przepisie |
| `marta` | **obowiązkowe.** `true`: przepis pasuje Marcie od razu (bez mięsa, smalcu i żelatyny; ryby, owoce morza i sery mogą być) i ma okienko „Marta approve”. `'wersja'`: przepis ma przełącznik „Zwykła / Dla Marty”, a składniki i kroki tylko dla jednej z nich mają `gdy: { dla: 'zwykla' }` albo `gdy: { dla: 'marta' }` |
| `rysunek` | nazwa z `strona/rysunki.js`, bez niej rysunek kategorii |
| `ugotowane` | `true`, gdy ktoś już wypróbował przepis. Bez tego przepis ze źródłami ma dopisek, że nikt go jeszcze nie sprawdził |
| `zrodla`, `plik` | przeczytane strony i plik `.md`, z którego przepis powstał |

**Ile:** liczba jest mnożona przez wielkość. Tablica to dokładne ilości dla kolejnych wielkości, bez przeliczania (`null` = tego składnika tu nie ma). Tekst zostaje tekstem.

**Jednostki:** `g` (domyślna), `ml`, `l`, `lyzka`, `lyzeczka`, `szklanka`, `szt`.

**Dodatki składnika:** `gdy: { opcja: wybór }`, `proc` (% mąki), `mieszanka: [[mąka, %], ...]`, `sklep` (dział na liście zakupów albo `false`), `kup` i `kupIle` (nazwa i ilość na liście zakupów, gdy mają być inne).

**Krok:** `tekst`, `daj` (id składników albo `[nazwa, ilość]`), `uwaga`, `minutnik: [minuty, nazwa]` (minuty mogą być tablicą dla wielkości), `ratunek` (numer z `pomoc`), `gdy`.

**W tekstach:** `**ważne**`, `{woda}` cała ilość składnika, `{woda-400}` reszta po odjęciu 400 g z pierwszej wielkości, `{g:400}` ilość przeliczana, `{n:36}` liczba sztuk, `{v:a|b|c}` inny tekst dla każdej wielkości.
