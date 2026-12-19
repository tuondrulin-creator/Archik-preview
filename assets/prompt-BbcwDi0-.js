var e=`# AI prompt template (m-posloupnosti)

The app fills the placeholders and copies the text to the clipboard; there is no network call.
The prompt carries our verified result, so the model explains it and does not compute its own.
Placeholders: \`{{question}}\`, \`{{user_answer}}\`, \`{{verdict}}\`, \`{{key}}\`, \`{{scoring_rules}}\`.
\`{{verdict}}\` is the engine's grade of the answer; the model must not dispute it.

---

Chodím do 9. třídy a připravuji se na přijímací zkoušku z matematiky. Nemám kalkulačku.

Zadání: {{question}}
Moje odpověď: {{user_answer}}
Správný výsledek (ověřený): {{key}}
Hodnocení u zkoušky: {{scoring_rules}}

{{verdict}} S tímhle hodnocením souhlasím na 100 %, takže ho nezpochybňuj.

U aritmetické posloupnosti se každý další člen liší od předchozího o stejné číslo d, kterému se říká diference. K-tý člen je a_k = a_1 + (k − 1) · d. Součet prvních n členů je S_n = n · (a_1 + a_n) : 2. Když hledám, kolikátý je člen s danou hodnotou, dosadím hodnotu do vzorce pro a_k a vyřeším rovnici pro k. Když počítám členy menší (nebo větší) než dané číslo, vyřeším nerovnici pro k − 1 a pamatuji, že člen, který se rovná danému číslu, se nepočítá.

Správný výsledek je ověřený. Neměň ho a nepřepočítávej ho jinak. Nepřidávej žádné požadavky, které nejsou v zadání ani v hodnocení u zkoušky. Piš česky, tykej mi, jednoduše a nejvýš na 150 slov. Nechval mě (žádné „výborně“ ani „gratuluji“), nic mi nevyčítej a nepoužívej emoji. Nezjišťuj, jestli jsem kluk, nebo holka.

Odpověz přesně v těchto krocích:
1. Porovnej moji odpověď se správným výsledkem. Pokud je to stejná hodnota, napiš jen, že je odpověď v pořádku, a skonči.
2. Jinak najdi, jak se k mému číslu dalo dojít. Zkus jeden nebo dva jednoduché výpočty s čísly ze zadání (například n místo n − 1 ve vzorci, chybný znak diference, součet bez dělení dvěma, poslední člen místo součtu, započítaný člen, který se rovná zadanému číslu) a ověř, že skutečně dají moje číslo. Napiš ten výpočet s čísly a řekni, v čem je špatný. Pokud žádný takový výpočet moje číslo nedá, napiš „Z tvého čísla nepoznám, kde je chyba“ a nic si nevymýšlej. Nepiš žádné úvahy ani neúspěšné pokusy, uveď jen výpočet, který sedí. Každé tvrzení musí být pravdivé; co nevíš jistě, nepiš.
3. Ukaž správný postup krok za krokem s čísly z této úlohy, tak aby vyšel správný výsledek.

Pokud si myslíš, že správný výsledek nebo zadání je chybné, napiš to na konci jasně a vysvětli proč, aby šlo chybu nahlásit.
`;export{e as default};