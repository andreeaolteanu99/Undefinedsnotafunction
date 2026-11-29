# Sintassi di base e buone pratiche

## `console.log()`

`console.log()` è uno strumento semplice ma potente per mostrare messaggi o informazioni nella **console** del browser. Viene usato soprattutto dagli sviluppatori per fare debug e ispezionare il codice mentre lavorano: permette di registrare testo o variabili e verificare che il codice funzioni come previsto.

Si chiama il metodo passando tra parentesi il valore o il messaggio da mostrare:

```js
console.log("Hello, world!");

let num = 5;
console.log(num); // 5
```

Il primo esempio stampa `Hello, world!` nella console; il secondo stampa il valore `5`.

Si può combinare testo e variabili con l'operatore `+`:

```js
let name = "Alice";
console.log("Hello, " + name + "!"); // Hello, Alice!
```

Si possono anche passare più valori separati da virgole, utile per registrare più informazioni insieme:

```js
let name = "Alice";
let age = 25;
console.log("Name:", name, "Age:", age); // Name: Alice Age: 25
```

`console.log()` aiuta a monitorare il codice mentre viene eseguito, facilitando l'individuazione degli errori e la comprensione del comportamento del programma.

## Il punto e virgola

Come il punto (`.`) segna la fine di una frase in italiano, il punto e virgola (`;`) può segnare la fine di un'**istruzione** (*statement*) in JavaScript. Un'istruzione non coincide necessariamente con una riga di codice: può estendersi su più righe, e una sola riga può contenere più istruzioni.

```js
let variableOne = 5;
let variableTwo = 10;
```

JavaScript dispone anche dell'**inserimento automatico del punto e virgola** (*Automatic Semicolon Insertion*, ASI), che rende valido anche il codice senza punti e virgola espliciti:

```js
let variableOne = 5
let variableTwo = 10
```

Tuttavia l'ASI non inserisce semplicemente un punto e virgola a ogni a capo.

### Caso 1: `return` seguito da un a capo

```js
function getValue() {
  return
  {
    value: 42
  };
}
```

L'ASI inserisce un punto e virgola subito dopo `return`, quindi la funzione restituisce `undefined` invece dell'oggetto. Scrivendo l'oggetto sulla stessa riga il problema scompare:

```js
function getValue() {
  return {
    value: 42
  };
}
```

Questo mostra perché gli a capo e i confini delle istruzioni non coincidono sempre.

### Caso 2: IIFE dopo un'istruzione senza punto e virgola

Una **IIFE** (*Immediately Invoked Function Expression*) è una funzione eseguita non appena viene definita. Si ottiene racchiudendo una funzione anonima (senza nome) tra parentesi e aggiungendo `()` alla fine per chiamarla. Può dare problemi se l'istruzione precedente non termina con il punto e virgola:

```js
const message = "Hello"

(function () {
  console.log(message);
})()
```

Qui JavaScript non inserisce il punto e virgola dopo la dichiarazione della stringa, perché la `(` successiva può continuare l'espressione di inizializzazione: l'inizializzatore viene interpretato come una chiamata alla stringa `"Hello"`, con la funzione come argomento. Il risultato è un `TypeError` prima ancora che la IIFE possa partire. Aggiungere il punto e virgola separa le due istruzioni:

```js
const message = "Hello";

(function () {
  console.log(message);
})()
```

### Nota

Il punto e virgola è usato in molti linguaggi (C, C++, Java), con regole che variano da linguaggio a linguaggio, ma in generale serve a indicare dove finiscono le istruzioni. Un **compilatore** traduce il codice sorgente in un'altra forma (codice macchina, bytecode o una rappresentazione intermedia, a seconda del linguaggio); la compilazione non produce necessariamente un file eseguibile autonomo.

Usare i punti e virgola in modo coerente rende più chiari i confini delle istruzioni e il codice più leggibile e manutenibile.

## I commenti

I **commenti** forniscono contesto aggiuntivo al codice o lasciano note per sé e per gli altri. Sono righe o blocchi di testo **ignorati dal motore JavaScript** durante l'esecuzione: servono solo a chi legge il codice.

### Commenti su una riga

Si creano con due barre `//`:

```js
// Sono un commento su una sola riga in JavaScript
```

Sono ideali per spiegazioni brevi. Un esempio reale dal progetto del curriculum freeCodeCamp:

```js
// This is to allow English to build without having to download the i18n files.
// It fails when trying to resolve the i18n-curriculum path if they don't exist.
const curriculumLocale = process.env.CURRICULUM_LOCALE ?? 'english';
const I18N_CURRICULUM_DIR = path.resolve(
  __dirname,
  curriculumLocale === 'english' ? '.' : 'i18n-curriculum/curriculum'
);
```

Non serve capire cosa faccia il codice (usa concetti più avanzati): l'attenzione va al commento, che spiega **perché** quel codice esiste.

### Commenti su più righe

```js
/*
 Sono un commento su più righe.
 È utile per spiegazioni più lunghe.
*/
```

Esempio reale:

```js
/* Since there can be more than one way to complete a certification (using the
legacy curriculum or the new one, for instance), we need a certification
field to track which certification this belongs to. */
const dupeCertifications = [
  {
    certification: 'responsive-web-design',
    dupe: '2022/responsive-web-design'
  }
];
const hasDupe = dupeCertifications.find(
  cert => cert.dupe === meta.superBlock
);
```

### Perché sono importanti nei team

1. Gli altri sviluppatori capiscono lo scopo di quel codice.
2. Si evitano modifiche o cancellazioni non necessarie senza consultare il team, che potrebbero causare bug.

### Evitare l'eccesso di commenti

Non serve commentare ogni riga, soprattutto se il codice è semplice e autoesplicativo:

```js
// Questo codice usa la parola chiave const per creare una nuova variabile chiamata price.
// Assegniamo il numero 10 alla variabile price.
const price = 10;
```

Qui il commento è superfluo: l'obiettivo è migliorare la leggibilità, non riempire il codice di spiegazioni inutili. Nei progetti personali, mentre si impara, commentare di più va bene; nei progetti reali con altri sviluppatori non si commenta il codice ovvio.

Inoltre i commenti non vanno usati per giustificare codice confuso, troppo complicato o scritto male: in quei casi è meglio **rifattorizzare** (*refactor*) il codice perché sia più comprensibile.

## `prompt()`

Il metodo `prompt()` è uno dei modi più semplici per ottenere input dall'utente tramite una piccola finestra di dialogo. Apre una finestra che chiede un'informazione (un nome o altro testo) e restituisce come **stringa** il testo inserito.

Accetta due argomenti:

1. il **messaggio** da mostrare nella finestra;
2. un **valore predefinito**, facoltativo, con cui viene riempito inizialmente il campo.

```js
prompt(message, default);
```

Esempio (usa codice che verrà spiegato più avanti: serve solo a illustrare `prompt()`, ed evita che la finestra compaia subito al caricamento della pagina, il che sarebbe invadente):

```html
<button id="prompt-btn">Show Prompt</button>
<p id="output"></p>
<script src="index.js"></script>
```

```js
const btn = document.getElementById("prompt-btn");
const output = document.getElementById("output");
btn.addEventListener("click", () => {
  const userName = prompt("What is your name?", "Guest");
  output.textContent = "Hello, " + userName + "!";
});
```

Quando l'utente fa clic sul pulsante, `prompt()` mostra una finestra con il messaggio *What is your name?* e un campo che contiene inizialmente `Guest`.

- Se l'utente scrive il nome e preme "OK", la variabile `userName` contiene il valore inserito.
- Se preme "Annulla", `userName` vale `null`, cioè l'utente non ha fornito alcun input. Il paragrafo mostrerebbe allora `null`: più avanti si vedranno tecniche per evitarlo.

Il metodo `prompt()` **blocca l'esecuzione** dello script finché l'utente non interagisce con la finestra. Pur essendo utile per test rapidi o piccole applicazioni, è in genere evitato nelle applicazioni web moderne e complesse, per la sua natura invadente e il comportamento non uniforme tra i browser.

## Convenzioni per i nomi di variabili e funzioni

Dare buoni nomi è importante per scrivere codice pulito, leggibile e manutenibile. Buone pratiche di denominazione rendono il codice *autodocumentante*, riducendo il bisogno di commenti e facilitando la comprensione agli altri sviluppatori (e a sé stessi in futuro).

### Variabili booleane

Si usano di solito i prefissi `is`, `has` o `can`:

```js
let isLoading = true;
let hasPermission = false;
let canEdit = true;
```

### Funzioni

Il nome dovrebbe indicare chiaramente cosa fa la funzione, spesso iniziando con un **verbo**:

```js
function getUserData(){ /* ... */ }
function calculateTotal(){ /* ... */ }
function validateInput(){ /* ... */ }
```

Le funzioni che restituiscono un booleano (dette **predicati**) usano gli stessi prefissi `is`, `has`, `can`:

```js
function isValidEmail(email) { /* ... */ }
function hasRequiredFields(form) { /* ... */ }
```

Le funzioni che recuperano dati iniziano di solito con `get`:

```js
function getProductDetails(productId) { /* ... */ }
function getUserProfile(userId) { /* ... */ }
```

Quelle che impostano dati iniziano con `set`:

```js
function setUserPreferences(preferences) { /* ... */ }
function setPageTitle(title) { /* ... */ }
```

Per i **gestori di eventi** (*event handler*) si può usare il prefisso `handle` oppure il suffisso `handler`:

```js
function handleClick(){ /* ... */ }
function onSubmit(){ /* ... */ }
function keyPressHandler(){ /* ... */ }
```

Un gestore di eventi è un'azione che avviene dopo che si è verificato un evento, come il clic su un pulsante.

### Variabili dei cicli

Per le variabili di iterazione si usano di solito lettere singole come `i`, `j`, `k`; nei cicli annidati o nelle iterazioni più complesse conviene un nome più descrittivo:

```js
for (let i = 0; i < array.length; i++) { /* ... */ }

for (let studentIndex = 0; studentIndex < students.length; studentIndex++) { /* ... */ }
```

### Array

Per gli array conviene usare **sostantivi al plurale**, per indicare che contengono più elementi:

```js
const colors = ['red', 'green', 'blue'];
const userNames = ['Alice', 'Bob', 'Charlie'];
```

### Regole pratiche

- Il codice dovrebbe essere il più autoesplicativo possibile: se serve un commento per spiegare cosa fa una variabile o una funzione, probabilmente conviene darle un nome più descrittivo.
- Essere coerenti con il codice esistente o con il team: se il team ha già delle convenzioni, vanno rispettate.

## Linter e formatter

Mantenere il codice pulito, coerente e privo di errori è fondamentale. **Linter** e **formatter** sono strumenti essenziali per garantire qualità e coerenza all'interno di progetti e team.

### Linter

Un **linter** è uno strumento di analisi statica del codice che segnala errori di programmazione, bug, errori di stile e costrutti sospetti. Il termine *lint* deriva da un'utilità Unix che esaminava il codice sorgente C. Oggi esistono linter per la maggior parte dei linguaggi, JavaScript compreso.

Aiutano in diversi modi:

- individuano potenziali errori **prima** dell'esecuzione (per esempio una variabile non definita o una funzione chiamata con il numero sbagliato di argomenti);
- impongono standard di codifica e buone pratiche (indentazione, uso del punto e virgola, lunghezza massima delle righe);
- mantengono la coerenza nel codice, specie quando più sviluppatori lavorano allo stesso progetto.

Un linter popolare per JavaScript è **ESLint**. Esempio di cosa potrebbe segnalare:

```js
function doSomething(x) {
  return x + z
}
```

La variabile `z` non è dichiarata, quindi ESLint segnala l'errore *z is not defined*; potrebbe segnalare anche il punto e virgola mancante nell'ultima istruzione.

### Formatter

Un **formatter** è uno strumento che formatta automaticamente il codice in base a una specifica guida di stile. I linter possono spesso correggere automaticamente alcuni problemi, mentre i formatter sono pensati specificamente per riscrivere il codice secondo uno stile prestabilito.

I formatter garantiscono uno stile coerente in tutto il progetto o il team, indipendentemente dalle preferenze individuali, fanno risparmiare tempo ed energia mentale che altrimenti andrebbero nella formattazione manuale e rendono più efficienti le revisioni del codice, eliminando le discussioni sullo stile.

Un formatter popolare per JavaScript è **Prettier**. Prima della formattazione:

```js
function longFunction(
  argument1,
  argument2,
  argument3
) {return argument1 + argument2 + argument3;}
```

Dopo la formattazione con Prettier:

```js
function longFunction(argument1, argument2, argument3) {
  return argument1 + argument2 + argument3;
}
```

### Integrare linter e formatter

Entrambi possono essere inseriti nel flusso di lavoro in vari modi: nel processo di *build* oppure come plugin dell'editor di testo o dell'IDE, con feedback in tempo reale mentre si scrive. Usati insieme migliorano sensibilmente qualità e coerenza del codice: per esempio ESLint per individuare errori e imporre pratiche di codifica, Prettier per occuparsi di tutta la formattazione.

Molti team li configurano nel progetto con *pre-commit hook* che eseguono linter e formatter prima di consentire un commit, così tutto il codice del repository rispetta gli standard di qualità e stile del team.

### In sintesi

Linter e formatter sono strumenti potenti per mantenere la qualità del codice, individuare presto gli errori e garantire coerenza. Automatizzando questi aspetti della revisione del codice, permettono agli sviluppatori di concentrarsi sulla risoluzione dei problemi anziché sul dibattito sullo stile.
