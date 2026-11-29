# JavaScript asincrono

## Programmazione asincrona e sincrona

Gli eventi **asincroni** si verificano in momenti diversi, indipendentemente l'uno dall'altro. Nello sviluppo software, «asincrono» indica attività che vengono eseguite in background, indipendentemente dal flusso principale del programma. Il vantaggio principale è che **non bloccano l'esecuzione del programma principale**. Sono utili soprattutto per attività che possono richiedere molto tempo: recuperare dati da un server remoto, elaborare file di grandi dimensioni, gestire l'input dell'utente, eseguire calcoli complessi. Questa è la **programmazione asincrona**.

### Programmazione sincrona

È la tecnica tradizionale usata finora: scrivendo più righe di codice, di solito si può prevedere cosa accadrà e quando. La prima riga viene eseguita, poi la seconda, e così via nell'ordine in cui sono scritte.

```js
const topic = "JavaScript";
const learning = `I'm learning ${topic}!`;
console.log(learning);
```

Qui viene eseguita prima la riga che definisce la variabile, poi la seconda, infine la terza che stampa la stringa. Tutto è sequenziale e prevedibile: ogni riga termina prima che inizi la successiva. Questo tipo di programma JavaScript è detto **single-threaded** (a thread singolo).

### Thread ed event loop

Un **thread** è un'unità di esecuzione all'interno di un processo, come un flusso di controllo separato nel programma. Nella programmazione sincrona i thread eseguono le operazioni in sequenza: se un thread è bloccato, per esempio in attesa dell'input dell'utente, l'intero processo resta bloccato finché non termina.

JavaScript è single-threaded e usa un **event loop** (ciclo degli eventi) per gestire le operazioni asincrone. Così il programma può continuare a eseguire altre attività mentre attende il completamento di operazioni asincrone, come richieste di rete o timer, senza bloccare il thread principale.

[GRAFICO / IMMAGINE: schema dell'event loop (stack delle chiamate, API del browser, coda dei callback)]

In sintesi (*Integrazione editoriale.*; lo schema non è presente nel sorgente):

1. il codice sincrono viene eseguito nello **stack delle chiamate** (*call stack*);
2. le operazioni asincrone (timer, richieste di rete) vengono affidate alle **API del browser**, che lavorano in parallelo;
3. quando un'operazione termina, la sua callback entra nella **coda** (*callback queue*);
4. l'event loop controlla continuamente lo stack: quando è vuoto, preleva la prima callback dalla coda e la esegue.

### Callback

La programmazione asincrona usa spesso **callback**, **promise** o **async/await** per gestire le operazioni non bloccanti. Come visto nelle lezioni precedenti, una callback è una funzione passata a un'altra funzione per essere chiamata in seguito. I gestori di eventi sono un tipo particolare di callback e in passato erano il modo più comune di implementare funzioni asincrone in JavaScript. Se però una callback accetta a sua volta altre callback, codice e logica diventano molto complicati molto in fretta.

### L'oggetto `Promise`

Oggi la tecnica più usata per la programmazione asincrona è la **promise**: un oggetto che rappresenta il completamento (o il fallimento) futuro di un processo asincrono e il suo valore. Il valore non è noto quando la promise viene creata, ma solo quando il processo asincrono è terminato.

Esempio: recuperare dati da un'API remota può richiedere tempo, e nel frattempo si vuole offrire all'utente una buona esperienza. Si può usare una promise per mantenere attiva e interattiva l'interfaccia mentre il processo asincrono è in corso; al termine, la promise conterrà i dati restituiti dall'API, così l'applicazione potrà gestirli o mostrarli.

Capire la differenza tra programmazione sincrona e asincrona permette di scegliere l'approccio giusto e scrivere codice più efficiente.

## Gli attributi `async` e `defer` negli elementi `script`

Gli attributi `async` e `defer` determinano come i file JavaScript vengono caricati ed eseguiti nelle pagine web, e conoscerli può migliorare prestazioni ed esperienza utente.

Con un normale tag:

```html
<script src="example.js"></script>
```

quando il browser lo incontra **smette di analizzare l'HTML**, scarica lo script, lo esegue e poi riprende l'analisi. Questo può rallentare il caricamento della pagina, soprattutto con script grandi.

### `async`

```html
<script src="example.js" async></script>
```

Con `async` il browser **continua ad analizzare l'HTML mentre lo script viene scaricato**. Quando il download è completo, il browser mette in pausa l'analisi dell'HTML, esegue lo script e poi riprende. Questo può accelerare molto il caricamento. Gli script `async` però vengono eseguiti **appena scaricati**, quindi potrebbero non girare nell'ordine desiderato.

### `defer`

```html
<script src="example.js" defer></script>
```

`defer` è simile ad `async`, ma gli script **non vengono eseguiti subito dopo il download**: attendono che l'analisi dell'HTML sia completata. Inoltre vengono eseguiti **nell'ordine in cui compaiono nell'HTML**.

| Attributo | Download | Esecuzione | Ordine |
|---|---|---|---|
| (nessuno) | Blocca l'analisi dell'HTML | Subito, bloccando l'analisi | Nell'ordine del documento |
| `async` | In parallelo all'analisi | Appena scaricato (pausa l'analisi) | Non garantito |
| `defer` | In parallelo all'analisi | Dopo il termine dell'analisi HTML | Nell'ordine del documento |

In sintesi: `async` per gli script per cui l'ordine di esecuzione non conta, `defer` quando bisogna garantire l'ordine corretto. Entrambi riducono i tempi di caricamento, perché il browser continua ad analizzare l'HTML mentre scarica gli script in background.

## La Fetch API

La **Fetch API** permette alle app web di fare richieste di rete, di solito per recuperare o inviare dati al server, tramite il metodo `fetch()`.

```js
fetch('https://api.example.com/data')
```

Questo esempio fa una richiesta `GET` all'URL indicato. `fetch()` restituisce una promise che si risolve in un oggetto `Response`. Le API inviano spesso i dati in formato JSON: il metodo `json()` della risposta legge e analizza quel JSON in un valore JavaScript. Per default la Fetch API usa il metodo `GET`.

### Risorse comunemente recuperate dalla rete

Le app hanno bisogno di dati comuni, come dati meteo, elenchi di professioni, elenchi di nomi di paesi, codici o bandiere dei paesi: la Fetch API permette di ottenerli dalla rete, rendendo l'app più informativa e interattiva.

- **Immagini**: spesso recuperate in modo statico o dinamico in base alle azioni dell'utente, e mostrate nell'app.
- **File di testo**: file di configurazione, di log, o interi documenti da mostrare nella pagina.
- **File audio o video**: anche questi possono essere gestiti.

### Metodi HTTP con `fetch()` e `res.json()`

**`GET`**: recupera dati da un server; è il metodo predefinito di `fetch()`.

```js
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
```

`fetch()` restituisce una promise che si risolve in un oggetto `Response`. Il primo `.then()` chiama `response.json()`, che restituisce un'altra promise che si risolve nel valore JavaScript ricavato dal corpo JSON della risposta; il secondo `.then()` stampa quel valore. Concatenare i due `.then` si chiama **promise chaining** (vedi sotto).

**`POST`**: invia dati al server per creare una risorsa.

```js
fetch('https://api.example.com/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com'
  })
})
```

Si specifica il metodo `POST`, gli header appropriati e un `body` con i dati. Il corpo deve essere una **stringa**, quindi si usa `JSON.stringify()` per convertire l'oggetto.

**`PUT`**: aggiorna risorse esistenti sul server.

```js
fetch('https://api.example.com/users/45', {
  method: 'PUT',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'John Smith',
    email: 'john@example.com'
  })
})
```

Il numero `45` alla fine dell'URL è di solito l'ID univoco dei dati da aggiornare; i dati nel `body` servono per aggiornare la risorsa identificata.

**`DELETE`**: elimina una risorsa dal server.

```js
fetch('https://api.example.com/users/45', {
  method: 'DELETE',
})
```

Si indica il metodo `DELETE` e l'ID alla fine dell'URL per identificare i dati da eliminare.

## Promise e promise chaining

Una **Promise** rappresenta il completamento o il fallimento futuro di un'operazione asincrona. È inizialmente nello stato **pending** (in attesa), poi passa a **fulfilled** (soddisfatta) se l'operazione riesce, oppure a **rejected** (rifiutata) se fallisce.

```js
const aPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Operation successful!");
  }, 1000);
});
```

La promise simula un'operazione asincrona con `setTimeout`: dopo un secondo viene risolta con il messaggio `Operation successful!`.

### `.then()` e `.catch()`

`.then()` specifica cosa fare quando la promise è soddisfatta; `.catch()` gestisce gli errori.

```js
aPromise.then((result) => {
  console.log(result);  // Outputs: "Operation successful!"
}).catch((error) => {
  console.error(error);
});
```

La funzione passata a `.then()` riceve il valore con cui la promise è stata risolta; in caso di errore viene invece chiamata quella passata a `.catch()`.

### Promise chaining

Si possono concatenare più operazioni asincrone: ogni `.then()` può restituire una nuova promise, e le operazioni si eseguono una dopo l'altra.

```js
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => {
    console.log(data);
    return fetch('https://api.example.com/data2');
  })
  .then(response => response.json())
  .then(data2 => console.log(data2))
  .catch(error => console.error('Error:', error));
```

Qui si fanno due chiamate API in sequenza: il primo `.then()` analizza la risposta come JSON; il secondo stampa i dati e fa un'altra chiamata API; il terzo analizza la risposta della seconda chiamata; il quarto ne stampa i dati. Se in un punto qualsiasi della catena si verifica un errore, viene gestito dal `.catch()` finale: **`.catch()` intercetta gli errori di tutti i passaggi precedenti**, quindi non serve aggiungere la gestione degli errori a ogni singolo passaggio.

## `async` / `await`

`async/await`, costruito sopra le promise, rende più facile scrivere e leggere il codice asincrono.

- Una funzione preceduta da **`async`** restituisce sempre una `Promise`.
- **`await`** attende che una `Promise` si risolva prima di passare alla riga successiva e può essere usato solo dentro funzioni asincrone o nel livello principale dei moduli.

```js
async function delayedGreeting(name) {
  console.log("A Messenger entered the chat...");
  await new Promise(resolve => setTimeout(resolve, 2000));
  console.log(`Hello, ${name}!`);
}

delayedGreeting("Alice");
console.log("First Printed Message!");
```

La funzione `delayedGreeting` usa `await` per sospendere l'esecuzione per 2 secondi, poi stampa un saluto. Chiamandola, `First Printed Message!` compare **prima** del saluto: la funzione è asincrona e non blocca l'esecuzione del resto del codice.

### Gestione degli errori con `try/catch`

Uno dei vantaggi principali di `async/await` è la gestione degli errori: invece di `.catch()` si usano i blocchi `try/catch`.

```js
async function fetchUserData() {
  try {
    let response = await fetch(`https://api.example.com/users`);
    let userData = await response.json();
    console.log(userData);
  } catch (error) {
    console.log("Error fetching user data:", error);
  }
}

fetchUserData();
```

`await` è usato due volte: per attendere il completamento di `fetch` e per attendere la fine dell'analisi del JSON. Qualsiasi errore nel processo viene intercettato dal blocco `catch`.

## Il motore JavaScript e il runtime

Il **motore JavaScript** (*engine*) ha la capacità di leggere, comprendere ed eseguire il codice: funziona come un convertitore che trasforma il codice in istruzioni che il computer può capire ed eseguire. Uno dei motori più noti è **V8**, sviluppato da Google e usato in Chrome e Node.js; Firefox usa **SpiderMonkey**.

Il motore lavora in tre passi:

1. **Parsing**: legge il codice per controllare che non ci siano errori. Il *parsing* è la lettura del codice e la sua scomposizione in una struttura comprensibile, con controllo degli errori di sintassi lungo il percorso.
2. **Compilazione**: converte il codice in **bytecode**, una versione intermedia e più semplice (secondo il motore, bytecode o codice macchina). Compilare significa convertire il codice leggibile in un formato più efficiente, che il computer esegue più velocemente.
3. **Esecuzione** del bytecode, cioè delle istruzioni del programma.

```js
const greeting = "Hello, World!";
console.log(greeting);
```

Eseguendo questo codice, il motore lo analizza per cercare errori di sintassi, lo compila in un formato intermedio e infine lo esegue stampando `Hello, World!` nella console.

### Il runtime JavaScript

Il **runtime JavaScript** è l'ambiente in cui il codice viene eseguito. Comprende il motore JavaScript (come V8 in Chrome o SpiderMonkey in Firefox), che elabora ed esegue il codice, più le funzionalità aggiuntive offerte dall'ambiente (un browser web o Node.js, che si vedranno in lezioni future).

Il linguaggio di base gestisce variabili, cicli e funzioni; il runtime fornisce gli strumenti extra che permettono a JavaScript di interagire con ciò che sta fuori dal linguaggio, come il DOM (per le pagine web) o la Fetch API (per le richieste di rete). È il runtime a permettere a JavaScript di fare più della programmazione di base, per esempio interagire con le pagine web o gestire azioni legate al tempo. Non serve conoscere ogni dettaglio di motori e runtime per scrivere JavaScript, ma una comprensione di base aiuta a scrivere codice più efficiente e a fare debug in modo più efficace.

## La Geolocation API

La **Geolocation API** permette ai siti di richiedere la posizione dell'utente. Per ragioni di privacy, l'utente deve dare il **permesso** prima che il sito possa accedere alla sua posizione.

Il metodo principale è `getCurrentPosition`, che raccoglie la posizione geografica del dispositivo.

```js
navigator.geolocation.getCurrentPosition(
  (position) => {
    console.log("Latitude: " + position.coords.latitude);
    console.log("Longitude: " + position.coords.longitude);
  },
  (error) => {
    console.log("Error: " + error.message);
  }
);
```

Si chiama `getCurrentPosition` passandogli due funzioni: la prima viene chiamata quando la posizione è ottenuta con successo e riceve un oggetto `position`; la seconda gestisce l'errore, che in caso di problemi viene stampato nella console.

Il metodo usa il GPS, le reti Wi-Fi o la geolocalizzazione tramite indirizzo IP, a seconda del dispositivo e delle sue impostazioni. L'oggetto `position` contiene varie informazioni: le più usate sono `latitude` e `longitude` (nelle `coords`), ma può includere anche altitudine, accuratezza, velocità, direzione (`heading`) e altro.

**Privacy:** quando si usa la geolocalizzazione bisogna spiegare agli utenti perché serve la loro posizione e come verrà usata.
