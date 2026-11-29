# Debugging ed errori

## Errori comuni in JavaScript

Programmando in JavaScript si incontrano inevitabilmente messaggi di errore. Capire quelli più comuni aiuta a fare debugging in modo più efficace e a diventare programmatori più solidi. I quattro tipi di errore più frequenti sono `SyntaxError`, `ReferenceError`, `TypeError` e `RangeError`.

### `SyntaxError`

Un `SyntaxError` si verifica quando il codice è scritto in modo scorretto, per esempio quando manca una parentesi: è come un errore grammaticale in una frase. Un errore tipico si commette creando gli array:

```js
const arr = ["Beau", "Quincy" "Tom"]
```

Ogni elemento dell'array deve essere separato da una virgola, altrimenti si ottiene un messaggio di errore.

### `ReferenceError`

Un `ReferenceError` può essere causato in modi diversi. Il primo caso è quello di una **variabile non definita**:

```js
console.log(price);
```

Qui si tenta di stampare la variabile `price`, che non è stata definita: il risultato è un `ReferenceError`.

Un altro caso è accedere a una variabile dichiarata con `let` o `const` **prima** della sua dichiarazione:

```js
console.log(b);
const b = 50;
```

L'esempio produce l'errore `Cannot access 'b' before initialization`.

### `TypeError`

Un `TypeError` si verifica quando si tenta un'operazione su un tipo di dato sbagliato. Ecco un esempio in cui si usa `map` su un oggetto:

```js
const developerObj = {
  name: "Jessica",
  country: "USA",
  isEmployed: true
};

developerObj.map()
```

Si ottiene l'errore `developerObj.map is not a function`, perché `map` è un metodo degli array e non degli oggetti.

### `RangeError`

Un `RangeError` si verifica quando il codice usa un valore **fuori dall'intervallo** che JavaScript può gestire. Esempio: assegnare un valore non valido alla lunghezza di un array:

```js
const arr = [];
arr.length = -1;
```

La lunghezza di un array deve essere un intero non negativo, perciò impostarla a `-1` genera un `RangeError`.

### Riepilogo

| Tipo di errore | Quando si verifica | Esempio |
|---|---|---|
| `SyntaxError` | sintassi scritta in modo scorretto | virgola mancante in un array |
| `ReferenceError` | variabile non definita o usata prima dell'inizializzazione | `console.log(price)` |
| `TypeError` | operazione su un tipo sbagliato | `developerObj.map()` su un oggetto |
| `RangeError` | valore fuori dall'intervallo consentito | `arr.length = -1` |

## L'istruzione `throw`

L'istruzione `throw` serve a **lanciare un'eccezione definita dall'utente**. Un'**eccezione** è un evento inatteso che interrompe il normale flusso del programma. Gestire le eccezioni è importante perché i programmi non vadano in crash quando si verificano errori.

Sintassi:

```js
throw expression;
```

L'espressione è l'oggetto o il valore che rappresenta l'eccezione da lanciare. Esempi tipici sono le classi di errore predefinite `Error`, `TypeError` o `RangeError`. Ecco come lanciare un `TypeError`:

```js
function validateNumber(input) {
  if (typeof input !== "number") {
    throw new TypeError("Expected a number, but received " + typeof input);
  }
  return input * 2;
}
```

Si controlla se il tipo di `input` non è `number`: in tal caso si lancia un `TypeError` con un messaggio personalizzato; altrimenti la funzione restituisce `input` moltiplicato per 2.

Per un errore più generico si può usare il costruttore `Error`:

```js
function divide(numerator, denominator) {
  if (denominator === 0) {
    throw new Error("Cannot divide by zero");
  }
  return numerator / denominator;
}
```

Se il denominatore è `0`, la funzione lancia un errore con il messaggio personalizzato `Cannot divide by zero`.

## `try...catch...finally`

Per gestire gli errori in modo elegante si usa il blocco `try...catch...finally`.

- Il blocco **`try`** racchiude il codice che potrebbe generare un errore: è uno "spazio sicuro" in cui provare qualcosa che potrebbe fallire.
- Il blocco **`catch`** cattura e gestisce gli errori avvenuti nel blocco `try`. All'interno di `catch` si può usare l'oggetto `Error` per capire che cosa è andato storto.
- Il blocco **`finally`** viene eseguito dopo `try` e `catch`, **indipendentemente dal fatto che si sia verificato un errore**. Si usa di solito per operazioni di pulizia, come chiudere file o rilasciare risorse.

Esempio con `try...catch`:

```js
function processInput(input) {
  if (typeof input !== "string") {
    throw new TypeError("Input must be a string.");
  }

  return input.toUpperCase();
}

try {
  console.log("Starting to process input...");
  const result = processInput(9);
  console.log("Processed result:", result);
} catch (error) {
  console.error("Error occurred:", error.message);
}
```

La funzione `processInput` controlla se l'input non è una stringa e, in tal caso, lancia un errore; altrimenti restituisce il risultato di `toUpperCase()`. La funzione viene chiamata dentro un blocco `try`: poiché lancia un errore, questo viene catturato dal blocco `catch`, che mostra il messaggio nella console.

L'errore passato al blocco `catch` è un oggetto `Error` che contiene informazioni sull'errore; qui si usa la proprietà `message`, che contiene una descrizione leggibile. Si usa `console.error` perché è pensato apposta per registrare gli errori: in molti browser moderni il suo output compare in rosso nella console.

### Struttura completa

```js
try {
  // Code that might throw an error
} catch (error) {
  // Code to handle the error
} finally {
  // Code that runs regardless of whether an error occurred or not
}
```

Un buon caso d'uso per `finally` riguarda i file: si può aprire un file, usare un blocco `try` per scrivere i dati, usare `catch` per intercettare eventuali errori e usare `finally` per chiudere il file.

## L'istruzione `debugger`

L'istruzione `debugger` permette di **mettere in pausa il codice a una riga precisa** per capire che cosa sta succedendo nel programma. Usata bene, fa risparmiare molto tempo nella ricerca dei problemi.

JavaScript esegue il codice dall'alto verso il basso. Quando incontra un'istruzione `debugger`, **interrompe subito l'esecuzione** a quella riga, dandoti la possibilità di ispezionare variabili, controllare le funzioni e osservare il flusso del codice, così da capire che cosa funziona e che cosa no.

Questo accade però **solo se gli strumenti per sviluppatori del browser (developer tools) sono aperti**: altrimenti `debugger` viene ignorata e il codice continua normalmente. Inoltre, i browser moderni fermano l'esecuzione alla riga indicata e permettono di riprenderla con il pulsante *play*; la pagina però non si ricarica automaticamente, a meno che non lo si faccia a mano.

Per usarla, basta inserire `debugger` nella riga in cui si vuole la pausa:

```js
let firstNumber = 5;
let secondNumber = 10;
debugger; // Code execution pauses here
let sum = firstNumber + secondNumber;
console.log(sum);
```

Se la console non è aperta quando il codice viene eseguito e la si apre in seguito, si vedrà `15`. Se invece la console è aperta e si ricarica la pagina, l'esecuzione si ferma e si può ispezionare il codice.

Un esempio più complesso:

```js
function calculateTotalPrice(price, discountPercentage) {
 debugger
 let discountAmount = (price * discountPercentage) / 100
 let totalPrice = price - discountAmount

 console.log(`Original Price: ${price}`)
 console.log(`Discount Amount: ${discountAmount}`)
 console.log(`Total Price after Discount: ${totalPrice}`)

 return totalPrice
}

let price = 100
let discount = 15

let finalPrice = calculateTotalPrice(price, discount)
console.log(`Final Price: ${finalPrice}`);
```

Qui `debugger` è all'inizio di `calculateTotalPrice`: quando la funzione viene chiamata, la sua esecuzione si interrompe. Il codice è solo **in pausa, non fermato definitivamente**; per proseguire si clicca sul pulsante *play*. Se si ricarica la pagina con gli strumenti per sviluppatori aperti, l'esecuzione si ferma di nuovo sull'istruzione `debugger` a ogni caricamento (*Integrazione editoriale.*: il sorgente lo esprime in modo poco chiaro, dicendo che «la pagina continua a ricaricarsi»). Con gli strumenti chiusi, `debugger` non ha alcun effetto.

Provare l'istruzione `debugger` nei propri programmi aiuta a capire il flusso di esecuzione, a ispezionare le variabili in tempo reale e a individuare rapidamente dove le cose vanno storte.

## Tecniche avanzate di debugging

Il debugging non si riduce a inserire `console.log()` nel codice: esistono tecniche più avanzate che, una volta acquisita familiarità, rendono molto più semplice la ricerca degli errori.

### Breakpoint

I **breakpoint** (punti di interruzione) permettono di mettere in pausa l'esecuzione a una riga a scelta. Dopo la pausa si possono ispezionare le variabili, valutare espressioni ed esaminare la **call stack**.

Per aggiungere un breakpoint in Chrome: aprire gli strumenti per sviluppatori, andare nella scheda **Sources**, aprire il file JavaScript da debuggare e cliccare sul numero della riga. Quando l'esecuzione si ferma sul breakpoint, si può procedere passo per passo con le icone in alto a destra. Si può anche aggiungere un **breakpoint condizionale** facendo clic con il tasto destro su una riga e scegliendo "Add conditional breakpoint…".

### Watch expressions

Le **watch expressions** (espressioni osservate) permettono di monitorare i valori di variabili o espressioni durante l'esecuzione del codice, anche se si trovano fuori dallo scope corrente. Per aggiungerne una: nella scheda **Sources** cercare il pannello *Watch* sulla destra e cliccare sull'icona più (+).

### Profiling delle prestazioni

Il **profiling** aiuta a individuare i colli di bottiglia nelle prestazioni, permettendo di catturare screenshot e di registrare l'uso della CPU, le chiamate di funzione e i tempi di esecuzione. Per usarlo: aprire la scheda **Performance**, premere *record*, eseguire l'azione da analizzare e infine fermare la registrazione per esaminare i risultati. È utile quando l'applicazione rallenta in certe operazioni: il profiler mostra quale funzione, o quali altri dati, consumano più risorse.

### Ispezione delle richieste di rete

Ispezionare le **richieste di rete** aiuta a risolvere problemi legati alle chiamate API, come errori nei parametri, negli indirizzi o nel server. Si apre la scheda **Network** degli strumenti per sviluppatori e si clicca su una singola richiesta per vederne intestazioni (*headers*), risposte e *payload*.

### `console.table()` e `console.dir()`

- **`console.table()`** mostra dati tabulari come tabella nella console. Accetta un argomento obbligatorio, che deve essere un array o un oggetto, e un argomento opzionale per indicare quali proprietà o colonne visualizzare.
- **`console.dir()`** mostra un elenco interattivo delle proprietà di un oggetto JavaScript, come un elenco gerarchico che si può espandere per vedere tutte le proprietà annidate.

Applicare queste tecniche nei propri progetti JavaScript aiuta a individuare e risolvere i problemi in modo più efficiente e a scrivere codice più pulito e affidabile.
