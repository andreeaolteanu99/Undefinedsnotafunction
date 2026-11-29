# Numeri e operatori

## Il tipo Number

Il tipo `Number` è uno dei tipi di dato più usati in JavaScript. A differenza di molti altri linguaggi, che distinguono tra interi e numeri a virgola mobile con tipi separati, JavaScript usa **un unico tipo `Number`** per rappresentare numeri interi, numeri decimali e persino valori numerici speciali.

```js
const wholeNumber = 50;
const decimalNumber = 4.5;
const negativeNumber = -7;

console.log(typeof wholeNumber); // number
console.log(typeof decimalNumber); // number
console.log(typeof negativeNumber); // number
```

### Interi

Gli **interi** sono numeri senza parte frazionaria. Possono essere positivi, negativi o zero:

```js
const positiveInteger = 100;
const negativeInteger = -25;
const zero = 0;

console.log(typeof positiveInteger); // number
console.log(typeof negativeInteger); // number
console.log(typeof zero); // number
```

### Numeri a virgola mobile (*float*)

I **numeri a virgola mobile**, spesso chiamati semplicemente *float*, hanno una parte decimale. Sono utili quando serve maggiore precisione, per esempio con misure o importi di denaro:

```js
const floatingPointNumber = 4.5;
const anotherFloat = 89.56;
const oneMoreFloat = 16.462;

console.log(typeof floatingPointNumber); // number
console.log(typeof anotherFloat); // number
console.log(typeof oneMoreFloat); // number
```

### `Infinity`

JavaScript può rappresentare numeri oltre il limite massimo con il valore `Infinity`. Lo si ottiene dividendo un numero per zero o, più raramente, superando il limite massimo del tipo `Number`:

```js
const infiniteNumber = 1 / 0;
console.log(infiniteNumber); // Infinity
console.log(typeof infiniteNumber); // number
```

### `NaN`

Alcune operazioni matematiche non producono un numero valido: per esempio, un'operazione matematica su qualcosa che non è un numero restituisce `NaN` (*Not a Number*, "non è un numero"):

```js
const notANumber = 'hello world' / 2;
console.log(notANumber); // NaN
```

Curiosamente, anche il tipo di `NaN` è `number`:

```js
const notANumber = 'hello world' / 2;
console.log(typeof notANumber); // number
```

### Altre basi numeriche

Oltre al sistema decimale (base 10), JavaScript supporta numeri in altre basi:

| Sistema | Base | Cifre usate |
|---|---|---|
| Binario | 2 | solo `0` e `1` |
| Ottale | 8 | da `0` a `7` |
| Esadecimale | 16 | da `0` a `9` e lettere da `a` a `f` (come nei colori esadecimali del CSS) |

## Operatori

Le espressioni si basano su elementi chiamati **operatori**, che permettono di ottenere un unico valore a partire da uno o più valori. Le categorie principali sono:

| Categoria | Operatori |
|---|---|
| Assegnazione | `=` |
| Aritmetici | `+` `-` `*` `/` `%` `**` `++` `--` |
| Per stringhe | `+` (concatenazione) |
| Di confronto | `<` `>` `<=` `>=` |
| Logici | `&&` `\|\|` `!` |

## Operatori aritmetici

Gli **operatori aritmetici** eseguono le operazioni matematiche di base (addizione, sottrazione, moltiplicazione, divisione) e quelle più avanzate, come resto ed elevamento a potenza.

### Addizione (`+`)

Trova il totale di due o più numeri. L'ordine degli addendi non conta:

```js
const num1 = 10;
const num2 = 5;
const num3 = 15;

const result1 = num1 + num2;
const result2 = num2 + num1;
const result3 = num2 + num1 + num3;

console.log(result1); // 15
console.log(result2); // 15
console.log(result3); // 30
```

### Sottrazione (`-`)

Trova la differenza tra due numeri:

```js
const difference = 10 - 5;
console.log(difference); // 5
```

Se il primo numero è più piccolo, il risultato è negativo:

```js
const difference = 5 - 10;
console.log(difference); // -5
```

Si può anche lavorare con le variabili:

```js
const num1 = 10;
const num2 = 5;
const result = num1 - num2;

console.log(result); // 5
```

### Moltiplicazione (`*`)

Si indica con l'asterisco e restituisce il prodotto di due o più numeri. L'ordine dei fattori non conta:

```js
const num1 = 10;
const num2 = 5;
const num3 = 15;

const result1 = num1 * num2;
const result2 = num2 * num1;
const result3 = num2 * num1 * num3;

console.log(result1); // 50
console.log(result2); // 50
console.log(result3); // 750
```

### Divisione (`/`)

L'operatore di divisione è la barra (`/`), diversa dal simbolo usato in matematica (÷). Qui **l'ordine dei numeri conta**:

```js
const num1 = 10;
const num2 = 5;
const num3 = 15;

const result1 = num1 / num2;
const result2 = num2 / num1;
const result3 = num2 / num1 / num3;

console.log(result1); // 2
console.log(result2); // 0.5
console.log(result3); // 0.03333333333333333
```

Dividere per zero restituisce `Infinity`:

```js
const result = 10 / 0;

console.log(result); // Infinity
```

Conviene evitare calcoli di questo tipo per non ottenere risultati inattesi.

### Resto (`%`)

L'operatore **resto** (*remainder*) restituisce quello che avanza dopo una divisione:

```js
const num1 = 10;
const num2 = 3;
const remainder = num1 % num2;

console.log(remainder); // 1
```

### Elevamento a potenza (`**`)

L'operatore di **esponenziazione** eleva un numero alla potenza di un altro:

```js
const num1 = 2;
const num2 = 3;

const exponent = num1 ** num2;
console.log(exponent); // 8
```

### Combinare più operatori

Si possono combinare più operatori in una stessa espressione:

```js
const result = 10 + 5 * 2 - 8 / 4;
console.log(result); // 18
```

Quando si mescolano operatori diversi, il motore JavaScript segue le regole di **precedenza degli operatori** (vedi sotto).

## Calcoli con numeri e stringhe: la coercizione di tipo

In JavaScript, a volte, le cose funzionano in modo sorprendente. Una di queste sorprese si verifica mescolando numeri e stringhe nei calcoli. La **coercizione di tipo** (*type coercion*) è la conversione automatica di un valore da un tipo di dato a un altro.

### Addizione tra numero e stringa

L'operatore `+` svolge un doppio compito: esegue sia l'addizione sia la **concatenazione** di stringhe. Quando lo si usa con un numero e una stringa, JavaScript tratta entrambi come stringhe e li unisce. Il risultato è di tipo `string`, anche se si inverte l'ordine degli operandi:

```js
const result = 5 + '10';

console.log(result); // 510
console.log(typeof result); // string
```

```js
const result = '10' + 5;

console.log(result); // 105
console.log(typeof result); // string
```

### Sottrazione, moltiplicazione e divisione con stringhe

Con le altre operazioni aritmetiche JavaScript prova invece a **convertire la stringa in numero** prima di eseguire il calcolo (un'altra coercizione di tipo):

```js
const subtractionResult = '10' - 5;
console.log(subtractionResult); // 5
console.log(typeof subtractionResult); // number

const multiplicationResult = '10' * 2;
console.log(multiplicationResult); // 20
console.log(typeof multiplicationResult); // number

const divisionResult = '20' / 2;
console.log(divisionResult); // 10
console.log(typeof divisionResult); // number
```

Se la stringa non rappresenta un numero valido, la conversione fallisce e il risultato è `NaN`:

```js
const subtractionResult = 'abc' - 5;
console.log(subtractionResult); // NaN
console.log(typeof subtractionResult); // number

const multiplicationResult = 'abc' * 2;
console.log(multiplicationResult); // NaN
console.log(typeof multiplicationResult); // number

const divisionResult = 'abc' / 2;
console.log(divisionResult); // NaN
console.log(typeof divisionResult); // number
```

`NaN` è un valore speciale del tipo `Number` che rappresenta un numero non valido o non rappresentabile.

### Operazioni con i booleani

Nelle operazioni matematiche JavaScript tratta i booleani come numeri: `true` diventa `1` e `false` diventa `0`.

```js
const result1 = true + 1;
console.log(result1); // 2
console.log(typeof result1); // number

const result2 = false + 1;
console.log(result2); // 1
console.log(typeof result2); // number

const result3 = 'Hello' + true;
console.log(result3); // "Hellotrue"
console.log(typeof result3); // string
```

Nel terzo esempio, `true` viene convertito in stringa e concatenato a `'Hello'`: il risultato è la stringa `'Hellotrue'`.

### Operazioni con `null` e `undefined`

Nelle operazioni matematiche `null` viene trattato come `0` e `undefined` come `NaN`:

```js
const result1 = null + 5;
console.log(result1); // 5
console.log(typeof result1); // number

const result2 = undefined + 5;
console.log(result2); // NaN
console.log(typeof result2); // number
```

JavaScript esegue spesso la coercizione di tipo, convertendo automaticamente numeri, stringhe e booleani in modi talvolta inattesi. Comprendere queste conversioni è fondamentale per evitare bug e scrivere codice robusto.

## Precedenza e associatività degli operatori

Quando un'espressione contiene più operatori, JavaScript deve decidere quale valutare per primo. La **precedenza degli operatori** stabilisce l'ordine in cui le operazioni vengono eseguite: gli operatori con precedenza più alta vengono valutati prima di quelli con precedenza più bassa. È lo stesso principio della matematica, dove moltiplicazione e divisione vengono prima di addizione e sottrazione.

### Precedenza nelle espressioni aritmetiche

**Moltiplicazione.** Nell'espressione seguente la moltiplicazione ha precedenza sull'addizione:

```js
const result = 2 + 3 * 4;

console.log(result); // 14
```

Con una valutazione da sinistra a destra si avrebbe `2 + 3 = 5` e poi `5 * 4 = 20`. Invece JavaScript valuta prima `3 * 4` e poi `2 + 12`, ottenendo `14`.

**Divisione.** Anche la divisione ha precedenza su addizione e sottrazione:

```js
const result = 2 + 6 / 3;

console.log(result); // 4
```

JavaScript calcola prima `6 / 3 = 2` e poi `2 + 2`, ottenendo `4` (e non `8 / 3 = 2.67`).

### Le parentesi per modificare la precedenza

Con le parentesi tonde `()` si può imporre che una parte dell'espressione venga valutata per prima, a prescindere dalle regole di precedenza: ciò che è tra parentesi viene sempre calcolato per primo.

```js
const result = (2 + 3) * 4;

console.log(result); // 20
```

Le parentesi forzano la valutazione di `2 + 3` prima della moltiplicazione, dando `20` invece di `14`. Moltiplicazione e divisione hanno quindi sempre la precedenza su addizione e sottrazione, a meno che non si usino le parentesi.

### Associatività

Quando gli operatori hanno la **stessa precedenza**, JavaScript usa l'**associatività** per decidere l'ordine di valutazione, cioè se procedere da sinistra a destra o da destra a sinistra.

Per la maggior parte degli operatori (come addizione e moltiplicazione) l'associatività è **da sinistra a destra**:

```js
const result = 10 - 2 + 3;

console.log(result); // 11
```

Prima si calcola `10 - 2 = 8`, poi `8 + 3 = 11`.

Alcuni operatori, come l'assegnazione (`=`), sono invece associativi **da destra a sinistra**: viene valutata prima la parte destra dell'espressione.

```js
let a, b;
a = b = 5;

console.log(a); // 5
console.log(b); // 5
console.log(a + b); // 10
```

JavaScript assegna prima `5` a `b` e poi assegna ad `a` il valore di `b` (che ora è `5`).

### L'operatore di esponenziazione

Anche l'operatore `**` è associativo da destra a sinistra:

```js
const result = 2 ** 3 ** 2;

console.log(result); // 512
```

Prima si calcola `3 ** 2 = 9`, poi `2 ** 9 = 512`. Se l'associatività fosse da sinistra a destra, si calcolerebbe prima `2 ** 3 = 8` e poi `8 ** 2 = 64`.

## Operatori di incremento e decremento

Gli operatori `++` (incremento) e `--` (decremento) aumentano o diminuiscono di `1` il valore di una variabile. Invece di scrivere `x = x + 1` o `x = x - 1` si può scrivere `x++` o `x--`: è più rapido, pulito e leggibile.

Esistono in due forme, **prefissa** e **postfissa**, che differiscono per il momento in cui il valore viene aggiornato:

| Forma | Esempio | Comportamento |
|---|---|---|
| Prefissa | `++x`, `--x` | prima modifica la variabile, poi restituisce il **nuovo** valore |
| Postfissa | `x++`, `x--` | prima restituisce il valore **corrente**, poi modifica la variabile |

### Incremento

```js
let x = 5;

console.log(++x); // 6
console.log(x); // 6
```

`++x` significa "incrementa `x` e poi usalo": il valore registrato subito è già `6`.

```js
let y = 5;

console.log(y++); // 5
console.log(y); // 6
```

`y++` significa "usa `y` e poi incrementalo": viene stampato `5`, ma dopo quella riga `y` vale `6`.

### Decremento

```js
let x = 5;
console.log(--x); // 4
console.log(x); // 4

let y = 5;
console.log(y--); // 5
console.log(y); // 4
```

### Prefisso o postfisso?

In molti casi la scelta è indifferente. La differenza diventa importante quando il valore viene usato subito in un'espressione:

```js
let a = 5;
let b = ++a;
console.log(b); // 6 (a was incremented before assignment)

let c = 5;
let d = c++;
console.log(d); // 5 (c was incremented after assignment)
```

Se serve subito il valore aggiornato si usa la forma prefissa; se invece interessa il valore corrente e l'incremento può avvenire dopo, si usa la forma postfissa.

## Operatori di assegnazione composta

Ogni operatore aritmetico ha una forma di **assegnazione composta**: una scorciatoia che esegue un'operazione su una variabile e salva il risultato nella stessa variabile. `x += y` equivale a `x = x + y`, senza ripetere il nome della variabile.

```js
let num = 5;
num = num + 2;

console.log(num); // 7
```

```js
let num = 5;
num += 2;

console.log(num); // 7
```

### Gli operatori principali

**Addizione e assegnazione (`+=`)** — aggiunge un valore alla variabile:

```js
let total = 10;
total += 5;

console.log(total); // 15
```

**Sottrazione e assegnazione (`-=`)** — sottrae un valore dalla variabile:

```js
let score = 20;
score -= 7;

console.log(score); // 13
```

Senza l'operatore composto si scriverebbe `score = score - 7;`.

**Moltiplicazione e assegnazione (`*=`)**:

```js
let points = 5;
points *= 3;

console.log(points); // 15
```

**Divisione e assegnazione (`/=`)**:

```js
let balance = 100;
balance /= 4;

console.log(balance); // 25
```

### Altri operatori composti

Esiste una forma composta per ogni operatore. Oltre ai quattro già visti:

| Operatore | Nome | Effetto |
|---|---|---|
| `%=` | assegnazione del resto | divide la variabile per il numero indicato e assegna il resto |
| `**=` | assegnazione dell'esponente | eleva la variabile alla potenza indicata e riassegna il risultato |
| `&=` | AND bit a bit con assegnazione | esegue un AND bit a bit con il numero indicato e riassegna il risultato |
| `\|=` | OR bit a bit con assegnazione | esegue un OR bit a bit con il numero indicato e riassegna il risultato |

## Operatori unari

Gli **operatori unari** agiscono su un solo operando per eseguire operazioni come la conversione di tipo, la modifica del valore o il controllo di una condizione.

### Più unario (`+`)

Converte l'operando in numero; se è già un numero resta invariato. È utile per essere sicuri di lavorare con un valore numerico:

```js
const str = '42';
const strToNum = +str;

console.log(strToNum); // 42
console.log(typeof str); // string
console.log(typeof strToNum); // number
```

### Negazione unaria (`-`)

Funziona come il più unario, ma inverte il segno:

```js
const str = '42';
const strToNegativeNum = -str;

console.log(strToNegativeNum); // -42
console.log(typeof str); // string
console.log(typeof strToNegativeNum); // number
```

### NOT logico (`!`)

Inverte il valore booleano dell'operando: `true` diventa `false` e viceversa.

```js
let isOnline = true;
console.log(!isOnline); // false

let isOffline = false;
console.log(!isOffline); // true
```

### NOT bit a bit (`~`)

Meno usato, il NOT bit a bit (tilde, `~`) inverte la rappresentazione binaria di un numero. I computer memorizzano i numeri in formato binario (1 e 0): l'operatore `~` inverte ogni bit, trasformando tutti gli `1` in `0` e tutti gli `0` in `1`.

```js
const num = 5; // The binary for 5 is 00000101

console.log(~num); // -6
```

Applicando `~` a `5` si ottiene `-(5 + 1)`, cioè `-6`, per via della rappresentazione in **complemento a due**, il modo in cui i computer rappresentano i numeri negativi in binario. Questo operatore si usa raramente, di solito solo nella programmazione a basso livello, quando si manipolano direttamente i bit.

### `void`

L'operatore `void` valuta un'espressione e restituisce `undefined`:

```js
const result = void (2 + 2);

console.log(result); // undefined
```

`void` viene usato di frequente anche nei collegamenti ipertestuali per impedire la navigazione:

```html
<a href="javascript:void(0);">Click Me</a>
```

### `typeof`

L'operatore `typeof` restituisce il tipo del suo operando sotto forma di stringa:

```js
const value = 'Hello world';

console.log(typeof value); // string
```

## Operatori bit a bit

Gli **operatori bit a bit** (*bitwise*) lavorano sulla rappresentazione binaria dei numeri. Per capirli servono i concetti di bit e di numero binario.

### Bit e sistema binario

Un **bit** è l'unità di informazione più semplice in informatica e può valere solo `0` oppure `1`. Il **sistema binario** usa solo queste due cifre per rappresentare tutti i numeri. Ogni cifra rappresenta una potenza di 2, a partire dalla cifra più a destra e crescendo verso sinistra.

Per esempio, il numero decimale `10` si scrive `1010` in binario:

| Cifra binaria | 1 | 0 | 1 | 0 |
|---|---|---|---|---|
| Potenza di 2 | 1 · 2³ | 0 · 2² | 1 · 2¹ | 0 · 2⁰ |
| Valore | 8 | 0 | 2 | 0 |

Sommando i valori dell'ultima riga si ottiene `10`.

### Panoramica

JavaScript offre vari operatori bit a bit: AND (`&`), OR (`|`), XOR (`^`), NOT (`~`), spostamento a sinistra (`<<`) e spostamento a destra (`>>`).

### AND bit a bit (`&`)

Restituisce `1` in ogni posizione in cui **entrambi** i bit corrispondenti degli operandi sono `1`:

```js
let a = 5;  // Binary: 101
let b = 3;  // Binary: 011
console.log(a & b);  // 1 (Binary: 001)
```

Il risultato è `1` (`001`) perché solo il bit più a destra è `1` in entrambi i numeri.

### OR bit a bit (`|`)

Restituisce `1` in ogni posizione in cui **almeno uno** dei bit corrispondenti è `1`:

```js
let a = 5;  // Binary: 101
let b = 3;  // Binary: 011
console.log(a | b);  // 7 (Binary: 111)
```

### XOR bit a bit (`^`)

Restituisce `1` in ogni posizione in cui **uno solo** dei due bit è `1` (ma non entrambi):

```js
let a = 5;  // Binary: 101
let b = 3;  // Binary: 011
console.log(a ^ b);  // 6 (Binary: 110)
```

Il risultato è `6` (`110`) perché il primo e il secondo bit da destra sono diversi nei due numeri.

### NOT bit a bit (`~`)

Inverte tutti i bit dell'operando:

```js
let a = 5;  // Binary: 101
console.log(~a);  // -6
```

Il risultato può sorprendere, ma dipende dalla rappresentazione dei numeri negativi in binario con il complemento a due.

### Spostamento a sinistra (`<<`)

Sposta tutti i bit a sinistra del numero di posizioni indicato:

```js
let a = 5;  // Binary: 101
console.log(a << 1);  // 10 (Binary: 1010)
```

Spostando di una posizione a sinistra, il numero viene di fatto moltiplicato per 2.

### Spostamento a destra (`>>`)

Sposta tutti i bit a destra:

```js
let a = 5;  // Binary: 101
console.log(a >> 1);  // 2 (Binary: 10)
```

Spostando di una posizione a destra, il numero viene di fatto diviso per 2 con arrotondamento per difetto.

### Casi d'uso

Gli operatori bit a bit si usano spesso nella programmazione a basso livello e nella crittografia. Non sono comuni nella programmazione JavaScript quotidiana, ma conoscerli può essere utile per compiti specialistici e aiuta a capire meglio come funzionano i computer.

## L'oggetto `Math`

Per le operazioni più complesse JavaScript mette a disposizione l'oggetto integrato **`Math`**, che offre proprietà e metodi per costanti e funzioni matematiche. (Altri oggetti globali, come `String` e `Number`, offrono proprietà e metodi per i valori del rispettivo tipo.)

### `Math.random()`

Genera un numero casuale a virgola mobile compreso tra `0` (incluso) e `1` (escluso): può uscire `0`, ma mai `1`.

```js
const randomNum = Math.random();

console.log(randomNum);
// any number between 0 and 1 – 0 inclusive and 1 exclusive
```

### `Math.min()` e `Math.max()`

Prendono un insieme di numeri e restituiscono rispettivamente il minimo e il massimo:

```js
const smallest = Math.min(1, 5, 3, 9);
console.log(smallest); // 1

const largest = Math.max(1, 5, 3, 9);
console.log(largest); // 9
```

### Arrotondamento: `Math.ceil()`, `Math.floor()`, `Math.round()`

- `Math.ceil()` arrotonda **per eccesso** all'intero più vicino;
- `Math.floor()` arrotonda **per difetto**;
- `Math.round()` arrotonda **all'intero più vicino**, tenendo conto della parte decimale: se è minore di `.5` arrotonda per difetto, se è `.5` o più arrotonda per eccesso.

```js
console.log(Math.ceil(4.3)); // 5
console.log(Math.floor(4.7)); // 4

console.log(Math.round(2.3)); // 2
console.log(Math.round(4.5)); // 5
console.log(Math.round(4.8)); // 5
```

### Numeri casuali in un intervallo

Combinando `Math.floor()` e `Math.random()` si genera un numero intero casuale tra due numeri interi:

```js
const max = 10;
const min = 5;
const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
console.log(randomNum);
```

Per generare un numero casuale tra 1 e 20:

```js
const randomNumBtw1And20 = Math.floor(Math.random() * 20) + 1;
console.log(randomNumBtw1And20);
```

### `Math.trunc()`

Elimina la parte decimale di un numero e restituisce solo la parte intera, **senza arrotondare**:

```js
console.log(Math.trunc(2.9)); // 2
console.log(Math.trunc(9.1)); // 9
```

### Radici, valore assoluto e potenze

```js
console.log(Math.sqrt(81)); // 9
console.log(Math.cbrt(27)); // 3
```

`Math.sqrt()` calcola la radice quadrata e `Math.cbrt()` la radice cubica.

```js
console.log(Math.abs(-5)); // 5
console.log(Math.abs(5)); // 5
```

`Math.abs()` restituisce il valore assoluto, trasformando i numeri negativi in positivi.

```js
console.log(Math.pow(2, 3)); // 8
console.log(Math.pow(8, 2)); // 64
```

`Math.pow()` prende due numeri ed eleva il primo alla potenza del secondo.

L'oggetto `Math` ha molti altri metodi, che si possono esplorare per conto proprio: quelli presentati qui sono tra i più usati nel codice reale.

| Metodo | Descrizione |
|---|---|
| `Math.random()` | numero casuale tra 0 (incluso) e 1 (escluso) |
| `Math.min()` / `Math.max()` | valore minimo / massimo |
| `Math.ceil()` / `Math.floor()` / `Math.round()` | arrotondamento per eccesso / per difetto / al più vicino |
| `Math.trunc()` | parte intera, senza arrotondare |
| `Math.sqrt()` / `Math.cbrt()` | radice quadrata / cubica |
| `Math.abs()` | valore assoluto |
| `Math.pow()` | elevamento a potenza |

## `NaN` e `isNaN()`

`NaN` (*Not a Number*) è un valore speciale che rappresenta un risultato numerico non rappresentabile o indefinito. È una proprietà dell'oggetto globale ed è considerato di tipo `number`, il che può sembrare controintuitivo.

`NaN` è tipicamente il risultato di operazioni che dovrebbero restituire un numero ma non riescono a produrre un valore numerico significativo:

```js
let result = 0 / 0;
console.log(result); // NaN
```

Dividere zero per zero è matematicamente indefinito, quindi JavaScript restituisce `NaN`. Una caratteristica particolare di `NaN` è che **non è uguale a nulla, nemmeno a se stesso**:

```js
console.log(NaN === NaN); // false
```

Per questo motivo non si può verificare se un valore è `NaN` con i normali operatori di confronto. JavaScript fornisce allora la funzione `isNaN()`.

### La funzione globale `isNaN()`

`isNaN()` cerca prima di **convertire** il parametro in numero; se la conversione non riesce restituisce `true`. Questo comportamento può dare risultati sorprendenti:

```js
console.log(isNaN(NaN));       // true
console.log(isNaN(undefined)); // true
console.log(isNaN({}));        // true

console.log(isNaN(true));      // false
console.log(isNaN(null));      // false
console.log(isNaN(37));        // false

console.log(isNaN("37"));      // false: "37" is converted to 37
console.log(isNaN("37.37"));   // false: "37.37" is converted to 37.37
console.log(isNaN(""));        // false: empty string is converted to 0
console.log(isNaN(" "));       // false: string with a space is converted to 0

console.log(isNaN("blabla"));  // true: "blabla" is not a number
```

### `Number.isNaN()`

A causa di queste incongruenze, ES6 (la sesta edizione di JavaScript, uscita nel 2015) ha introdotto `Number.isNaN()`. Questo metodo **non converte** il parametro prima di verificarlo e restituisce `true` solo se il valore è esattamente `NaN`:

```js
console.log(Number.isNaN(NaN));        // true
console.log(Number.isNaN(Number.NaN)); // true
console.log(Number.isNaN(0 / 0));      // true

console.log(Number.isNaN("NaN"));      // false
console.log(Number.isNaN(undefined));  // false
console.log(Number.isNaN({}));         // false
console.log(Number.isNaN("blabla"));   // false
```

`Number.isNaN()` è un modo più affidabile per riconoscere `NaN`, soprattutto quando la coercizione di tipo potrebbe falsare i risultati della funzione globale `isNaN()`.

Nella pratica, quando si fanno calcoli o si riceve input che dovrebbe essere numerico, è spesso necessario controllare la presenza di `NaN` per gestire con garbo errori o input inattesi:

```js
let a = 0;
let b = 0;
let result = a / b;

if (Number.isNaN(result)) {
  result = "Error: Division resulted in NaN";
}

console.log(result); // "Error: Division resulted in NaN"
```

## Conversione di stringhe in numeri: `parseFloat()` e `parseInt()`

`parseFloat()` e `parseInt()` convertono stringhe in numeri. Sono particolarmente utili con l'input dell'utente o con dati che arrivano come stringhe ma devono essere trattati come numeri.

### `parseFloat()`

Analizza una stringa e restituisce un numero a virgola mobile. Estrae un numero dall'**inizio** della stringa, anche se più avanti compaiono caratteri non numerici:

```js
console.log(parseFloat("3.14"));     // 3.14
console.log(parseFloat("3.14 abc")); // 3.14
console.log(parseFloat("3.14.5"));   // 3.14
console.log(parseFloat("abc 3.14")); // NaN
```

`parseFloat()` parte dall'inizio della stringa e prosegue finché incontra un carattere che non può far parte di un numero a virgola mobile. Se all'inizio non trova un numero valido, restituisce `NaN`.

### `parseInt()`

Analizza una stringa e restituisce un **intero**. Come `parseFloat()` parte dall'inizio, ma si ferma al primo carattere che non è una cifra:

```js
console.log(parseInt("42"));       // 42
console.log(parseInt("42px"));     // 42
console.log(parseInt("3.14"));     // 3
console.log(parseInt("abc123"));   // NaN
```

Per i numeri decimali restituisce solo la parte intera; se all'inizio non trova un intero valido, restituisce `NaN`.

### Comportamenti comuni

Entrambi i metodi **ignorano gli spazi iniziali**:

```js
console.log(parseFloat("  3.14"));  // 3.14
console.log(parseInt("  42"));      // 42
```

e gestiscono i segni `+` e `-` all'inizio della stringa:

```js
console.log(parseFloat("+3.14"));  // 3.14
console.log(parseInt("-42"));      // -42
```

Hanno però dei limiti: per esempio non gestiscono direttamente tutti i formati numerici, come la notazione scientifica. Per esigenze di analisi più complesse possono servire tecniche aggiuntive o librerie.

## Formattare i decimali: `toFixed()`

Il metodo `toFixed()` formatta un numero con la **notazione a virgola fissa**. È utile per controllare il numero di cifre decimali, in particolare per visualizzare importi di denaro o misure precise.

Si chiama su un numero e accetta un argomento opzionale: il numero di cifre dopo la virgola. **Restituisce una stringa**, non un numero, perché serve soprattutto a formattare i numeri per la visualizzazione e non per ulteriori calcoli.

```js
let num = 3.14159;
console.log(num.toFixed(2)); // "3.14"
```

Il metodo arrotonda al valore più vicino rappresentabile con il numero di decimali indicato:

```js
console.log((3.14159).toFixed(3));  // "3.142"
console.log((3.14449).toFixed(3));  // "3.144"
console.log((3.14550).toFixed(3));  // "3.146"
```

Arrotonda per eccesso se la cifra successiva è `5` o più, per difetto negli altri casi. Senza argomenti usa `0` cifre decimali:

```js
let num = 3.14159;
console.log(num.toFixed()); // "3"
```

È molto utile nei calcoli finanziari o per mostrare i prezzi:

```js
let price = 19.99;
let taxRate = 0.08;
let total = price + (price * taxRate);

console.log("Total: $" + total.toFixed(2)); // "Total: $21.59"
```

Qui `toFixed(2)` garantisce che il totale venga sempre mostrato con due cifre decimali, come avviene di norma per le valute in molti paesi.

Il PDF del corso elenca tra i metodi dell'oggetto `Number` anche `toPrecision()` e `toExponential()` (*Integrazione editoriale.*):

- `toPrecision(n)` restituisce una stringa con il numero espresso con `n` cifre **significative** in totale;
- `toExponential(n)` restituisce una stringa in **notazione esponenziale**, con `n` cifre dopo la virgola.

```js
const num = 1234.5678;

console.log(num.toPrecision(6));   // "1234.57"
console.log(num.toExponential(2)); // "1.23e+3"
```

## Il costruttore `Number()` e la conversione di tipo

Il costruttore `Number()` crea un oggetto di tipo numerico. L'oggetto `Number` fornisce alcune proprietà e metodi utili, come `isNaN` e `toFixed`. Usato con la parola chiave `new`:

```js
const myNum = new Number("34");
console.log(typeof myNum); // "object"
```

Passando al costruttore una stringa, il tipo restituito è `object` e non `number`.

Chiamato **come funzione, senza `new`**, `Number()` restituisce invece il tipo primitivo `number`. Nella maggior parte dei casi lo si usa proprio per **convertire altri tipi di dato in numeri**:

```js
const myNum = Number("100");
console.log(myNum); // 100

console.log(typeof myNum); // number
```

È utile quando si riceve un input dall'utente sotto forma di stringa e lo si deve convertire per eseguire calcoli.

### Come `Number()` converte i vari tipi

**Stringhe.** Una stringa vuota diventa `0` (la stringa non contiene cifre, quindi il risultato è zero); una stringa con caratteri casuali diventa `NaN`:

```js
const num = Number("");
console.log(num); // 0
```

```js
const num = Number("random");
console.log(num); // NaN
```

**Booleani.** `true` diventa `1` e `false` diventa `0`:

```js
const boolTrue = Number(true);
const boolFalse = Number(false);

console.log(boolTrue); // 1
console.log(boolFalse); // 0
```

**`null` e `undefined`.** `null` diventa `0`, `undefined` diventa `NaN`:

```js
const undefinedNum = Number(undefined);
const nullNum = Number(null);

console.log(undefinedNum); // NaN
console.log(nullNum); // 0
```

**Array.** Un array vuoto restituisce `0`; un array con un solo numero restituisce quel numero; un array con più numeri restituisce `NaN`; un array con una o più stringhe restituisce `NaN`:

```js
const emptyArr = Number([]);
const arrOneNum = Number([7]);
const arrMultiNum = Number([7, 36, 12]);
const arrStr = Number(["str1"]);
const arrMultiStr = Number(["str1", "str2"]);

console.log(emptyArr); // 0
console.log(arrOneNum); // 7
console.log(arrMultiNum); // NaN
console.log(arrStr); // NaN
console.log(arrMultiStr); // NaN
```

**Oggetti.** Il risultato è sempre `NaN`:

```js
const obj1 = Number({});
const obj2 = Number({2: 2});
const obj3 = Number({key: "val"});
const obj4 = Number({key: true});

console.log(obj1); // NaN
console.log(obj2); // NaN
console.log(obj3); // NaN
console.log(obj4); // NaN
```

In conclusione, il costruttore `Number()` si usa soprattutto per la **conversione di tipo** più che per creare un numero o un oggetto numerico.

### Tabella riassuntiva

| Valore | `Number(valore)` |
|---|---|
| `"100"` | `100` |
| `""` | `0` |
| `"random"` | `NaN` |
| `true` / `false` | `1` / `0` |
| `null` | `0` |
| `undefined` | `NaN` |
| `[]` | `0` |
| `[7]` | `7` |
| `[7, 36, 12]`, `["str1"]`, `["str1", "str2"]` | `NaN` |
| qualsiasi oggetto (`{}`, `{key: "val"}`, …) | `NaN` |
