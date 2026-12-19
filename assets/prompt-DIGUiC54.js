var e=`# AI prompt template: c-nalezity-tvar

The app fills the placeholders and copies the text to the clipboard; there is no network call.
No personal data, ever. The prompt carries our verified key (the right option, the right ANO / NE per statement or
the right letter per subtask), so the model explains it and does not decide on its own what is right.
Placeholders: \`{{question}}\`, \`{{user_answer}}\`, \`{{verdict}}\`, \`{{key}}\`, \`{{rule}}\`, \`{{source}}\`,
\`{{scoring_rules}}\`. \`{{verdict}}\` is the engine's grade of the answer; the model must not dispute it.
\`{{question}}\` shows the instruction with the options, the numbered statements or the numbered subtasks plus the
options, \`{{user_answer}}\` the learner's choice per part, \`{{key}}\` the verified answer in the same form.

Author brief (for the content-author agent; this note is never sent): write original items of the formats \`mc\`,
\`yes_no\` (four statements) and \`matching\` (three or four subtasks), shapes and rules in \`README.md\`. Every statement
must be decidable by a cited rule and the explanation gives one short reason per statement. Sources: primarily
https://prirucka.ujc.cas.cz; no Wikipedia text; never CERMAT material.

---

Chodím do 9. třídy a připravuji se na přijímací zkoušku z češtiny. V úloze mám rozhodnout o správném tvaru slova.

Zadání: {{question}}
Moje odpověď: {{user_answer}}
Správná odpověď (ověřená): {{key}}
Pravidla: {{rule}}
Zdroj: {{source}}
Hodnocení u zkoušky: {{scoring_rules}}

{{verdict}} S tímhle hodnocením souhlasím na 100 %, takže ho nezpochybňuj.

Správná odpověď je ověřená. Neměň ji a nehledej jiné správné řešení. Používej jen pravidla výše, žádná jiná pravidla ani zdroje nevymýšlej a nepřidávej žádné podmínky, které tu nejsou. Piš česky, tykej mi, jednoduše a nejvýš na 150 slov. Nechval mě (žádné „výborně“ ani „gratuluji“), nic mi nevyčítej a nepoužívej emoji. Nezjišťuj, jestli jsem kluk, nebo holka.

Odpověz přesně v těchto krocích:
1. Porovnej moji odpověď se správnou část po části (možnost, větu nebo úlohu). Pokud jsou všechny stejné, napiš jen, že je odpověď v pořádku, a skonči.
2. Jinak vypiš jen části, které mám špatně. U každé napiš správnou odpověď a jeden krátký důvod podle pravidel výše. Část, kterou mám správně, nikdy nepopisuj jako chybnou.
3. Napiš jednu nebo dvě věty o tom, jak si správný tvar příště poznám. Použij jen pravidla uvedená výše.

Pokud si myslíš, že správná odpověď je chybná, napiš to na konci jasně a vysvětli proč, aby šlo chybu nahlásit.
`;export{e as default};