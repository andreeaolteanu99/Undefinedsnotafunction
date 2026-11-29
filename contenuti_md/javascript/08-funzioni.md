# Funzioni

## Cos'è una funzione

Le **funzioni** sono blocchi di codice riutilizzabili che svolgono un compito specifico o calcolano un valore. Permettono di raggruppare tutte le istruzioni necessarie per portare a termine un determinato compito. Si possono immaginare come una macchina che riceve dei dati in ingresso, li elabora e produce un risultato in uscita.

Alcuni punti chiave:

- le istruzioni di una funzione **non vengono eseguite a ogni caricamento della pagina**, ma ogni volta che la funzione viene **richiamata**;
- alcune funzioni hanno bisogno di ricevere delle informazioni per svolgere il loro compito: queste informazioni passate alla funzione sono i **parametri**;
- quando ci si aspetta che una funzione restituisca una risposta, questa si chiama **valore restituito** (*return value*).

[GRAFICO / IMMAGINE: schema di una funzione come "macchina": input (parametri) → istruzioni → output (valore restituito)]

## Dichiarare una funzione

Una funzione si **dichiara** con la parola chiave `function`, seguita dal nome, da una coppia di parentesi tonde e dal corpo tra parentesi graffe:

```js
function greet() {
  console.log("Hello, Jessica!");
}
```

In questo esempio abbiamo dichiarato una funzione chiamata `greet`, che stampa nella console il messaggio `Hello, Jessica!`. Se eseguissimo solo questo codice, il messaggio **non** comparirebbe: la funzione, infatti, va anche richiamata.

## Richiamare una funzione

La **chiamata** (o **invocazione**) di una funzione è il momento in cui la funzione viene realmente utilizzata ed eseguita. Per richiamarla si scrive il nome della funzione seguito da una coppia di parentesi tonde:

```js
function greet() {
  console.log("Hello, Jessica!");
}

greet(); // "Hello, Jessica!"
```

Ora il messaggio compare nella console.

## Parametri e argomenti

Cosa fare se si vuole salutare una persona diversa, per esempio `Hello, Nick!` o `Hello, Anna!`? Non conviene scrivere una funzione nuova per ogni utente: si crea invece una funzione riutilizzabile con **parametri** e **argomenti**.

- I **parametri** fanno da segnaposto per i valori che verranno passati alla funzione quando viene richiamata: permettono alla funzione di accettare dati in ingresso e di lavorarci.
- Gli **argomenti** sono i valori effettivi passati alla funzione al momento della chiamata.

```js
function greet(name) {
  console.log("Hello, " + name + "!");
}

greet("Alice"); // Hello, Alice!
greet("Nick"); // Hello, Nick!
```

Qui `name` è il parametro, mentre le stringhe `"Alice"` e `"Nick"` sono gli argomenti. Si ottiene così una funzione riutilizzabile decine di volte con argomenti diversi.

Una funzione può avere più parametri, separati da virgole. Esempio dal materiale del corso: una funzione che calcola l'area di un rettangolo.

```js
function getArea(altezza, larghezza) {
  return altezza * larghezza;
}

getArea(5, 4);
```

## Valori di ritorno

Quando una funzione termina l'esecuzione restituisce sempre un valore. Per impostazione predefinita il valore restituito è `undefined`:

```js
function doSomething() {
  console.log("Doing something...");
}

let result = doSomething();
console.log(result); // undefined
```

Per far restituire un valore specifico alla funzione si usa l'istruzione `return`. Esempio che restituisce la somma di due valori:

```js
function calculateSum(num1, num2) {
  return num1 + num2;
}

console.log(calculateSum(3, 4)); // 7
```

Si usa spesso `return` perché il valore restituito dalla funzione può essere riutilizzato più avanti nel codice.

## Funzioni anonime ed espressioni funzionali

Finora abbiamo usato **funzioni con nome**, ma si può creare anche una **funzione anonima**: una funzione senza nome, che si può assegnare a una variabile.

```js
const sum = function (num1, num2) {
  return num1 + num2;
};

console.log(sum(3, 4)); // 7
```

Qui la variabile `const` chiamata `sum` contiene una funzione anonima che restituisce la somma di `num1` e `num2`. Richiamando `sum` e passando `3` e `4` si ottiene `7`.

Questo tipo di dichiarazione è detto **espressione funzionale** (*function expression*). Nel materiale del corso è mostrato anche con una funzione dotata di nome e `var`:

```js
var area = function getArea(altezza, larghezza) {
  return altezza * larghezza;
}

var size = area(5, 4);
```

> **Attenzione:** un'espressione funzionale **non può essere richiamata prima che l'interprete l'abbia raggiunta** nel codice. Questo la distingue dalla dichiarazione di funzione.

## Parametri predefiniti

Le funzioni supportano i **parametri predefiniti** (*default parameters*), cioè valori di default che vengono usati se la funzione viene chiamata senza un argomento per quel parametro:

```js
function greetings(name = "Guest") {
  console.log("Hello, " + name + "!");
}

greetings(); // Hello, Guest!
greetings("Anna"); // Hello, Anna!
```

Se non si passa alcun argomento per `name`, il suo valore predefinito è `Guest`.

## Funzioni freccia (*arrow functions*)

Oltre alla sintassi classica, in JavaScript si possono scrivere le funzioni come **espressioni di funzione freccia**. Partiamo dalla sintassi tradizionale:

```js
function greetings(name) {
  console.log("Hello, " + name + "!");
}
```

La stessa funzione, riscritta come funzione freccia:

```js
const greetings = (name) => {
  console.log("Hello, " + name + "!");
};
```

Si crea una variabile `const` chiamata `greetings` e le si assegna una funzione anonima. Rispetto alla sintassi classica manca la parola chiave `function` e compare la freccia (`=>`) tra il parametro `name` e il corpo della funzione.

### Varianti di sintassi

- **Un solo parametro**: le parentesi si possono omettere.

  ```js
  const greetings = name => {
    console.log("Hello, " + name + "!");
  };
  ```

- **Nessun parametro**: le parentesi sono **obbligatorie**.

  ```js
  const greetings = () => {
    console.log("Hello");
  };
  ```

- **Corpo di una sola riga**: si possono omettere le parentesi graffe.

  ```js
  const greetings = name => console.log("Hello, " + name + "!");
  ```

Eliminare parentesi e graffe **non funziona** con la sintassi delle funzioni classiche: il codice seguente produce errori di sintassi. Le funzioni su una sola riga funzionano solo con la sintassi a freccia.

```js
// This will produce syntax errors 
function greetings name console.log("Hello, " + name + "!");
```

### `return` implicito

Esempio di funzione freccia che calcola un'area:

```js
const calculateArea = (width, height) => {
  const area = width * height;
  return area;
};

console.log(calculateArea(5, 3)); // 15
```

Si può semplificare restituendo direttamente il calcolo:

```js
const calculateArea = (width, height) => {
  return width * height;
};

console.log(calculateArea(5, 3)); // 15
```

Togliendo le graffe e lasciando `return` sulla stessa riga si ottiene l'errore `Uncaught SyntaxError: Unexpected token 'return'`:

```js
const calculateArea = (width, height) => return width * height;
```

Per eliminare l'errore bisogna togliere anche `return`: la funzione restituirà comunque il risultato in modo **implicito**.

```js
const calculateArea = (width, height) => width * height;
```

### Quando usare le funzioni freccia

Dipende. Molti sviluppatori le usano in modo coerente nei progetti personali; quando si lavora in team, la scelta dipende di solito da cosa usa già il codice esistente (funzioni classiche o funzioni freccia). Una differenza pratica da tenere presente (*Integrazione editoriale.*): le funzioni freccia **non hanno un proprio `this`** e non si possono usare come costruttori con `new`; per questo non sono adatte come metodi di oggetti che usano `this`, mentre sono comode come callback brevi.

## Visibilità delle variabili (*scope*)

Il punto in cui si dichiara una variabile influenza la posizione in cui può essere utilizzata nel codice. Lo **scope** (campo di visibilità) indica la visibilità e l'accessibilità delle variabili nelle diverse parti del codice: stabilisce dove una variabile può essere letta o modificata. Capire lo scope è fondamentale per scrivere codice pulito, efficiente e privo di bug.

I tipi principali sono tre: **globale**, **locale** (di funzione) e **di blocco**.

| Tipo di scope | Dove vale | Note |
|---|---|---|
| Globale | in tutto il programma | maggiore utilizzo della memoria; da usare con parsimonia |
| Locale (di funzione) | solo dentro la funzione | minore utilizzo della memoria |
| Di blocco | solo dentro le parentesi graffe `{}` | introdotto con `let` e `const` (ES6) |

### Scope globale

È lo scope più esterno di un programma JavaScript. Le variabili dichiarate nello scope globale (**variabili globali**) sono accessibili da qualsiasi punto del codice, anche all'interno di funzioni e blocchi. Possono essere comode, ma vanno usate con parsimonia perché possono causare **conflitti di nome** e rendere il codice più difficile da mantenere.

```js
let globalVar = "I'm a global variable";

function printGlobalVar() {
    console.log(globalVar);
}

printGlobalVar(); // "I'm a global variable"
```

`globalVar` è dichiarata nello scope globale ed è accessibile anche dentro la funzione `printGlobalVar`.

### Scope locale

Le variabili con **scope locale** sono accessibili solo all'interno di una funzione.

```js
function greet() {
    let message = "Hello, local scope!";
    console.log(message);
}

greet(); // "Hello, local scope!"
// console.log(message); // This will throw an error
```

`message` è una variabile locale della funzione `greet`: si può usare al suo interno, mentre tentare di accedervi dall'esterno genera un errore.

### Scope di blocco

Lo **scope di blocco** è stato introdotto con le parole chiave `let` e `const` in ES6. Un **blocco** è una qualsiasi porzione di codice racchiusa tra parentesi graffe `{}`, come in un'istruzione `if` o in un ciclo `for` o `while`.

Le variabili dichiarate con `let` o `const` all'interno di un blocco sono accessibili solo in quel blocco:

```js
if (true) {
    let blockVar = "I'm in a block";
    console.log(blockVar); // "I'm in a block"
}
console.log(blockVar); // This will throw an error
```

`blockVar` è accessibile solo dentro il blocco `if`: tentare di usarla fuori genera un errore.

### Buone pratiche

- Le variabili globali vanno usate con parsimonia: possono causare conflitti di nome e rendere il codice più difficile da mantenere.
- Le variabili locali tengono isolate le diverse parti del codice, il che è particolarmente utile nei programmi più grandi.
- Lo scope di blocco con `let` e `const` offre un controllo ancora più fine sull'accessibilità delle variabili, aiutando a prevenire errori e a rendere il codice più prevedibile.

## Richiamare una funzione da HTML

Una funzione JavaScript può essere richiamata direttamente da un elemento HTML, per esempio da un pulsante, con un attributo come `onclick`:

```html
<input type="button" value="clicca qui" onclick="Saluta()">
```

```js
function Saluta() { alert('Hello World'); }
```

> Nota: nel PDF la funzione è scritta con una sintassi non valida (`Saluta () { alert (‘Hello World’) ;}`, senza la parola chiave `function`); qui è riportata nella forma corretta.

## Riepilogo

- Le funzioni sono blocchi di codice riutilizzabili: si **dichiarano** e si **richiamano**.
- I **parametri** sono i segnaposto nella dichiarazione, gli **argomenti** i valori passati alla chiamata.
- `return` restituisce un valore; senza `return` la funzione restituisce `undefined`.
- Funzioni anonime, espressioni funzionali e funzioni freccia sono modi alternativi di definire funzioni; i parametri predefiniti forniscono un valore di riserva.
- Lo scope (globale, locale, di blocco) determina dove una variabile è visibile.
