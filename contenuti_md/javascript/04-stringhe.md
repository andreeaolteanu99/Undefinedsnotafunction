# Stringhe

## Cos'è una stringa

In JavaScript una **stringa** è una sequenza di caratteri usata per rappresentare testo. Le stringhe sono uno dei tipi di dato **primitivi** del linguaggio, insieme a numeri, booleani, `null` e `undefined`.

Per crearla si usano apici singoli (`'`) o doppi (`"`):

```js
let singleQuotes = 'This is a string';
console.log(singleQuotes);
let doubleQuotes = "This is also a string";
console.log(doubleQuotes);
```

Si può scegliere l'uno o l'altro, ma è importante essere **coerenti**: se una stringa inizia con un apice singolo deve finire con un apice singolo, e lo stesso vale per gli apici doppi. L'esempio seguente genera un errore, perché inizia con un apice doppio e finisce con uno singolo:

```js
const improperStr = "Do not do this';
```

### Immutabilità

Le stringhe sono **immutabili**: una volta create, non si possono modificare. Non è possibile cambiare direttamente i singoli caratteri; per ottenere una stringa diversa bisogna crearne una nuova. Provare a cambiare il primo carattere non funziona:

```js
let developer = "Jessica";
developer[0] = "M"; // non modifica la stringa
```

Per cambiare il valore si assegna alla variabile una stringa completamente nuova:

```js
let developer = "Jessica";
console.log(developer);
developer = "Quincy";
console.log(developer);
```

## Concatenazione

Unire più pezzi di testo si chiama **concatenazione**. Si può fare con l'operatore `+`, con l'operatore `+=` o con il metodo `concat()`.

### Operatore `+`

Il modo più semplice e frequente: permette di unire più stringhe, oppure stringhe e variabili che contengono testo.

```js
let firstName = "John";
let lastName = "Doe";

let fullName = firstName + " " + lastName;
console.log(fullName); // John Doe
```

Qui abbiamo concatenato `firstName` e `lastName` con uno spazio (`" "`) in mezzo. Lo svantaggio è che, se non si gestiscono con attenzione gli spazi, si possono avere problemi:

```js
let fullName = firstName + lastName;
console.log(fullName); // JohnDoe
```

Quando si usa `+` bisogna quindi controllare sempre di non aver dimenticato spazi.

### Operatore `+=`

Serve ad aggiungere testo a una stringa esistente, utile per costruire una stringa a poco a poco:

```js
let greeting = 'Hello';
greeting += ', John!';

console.log(greeting); // Hello, John!
```

Poiché le stringhe sono immutabili, la stringa originale `Hello` non viene modificata: `greeting` passa a riferirsi alla nuova stringa `Hello, John!`.

### Metodo `concat()`

Prima di vederlo, due definizioni:

- una **funzione** è un blocco di codice riutilizzabile che svolge un compito specifico e può essere chiamato con input diversi;
- un **metodo** è un tipo di funzione associata a un oggetto, cioè opera sui dati contenuti in quell'oggetto.

JavaScript ha decine di metodi, come `concat()`:

```js
let str1 = 'Hello';
let str2 = 'World';

let result = str1.concat(' ', str2);
console.log(result); // Hello World
```

### Quando usare cosa

- `+` è ideale per concatenazioni semplici, con poche stringhe o variabili;
- `+=` è utile per costruire una stringa passo dopo passo;
- `concat()` è comodo per unire più stringhe insieme.

## Accedere ai caratteri: notazione a parentesi

Una stringa è una sequenza di caratteri e ogni carattere si può leggere con la **notazione a parentesi quadre** (`[]`) indicando la sua posizione, detta **indice**. L'indice parte da **zero**: il primo carattere ha indice 0, il secondo indice 1, e così via. Nella stringa `hello`, `h` ha indice 0, `e` indice 1, `l` indice 2…

```js
let greeting = "hello";
console.log(greeting[1]); // "e"
```

### Ultimo carattere

La proprietà `length` indica quanti caratteri contiene la stringa; per l'ultimo carattere si sottrae uno alla lunghezza:

```js
let greeting = "hello";
console.log(greeting[greeting.length - 1]); // "o"
```

La lunghezza di `hello` è 5 e l'ultimo carattere (`o`) ha indice 4, cioè 5 − 1.

### Più caratteri

```js
let greeting = "hello";
let firstTwo = greeting[0] + greeting[1]; // "he"
console.log(firstTwo);
```

La notazione a parentesi è utile per accedere a caratteri specifici, per esempio per estrarre le iniziali di un nome o controllare una lettera in una validazione.

## Newline e caratteri di escape

A volte bisogna inserire in una stringa caratteri speciali che il motore JavaScript potrebbe interpretare male. I due casi più comuni sono creare una **nuova riga** e fare l'**escape** di certi caratteri, come gli apici.

### Andare a capo con `\n`

La **sequenza di escape** `\n` inserisce un'interruzione di riga:

```js
let poem = "Roses are red,\nViolets are blue,\nJavaScript is fun,\nAnd so are you.";
console.log(poem);
```

### Escape dei caratteri

Alcuni caratteri sono usati da JavaScript per altri scopi, come gli apici. Se si usano senza escape dentro una stringa, JavaScript pensa che la stringa sia finita e si ha un errore:

```js
let statement = "She said, "Hello!""; // errore
```

Per risolvere si antepone una barra rovesciata (`\`) agli apici interni:

```js
let statement = "She said, \"Hello!\"";
console.log(statement); // She said, "Hello!"
```

La barra rovesciata dice a JavaScript di trattare l'apice come carattere letterale. Si può fare l'escape anche di altri caratteri speciali: la barra rovesciata stessa (`\\`) o l'apice singolo dentro una stringa delimitata da apici singoli (`\'`):

```js
let quote = 'It\'s a beautiful day!';
console.log(quote); // It's a beautiful day!
```

Newline ed escape sono essenziali per formattare l'output e gestire i caratteri speciali: evitano errori e fanno apparire il testo esattamente come voluto.

## Template literal e interpolazione

I **template literal** sono un modo potente e flessibile di lavorare con le stringhe. Invece di apici singoli o doppi usano i **backtick** (`` ` ``). Permettono di inserire direttamente variabili ed espressioni nella stringa (**interpolazione di stringhe**) e di scrivere stringhe su più righe.

```js
const name = "Alice";
const greeting = `Hello, ${name}!`;

console.log(greeting);
```

La sintassi `${name}` inserisce nella stringa il valore della variabile `name`. È un grande miglioramento rispetto al vecchio metodo di concatenare stringhe e variabili con `+`:

```js
// Con la concatenazione
const name = "Alice";
const age = 25;
const message = "My name is " + name + " and I am " + age + " years old.";
console.log(message);

// Con i template literal
const message2 = `My name is ${name} and I am ${age} years old.`;
console.log(message2);
```

L'interpolazione è molto più pulita e leggibile, soprattutto con molte variabili.

### Stringhe su più righe

Con le stringhe normali servirebbe `\n`; con i template literal basta scrivere su più righe e la formattazione viene mantenuta:

```js
let poem = `Roses are red,
Violets are blue,
JavaScript is fun,
And so are you.`;

console.log(poem);
```

### Espressioni

Dentro `${ }` si possono inserire anche espressioni JavaScript:

```js
const song = "Bohemian Rhapsody";
const score = 9.5;
const highestScore = 10;
const output = `One of my favorite songs is "${song}". I rated it ${
  (score / highestScore) * 100
}%.`;
console.log(output);
```

I template literal sono utili per includere variabili o espressioni, formattare stringhe complesse e lavorare con testo su più righe, in modo più conciso e leggibile della concatenazione.

## Cercare una sottostringa

Una **sottostringa** è una sequenza di caratteri contenuta in una stringa più grande: in `hello world`, `hello` e `world` sono sottostringhe.

### `indexOf()`

Restituisce l'indice della **prima occorrenza** della sottostringa; se non la trova restituisce `-1`. Accetta due argomenti: la sottostringa da cercare e, facoltativamente, la posizione da cui iniziare (se omessa, parte dall'inizio).

> Un **argomento** è un valore che si passa a una funzione o a un metodo quando lo si chiama, per permettergli di svolgere il compito con quella specifica informazione.

```js
let sentence = "JavaScript is awesome!";
let position = sentence.indexOf("awesome!");
console.log(position); // 14
```

Se la sottostringa non c'è:

```js
let position = sentence.indexOf("fantastic");
console.log(position); // -1
```

Con il secondo argomento si sceglie da dove iniziare la ricerca:

```js
let sentence = "JavaScript is awesome, and JavaScript is powerful!";
let position = sentence.indexOf("JavaScript", 10);
console.log(position); // 27
```

La ricerca parte dal decimo carattere, quindi trova la seconda occorrenza, all'indice 27.

`indexOf()` è **sensibile alle maiuscole**:

```js
console.log("freeCodeCamp".indexOf("F")); // -1
```

## Verificare se contiene una sottostringa: `includes()`

`includes()` restituisce `true` se la sottostringa è presente, altrimenti `false`.

```js
string.includes(searchValue);
```

```js
let phrase = "JavaScript is awesome!";
let result = phrase.includes("awesome");

console.log(result);  // true
```

È **sensibile alle maiuscole**:

```js
let result = phrase.includes("Awesome");
console.log(result);  // false
```

Con un secondo parametro si indica la posizione da cui iniziare:

```js
let text = "Hello, JavaScript world!";
let result = text.includes("JavaScript", 7);

console.log(result);  // true
```

`includes()` restituisce solo `true` o `false`: non dice dove si trova la sottostringa né quante volte compare. Per questo livello di dettaglio è più adatto `indexOf()`.

## Estrarre una sottostringa: `slice()`

`slice()` estrae una porzione di stringa e restituisce una **nuova stringa**, senza modificare l'originale. Ha due parametri: l'indice di inizio e, facoltativamente, l'indice di fine.

```js
string.slice(startIndex, endIndex);
```

`startIndex` è la posizione da cui inizia l'estrazione; `endIndex` è dove finisce (**escluso**). Se `endIndex` manca, `slice()` estrae fino alla fine della stringa.

```js
let message = "Hello, world!";
let greeting = message.slice(0, 5);

console.log(greeting);  // Hello
```

`slice(0, 5)` estrae dall'indice 0 fino all'indice 5 escluso.

Senza secondo parametro:

```js
let world = message.slice(7);
console.log(world);  // world!
```

Con **indici negativi** si conta a ritroso dalla fine:

```js
let message = "JavaScript is fun!";
let lastWord = message.slice(-4);

console.log(lastWord);  // fun!
```

Per estrarre una parte centrale si indicano inizio e fine:

```js
let message = "I love JavaScript!";
let language = message.slice(7, 17);

console.log(language);  // JavaScript
```

Con indici positivi, negativi o omessi, `slice()` si adatta a molte situazioni senza alterare la stringa originale.

## Maiuscole e minuscole

Due metodi integrati cambiano la capitalizzazione del testo, entrambi restituiscono una **nuova stringa** lasciando intatta l'originale:

- `toUpperCase()` converte tutti i caratteri in maiuscolo;
- `toLowerCase()` converte tutti i caratteri in minuscolo.

```js
let greeting = "Hello, World!";
let uppercaseGreeting = greeting.toUpperCase();
console.log(uppercaseGreeting);  // "HELLO, WORLD!"

let shout = "I AM LEARNING JAVASCRIPT!";
let lowercaseShout = shout.toLowerCase();
console.log(lowercaseShout);  // "i am learning javascript!"
```

Sono utili per standardizzare l'input, fare confronti senza distinzione tra maiuscole e minuscole e garantire coerenza grafica.

## Eliminare gli spazi: `trim()`

Gli spazi non voluti all'inizio o alla fine di una stringa possono interferire con confronti, salvataggio o visualizzazione. Per **whitespace** si intendono spazi, tabulazioni e interruzioni di riga, caratteri non visibili.

- `trim()` rimuove gli spazi sia all'inizio sia alla fine;
- `trimStart()` li rimuove solo all'inizio;
- `trimEnd()` li rimuove solo alla fine.

```js
let message = "   Hello!   ";
console.log(message);              // "   Hello!   "
console.log(message.trim());       // "Hello!"
console.log(message.trimStart());  // "Hello!   "
console.log(message.trimEnd());    // "   Hello!"
```

`trim()` non tocca gli spazi **interni** alla stringa, per esempio tra le parole.

## Sostituire parti di stringa: `replace()`

`replace()` cerca un valore in una stringa e lo sostituisce con un altro. Restituisce una nuova stringa, perché le stringhe sono immutabili.

```js
string.replace(searchValue, newValue);
```

`searchValue` può essere una stringa o un'**espressione regolare** (che descrive pattern di testo); `newValue` è il valore che la sostituisce.

```js
let text = "I love JavaScript!";
let newText = text.replace("JavaScript", "coding");
console.log(newText);  // "I love coding!"
```

È **sensibile alle maiuscole**:

```js
let sentence = "I enjoy working with JavaScript.";
let updatedSentence = sentence.replace("javascript", "coding");
console.log(updatedSentence);  // "I enjoy working with JavaScript." (nessuna sostituzione)
```

Per impostazione predefinita sostituisce **solo la prima occorrenza**:

```js
let phrase = "Hello, world! Welcome to the world of coding.";
let updatedPhrase = phrase.replace("world", "universe");
console.log(updatedPhrase);  // "Hello, universe! Welcome to the world of coding."
```

## Ripetere una stringa: `repeat()`

`repeat()` ripete una stringa un numero di volte specificato:

```js
string.repeat(count);
```

```js
let word = "Hello!";
let repeatedWord = word.repeat(3);
console.log(repeatedWord);  // "Hello!Hello!Hello!"
```

Eccezioni e limiti:

- `count` deve essere un numero **non negativo**: con un numero negativo si ottiene un `RangeError`.

  ```js
  console.log("Test".repeat(-1));  // RangeError: Invalid count value
  ```

- `count` deve essere un numero **finito**: con `Infinity` (il valore speciale che rappresenta una quantità infinita) si ottiene ancora un `RangeError`.

  ```js
  console.log("Test".repeat(Infinity));  // RangeError: Invalid count value
  ```

- se `count` non è intero (per esempio `2.5`), viene **arrotondato per difetto**:

  ```js
  console.log("Test".repeat(2.5));  // "TestTest"
  ```

- con `0` il risultato è una stringa vuota:

  ```js
  console.log("Test".repeat(0));  // ""
  ```

Il valore può anche essere contenuto in una variabile, utile quando il numero di ripetizioni dipende dall'input dell'utente:

```js
let count = 4;
let word = "Test";
let repeatedWord = word.repeat(count);
console.log(repeatedWord); // TestTestTestTest
```

`repeat()` evita di scrivere cicli o codice più complesso per duplicare del testo.

## ASCII, `charCodeAt()` e `fromCharCode()`

I computer rappresentano i caratteri come numeri. **ASCII** (*American Standard Code for Information Interchange*) è uno standard di codifica dei caratteri che assegna a ogni carattere un valore numerico riconosciuto universalmente dalle macchine. Per esempio la `A` maiuscola è 65 e la `a` minuscola è 97.

Lo standard copre 128 caratteri:

- lettere maiuscole e minuscole inglesi (A-Z, a-z);
- numeri (0-9);
- segni di punteggiatura e simboli comuni (`!`, `@`, `#`…);
- caratteri di controllo (come newline e tabulazione).

Internamente le stringhe JavaScript usano **Unicode (UTF-16)**, ma i valori ASCII coincidono con i primi 128 caratteri Unicode: per questo gli esempi basati su ASCII funzionano in JavaScript.

### `charCodeAt()`

Restituisce il codice numerico (unità di codice UTF-16) del carattere all'indice indicato; per i primi 128 caratteri coincide con il codice ASCII.

```js
let letter = "A";
console.log(letter.charCodeAt(0));  // 65

let symbol = "!";
console.log(symbol.charCodeAt(0));  // 33
```

### `String.fromCharCode()`

Fa l'operazione inversa: converte un codice numerico nel carattere corrispondente.

```js
let char = String.fromCharCode(65);
console.log(char);  // A

let char2 = String.fromCharCode(97);
console.log(char2); // a
```

Questi metodi sono utili per manipolare o confrontare caratteri in base al loro codice: per esempio con `charCodeAt()` si può controllare se un carattere è maiuscolo, minuscolo o una cifra, mentre `fromCharCode()` permette di generare caratteri a partire dai codici ASCII.

## Oggetto String e primitiva String

Finora si sono usati **letterali stringa**:

```js
const greeting = "Hello, World!";
```

JavaScript ha però anche gli **oggetti String**. Entrambi gestiscono testo, ma funzionano in modo diverso "sotto il cofano". Un oggetto String si crea con la funzione costruttore `String`, che avvolge il valore primitivo in un oggetto:

```js
const greetingObject = new String("Hello, World!");

console.log(typeof greetingObject); // "object"
```

`typeof` restituisce `object` invece di `string`.

Ci si può chiedere come sia possibile usare proprietà come `.length` su una stringa primitiva: quando lo si fa, JavaScript **avvolge temporaneamente** la primitiva in un oggetto String per eseguire l'operazione. Per questo funzionano anche metodi come `repeat()`, `concat()` e `slice()`. Questi metodi e proprietà si chiamano *metodi di istanza*, *proprietà di istanza* e *metodi statici*.

Le stringhe primitive sono in genere più efficienti in termini di memoria e prestazioni rispetto agli oggetti String. Nel codice si lavora quasi sempre con le primitive, ma è utile sapere come funzionano gli oggetti String.

## Il metodo `toString()`

`toString()` converte un valore nella sua rappresentazione sotto forma di stringa. Si può usare con numeri, booleani, array e oggetti. L'uso più comune è convertire un numero:

```js
const num = 10;
console.log(num.toString()); // "10"
```

Accetta una **radice** (*radix*) facoltativa, un numero da 2 a 36 che indica la base: 2 per il binario, 8 per l'ottale. Se omessa è 10 (decimale).

```js
const num = 10;
console.log(num.toString(2)); // "1010"
```

Il risultato `1010` è la rappresentazione binaria del numero decimale 10.

Con gli **array** `toString()` converte ogni elemento in stringa e li unisce con virgole:

```js
const arr = [1, 2, 3];
console.log(arr.toString()); // "1,2,3"
```

Con gli **oggetti** il risultato non è una versione testuale delle proprietà:

```js
const person = {
  name: "John",
  age: 30,
  isStudent: true
};

console.log(person.toString()); // "[object Object]"
```

Si ottiene la rappresentazione predefinita `[object Object]`. Per avere una versione testuale delle proprietà serve `JSON.stringify()`.

Capire come `toString()` si comporta con i diversi tipi di dato, e come personalizzarlo per i propri oggetti, migliora molto la capacità di manipolare e mostrare i dati.

## Riepilogo dei metodi

| Metodo | Cosa fa | Modifica l'originale? |
|---|---|---|
| `concat()` | unisce stringhe | no (restituisce una nuova stringa) |
| `indexOf()` | indice della prima occorrenza, `-1` se assente | no |
| `includes()` | `true`/`false` se contiene la sottostringa | no |
| `slice()` | estrae una porzione | no |
| `toUpperCase()` / `toLowerCase()` | cambia le maiuscole | no |
| `trim()` / `trimStart()` / `trimEnd()` | elimina gli spazi | no |
| `replace()` | sostituisce la prima occorrenza | no |
| `repeat()` | ripete la stringa | no |
| `charCodeAt()` | codice del carattere | no |
| `String.fromCharCode()` | carattere dal codice | — |
| `toString()` | converte in stringa | no |

## Oggetto globale String: elenco dal PDF

Le proprietà e i metodi dell'oggetto globale `String` si possono applicare a qualsiasi stringa di testo. Il PDF ne elenca i seguenti:

- **Proprietà:** `length`
- **Metodi:** `toUpperCase()`, `toLowerCase()`, `charAt()`, `indexOf()`, `lastIndexOf()`, `substring()`, `split()`, `trim()`, `replace()`

I metodi `charAt()`, `lastIndexOf()`, `substring()` e `split()` sono solo nominati nel PDF; ecco come funzionano (*Integrazione editoriale.*):

| Metodo | Che cosa fa |
|---|---|
| `charAt(indice)` | restituisce il carattere alla posizione indicata (stringa vuota se l'indice non esiste) |
| `lastIndexOf(sottostringa)` | come `indexOf()`, ma restituisce l'indice dell'**ultima** occorrenza (`-1` se assente) |
| `substring(inizio, fine)` | estrae i caratteri da `inizio` a `fine` (escluso), come `slice()`; a differenza di `slice()` tratta gli indici negativi come `0` |
| `split(separatore)` | divide la stringa in un **array** di sottostringhe usando il separatore indicato |

```js
const text = "banana";

console.log(text.charAt(0));          // "b"
console.log(text.lastIndexOf("a"));   // 5
console.log(text.substring(1, 4));    // "ana"
console.log("a,b,c".split(","));      // ["a", "b", "c"]
```
