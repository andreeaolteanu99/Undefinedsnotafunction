# Booleani, condizioni e confronti

## I booleani

I **booleani** sono un tipo di dato che può assumere solo due valori: `true` (vero) e `false` (falso). Sono utili perché permettono di fare qualcosa in base a determinate condizioni: per esempio decidere se una persona può accedere a una certa funzione di un'app.

```js
let isOldEnoughToDrive = true;

console.log(isOldEnoughToDrive); // true
```

La variabile si può usare in una **istruzione condizionale**:

```js
let isOldEnoughToDrive = true;

if (isOldEnoughToDrive) {
 console.log("You're old enough to drive"); // You're old enough to drive
} else {
 console.log("Sorry, you are not old enough to drive");
}
```

Un'istruzione condizionale permette di prendere decisioni nel codice in base a una condizione. Questo esempio usa un'istruzione `if/else`: se `isOldEnoughToDrive` è `true` viene stampata la prima frase, altrimenti la seconda. Poiché la variabile vale `true`, compare la prima. Le istruzioni `if/else` sono approfondite più avanti in questo modulo.

## Decisioni nel codice: flusso e condizioni

In un diagramma di flusso il codice può seguire percorsi diversi: controllare il flusso dei dati per gestire situazioni diverse è fondamentale. Per prendere una decisione il codice controlla lo stato attuale dello script **confrontando due valori** tramite un **operatore di confronto**; il risultato del confronto è un booleano.

[GRAFICO / IMMAGINE: diagramma di flusso con un rombo decisionale che separa il percorso "vero" da quello "falso"]

## Operatori di uguaglianza e disuguaglianza

Per confrontare due valori si possono usare l'operatore di **uguaglianza** o quello di **uguaglianza stretta**. Il risultato è sempre un booleano.

| Operatore | Nome | Significato |
|---|---|---|
| `==` | uguaglianza | è uguale a (con coercizione di tipo) |
| `===` | uguaglianza stretta | è strettamente uguale a (stesso valore **e** stesso tipo) |
| `!=` | disuguaglianza | non è uguale a (con coercizione di tipo) |
| `!==` | disuguaglianza stretta | non è strettamente uguale a |

### Uguaglianza (`==`)

L'operatore `==` applica la **coercizione di tipo** prima di confrontare:

```js
console.log(5 == "5"); // true
```

JavaScript converte la stringa `"5"` nel numero `5` e poi verifica che siano uguali: il risultato è `true`.

### Uguaglianza stretta (`===`)

L'operatore `===` **non** applica la coercizione di tipo: controlla che i tipi siano uguali e che i valori siano uguali.

```js
console.log(5 === '5'); // false
```

Il confronto dà `false`, perché il tipo stringa non coincide con il tipo numero.

### Disuguaglianza (`!=`) e disuguaglianza stretta (`!==`)

Per verificare che un valore sia diverso da un altro si usano questi operatori:

```js
console.log(5 != "5"); // false
```

Il risultato è `false` perché `!=` converte prima la stringa in numero e poi confronta i valori, che risultano uguali. Con la disuguaglianza stretta il risultato è diverso:

```js
console.log(5 !== "5"); // true
```

Il risultato è `true` perché `!==` non applica alcuna coercizione: il numero `5` è diverso dalla stringa `"5"`.

### Buona pratica

È consigliabile usare **sempre, quando possibile, gli operatori stretti** (`===` e `!==`), perché non eseguono la coercizione di tipo. Nei progetti professionali si trovano di solito codebase che preferiscono questi due operatori rispetto a `==` e `!=`.

## Operatori di confronto

Gli **operatori di confronto** confrontano due valori e restituiscono `true` o `false`. Il risultato si può usare per prendere decisioni o controllare il flusso del programma: i confronti compaiono nelle istruzioni `if`, nei cicli e in molte altre situazioni.

| Operatore | Significato |
|---|---|
| `>` | maggiore di |
| `>=` | maggiore o uguale a |
| `<` | minore di |
| `<=` | minore o uguale a |

### Maggiore di (`>`)

Controlla se il valore a sinistra è maggiore di quello a destra:

```js
let a = 6;
let b = 9;

console.log(a > b); // false
console.log(b > a); // true
```

### Maggiore o uguale (`>=`)

```js
let a = 6;
let b = 9;
let c = 6;

console.log(a >= b); // false
console.log(b >= a); // true
console.log(a >= c); // true
```

### Minore di (`<`)

Funziona come `>`, ma al contrario: controlla se il valore a sinistra è minore di quello a destra.

```js
let a = 6;
let b = 9;

console.log(a < b); // true
console.log(b < a); // false
```

### Minore o uguale (`<=`)

```js
let a = 6;
let b = 9;
let c = 6;

console.log(a <= b); // true
console.log(b <= a); // false
console.log(a <= c); // true
```

## Confronti con `null` e `undefined`

`null` e `undefined` sono due tipi di dato distinti che rappresentano l'assenza di un valore, ma nei confronti si comportano in modo diverso.

- Una variabile è `undefined` quando è stata dichiarata ma non le è stato assegnato un valore. È il valore predefinito delle variabili non inizializzate e dei parametri di funzione per cui non è stato passato alcun argomento.
- `null` è un valore di assegnazione che rappresenta un **non-valore deliberato**: si usa spesso per indicare che una variabile intenzionalmente non ha valore.

### Uguaglianza

Con l'operatore `==` JavaScript applica la coercizione di tipo e considera `null` e `undefined` **uguali**:

```js
console.log(null == undefined); // true
```

Con l'uguaglianza stretta, che controlla valore e tipo senza coercizione, non lo sono:

```js
console.log(null === undefined); // false
```

Questa differenza è importante nelle istruzioni condizionali e nei controlli di uguaglianza. Confrontando `null` o `undefined` con altri valori tramite `==`, il comportamento può essere inatteso:

```js
console.log(null == 0);  // false
console.log(null == ''); // false
console.log(undefined == 0); // false
console.log(undefined == ''); // false
```

Questi confronti restituiscono `false` perché, con `==`, `null` e `undefined` sono uguali solo tra loro (e a se stessi).

### Confronti numerici

Il comportamento di `null` negli altri confronti è particolarmente insidioso:

```js
console.log(null > 0);  // false
console.log(null == 0); // false
console.log(null >= 0); // true
```

`undefined`, invece, in un contesto numerico viene sempre convertito in `NaN`, quindi tutti i confronti numerici con `undefined` restituiscono `false`:

```js
console.log(undefined > 0);  // false
console.log(undefined < 0);  // false
console.log(undefined == 0); // false
```

Date queste sfumature, è in generale consigliabile usare l'**uguaglianza stretta**, soprattutto con `null` e `undefined`: evita coercizioni di tipo inattese e rende il comportamento del codice più prevedibile.

## Valori truthy e falsy

Un'istruzione `if` prende una condizione ed esegue un blocco di codice se la condizione è **truthy** ("vera" in senso lato). I valori *truthy* sono tutti quelli che, valutati in un contesto booleano come quello di un `if`, risultano `true`. Esempi:

- stringhe non vuote, per esempio `hello`;
- qualsiasi numero diverso da `0` e `-0`, per esempio `4` o `-5`;
- array;
- oggetti;
- il booleano `true`.

I valori **falsy** sono quelli che in un contesto booleano risultano `false`. In JavaScript sono pochi, quindi è facile ricordarli:

- il booleano `false`;
- `0` (zero);
- `""` (stringa vuota);
- `null`;
- `undefined`;
- `NaN` (*Not a Number*).

## Operatori logici

Gli **operatori logici** combinano o invertono condizioni.

| Operatore | Nome |
|---|---|
| `&&` | AND logico |
| `\|\|` | OR logico |
| `!` | NOT logico |
| `??` | coalescenza nulla (*nullish coalescing*) |

Tabelle di verità degli operatori logici (*Integrazione editoriale.*; il PDF vi rimanda ma il contenuto non era estraibile):

| `a` | `b` | `a && b` | `a \|\| b` |
|---|---|---|---|
| `true` | `true` | `true` | `true` |
| `true` | `false` | `false` | `true` |
| `false` | `true` | `false` | `true` |
| `false` | `false` | `false` | `false` |

| `a` | `!a` |
|---|---|
| `true` | `false` |
| `false` | `true` |

In sintesi: `&&` è vero solo se **entrambi** gli operandi sono veri; `||` è vero se **almeno uno** lo è; `!` inverte il valore.

Gli operatori logici binari `&&`, `||` e `??` valutano due espressioni e restituiscono un risultato in base alla loro "verità" (*truthiness*). Il NOT logico (`!`) agisce su un solo operando.

### AND logico (`&&`)

Controlla se **entrambi** gli operandi sono veri. Se sono entrambi truthy, restituisce il secondo valore (quello a destra):

```js
const result = true && 'hello';

console.log(result); // hello
```

Se uno degli operandi è falsy, restituisce il valore falsy:

```js
const result = 0 && 3;

console.log(result); // 0
```

Se entrambi sono falsy, restituisce il primo valore falsy:

```js
const result = false && 0;

console.log(result); // false
```

L'AND logico è utile per controllare più condizioni e assicurarsi che tutte siano vere prima di procedere:

```js
if (2 < 3 && 3 < 4) {
 console.log('The if block runs'); 
} else {
 console.log('The else block runs');
} 
```

Poiché `2 < 3` **e** `3 < 4`, viene eseguito il blocco `if` e compare `The if block runs`.

### OR logico (`||`)

Controlla se **almeno uno** degli operandi è truthy. Se il primo operando è truthy, restituisce quel valore:

```js
const result = 'This is truthy' || false;

console.log(result); // This is truthy
```

Se il primo è falsy ma il secondo è truthy, restituisce il secondo:

```js
const result = 0 || 'This is truthy';

console.log(result); // This is truthy
```

È comune usare l'OR logico nelle istruzioni `if/else`:

```js
let userInput;

if (userInput || 'Guest') {
 console.log('A user is present');
} else {
 console.log('No user detected');
}
```

Poiché a `userInput` non è stato assegnato alcun valore, vale `undefined`. La condizione controlla se `userInput` **oppure** la stringa `Guest` sono truthy: `Guest` lo è, quindi compare `A user is present`.

### Coalescenza nulla (`??`)

L'operatore di **coalescenza nulla** (`??`) è più specifico dell'OR e dell'AND logici: restituisce il valore a destra **solo se** quello a sinistra è `null` o `undefined`.

```js
const result = null ?? 'default';

console.log(result); // default
```

Poiché `null` è un valore "nullo" (*nullish*), viene restituita la stringa `default`. L'operatore è molto utile quando **solo** `null` e `undefined` devono far scattare un valore predefinito, mentre altri valori falsy come `0` o `false` devono restare validi. Esempio con le impostazioni di un utente:

```js
const userSettings = {
 theme: null,
 volume: 0,
 notifications: false,
};

let theme = userSettings.theme ?? 'light';
console.log(theme); // light
```

L'oggetto `userSettings` ha le proprietà `theme`, `volume` e `notifications`. Si accede a `theme` con la notazione a punto (`userSettings.theme`). Poiché il tema vale `null`, viene restituita la stringa `light`.

## L'istruzione `if`, `else if`, `else`

Le **istruzioni condizionali** permettono di prendere decisioni nel codice: il programma segue un percorso piuttosto che un altro in base a determinate condizioni. Gli strumenti sono `if`, `else if`, `else` e l'operatore ternario.

### `if`

L'istruzione `if` valuta una condizione e, se è `true` (truthy), esegue il blocco di codice successivo:

```js
if (ore > 10) {
  // fai qualcosa..
}
```

Esempio con valori truthy e falsy:

```js
if (null) {
  console.log("This will not run.");
}

if ("freeCodeCamp") {
  console.log("This will run.");
}
```

`null` è falsy, quindi il messaggio del primo blocco non viene mai stampato. La stringa `freeCodeCamp` è truthy e viene considerata `true` nel contesto booleano dell'`if`, quindi compare `This will run.`.

Esempio con un operatore di confronto, per verificare se un utente può votare:

```js
const age = 22;

if (age >= 18) {
 console.log("You're eligible to vote"); // You're eligible to vote
}
```

Poiché `age` vale `22`, la condizione è `true` (22 è maggiore o uguale a 18) e il messaggio viene stampato. Se `age` valesse `15`, la condizione sarebbe `false` e il messaggio non comparirebbe:

```js
const age = 15;

if (age >= 18) {
 console.log("You're eligible to vote"); // Code not running because age is less than 18
}
```

### `else`

Quando la condizione è `false` si può usare la clausola `else`:

```js
const age = 15;

if (age >= 18) {
 console.log("You're eligible to vote");
} else {
 console.log("You're not eligible to vote"); // You're not eligible to vote
}
```

Poiché 15 non è maggiore o uguale a 18, la condizione è `false` e viene eseguito il blocco `else`. In forma generale:

```js
if (ore > 10) {
  // fai qualcosa..
} else {
  // fai altro…
}
```

### `else if`

Per controllare più condizioni si usa il blocco `else if`, che permette al programma di scegliere tra più di due percorsi:

```js
const score = 87;

if (score >= 90) {
 console.log('You got an A'); 
} else if (score >= 80) {
 console.log('You got a B'); // You got a B
} else if (score >= 70) {
 console.log('You got a C');
} else {
 console.log('You failed! You need to study more!');
}
```

Poiché `score` vale `87`, viene stampato `You got a B`.

## L'operatore ternario

L'**operatore ternario** è un modo compatto di scrivere semplici istruzioni `if/else`. Ha tre parti: una condizione, un risultato se la condizione è vera e un risultato se è falsa.

```js
condition ? expressionIfTrue : expressionIfFalse;
```

Esempio con le temperature in gradi Celsius:

```js
const temperature = 30;
const weather = temperature > 25 ? 'sunny' : 'cool';

console.log(`It's a ${weather} day!`);
```

Se `temperature` è maggiore di `25`, il codice stampa `It's a sunny day!`; se è minore o uguale a `25`, stampa `It's a cool day!`.

### `if/else` o ternario?

- Il **ternario** si usa con una singola condizione o espressioni semplici, o quando serve una sintassi compatta per una logica semplice.
- Le istruzioni **`if/else`** si usano con condizioni complesse e più istruzioni: annidare più ternari rende il codice illeggibile.

## L'istruzione `switch`

Le istruzioni `switch` e le catene `if/else if/else` sono entrambe strutture di controllo del flusso che eseguono blocchi di codice diversi in base a certe condizioni, ma hanno caratteristiche e usi differenti.

Un'istruzione `switch` parte da un'espressione (la variabile di controllo), ne confronta il valore con una serie di clausole `case` ed esegue il blocco associato al primo `case` che corrisponde.

```js
switch (expression) {
  case value1:
    // code to be executed if expression === value1
    break;
  case value2:
    // code to be executed if expression === value2
    break;
  default:
    // code to be executed if expression doesn't match any case
}
```

- `default` contiene il codice da eseguire se l'espressione non corrisponde a nessun `case`.
- L'istruzione `break` alla fine di ogni `case` è fondamentale: indica al programma di uscire dallo `switch` dopo aver eseguito il caso corrispondente. Senza `break` il programma continuerebbe a eseguire i `case` successivi: questo comportamento si chiama **fall-through**.

> Nota: lo schema semplificato del PDF mostra un `switch` con tre `case` (di cui due con lo stesso numero) e la parola `caso`; è solo una struttura illustrativa. Qui si usa la sintassi corretta di sopra.

Lo `switch` si usa tipicamente per confrontare **una singola variabile** con più valori possibili. Esempio con i giorni della settimana:

```js
let dayOfWeek = 3; 

switch (dayOfWeek) {
    case 1:
        console.log("It's Monday! Time to start the week strong.");
        break;
    case 2:
        console.log("It's Tuesday! Keep the momentum going.");
        break;
    case 3:
        console.log("It's Wednesday! We're halfway there.");
        break;
    case 4:
        console.log("It's Thursday! Almost the weekend.");
        break;
    case 5:
        console.log("It's Friday! The weekend is near.");
        break;
    case 6:
        console.log("It's Saturday! Enjoy your weekend.");
        break;
    case 7:
        console.log("It's Sunday! Rest and recharge.");
        break;
    default:
        console.log("Invalid day! Please enter a number between 1 and 7.");
}
```

Con molti valori possibili per una sola variabile, lo `switch` può essere più leggibile e conciso.

### `switch` o `if/else if`?

Le catene `if/else if` sono più **flessibili**: possono valutare condizioni complesse e variabili diverse in ogni clausola, quindi si adattano a più scenari. Esempio in cui conviene un `if/else` rispetto a uno `switch`:

```js
let creditScore = 720; 
let annualIncome = 60000; 
let loanAmount = 200000; 

let eligibilityStatus;

if (creditScore >= 750 && annualIncome >= 80000) {
    eligibilityStatus = "Eligible for premium loan rates.";
} else if (creditScore >= 700 && annualIncome >= 50000) {
    eligibilityStatus = "Eligible for standard loan rates.";
} else if (creditScore >= 650 && annualIncome >= 40000) {
    eligibilityStatus = "Eligible for subprime loan rates.";
} else if (creditScore < 650) {
    eligibilityStatus = "Not eligible due to low credit score.";
} else {
    eligibilityStatus = "Not eligible due to insufficient income.";
}

console.log(eligibilityStatus);
```

Qui, dati il punteggio di credito e il reddito annuo di una persona, si verifica per quale tipo di prestito sia idonea. Poiché le valutazioni logiche sono più complesse e coinvolgono più variabili, è meglio un'istruzione `if/else` piuttosto che uno `switch`.

Va notato che lo `switch` di JavaScript usa il **confronto stretto** (`===`): non esegue coercizione di tipo, il che può essere un vantaggio in termini di prevedibilità e di bug sottili evitati.

In sintesi: lo `switch` è ideale per gestire molti valori possibili di una singola variabile, le catene `if/else if` offrono più flessibilità per condizioni complesse. La scelta dipende dalle esigenze specifiche del codice e dalle preferenze personali o del team.

## Riepilogo

- I booleani hanno solo due valori, `true` e `false`; i confronti producono booleani.
- Preferire `===` e `!==` a `==` e `!=` per evitare la coercizione di tipo.
- Valori falsy: `false`, `0`, `""`, `null`, `undefined`, `NaN`; tutti gli altri sono truthy.
- `&&` restituisce il primo valore falsy (o l'ultimo se sono tutti truthy), `||` restituisce il primo valore truthy, `??` restituisce il valore a destra solo se quello a sinistra è `null` o `undefined`.
- `if`, `else if`, `else` e ternario per le decisioni semplici; `switch` per confrontare una variabile con molti valori (con `break` per evitare il fall-through).
