# Scope, closure, hoisting e moduli

Questo modulo approfondisce il comportamento delle variabili e delle funzioni in JavaScript: la parola chiave `var`, l'*hoisting*, la gestione della memoria, le *closure*, i moduli, l'oggetto `arguments` e i parametri *rest*.

## La parola chiave `var` e perché se ne sconsiglia l'uso

`var` è uno dei modi originali di dichiarare le variabili: fa parte del linguaggio fin dall'inizio e per molti anni è stato il metodo principale. Con l'evoluzione di JavaScript e l'esperienza degli sviluppatori sono emersi alcuni svantaggi, che hanno portato nel 2015 all'introduzione di `let` e `const`.

### Scope di funzione o globale

Una variabile dichiarata con `var` ha **scope di funzione** o **scope globale**: dichiarata dentro una funzione, è accessibile solo in quella funzione; dichiarata fuori da qualsiasi funzione, diventa una variabile globale accessibile in tutto lo script. Questo comportamento può portare a risultati inattesi e rendere il codice più difficile da capire.

### Ridichiarazione

`var` permette di **ridichiarare** più volte la stessa variabile senza errori. Ciò può causare sovrascritture accidentali e rendere più difficile il debug.

```js
var num = 5;
console.log(num); // 5

// This is allowed and doesn't throw an error
var num = 10;
console.log(num); // 10
```

### Assenza di scope di blocco

Il problema più significativo è la mancanza di scope di blocco: le variabili dichiarate con `var` dentro un blocco (come un `if` o un ciclo `for`) restano accessibili **anche fuori** dal blocco.

```js
if (true) {
  var num = 5;
}
console.log(num); // 5
```

Questo può causare "fughe" di variabili e rendere il codice più soggetto a bug.

### Raccomandazione

Per questi motivi lo sviluppo JavaScript moderno ha in gran parte abbandonato `var` a favore di `let` e `const`, che offrono lo scope di blocco (più vicino a quello di molti altri linguaggi) e non permettono la ridichiarazione nello stesso scope, evitando sovrascritture accidentali. `var` fa ancora parte del linguaggio e funziona in tutti i browser, ma in generale si consiglia di usare `let` e `const`: regole di scope chiare, meno insidie e comportamento più prevedibile.

| | `var` | `let` / `const` |
|---|---|---|
| Scope | di funzione o globale | di blocco |
| Ridichiarazione nello stesso scope | consentita | non consentita |
| Accessibile fuori da un blocco `if` / ciclo | sì | no |

## Hoisting

L'**hoisting** è un comportamento di JavaScript che spesso confonde i principianti: capirlo aiuta a evitare bug sottili. In parole semplici, è il comportamento predefinito con cui JavaScript **sposta le dichiarazioni all'inizio del rispettivo scope** durante la fase di compilazione, prima dell'esecuzione del codice.

JavaScript lavora in due fasi: la **fase di compilazione** e la **fase di esecuzione**. Durante la compilazione il motore analizza il codice e predispone lo spazio in memoria per variabili e funzioni: qui entra in gioco l'hoisting.

### Hoisting delle variabili con `var`

Con `var`, JavaScript sposta in cima allo scope la **dichiarazione**, ma **non l'inizializzazione**. Una variabile può quindi essere usata prima di essere dichiarata, ma il suo valore sarà `undefined` finché non le viene assegnato un valore.

```js
console.log(x); // undefined
var x = 5;
console.log(x); // 5
```

Non si ottiene un errore ma `undefined`, perché la dichiarazione `var x` viene spostata in cima allo scope e l'assegnazione `x = 5` no. È come se il codice fosse riscritto così:

```js
var x;
console.log(x); // undefined
x = 5;
console.log(x); // 5
```

### Hoisting delle funzioni

Con le **dichiarazioni di funzione** (`function nome() {}`) vengono spostati in cima sia il nome sia il corpo. Si può quindi chiamare una funzione prima di averla dichiarata:

```js
sayHello(); // "Hello, World!"

function sayHello(){
  console.log("Hello, World!");
}
```

Questo non vale per le espressioni funzionali, che non si possono richiamare prima che l'interprete le raggiunga.

### `let` e `const` e la *temporal dead zone*

Con `let` e `const` (introdotte in ES6) l'hoisting funziona diversamente:

```js
console.log(y); // Throws a ReferenceError
let y = 10;
```

Queste dichiarazioni vengono "sollevate" ma **non inizializzate**, quindi non si può accedervi prima della dichiarazione effettiva nel codice. Questo intervallo si chiama **temporal dead zone** (zona morta temporale).

### Buone pratiche

Capire l'hoisting aiuta a scrivere codice più pulito e prevedibile, ma affidarsi a esso rende il codice più difficile da leggere e mantenere. La buona pratica è dichiarare le variabili in cima al loro scope e le funzioni prima di usarle, indipendentemente dall'hoisting: così il comportamento del codice è più esplicito e facile da capire per gli altri (e per se stessi in futuro).

## Gestione della memoria

Quando si esegue un programma, anche il codice JavaScript in un browser, serve memoria per conservare le informazioni con cui lavora: variabili, funzioni, oggetti, in pratica tutto ciò che il codice crea e usa. La **gestione della memoria** (*memory management*) è il processo che controlla questa memoria: la alloca quando serve e la libera quando non serve più.

In alcuni linguaggi gli sviluppatori devono gestirla manualmente, indicando esplicitamente quando allocare memoria per nuovi elementi e quando liberare quella non più necessaria. Ciò è potente ma insidioso: dimenticare di liberare la memoria può causare **memory leak** (perdite di memoria).

JavaScript usa invece una **gestione automatica della memoria**: è il motore JavaScript (nel browser) a occuparsi di allocazione e deallocazione, senza che occorra liberarla esplicitamente nel codice. Questo processo automatico si chiama spesso **garbage collection** ("raccolta dei rifiuti").

In sintesi, funziona così:

1. **Allocazione**: quando si creano variabili, oggetti o funzioni nel codice, la memoria per conservarli viene allocata automaticamente.
2. **Utilizzo**: la memoria allocata viene usata quando si lavora con quelle variabili, oggetti o funzioni.
3. **Rilascio**: il motore individua quando qualcosa in memoria non serve più. In generale, se il programma non ha più alcun modo di accedere a un dato, questo è considerato non più necessario. Periodicamente il *garbage collector* si avvia, trova la memoria non più necessaria e la libera, rendendola disponibile per usi futuri.

Capire il concetto resta importante, perché a volte si mantengono per errore riferimenti a cose che non servono più, impedendo al *garbage collector* di liberare quella memoria. Esempio:

```js
function createLargeArray() {
  let largeArray = new Array(1000000);
  return function() {
    console.log(largeArray.length);
  };
}

let printArrayLength = createLargeArray();
printArrayLength();
```

In questo codice, anche dopo la fine dell'esecuzione di `createLargeArray`, `largeArray` non può essere liberato dal *garbage collector* perché la funzione restituita vi ha ancora accesso. Si tratta di una **closure** (vedi sotto): le closure sono utili, ma a volte possono comportare un uso di memoria maggiore del previsto.

Da principiante non occorre preoccuparsi troppo dei dettagli: la garbage collection automatica si occupa della maggior parte delle cose. Andando avanti, però, conoscere questi concetti aiuta a scrivere codice più efficiente, soprattutto in applicazioni grandi o con risorse limitate. Buone pratiche, come evitare le variabili globali quando possibile e fare attenzione a ciò che le funzioni "catturano" (le closure), aiutano il motore JavaScript a gestire meglio la memoria.

## Closure

Le **closure** sono una delle funzionalità più potenti, e spesso fraintese, di JavaScript. In sostanza, una closure è una **funzione che ha accesso alle variabili del suo scope lessicale esterno, anche dopo che la funzione esterna è terminata**. Sembra complicato, ma è un concetto fondamentale che rende possibili molti schemi di programmazione avanzati.

### Un primo esempio

```js
function outerFunction(x) {
    let y = 10;
    function innerFunction(){
        console.log(x + y);
    }
    return innerFunction;
}

let closure = outerFunction(5);
closure(); // 15
```

`outerFunction` riceve il parametro `x` e definisce la variabile locale `y`; definisce poi `innerFunction`, che usa sia `x` sia `y`, e la restituisce. Chiamando `outerFunction(5)` si ottiene `innerFunction`, assegnata alla variabile `closure`. Quando poi si chiama `closure()`, questa ha ancora accesso a `x` e `y` di `outerFunction`, anche se quest'ultima ha già terminato l'esecuzione: è l'essenza di una closure.

La funzione interna mantiene un **riferimento al proprio ambiente lessicale esterno**, conservando l'accesso alle variabili di quell'ambiente anche dopo il completamento della funzione esterna.

### Variabili private: un contatore

Le closure sono particolarmente utili per creare **variabili e funzioni private**:

```js
function createCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

let counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
```

`createCounter` restituisce una funzione che incrementa e restituisce la variabile `count`. `count` non è accessibile direttamente dall'esterno di `createCounter`, ma la funzione restituita (la closure) vi ha accesso: a ogni chiamata di `counter()` il valore viene incrementato e restituito.

### Catturare più variabili

Una closure può catturare anche più variabili dallo scope esterno:

```js
function multiply(x) {
    return function (y) {
        return x * y;
    };
}

let double = multiply(2);
console.log(double(5)); // 10
```

La funzione interna cattura il parametro `x` di `multiply`. Chiamando `multiply(2)` si crea `double`, una funzione che moltiplica sempre per 2 il proprio argomento.

### Cattura per riferimento

Un aspetto importante: le closure catturano le variabili **per riferimento, non per valore**. Se il valore di una variabile catturata cambia, la closure vede il nuovo valore.

```js
function createIncrementer() {
    let count = 0;
    return function () {
        count++;
        console.log(count);
    };
}

let increment = createIncrementer();
increment(); // 1
increment(); // 2
```

A ogni chiamata di `increment` si lavora sempre sulla stessa variabile `count`, non su una copia del valore iniziale.

Le closure sono uno strumento potente: capirle e usarle bene migliora molto la capacità di scrivere codice pulito, efficiente e potente.

## Moduli

In JavaScript un **modulo** è un'unità di codice autonoma che incapsula funzioni, classi o variabili correlate. Si può pensare a un modulo come a un mattone dell'applicazione, simile a un capitolo di un libro: ogni modulo si concentra su una funzionalità specifica, rendendo il codice più organizzato, manutenibile e riutilizzabile. I moduli evitano i conflitti di nome e permettono di strutturare l'applicazione in parti separate ma collegate.

Il concetto di modulo è cambiato nel tempo, ma l'approccio più diffuso e supportato è il sistema di moduli **ES6** (ECMAScript 2015), che offre un modo standard per definire e usare moduli in diversi ambienti JavaScript.

### Esportare (`export`)

Per creare un modulo si scrive il codice in un file separato. Variabili, funzioni o classi che si vogliono rendere disponibili alle altre parti dell'applicazione vanno esportate esplicitamente con la parola chiave `export`. Esempio con un file `math.js`:

```js
export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

const PI = 3.14159;
export { PI };
```

Qui si esportano due funzioni (`add` e `subtract`) e una costante (`PI`). Da un singolo modulo si può esportare quanti elementi si vuole.

### Importare (`import`)

Per usare gli elementi esportati in un'altra parte dell'applicazione si usa `import`. Esempio in un file `app.js`:

```js
import { add, subtract, PI } from './math.js';

console.log(add(5, 3));        // Outputs: 8
console.log(subtract(10, 4));  // Outputs: 6
console.log(PI);               // Outputs: 3.14159
```

Si importano le funzioni e la costante necessarie dal modulo `math.js`. La parte `'./math.js'` indica a JavaScript dove trovare il file del modulo, rispetto al file corrente.

### Importare tutto con `*`

Per importare tutto ciò che un modulo esporta si usa l'asterisco (`*`):

```js
import * as Math from './math.js';

console.log(Math.add(5, 3));        // Outputs: 8
console.log(Math.subtract(10, 4));  // Outputs: 6
console.log(Math.PI);               // Outputs: 3.14159
```

Tutte le esportazioni di `math.js` vengono importate come proprietà di un oggetto chiamato `Math`.

### Esportazione predefinita (`export default`)

Un altro schema comune è l'**esportazione predefinita** (*default export*), usata di solito quando un modulo esporta principalmente una sola funzione. **Per ogni modulo si può avere una sola esportazione predefinita.**

```js
// In math.js
export default function multiply(a, b) {
    return a * b;
}

// In app.js
import multiply from './math.js';

console.log(multiply(4, 5));  // Outputs: 20
```

Quando si importa un'esportazione predefinita **non servono le parentesi graffe** e si può dare all'importazione il nome che si preferisce.

### Moduli nel browser

Per usare i moduli ES6 nel browser bisogna specificare `type="module"` nel tag `script`:

```html
<script type="module" src="app.js"></script>
```

I moduli sono un modo potente di organizzare e strutturare il codice: permettono di suddividere l'applicazione in parti più piccole e gestibili, favoriscono il riutilizzo e mantengono una netta separazione delle responsabilità. Costruendo applicazioni più grandi diventano uno strumento essenziale.

## L'oggetto `arguments`

Una funzione può essere dichiarata con un certo numero di parametri e richiamata con degli argomenti:

```js
// function definition
function getSum(num1, num2) {
  return num1 + num2;
}

// function call
getSum(3, 4); // 7
```

Cosa succede se la funzione viene chiamata con **più argomenti** di quelli che accetta?

```js
// function definition
function getSum(num1, num2) {
  return num1 + num2;
}

// function call with extra argument
console.log(getSum(3, 4, 5)); // 7
```

JavaScript non genera alcun errore: **ignora l'argomento in più** e somma solo `3` e `4`. Le funzioni che accettano un numero variabile di argomenti si chiamano **funzioni variadiche** (*variadic functions*).

Con le funzioni variadiche si può usare l'oggetto **`arguments`**, un oggetto *simile a un array* (*array-like*) che contiene i valori degli argomenti passati alla funzione:

```js
function logArgs() {
  for (const arg of arguments) {
    console.log(arg);
  }
}

logArgs(1, 2, 3);
// result:
// 1
// 2
// 3

logArgs("example"); // "example"
```

Poiché `arguments` è array-like, si può accedere a un argomento tramite il suo indice:

```js
function getArg() {
  return arguments[1];
}

console.log(getArg(2, 4, 6)); // 4
```

Con la proprietà `length` si ottiene il numero di argomenti con cui la funzione è stata chiamata:

```js
function getArgs() {
  return arguments.length;
}

console.log(getArgs("Example")); // 1
console.log(getArgs("Another", "Example")); // 2
```

Anche se sembra un vero array, `arguments` **non** ha i metodi integrati degli array, come `includes` o `push`. Per usarli bisogna prima convertirlo in un vero array, per esempio con `slice`, `Array.from()` o l'operatore *spread*:

```js
function hasCat() {
  return [...arguments].includes("cat");
}

console.log(hasCat("dog", "chicken", "cat")); // true
console.log(hasCat("dog", "chicken", "horse")); // false
```

Lavorare con `arguments` è possibile, ma le applicazioni JavaScript moderne usano normalmente la sintassi dei **parametri *rest***, descritta qui sotto.

## Parametri *rest*

I **parametri *rest*** (`...`) sono la soluzione moderna per gestire un numero variabile di argomenti. Ecco l'esempio precedente riscritto:

```js
function logArgs(...args) {
  for (const arg of args) {
    console.log(arg);
  }
}

logArgs(1, 2, 3);
// result:
// 1
// 2
// 3
```

Non si usa più direttamente l'oggetto `arguments`: l'ultimo parametro della definizione è preceduto da **tre punti** e tutti gli argomenti rimanenti vengono raccolti in un oggetto `Array`. Il parametro *rest* può avere il nome che si vuole, ma deve essere l'**ultimo** della definizione:

```js
function exampleFunction(a, b, ...restOfArgs) {
  // some code here
}

function anotherFunction(x, y, ...theArgs) {
  // some code here
}
```

### Restrizioni

1. Una definizione di funzione può avere **un solo** parametro *rest*. L'esempio seguente non è valido:

   ```js
   // Won't work

   function badFunction(...args, ...moreArgs) {
     // some code here
   }
   ```

2. Dopo il parametro *rest* **non sono ammesse virgole finali**: `function exampleFunction(a, b, ...restOfArgs, )` non è valido.

3. Il parametro *rest* **non può avere un valore predefinito**; altrimenti viene generato un `SyntaxError`:

   ```js
   function badFunction(...args = [1,2]){
     // some code here
   }
   ```

### Differenze rispetto a `arguments`

| | `arguments` | Parametro *rest* |
|---|---|---|
| Tipo | oggetto array-like, non un vero array | vero `Array` |
| Metodi degli array (`includes`, `push`, `pop`…) | non disponibili senza conversione | disponibili direttamente |

```js
function hasCat(...args) {
  return args.includes("cat");
}

console.log(hasCat("dog", "chicken", "cat")); // true
console.log(hasCat("dog", "chicken", "horse")); // false
```

## Riepilogo

- `var` ha scope di funzione, permette ridichiarazioni e non ha scope di blocco: oggi si preferiscono `let` e `const`.
- L'hoisting sposta le dichiarazioni in cima allo scope: `var` vale `undefined` prima dell'assegnazione, le dichiarazioni di funzione sono utilizzabili prima di essere dichiarate, `let`/`const` finiscono nella *temporal dead zone*.
- JavaScript gestisce la memoria automaticamente (garbage collection); le closure possono mantenere in vita dati più a lungo del previsto.
- Una closure è una funzione che conserva l'accesso al proprio ambiente lessicale esterno; cattura le variabili per riferimento.
- I moduli ES6 si esportano con `export` e si importano con `import`; un solo `export default` per modulo; nel browser serve `type="module"`.
- `arguments` è array-like; i parametri *rest* (`...args`) sono un vero array e vanno preferiti.
