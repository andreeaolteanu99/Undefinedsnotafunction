# Variabili e tipi di dato

## Tipi di dato

In JavaScript un **tipo di dato** (*data type*) è il genere di valore che si memorizza, per esempio un numero o un pezzo di testo. I tipi di dato permettono al programma di capire con che genere di dati sta lavorando.

Una **variabile** è un contenitore con un nome che memorizza un valore di un certo tipo, permettendo di richiamarlo e manipolarlo in tutto il codice. È un concetto simile a quello delle variabili in matematica (`x = 2`, `y = 4`, `x + y`): si creano nomi di variabile e si assegnano loro dei valori.

JavaScript ha diversi tipi di dato di base.

### Numeri (Number)

Il tipo **Number** rappresenta sia i numeri interi sia quelli in virgola mobile.

```js
// Esempi di numeri interi
console.log(3);
console.log(5);
console.log(-67);

// Esempi di numeri in virgola mobile (con la virgola decimale)
console.log(3.14);
console.log(7.2);
console.log(-14.5);
```

> **Nota.** `console.log()` è una funzione che scrive informazioni nella *console* del browser, usata per il debug. Il simbolo `//` introduce un commento: una nota ignorata durante l'esecuzione del codice.

### Stringhe (String)

Una **stringa** è una sequenza di caratteri, cioè testo, racchiusa tra apici. Si possono usare gli apici doppi o singoli:

```js
console.log("I love to code!");
console.log('I love to code!');
```

Le stringhe servono spesso per rappresentare nomi, etichette, messaggi di avviso e così via.

### Booleani (Boolean)

Un **booleano** può valere soltanto `true` o `false`. Un programma potrebbe, per esempio, verificare se un utente ha effettuato l'accesso (`true`) oppure no (`false`) e modificare la pagina di conseguenza: se l'utente è autenticato mostrerà la pagina principale, altrimenti quella di login.

### `undefined` e `null`

- `undefined` indica che una variabile è stata dichiarata ma non le è ancora stato assegnato un valore.
- `null` indica che alla variabile è stato assegnato intenzionalmente il valore "niente": non contiene alcun valore.

### Object, Symbol e BigInt

Gli ultimi tre tipi sono più complessi:

- **Object**: una raccolta di coppie chiave-valore, utile per raggruppare informazioni correlate.

  ```js
  {
    name: "Alice",
    age: 30
  };
  ```

- **Symbol**: un valore speciale, sempre unico e non modificabile, spesso usato per creare etichette o identificatori univoci per le proprietà.

  ```js
  Symbol('mySymbol');
  ```

- **BigInt**: serve per numeri molto grandi che superano il limite del tipo Number. Si crea aggiungendo `n` alla fine del numero.

  ```js
  1234567890123456789012345678901234567890n;
  ```

Symbol e BigInt sono meno usati, ma è comunque importante conoscerli.

### Riepilogo dei tipi (PDF)

| Tipo | Esempio |
|---|---|
| Numerico | `0.75` |
| Stringa | `"Ciao!"` |
| Booleano | `true` / `false` |

## Le variabili

Le variabili conservano temporaneamente le informazioni di cui lo script ha bisogno per svolgere il proprio lavoro. Il nome "variabile" è perfetto perché il valore può cambiare a ogni esecuzione del codice. Si possono immaginare come scatole che contengono valori: permettono di tenere traccia di numeri o testo e di richiamarli quando servono.

### Dichiarare una variabile con `let`

```js
let quantity;
```

- `let` è la **parola chiave**;
- `quantity` è il **nome** della variabile.

Finché non le viene assegnato un valore, la variabile restituisce `undefined`:

```js
let age;
console.log(age); // undefined
```

### Assegnare un valore

Per assegnare un valore si usa l'**operatore di assegnamento** `=`:

```js
let age = 25;
console.log(age); // 25
```

Il simbolo assomiglia al segno uguale, ma **non** verifica l'uguaglianza: per i confronti esistono operatori appositi. La prima assegnazione di un valore a una variabile si chiama **inizializzazione**.

### Riassegnare un valore

Con `let` si può dare un nuovo valore a una variabile che ne ha già uno (*riassegnazione*):

```js
let age = 25;
console.log(age); // 25
age = 30;
console.log(age); // 30
```

Nella riassegnazione basta indicare il nome della variabile: `let` non va ripetuto, perché la variabile è già stata dichiarata. È utile per aggiornare valori durante l'esecuzione, per esempio i punti in un gioco.

## `let` e `const`

Nel JavaScript moderno `let` e `const` sono i modi preferiti per dichiarare le variabili, ma si comportano in modo diverso.

### `let`

`let` dichiara variabili che possono essere aggiornate o riassegnate in seguito. È come un contenitore flessibile.

```js
let score = 10;
console.log(score); // 10
score = 20;
console.log(score); // 20
```

Si può dichiarare una variabile `let` senza assegnarle subito un valore e assegnarglielo dopo:

```js
let age;
console.log(age); // undefined
age = 25;
console.log(age); // 25
```

Una variabile `let` può essere riassegnata ma **non ridichiarata**:

```js
let age = 25;
let age = 90; // SyntaxError: Identifier 'age' has already been declared
```

Si usa `let` quando il valore cambierà durante l'esecuzione, per esempio un punteggio che varia.

### `const`

`const` dichiara variabili **costanti**: una volta assegnato un valore, non può essere riassegnato.

```js
const maxScore = 100;
console.log(maxScore); // 100
maxScore = 200; // Errore
```

Tentare di riassegnare una variabile `const` genera un errore nella console. Anche `const` non può essere ridichiarata.

Una variabile `const` deve essere inizializzata al momento della dichiarazione:

```js
const age; // Errore: Missing initializer in const declaration
```

Si usa `const` per valori che non devono cambiare per sbaglio, come valori di configurazione o impostazioni.

### `var`

Esiste anche la parola chiave `var`, ma oggi non è più consigliata. Assomiglia a `let`, ma ha una visibilità (*scope*) più ampia, che con maggiore probabilità causa problemi nel programma.

### Confronto

| | `let` | `const` |
|---|---|---|
| Riassegnazione | sì | no |
| Ridichiarazione | no | no |
| Inizializzazione obbligatoria alla dichiarazione | no | sì |

## Regole per i nomi delle variabili

I nomi delle variabili dovrebbero descrivere ciò che i dati rappresentano. Meglio `age` o `points` di `x`:

```js
// Nomi poco chiari
let x = 10;
let y = "John";

// Nomi chiari
let age = 10;
```

### Regole

- Il nome deve cominciare con una **lettera**, un **underscore** (`_`) o un **dollaro** (`$`). Non può cominciare con un numero.
- Non si possono usare `-` o `.` all'interno dei nomi.
- Si dovrebbero evitare caratteri speciali come `!` o `@`: meglio usare lettere, numeri, underscore o dollaro.
- Non si possono usare **parole chiave riservate** (come `let`, `const`, `function`, `return`, `abstract`, `boolean`, `byte`, `true`, `try`, `long`…), perché sono riservate al linguaggio.

```js
// Nomi validi
let age;
let _score;
let $total;

// Nome non valido
let 1stPlace; // comincia con un numero
```

### Distinzione tra maiuscole e minuscole

I nomi delle variabili sono *case-sensitive*: `age` e `Age` sono variabili diverse.

```js
let age = 25;
let Age = 30;
console.log(age); // 25
console.log(Age); // 30
```

### camelCase

Per questo è importante seguire una convenzione coerente come il **camelCase**: la prima parola è tutta minuscola e ogni parola successiva comincia con la maiuscola.

```js
let thisIsCamelCase;
let anotherExampleVariable;
let freeCodeCampStudents;
```

## Tipizzazione dinamica

JavaScript è un linguaggio a **tipizzazione dinamica**: non serve specificare il tipo di dato di una variabile quando la si dichiara. Il tipo è determinato dal valore assegnato mentre il programma è in esecuzione, e può cambiare nel corso del programma.

```js
let example = "Hello";
example = 42;

let data = 100;      // all'inizio è un numero
data = "New data";   // diventa una stringa
```

Questa flessibilità rende JavaScript più indulgente e comodo per scrivere script rapidi, ma può introdurre bug più difficili da individuare, soprattutto quando il programma cresce.

Nei linguaggi a **tipizzazione statica**, come C# o C++, il tipo va dichiarato alla creazione della variabile e non può cambiare:

```csharp
int data = 42;      // data deve restare sempre un intero
data = "Hello";     // in C# causerebbe un errore
```

La differenza è flessibilità contro sicurezza: i linguaggi dinamici offrono flessibilità a costo di possibili errori a tempo di esecuzione, quelli statici impongono regole più rigide che prevengono certi errori prima ancora dell'esecuzione, ma richiedono più dichiarazioni preventive e danno meno libertà.

## L'operatore `typeof`

L'operatore `typeof` restituisce, sotto forma di stringa, il tipo di una variabile o di un valore. È utile per il debug e per capire con che dati si sta lavorando.

```js
let num = 42;
console.log(typeof num); // "number"

let isUserLoggedIn = true;
console.log(typeof isUserLoggedIn); // "boolean"
```

### Il bug di `typeof null`

C'è una stranezza nota di JavaScript con `null`:

```js
let exampleVariable = null;
console.log(typeof exampleVariable); // "object"
```

Il risultato è `"object"`, e questo è considerato un bug del linguaggio fin dai suoi primi tempi: nelle prime implementazioni valori come `null` erano rappresentati come un tipo speciale di oggetto. Il comportamento è ormai parte del linguaggio e va semplicemente tenuto presente.
