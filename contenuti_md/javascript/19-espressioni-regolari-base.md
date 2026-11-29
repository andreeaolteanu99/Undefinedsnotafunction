# Espressioni regolari: le basi

## Cosa sono le espressioni regolari

Le **espressioni regolari** (*regular expressions*, o **regex**) sono una funzionalità supportata da molti linguaggi di programmazione. Una espressione regolare è una sintassi speciale per creare un **pattern** (schema) con cui verificare una stringa, estrarre testo e altro ancora.

Ecco una espressione regolare di base:

```js
const regex = /freeCodeCamp/;
```

In JavaScript una espressione regolare si definisce scrivendo il pattern **tra due barre** (`/`). Non va confusa con un commento, in cui il testo viene *dopo* le due barre.

Questa espressione trova il testo `freeCodeCamp`, con le C maiuscole, in qualsiasi punto di una stringa.

### Il costruttore `RegExp`

Se il pattern proviene da una variabile invece di essere scritto direttamente nel letterale, si può creare lo stesso tipo di espressione con il costruttore `RegExp`:

```js
const pattern = "freeCodeCamp";
const regex = new RegExp(pattern);
```

## Verificare una stringa con `test()`

Il metodo `test()` è presente sugli oggetti `RegExp`, cioè gli oggetti che rappresentano una espressione regolare (come quella appena definita). Accetta una stringa da confrontare con il pattern. Proviamo con la stringa `e`:

```js
const regex = /freeCodeCamp/;
const test = regex.test("e");
console.log(test);
```

Il metodo restituisce `false`, perché la stringa `e` non corrisponde al pattern `freeCodeCamp`. Anche se il pattern contiene la lettera `e`, il funzionamento delle espressioni regolari è nella direzione opposta: è la **stringa a dover contenere il pattern**, non viceversa.

Altri esempi su cui riflettere:

```js
const regex = /freeCodeCamp/;
console.log(regex.test("freeCodeCamp"));             // true
console.log(regex.test("freeCodeCamp is great"));    // true
console.log(regex.test("I love freeCodeCamp"));      // true
console.log(regex.test("freecodecamp"));             // false
console.log(regex.test("FREECODECAMP"));             // false
console.log(regex.test("free"));                     // false
console.log(regex.test("code"));                     // false
console.log(regex.test("camp"));                     // false
```

- Le prime tre stringhe restituiscono `true`: contengono esattamente il testo `freeCodeCamp` in qualche punto.
- La quarta e la quinta restituiscono `false`: contengono il testo `freecodecamp`, ma le maiuscole/minuscole non corrispondono. **Le espressioni regolari sono sensibili alle maiuscole per impostazione predefinita** (*case-sensitive*).
- Le ultime tre contengono solo una parte del pattern, non il pattern completo.

`test()` restituisce un **booleano** che indica se la stringa corrisponde in qualche modo all'espressione.

## Dettagli sulle corrispondenze con `match()`

Per avere più informazioni di un semplice sì/no, le stringhe hanno un metodo `match()`. Accetta una espressione regolare (si può anche passare una stringa, che verrà trasformata in espressione regolare) e restituisce il **match array** della stringa. Vediamo che cos'è:

```js
const regex = /freeCodeCamp/;
const match = "freeCodeCamp".match(regex);
console.log(match);
```

Si ottiene un array, ma con un aspetto insolito, perché ha proprietà aggiuntive:

```js
// [
//   'freeCodeCamp',
//   index: 0,
//   input: 'freeCodeCamp',
//   groups: undefined
// ]
```

- **`groups`**: mostrerebbe gli eventuali gruppi catturati;
- **`index`**: indica a quale carattere della stringa è stata trovata la corrispondenza (qui all'inizio della stringa);
- **`input`**: la stringa su cui è stato chiamato `match()`.

Altri esempi, per vedere come cambia il risultato:

```js
const regex = /freeCodeCamp/;
console.log("freeCodeCamp".match(regex));          // ['freeCodeCamp', index: 0, input: 'freeCodeCamp', groups: undefined]
console.log("freeCodeCamp is great".match(regex)); // ['freeCodeCamp', index: 0, input: 'freeCodeCamp is great', groups: undefined]
console.log("I love freeCodeCamp".match(regex));   // ['freeCodeCamp', index: 7, input: 'I love freeCodeCamp', groups: undefined]
console.log("freecodecamp".match(regex));          // null
console.log("FREECODECAMP".match(regex));          // null
console.log("free".match(regex));                  // null
```

Le prime tre stringhe producono una corrispondenza; `input` e `index` cambiano in base alla stringa e alla posizione in cui viene trovata. Le altre tre, che non corrispondono, restituiscono `null` invece di un array.

## Sostituire il testo con `replace()`

Per sostituire il contenuto di una stringa si usa `replace()`. Supponiamo che qualcuno abbia scritto `freecodecamp` tutto in minuscolo e di voler correggere automaticamente le maiuscole. Prima si aggiorna l'espressione per trovare la forma minuscola e si crea la stringa di prova:

```js
const regex = /freecodecamp/;
const str = "freecodecamp is rly kewl";
```

`replace()` accetta due argomenti:

1. l'espressione regolare da cercare (oppure una stringa, se non servono tutte le funzionalità delle regex);
2. la stringa con cui sostituire la corrispondenza (oppure una funzione da eseguire su ogni corrispondenza).

```js
const regex = /freecodecamp/;
const str = "freecodecamp is rly kewl";
const replaced = str.replace(regex, "freeCodeCamp");
console.log(replaced);
```

`replace()` restituisce la **stringa aggiornata** con il pattern trovato sostituito (la stringa originale non viene modificata).

Le espressioni regolari e i metodi associati possono sembrare complessi, ma le sezioni seguenti permettono di approfondirli.

## I modificatori (flag)

I **modificatori**, spesso chiamati **flag**, cambiano il comportamento di una espressione regolare. Si scrivono **dopo la barra di chiusura**.

### Il flag `i`: ignorare maiuscole e minuscole

Riprendiamo l'esempio precedente:

```js
const regex = /freeCodeCamp/;
console.log(regex.test("freeCodeCamp"));          // true
console.log(regex.test("freeCodeCamp is great")); // true
console.log(regex.test("I love freeCodeCamp"));   // true
console.log(regex.test("freecodecamp"));          // false
console.log(regex.test("FREECODECAMP"));          // false
console.log(regex.test("free"));                  // false
console.log(regex.test("code"));                  // false
console.log(regex.test("camp"));                   // false
```

Le stringhe tutte minuscole e tutte maiuscole non corrispondono, perché per impostazione predefinita le regex sono *case-sensitive*. Il flag **`i`** fa sì che l'espressione ignori la differenza tra maiuscole e minuscole:

```js
const regex = /freeCodeCamp/i;

console.log(regex.test("freeCodeCamp"));          // true
console.log(regex.test("freeCodeCamp is great")); // true
console.log(regex.test("I love freeCodeCamp"));   // true
console.log(regex.test("freecodecamp"));          // true
console.log(regex.test("FREECODECAMP"));          // true
console.log(regex.test("free"));                  // false
console.log(regex.test("code"));                  // false
console.log(regex.test("camp"));                  // false
```

Funziona anche con una stringa in cui maiuscole e minuscole sono mescolate a caso:

```js
const regex = /freeCodeCamp/i;

console.log(regex.test("dO yOu LoVe fReEcOdEcAmP?")); // true
```

### Il flag `g`: corrispondenza globale

Il flag **`g`** (*global*) permette all'espressione di trovare un pattern **più di una volta**. Si possono usare più flag insieme (quanti ne servono): qui si mantiene `i`.

```js
const regex = /freeCodeCamp/gi;
```

Con `g` alcune stringhe che dovrebbero superare il test falliscono:

```js
const regex = /freeCodeCamp/gi;

console.log(regex.test("freeCodeCamp"));          // true
console.log(regex.test("freeCodeCamp is great")); // false
console.log(regex.test("I love freeCodeCamp"));   // true
console.log(regex.test("freecodecamp"));          // false
console.log(regex.test("FREECODECAMP"));          // true
console.log(regex.test("free"));                  // false
console.log(regex.test("code"));                  // false
console.log(regex.test("camp"));                  // false
```

Il motivo: il modificatore globale rende l'espressione **con stato** (*stateful*), cioè essa tiene traccia del punto in cui ha già trovato una corrispondenza. Con la prima stringa `freeCodeCamp` ricorda di aver trovato una corrispondenza a partire dall'indice 0.

Quando poi la testa su `freeCodeCamp is great`, anche se è una stringa diversa, ricomincia dall'indice in cui era finita la corrispondenza precedente. `freeCodeCamp` è lungo 12 caratteri: una corrispondenza all'indice 0 finisce all'indice 11, quindi la ricerca riprende dall'indice 12. Poiché `is great` non corrisponde a `freeCodeCamp`, il risultato è `false`. Dopo il fallimento l'espressione "perde" lo stato e la ricerca successiva ricomincia da 0.

Se si dispongono i test in modo che a una stringa con corrispondenza a 0 ne segua subito una con corrispondenza oltre l'indice 11:

```js
const regex = /freeCodeCamp/gi;

console.log(regex.test("freeCodeCamp"));                // true
console.log(regex.test("I loooooooove freeCodeCamp")); // true
```

#### La proprietà `lastIndex`

Un'espressione globale ha una proprietà in più, **`lastIndex`**. Ecco come funziona:

```js
const regex = /freeCodeCamp/gi;

console.log(regex.lastIndex);                   // 0
console.log(regex.test("freeCodeCamp"));          // true
console.log(regex.lastIndex);                   // 12
console.log(regex.test("freeCodeCamp is great")); // false
console.log(regex.lastIndex);                   // 0
console.log(regex.test("I love freeCodeCamp"));   // true
console.log(regex.lastIndex);                   // 19
console.log(regex.test("freecodecamp"));          // false
console.log(regex.lastIndex);                   // 0
console.log(regex.test("FREECODECAMP"));          // true
console.log(regex.lastIndex);                   // 12
console.log(regex.test("free"));                  // false
console.log(regex.lastIndex);                   // 0
console.log(regex.test("code"));                  // false
console.log(regex.lastIndex);                   // 0
console.log(regex.test("camp"));                  // false
```

Lo stato dell'espressione cambia a ogni chiamata di `test`, usando `lastIndex` per tenere traccia delle corrispondenze precedenti.

Il flag `g` è ideale quando servono **più corrispondenze da una sola stringa**. Se invece si verificano più stringhe con la stessa espressione, è meglio **non usare `g`**.

#### Flag con il costruttore `RegExp`

Anche con il costruttore `RegExp` si possono usare i flag, passati come **secondo argomento opzionale**:

```js
const pattern = "freeCodeCamp";
const regex = new RegExp(pattern, "gi");
```

Equivale a scrivere direttamente `/freeCodeCamp/gi`. Verifica del comportamento identico:

```js
const regex = new RegExp("freeCodeCamp", "gi");

console.log(regex.test("freeCodeCamp")); // true
console.log(regex.test("FREECODECAMP")); // false
```

(Il secondo `false` dipende dallo stato lasciato da `g`: `lastIndex` vale 12 dopo il primo test e la seconda stringa è lunga 12 caratteri.)

### Le ancore: inizio e fine della stringa

Prima di vedere il flag successivo servono le **ancore** (*anchors*):

- l'ancora **caret** `^` all'inizio dell'espressione significa "corrisponde all'inizio della stringa";
- l'ancora **dollaro** `$` alla fine dell'espressione significa "corrisponde alla fine della stringa".

```js
const start = /^freecodecamp/i;
const end = /freecodecamp$/i;
```

Confronto dei risultati:

```js
const start = /^freecodecamp/i;
const end = /freecodecamp$/i;
console.log(start.test("freecodecamp"));                       // true
console.log(end.test("freecodecamp"));                         // true
console.log(start.test("freecodecamp is great"));              // true
console.log(end.test("freecodecamp is great"));                // false
console.log(start.test("i love freecodecamp"));                // false
console.log(end.test("i love freecodecamp"));                  // true
console.log(start.test("have met freecodecamp's founder"));    // false
console.log(end.test("have met freecodecamp's founder"));      // false
```

L'ancora iniziale corrisponde solo all'inizio della stringa, quella finale solo alla fine. E se la stringa è su più righe?

```js
const start = /^freecodecamp/i;
const end = /freecodecamp$/i;
const string = `I really love
freecodecamp
it's my favorite`;
console.log(start.test(string)); // false
console.log(end.test(string));   // false
```

Anche se `freecodecamp` è presente da solo su una riga, entrambi i test falliscono: per impostazione predefinita le ancore cercano l'inizio e la fine dell'**intera stringa**.

### Il flag `m`: corrispondenza su più righe

Il flag **`m`** (*multi-line*) permette all'espressione di gestire più righe:

```js
const start = /^freecodecamp/im;
const end = /freecodecamp$/im;
const string = `I really love
freecodecamp
it's my favorite`;
console.log(start.test(string)); // true
console.log(end.test(string));   // true
```

Ora entrambe corrispondono: poiché `freecodecamp` occupa da solo la propria riga, l'ancora iniziale corrisponde all'inizio di quella riga e quella finale alla fine della riga.

### Il flag `d`: indici delle corrispondenze

Il flag **`d`** (*indices*) arricchisce le informazioni dell'oggetto di corrispondenza. Poiché `i` era già usato per l'insensibilità alle maiuscole, per gli indici serviva un'altra lettera.

```js
const regex = /freecodecamp/di;
const string = "we love freecodecamp isn't freecodecamp great?";
console.log(string.match(regex));
```

Il risultato:

```js
// [
//   'freecodecamp',
//   index: 8,
//   input: "we love freecodecamp isn't freecodecamp great?",
//   groups: undefined,
//   indices: [
//     0: [8, 20],
//     groups: undefined
//   ]
// ]
```

Il match object ottiene una nuova proprietà **`indices`**: per ogni corrispondenza è un array di due numeri, il primo è l'indice nella stringa originale in cui la corrispondenza inizia, il secondo è l'indice successivo alla fine della corrispondenza. Anche questo array ha una proprietà `groups`, utile per i gruppi di cattura con nome.

### Altri flag: `u`, `y`, `s`

Esistono altri flag, meno comuni nel codice di tutti i giorni.

- **`u`** (*unicode*): estende le funzionalità dell'espressione per riconoscere caratteri unicode speciali. Dà accesso a classi speciali come `Extended_Pictographic`, per trovare la maggior parte delle emoji:

```js
const regex = /🍎/u;

const str = "I have an apple 🍎";
console.log(regex.test(str)); // true
```

Esiste anche un flag **`v`**, che amplia ulteriormente le funzionalità del matching unicode.

- **`y`** (*sticky*): si comporta in modo molto simile a `g`, con alcune eccezioni. La principale: un'espressione globale parte da `lastIndex` e cerca in tutto il resto della stringa un'altra corrispondenza, mentre un'espressione *sticky* restituisce `null` e riporta `lastIndex` a 0 se non c'è **subito** una corrispondenza a `lastIndex`.

- **`s`** (*single-line*, o *dotAll*): ricorda che `m` permette alle ancore di corrispondere all'inizio e alla fine di una *riga* invece che dell'intera stringa. Il flag `s` permette invece al carattere jolly, il punto (`.`), di corrispondere anche ai **caratteri di nuova riga**, trattando di fatto la stringa come un'unica riga di testo.

### Riepilogo dei flag

| Flag | Nome | Effetto |
|---|---|---|
| `i` | ignore case | ignora la differenza tra maiuscole e minuscole |
| `g` | global | trova più corrispondenze; rende l'espressione con stato (`lastIndex`) |
| `m` | multi-line | `^` e `$` corrispondono a inizio e fine di ogni riga |
| `d` | indices | aggiunge la proprietà `indices` al match object |
| `u` | unicode | supporto ai caratteri unicode speciali (es. emoji) |
| `v` | unicode (esteso) | amplia ulteriormente il matching unicode |
| `y` | sticky | cerca solo a partire da `lastIndex`, senza saltare avanti |
| `s` | single-line (dotAll) | il punto `.` corrisponde anche ai caratteri di nuova riga |

I flag sono molti, ma **`i` e `g`** sono quelli che si usano più spesso e i più importanti da ricordare.

## Trovare e sostituire tutte le occorrenze

Combinando quanto visto su `replace()`, `match()` e sul flag `g`, si possono gestire tutte le occorrenze di un pattern in una stringa. Richiamiamo il codice iniziale di `match`:

```js
const regex = /freeCodeCamp/;
const match = "freeCodeCamp".match(regex);
console.log(match);
```

e il suo risultato:

```js
// [
//   'freeCodeCamp',
//   index: 0,
//   input: 'freeCodeCamp',
//   groups: undefined
// ]
```

### Più occorrenze senza flag `g`

Cosa succede con una stringa che contiene più occorrenze di `freecodecamp`? Confrontiamo `match()` con `replace()`:

```js
const regex = /freecodecamp/;
const str = "freecodecamp is the best we love freecodecamp";
const matched = str.match(regex);
const replaced = str.replace(regex, "freeCodeCamp");
console.log(matched);
console.log(replaced);
```

Risultato:

```js
// [
//   'freecodecamp',
//   index: 0,
//   input: 'freecodecamp is the best we love freecodecamp',
//   groups: undefined
// ]
// freeCodeCamp is the best we love freecodecamp
```

`match()` ha restituito solo la prima corrispondenza e `replace()` ha sostituito solo la prima: per impostazione predefinita entrambi operano **solo sulla prima occorrenza** del pattern.

### Usare il flag globale

Con il flag `g` il problema si risolve:

```js
const regex = /freecodecamp/g;
const str = "freecodecamp is the best we love freecodecamp";
const matched = str.match(regex);
const replaced = str.replace(regex, "freeCodeCamp");
console.log(matched);
console.log(replaced);
```

Risultato:

```js
// [ 'freecodecamp', 'freecodecamp' ]
// freeCodeCamp is the best we love freeCodeCamp
```

`replace` ha sostituito tutte le occorrenze minuscole e `match()` le ha trovate entrambe. Attenzione: usando il flag globale con `match()` si **perdono le informazioni extra** su gruppi di cattura e indici che sarebbero nel match array.

### I metodi `matchAll()` e `replaceAll()`

L'aggiornamento ECMAScript del 2019 ha introdotto due nuovi metodi: `matchAll()` e `replaceAll()`. Come i corrispondenti singolari, accettano una stringa o una espressione regolare; `replaceAll()` accetta inoltre come secondo argomento la stringa con cui sostituire.

A differenza dei metodi precedenti, `replaceAll()` e `matchAll()` **generano un errore se si passa loro una espressione regolare senza il flag globale**.

```js
const pattern = "freecodecamp";
const str = "freecodecamp is the best we love freecodecamp";
const matched = str.matchAll(pattern);
const replaced = str.replaceAll(pattern, "freeCodeCamp");
console.log(matched);
console.log(replaced);
```

Risultato:

```js
// {}
// freeCodeCamp is the best we love freeCodeCamp
```

`replaceAll()` ha funzionato come voluto: ha sostituito tutte le occorrenze minuscole con la versione con le maiuscole corrette.

### L'iteratore di `matchAll()`

Quell'oggetto vuoto `{}` è dovuto al fatto che `matchAll()` restituisce un tipo speciale di oggetto, un **Iterator** (iteratore), che la console usata nel corso non sa mostrare. Nella console del browser l'iteratore ha un metodo `next()` con cui ottenere il valore successivo:

```js
// RegExpStringIterator {  }
//  <prototype>: RegExp String Iterator {
//    next: ƒ next(),
//    Symbol(Symbol.toStringTag): "RegExp String Iterator"
//    <prototype>: Object { ... }
//  }
```

Chiamando `matched.next()` e stampando il risultato:

```js
// {
//   "done": false,
//   "value": [
//     0: "freecodecamp"
//     groups: undefined
//     index: 0
//     input: "freecodecamp is the best we love freecodecamp"
//   ]
// }
```

Ecco il match array. `next()` restituisce un oggetto con due valori: **`done`**, che è `false` finché ci sono altri elementi nell'iteratore, e **`value`**, il valore appena iterato. Chiamandolo più volte:

```js
const regex = /freecodecamp/g;
const str = "freecodecamp is the best we love freecodecamp";
const matched = str.matchAll(regex);
const replaced = str.replaceAll(regex, "freeCodeCamp");
console.log(matched);
console.log(replaced);
console.log(matched.next());
console.log(matched.next());
```

```js
// {
//   "done": false,
//   "value": Array [ "freecodecamp"]
// }
//
// {
//   "done": false,
//   "value": Array [ "freecodecamp"]
// }
```

Perché `done` è ancora `false`, se le corrispondenze sono solo due? Alla terza chiamata:

```js
// {
//   "done": false,
//   "value": Array [ "freecodecamp"]
// }
//
// {
//   "done": false,
//   "value": Array [ "freecodecamp"]
// }
//
// {
//   "done": true,
//   "value": undefined
// }
```

Solo ora `done` è `true` e `value` è `undefined`. Il motivo è che l'iteratore di `matchAll()` è **lazy** (pigro): non trova tutte le corrispondenze in una volta, ma solo quando si chiama `next()`. Finché ne trova una non è finito; quando non ne trova più e restituisce `undefined`, `done` diventa `true`. Può sembrare scomodo, ma è utile quando l'espressione regolare è costosa da calcolare.

> **Nota editoriale.** Le prime due chiamate a `next()` restituiscono le due corrispondenze trovate (entrambe `"freecodecamp"`, perciò l'output sembra ripetersi); la terza è la prima con `done: true`. I blocchi di output ridondanti del sorgente sono qui condensati.

### Convertire l'iteratore in un array

Se l'espressione non è costosa, si può saltare la lazy evaluation ed estrarre tutte le corrispondenze in una volta convertendo l'iteratore in array con `Array.from()`:

```js
const regex = /freecodecamp/g;
const str = "freecodecamp is the best we love freecodecamp";
const matched = str.matchAll(regex);
console.log(Array.from(matched));
```

Si ottiene finalmente l'array di tutte le corrispondenze:

```js
// [
//   'freecodecamp',
//   index: 0,
//   input: 'freecodecamp is the best we love freecodecamp',
//   groups: undefined
// ]
//
// [
//   'freecodecamp',
//   index: 33,
//   input: 'freecodecamp is the best we love freecodecamp',
//   groups: undefined
// ]
```

Questi metodi permettono di manipolare ed estrarre dati dalle stringhe senza sacrificare prestazioni o leggibilità.

### Riepilogo dei metodi

| Metodo | Si usa su | Restituisce |
|---|---|---|
| `regex.test(str)` | `RegExp` | `true` / `false` |
| `str.match(regex)` | stringa | match array (prima corrispondenza), oppure `null`; con `g` un array di tutte le corrispondenze |
| `str.matchAll(regex)` | stringa | iteratore di match array (richiede `g`) |
| `str.replace(regex, nuovo)` | stringa | nuova stringa con la prima corrispondenza (o tutte, con `g`) sostituita |
| `str.replaceAll(regex, nuovo)` | stringa | nuova stringa con tutte le corrispondenze sostituite (richiede `g` se si passa una regex) |
