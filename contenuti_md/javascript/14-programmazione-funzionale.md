# Programmazione funzionale

## Cos'è la programmazione funzionale

La programmazione funzionale consiste nello scrivere codice **pulito, prevedibile e più facile da testare e da debuggare**. Due concetti chiave sono le **funzioni pure** e l'**assenza di effetti collaterali**.

## Funzioni pure

Una **funzione pura** è una funzione che, dato lo stesso input, restituisce sempre lo stesso output e non modifica nulla al di fuori di sé.

```js
function add(a, b) {
  return a + b;
}
```

Questa funzione è pura: restituisce sempre lo stesso risultato per gli stessi input e non cambia nulla all'esterno. Per quante volte si chiami `add(2, 3)`, il risultato sarà sempre `5` e nessun'altra parte del programma ne sarà influenzata.

### Funzioni impure

Confrontiamola con una funzione **impura**:

```js
let total = 0;
function addToTotal(value) {
  total += value;
  return total;
}
```

Questa funzione è impura perché modifica una variabile esterna (`total`). Il risultato di `addToTotal(5)` dipende dal valore che `total` aveva prima della chiamata. Questa imprevedibilità rende il codice più difficile da capire e da debuggare.

## Effetti collaterali

Un **effetto collaterale** (*side effect*) è qualsiasi cambiamento dello stato del programma che avviene quando una funzione viene chiamata: per esempio modificare una variabile globale, scrivere su un file o fare una chiamata a un'API.

Le funzioni pure non hanno effetti collaterali, mentre quelle impure sì. **Evitare gli effetti collaterali** è un principio chiave della programmazione funzionale: riducendoli, il codice diventa più prevedibile e più facile da testare. L'obiettivo, quando si scrive codice, dovrebbe essere far sì che ogni funzione faccia **una sola cosa** e la faccia molto bene, senza modificare altre parti del programma.

Ecco una funzione con un effetto collaterale:

```js
function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet("Alice");
```

Ha un effetto collaterale perché interagisce con il mondo esterno scrivendo sulla console. In ottica funzionale si può riscrivere così:

```js
function greet(name) {
  return `Hello, ${name}!`;
}
console.log(greet("Alice"));
```

Ora `greet` è una funzione pura che si limita a restituire una stringa, mentre l'effetto collaterale (scrivere sulla console) è gestito separatamente.

La programmazione funzionale incoraggia a **comporre i programmi con funzioni pure**, suddividendo il codice in piccoli pezzi prevedibili: si ottengono così programmi più facili da capire, testare e mantenere.

## Currying

Il **currying** è una tecnica che trasforma una funzione che accetta più argomenti in una **sequenza di funzioni, ciascuna con un solo argomento**.

Partiamo da una funzione che somma due numeri:

```js
function add(a, b) {
  return a + b;
}

console.log(add(3, 4)); // 7
```

Ecco la versione "curried":

```js
function curriedAdd(a) {
  return function(b) {
    return a + b;
  }
}

console.log(curriedAdd(3)(4)); // 7
```

Invece di ricevere due argomenti insieme, la funzione riceve il primo e restituisce un'altra funzione; questa riceve il secondo argomento ed esegue la somma. Si chiama con `curriedAdd(3)(4)`, dove ogni coppia di parentesi rappresenta una chiamata di funzione. (La funzione interna "ricorda" `a` grazie alle *closure*.)

### Perché usare il currying

Il currying permette di creare facilmente funzioni specializzate. Per esempio, una funzione che aggiunge sempre cinque a qualsiasi numero:

```js
function curriedAdd(a) {
  return function(b) {
    return a + b;
  }
}

const addFive = curriedAdd(5);
console.log(addFive(10)); // 15
console.log(addFive(20)); // 25
```

`addFive` è una funzione sempre pronta a sommare cinque al numero che le si fornisce. Questo è un semplice esempio di **applicazione parziale** (*partial application*): si fissano alcuni argomenti di una funzione, ottenendone un'altra che ne richiede meno.

Gli esempi qui usano funzioni con due argomenti, ma il currying si può applicare a funzioni con un numero qualsiasi di argomenti. Procedendo con JavaScript si incontreranno molte situazioni in cui il currying rende il codice più pulito ed espressivo.
