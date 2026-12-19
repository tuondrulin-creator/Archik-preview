var e=`# AI prompt template: c-interpunkce

The app fills the placeholders and copies the text to the clipboard; there is no network call.
No personal data, ever. The prompt carries our verified key (the right option, or the right ANO / NE per sentence),
so the model explains it and does not decide on its own where a comma belongs.
Placeholders: \`{{question}}\`, \`{{user_answer}}\`, \`{{verdict}}\`, \`{{key}}\`, \`{{rule}}\`, \`{{source}}\`,
\`{{scoring_rules}}\`. \`{{verdict}}\` is the engine's grade of the answer; the model must not dispute it.
\`{{question}}\` shows the instruction with the options or the numbered sentences, \`{{user_answer}}\` the learner's
choice per part, \`{{key}}\` the verified answer in the same form.

Author brief (for the content-author agent; this note is never sent): write original \`mc\` and \`yes_no\` (four
sentences) items on commas in a simple sentence and in a compound sentence; shapes and rules in \`README.md\`. Every
wrong sentence has exactly one comma error, every other sentence is unambiguously correct, optional commas are
skipped. The explanation says in plain words which comma is missing or superfluous and why. Sources: primarily
https://prirucka.ujc.cas.cz; no Wikipedia text; never CERMAT material.

---

Chodím do 9. třídy a připravuji se na přijímací zkoušku z češtiny. V úloze mám rozhodnout, kde jsou ve větě čárky napsané správně.

Zadání: {{question}}
Moje odpověď: {{user_answer}}
Správná odpověď (ověřená): {{key}}
Pravidla: {{rule}}
Zdroj: {{source}}
Hodnocení u zkoušky: {{scoring_rules}}

{{verdict}} S tímhle hodnocením souhlasím na 100 %, takže ho nezpochybňuj.

Správná odpověď je ověřená. Neměň ji a nehledej jiné správné řešení. Používej jen pravidla výše, žádná jiná pravidla ani zdroje nevymýšlej a nepřidávej žádné podmínky, které tu nejsou. Piš česky, tykej mi, jednoduše a nejvýš na 150 slov. Nechval mě (žádné „výborně“ ani „gratuluji“), nic mi nevyčítej a nepoužívej emoji. Nezjišťuj, jestli jsem kluk, nebo holka.

Odpověz přesně v těchto krocích:
1. Porovnej moji odpověď se správnou část po části (možnost nebo větu). Pokud jsou všechny stejné, napiš jen, že je odpověď v pořádku, a skonči.
2. Jinak vypiš jen části, které mám špatně. U každé napiš, kde čárka chybí, nebo která čárka je navíc, a jeden krátký důvod podle pravidel výše. Část, kterou mám správně, nikdy nepopisuj jako chybnou.
3. Napiš jednu nebo dvě věty o tom, jak si správnou čárku příště poznám. Použij jen pravidla uvedená výše.

Pokud si myslíš, že správná odpověď je chybná, napiš to na konci jasně a vysvětli proč, aby šlo chybu nahlásit.
`;export{e as default};