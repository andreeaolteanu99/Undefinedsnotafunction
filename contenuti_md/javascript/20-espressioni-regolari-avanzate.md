# Espressioni regolari: concetti avanzati

Questo modulo prosegue lo studio delle espressioni regolari: classi di caratteri, asserzioni *lookahead* e *lookbehind*, quantificatori, gruppi di cattura e riferimenti a ritroso.

## Classi di caratteri

Le **classi di caratteri** (*character classes*) sono una sintassi speciale per cercare insiemi o sottoinsiemi di caratteri.

### La classe jolly (wildcard)

Il **jolly** è rappresentato da un punto (`.`) e corrisponde a **un qualsiasi carattere singolo, tranne le interruzioni di riga**. Per fargli trovare anche le interruzioni di riga serve il flag `s`.

Una espressione che cerca la lettera `a` seguita da un solo carattere qualsiasi:

```js
const regex = /a./;
```

È utile per cercare pattern specifici in una stringa quando non si sa che cosa possa esserci in mezzo. Ma si possono anche usare le classi di caratteri per restringere le corrispondenze.

### La classe delle cifre: `\d`

Per cercare un carattere numerico si potrebbero elencare tutte le cifre separate dall'operatore *or* (`|`):

```js
const regex = /0|1|2|3|4|5|6|7|8|9/;
```

Esiste una classe di caratteri che dà una sintassi abbreviata per lo stesso schema: una barra rovesciata (`\`) seguita da `d`:

```js
const regex = /\d/;
```

Questa espressione corrisponde esattamente allo stesso pattern della precedente: **una singola cifra** in un punto qualsiasi della stringa.

### La classe dei caratteri di parola: `\w`

Se serve cercare anche qualsiasi lettera da `a` a `z`, si potrebbero elencare tutti i caratteri separati da `|`, oppure usare un'altra classe. La classe **`\w`** (barra rovesciata e `w`) rappresenta un qualsiasi **carattere di parola** (*word character*):

```js
const regex = /\w/;
```

Un carattere di parola è una qualsiasi lettera da `a` a `z` o da `A` a `Z`, oppure una cifra da `0` a `9`, oppure il carattere **underscore** (`_`).

L'inclusione dell'underscore può sembrare strana, ma conviene pensare alle convenzioni dei nomi di variabile: i nomi di variabile possono contenere underscore, e `\w` è pensata per corrispondervi.

### La classe degli spazi: `\s`

La classe degli **spazi bianchi** `\s` (barra rovesciata e `s`) corrisponde a qualsiasi spazio bianco: nuove righe, spazi, tabulazioni e speciali caratteri di spazio unicode.

### Negare le classi di caratteri

Queste classi speciali si possono **negare**: invece della lettera minuscola dopo la barra rovesciata si usa il suo equivalente **maiuscolo**:

```js
const regex = /\D/;
```

Questa espressione, per esempio, **non** corrisponde a un carattere numerico: corrisponde a qualsiasi carattere singolo che non sia una cifra.

- `\W` corrisponde a qualsiasi carattere che non sia `a`-`z`, `A`-`Z`, `0`-`9` o underscore;
- `\S` corrisponde a qualsiasi carattere che non sia uno spazio bianco.

| Classe | Corrisponde a | Negazione | Corrisponde a |
|---|---|---|---|
| `.` | qualsiasi carattere tranne le interruzioni di riga | — | — |
| `\d` | una cifra | `\D` | un carattere che non è una cifra |
| `\w` | lettera, cifra o underscore | `\W` | un carattere che non è di parola |
| `\s` | spazio bianco (spazi, tab, a capo, ecc.) | `\S` | un carattere che non è uno spazio bianco |

### Classi di caratteri personalizzate

Per cercare sottoinsiemi più specifici di caratteri si usano le **parentesi quadre**. Per esempio, un professore che corregge dei compiti deve verificare che i voti siano validi: un voto valido può essere A, B, C, D o F.

```js
const regex = /[abcdf]/;
```

Questa espressione corrisponde a un singolo carattere presente nell'elenco `a`, `b`, `c`, `d`, `f`. Per controllare solo i voti sufficienti (A, B, C, D) basta togliere `f` dall'elenco:

```js
const regex = /[abcd]/;
```

Qui la classe contiene solo caratteri consecutivi: `a`, `b`, `c` e `d` sono uno accanto all'altro nell'alfabeto. Lo stesso vale per i numeri, per esempio 4, 5 e 6.

### Intervalli di caratteri (range)

Quando i caratteri sono consecutivi si può creare un **intervallo** con il **trattino** (`-`), ottenendo una sintassi più breve per lo stesso pattern:

```js
const regex = /[a-d]/;
```

Ricorda che le espressioni regolari sono sensibili alle maiuscole: questa classe corrisponde solo alle varianti minuscole di `a`, `b`, `c` e `d`. Si potrebbe usare il flag `i`, ma si possono anche includere direttamente le maiuscole nella classe:

```js
const regex = /[a-zA-Z]/;
```

Si possono mescolare lettere e numeri. Per esempio, per avere il comportamento di `\w` senza l'underscore:

```js
const regex = /[a-zA-Z0-9]/;
```

### Cercare un trattino letterale

Per far sì che la classe corrisponda a un **trattino letterale**, bisogna mettere il trattino **all'inizio o alla fine** della classe:

```js
const regex = /[-a-zA-Z0-9]/;
```

### Combinare le classi di caratteri

Si possono inserire le classi speciali dentro una classe personalizzata. Per esempio, per includere il trattino nell'insieme corrisposto da `\w`:

```js
const regex = /[-\w]/;
```

Le classi di caratteri sono uno strumento potente che dà grande controllo sul pattern matching.

## Asserzioni lookahead e lookbehind

Le asserzioni **lookahead** e **lookbehind** permettono di cercare pattern specifici in base alla **presenza o assenza di altri pattern attorno**. Esistono quattro varianti.

### Lookahead positivo: `(?=...)`

Corrisponde a un pattern **solo se è seguito da** un altro pattern. Per costruirlo si scrive il pattern da cercare, poi si racchiude tra parentesi il pattern-condizione, facendolo iniziare con `?=` subito dopo la parentesi aperta.

Questo pattern corrisponde alla parola `free` solo se è seguita da `code`:

```js
const regex = /free(?=code)/i;
```

Verifica del comportamento:

```js
const regex = /free(?=code)/i;
console.log(regex.test("freeCodeCamp")); // true
console.log(regex.test("free code camp")); // false
console.log(
  regex.test("I need someone for free to write code for me")
); // false
```

Solo la stringa in cui `free` è immediatamente seguito da `code` supera il test.

### Lookahead negativo: `(?!...)`

Per cercare `free` quando **non** è seguito da `code`, si inverte il comportamento sostituendo `?=` con `?!`:

```js
const regex = /free(?!code)/i;
```

```js
const regex = /free(?!code)/i;
console.log(regex.test("freeCodeCamp")); // false
console.log(regex.test("free code camp")); // true
console.log(
  regex.test("I need someone for free to write code for me")
); // true
```

I risultati sono invertiti: l'unica stringa che fallisce è la prima, in cui `free` è immediatamente seguito da `code`.

### Lookbehind positivo: `(?<=...)`

Le asserzioni **lookbehind** funzionano come i lookahead, ma la condizione riguarda il pattern che **precede** invece di quello che segue. Il lookbehind positivo si indica con `?<=` al posto di `?=`. Qui l'espressione corrisponde a `code` quando è preceduto da `free`:

```js
const regex = /(?<=free)code/i;
```

```js
const regex = /(?<=free)code/i;
console.log(regex.test("freeCodeCamp")); // true
console.log(regex.test("free code camp")); // false
console.log(
  regex.test("I need someone for free to write code for me")
); // false
```

Come per il lookahead positivo, la prima stringa corrisponde perché `code` è immediatamente preceduto da `free`.

### Lookbehind negativo: `(?<!...)`

Per cercare `code` quando **non** è preceduto da `free` si usa il lookbehind negativo, sostituendo `?<=` con `?<!`:

```js
const regex = /(?<!free)code/i;
```

Corrisponde a ogni occorrenza di `code` che **non** è immediatamente preceduta da `free`:

```js
const regex = /(?<!free)code/i;
console.log(regex.test("freeCodeCamp")); // false
console.log(regex.test("free code camp")); // true
console.log(
  regex.test("I need someone for free to write code for me")
); // true
```

### Le asserzioni non fanno parte della corrispondenza

`RegExp.prototype.test` conferma soltanto se una stringa corrisponde all'espressione. Usando invece il lookbehind negativo con `String.prototype.match` si vede come le asserzioni influenzano il risultato:

```js
const regex = /(?<!free)code/i;
console.log("freeCodeCamp".match(regex)); // null
console.log("free code camp".match(regex)); // ['code', index: 5, input: 'free code camp', groups: undefined]
console.log(
  "I need someone for free to write code for me".match(regex)
); // ['code', index: 33, input: 'I need someone for free to write code for me', groups: undefined]
```

Anche se l'espressione usa un lookbehind per controllare la presenza di `free`, **non corrisponde a `free`**: l'unico testo incluso nella corrispondenza è `code`. Lookahead e lookbehind sono quindi molto utili per cercare testo in modo condizionale **senza influire sul valore restituito dalla corrispondenza**.

| Asserzione | Sintassi | Significato |
|---|---|---|
| Lookahead positivo | `X(?=Y)` | `X` seguito da `Y` |
| Lookahead negativo | `X(?!Y)` | `X` non seguito da `Y` |
| Lookbehind positivo | `(?<=Y)X` | `X` preceduto da `Y` |
| Lookbehind negativo | `(?<!Y)X` | `X` non preceduto da `Y` |

## Quantificatori

I **quantificatori** indicano *quante volte* un carattere o una classe può ripetersi.

Supponiamo di voler cercare un codice identificativo di quattro cifre. Si può usare la classe `\d` quattro volte e, per evitare caratteri in più, aggiungere le ancore di inizio e fine:

```js
const regex = /^\d\d\d\d$/;
```

Funziona, ma invece di ripetere la stessa classe più volte le si può assegnare un quantificatore.

### Quantificatori esatti

I quantificatori si definiscono con **parentesi graffe** che contengono uno o due numeri:

```js
const regex = /^\d{4}$/;
```

Qui il quantificatore contiene solo il numero `4`: significa "corrisponde al carattere precedente **esattamente quattro volte**".

```js
const regex = /^\d{4}$/;
console.log(regex.test("123"));     // false
console.log(regex.test("1234"));    // true
console.log(regex.test("12345"));   // false
console.log(regex.test("123456"));  // false
console.log(regex.test("1234567")); // false
```

Il pattern corrisponde solo alla stringa con esattamente quattro cifre, perché le ancore e il quantificatore consentono solo quattro cifre.

### Quantificatori minimo e massimo

Se il codice deve avere **almeno** quattro cifre, si aggiunge una virgola dopo il numero:

```js
const regex = /^\d{4,}$/;
```

```js
const regex = /^\d{4,}$/;
console.log(regex.test("123"));     // false
console.log(regex.test("1234"));    // true
console.log(regex.test("12345"));   // true
console.log(regex.test("123456"));  // true
console.log(regex.test("1234567"));  // true
```

Un identificativo di sette cifre è piuttosto lungo: supponiamo che debba avere **al massimo 6 cifre e almeno 4**. Basta aggiungere un secondo numero dopo la virgola:

```js
const regex = /^\d{4,6}$/;
```

```js
const regex = /^\d{4,6}$/;
console.log(regex.test("123"));     // false
console.log(regex.test("1234"));    // true
console.log(regex.test("12345"));   // true
console.log(regex.test("123456"));  // true
console.log(regex.test("1234567")); // false
```

Con questa sintassi **non si può impostare solo un massimo**: bisogna sempre indicare un minimo. Impostando il minimo a `1` si ottiene però di fatto lo stesso risultato.

### Quantificatori abbreviati

#### Il punto interrogativo `?`

I requisiti cambiano: gli identificativi possono ora **iniziare facoltativamente con una lettera**. Con la classe già nota:

```js
const regex = /^[a-zA-Z]\d{4,6}$/;
```

Ma così la lettera è obbligatoria. Per renderla facoltativa si può usare un quantificatore con minimo `0` e massimo `1`:

```js
const regex = /^[a-zA-Z]{0,1}\d{4,6}$/;
```

Esiste però una scorciatoia per "un solo carattere facoltativo": il punto interrogativo `?`:

```js
const regex = /^[a-zA-Z]?\d{4,6}$/;
```

```js
const regex = /^[a-zA-Z]?\d{4,6}$/;
console.log(regex.test("123"));      // false
console.log(regex.test("a1234"));    // true
console.log(regex.test("12345"));    // true
console.log(regex.test("az12345"));  // false
console.log(regex.test("X123456"));  // true
console.log(regex.test("1234567"));  // false
```

Il pattern consente ora una singola lettera facoltativa seguita da quattro-sei cifre.

#### L'asterisco `*`

Ci si accorge di aver letto male i requisiti: bisogna consentire **un numero qualsiasi di lettere** prima delle cifre. Si può usare un quantificatore con minimo `0` e nessun massimo:

```js
const regex = /^[a-zA-Z]{0,}\d{4,6}$/;
```

Ma il pattern si allunga di nuovo. C'è un'altra scorciatoia per "corrisponde al carattere precedente **zero o più volte**": l'asterisco `*`:

```js
const regex = /^[a-zA-Z]*\d{4,6}$/;
console.log(regex.test("123"));      // false
console.log(regex.test("a1234"));    // true
console.log(regex.test("12345"));    // true
console.log(regex.test("az12345"));  // true
console.log(regex.test("X123456"));  // true
console.log(regex.test("1234567"));  // false
```

#### Il segno più `+`

Ora si accettano identificativi con zero o più lettere seguite da quattro-sei cifre, ma ciò manda in crash il sistema: bisogna richiedere **almeno una lettera**. Di nuovo, si potrebbe usare un quantificatore con minimo `1` e nessun massimo, oppure un'altra scorciatoia, il segno più `+` ("una o più volte"):

```js
const regex = /^[a-zA-Z]+\d{4,6}$/;
console.log(regex.test("123"));      // false
console.log(regex.test("a1234"));    // true
console.log(regex.test("12345"));    // false
console.log(regex.test("az12345"));  // true
console.log(regex.test("X123456"));  // true
console.log(regex.test("1234567"));  // false
```

Ora gli identificativi che non iniziano con almeno una lettera falliscono, indipendentemente dal numero di cifre.

I quantificatori migliorano molto la brevità e la leggibilità delle espressioni regolari.

| Quantificatore | Significato | Equivalente |
|---|---|---|
| `{n}` | esattamente `n` volte | — |
| `{n,}` | almeno `n` volte | — |
| `{n,m}` | da `n` a `m` volte | — |
| `?` | zero o una volta (facoltativo) | `{0,1}` |
| `*` | zero o più volte | `{0,}` |
| `+` | una o più volte | `{1,}` |

## Gruppi di cattura e backreference

### Cosa sono i gruppi di cattura

Un **gruppo di cattura** (*capturing group*) permette di "catturare" una parte della stringa corrispondente per usarla come serve. Si definisce con **parentesi tonde** che contengono il pattern da catturare, senza caratteri iniziali come quelli di un lookahead.

Catturiamo `code` dall'espressione `freeCodeCamp`, racchiudendolo tra parentesi:

```js
const regex = /free(code)camp/i;
```

Verifica su una stringa `freecodecamp`:

```js
const regex = /free(code)camp/i;
console.log(regex.test("freecodecamp")); // true
```

Per usare il gruppo catturato serve `match`:

```js
const regex = /free(code)camp/i;
console.log("freecodecamp".match(regex));
// [
//   'freecodecamp',
//   'code', <--
//   index: 0,
//   input: 'freecodecamp',
//   groups: undefined
// ]
```

Il match array ha un **secondo elemento**: la parte di stringa catturata dal gruppo. Si noti che il gruppo corrisponde al pattern esatto `code`, mentre una classe di caratteri corrisponderebbe a un singolo carattere tra `c`, `o`, `d` ed `e`.

### Backreference in `replace()`

I gruppi di cattura si usano spesso per sostituire il contenuto di una stringa. Trasformiamo `freecodecamp` in `paidcodeworld`:

```js
const regex = /free(code)camp/i;
console.log("freecodecamp".replace(regex, "paidcodeworld"));
```

Funziona, ma se non sapessimo quante `o` ci sono in `code`? Servirebbe un quantificatore per "una o più `o`":

```js
const regex = /free(co+de)camp/i;
console.log("freecoooooooodecamp".replace(regex, "paidcodeworld"));
```

Il risultato è `paidcodeworld`, ma si vuole **conservare il numero di `o`**: bisogna riusare ciò che l'espressione ha catturato. Serve una **backreference** (riferimento a ritroso): invece di scrivere a mano la parte `code` nella stringa di sostituzione, si fa riferimento diretto al gruppo.

In una chiamata a `replace` si usa il **simbolo del dollaro** seguito dal numero del gruppo da usare. Qui `code` è catturato dal primo gruppo, quindi `$1`:

```js
const regex = /free(co+de)camp/i;
console.log("freecoooooooodecamp".replace(regex, "paid$1world")); // paidcoooooooodeworld
```

### Backreference dentro una espressione regolare

Le backreference non servono solo in `replace`: si possono usare **direttamente in una espressione regolare**, per far corrispondere più avanti un pattern già catturato.

Supponiamo di voler trovare `freecodecamp` due volte, con lo **stesso numero di `o`**, in un punto qualsiasi della stringa. Prima si separano le due occorrenze con il jolly, consentendo un numero qualsiasi di caratteri:

```js
const regex = /free(co+de)camp.*free(co+de)camp/i;
```

Questa espressione non garantisce che il numero di `o` sia lo stesso. Per ottenerlo si sostituisce il secondo gruppo con un riferimento al primo. In una regex la backreference si scrive con una **barra rovesciata** seguita dal numero del gruppo:

```js
const regex = /free(co+de)camp.*free\1camp/i;
console.log(regex.test("freecooooodecamp is great i love freecooooodecamp")); // true
console.log(regex.test("freecooooodecamp is great i love freecodecamp"));     // false
```

Una stringa con lo stesso numero di `o` corrisponde; una con numeri diversi no.

### Gruppi di cattura con nome

Usare i numeri può diventare confuso quando si fa riferimento a più gruppi. Si possono dare **nomi** ai gruppi: per definire un **gruppo di cattura con nome** (*named capture group*) si aggiunge all'inizio del gruppo un punto interrogativo `?` seguito dal nome tra i segni minore e maggiore (`<` e `>`). Chiamiamo il gruppo `code`:

```js
const regex = /free(?<code>co+de)camp.*free\1camp/i;
```

Ora si può aggiornare la backreference nell'espressione per riferirsi al gruppo per nome. In JavaScript una backreference con nome inizia con una barra rovesciata seguita dalla lettera `k`, poi il nome tra `<` e `>`:

```js
const regex = /free(?<code>co+de)camp.*free\k<code>camp/i;
```

Il test continua a funzionare:

```js
const regex = /free(?<code>co+de)camp.*free\k<code>camp/i;
console.log(regex.test("freecooooodecamp is freecooooodecamp")); // true
```

Per usare il gruppo con nome in una chiamata a `replace()`, si inserisce nella stringa il simbolo del dollaro seguito dal nome tra `<` e `>`:

```js
const regex = /free(?<code>co+de)camp/i;
console.log("freecooooodecamp".replace(regex, "paid$<code>camp")); // paidcooooodecamp
```

### Gruppi non catturanti

A volte serve raggruppare dei caratteri **senza** conservare il risultato catturato. Supponiamo di voler cercare `freecodecamp` oppure `freecandycamp`. Si potrebbero creare due pattern separati dall'operatore *or*:

```js
const regex = /freecodecamp|freecandycamp/i;
```

Per espressioni più grandi diventa lungo. Si può invece creare un **gruppo non catturante** (*non-capturing group*) attorno ai caratteri da mettere in alternativa, con `?:` all'inizio del gruppo:

```js
const regex = /free(?:code|candy)camp/i;
```

Un gruppo non catturante **non memorizza separatamente** la corrispondenza `code|candy`, ma è utile per creare pattern alternativi senza sacrificare leggibilità o prestazioni.

### Riepilogo dei gruppi

| Costrutto | Sintassi | Nel pattern | In `replace()` |
|---|---|---|---|
| Gruppo di cattura | `(...)` | `\1`, `\2`, … | `$1`, `$2`, … |
| Gruppo con nome | `(?<nome>...)` | `\k<nome>` | `$<nome>` |
| Gruppo non catturante | `(?:...)` | — (non si può referenziare) | — |
