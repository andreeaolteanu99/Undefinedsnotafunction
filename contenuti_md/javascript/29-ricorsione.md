# Ricorsione

## Cos'è la ricorsione e come funziona

La **ricorsione** è una tecnica che permette di chiamare una funzione ripetutamente finché non si raggiunge un **caso base** (*base case*). A differenza di un ciclo tradizionale, la ricorsione consente di gestire strutture di profondità sconosciuta, come oggetti o array annidati in profondità o l'albero di file di un file system. Si può però usare anche per compiti più semplici, come il conto alla rovescia a partire da un numero dato.

## Creare una funzione di conto alla rovescia

Costruiamo una funzione che faccia proprio questo. La chiamiamo `recursiveCountdown`: accetta un numero e lo stampa nella console.

```js
const recursiveCountdown = (number) => {
  console.log(number);
};

recursiveCountdown(5);
```

Se la chiamiamo passando `5`, il numero viene stampato nel terminale. Non succede nient'altro: il `5` non è certo un conto alla rovescia.

## Aggiungere il caso base

Prima di costruire la parte ricorsiva della funzione bisogna stabilire il **caso base**. Senza un caso base il codice continua a girare fino a superare la memoria disponibile e va in crash.

```js
const recursiveCountdown = (number) => {
  if (number < 1) {
    return;
  }
  console.log(number);
};

recursiveCountdown(5);
```

Come caso base vogliamo che il conto alla rovescia si fermi quando il numero è minore di `1`. Quando si raggiunge il caso base, un `return` interrompe l'esecuzione della funzione.

## Effettuare la chiamata ricorsiva

Ora che il caso base è al sicuro, possiamo impostare la ricorsione. Ciò che rende ricorsiva una funzione è il fatto che **richiama sé stessa** durante la propria esecuzione. Qui vogliamo chiamare la funzione dopo aver stampato il numero, ma per contare alla rovescia il nuovo numero deve essere uno in meno:

```js
const recursiveCountdown = (number) => {
  if (number < 1) {
    return;
  }
  console.log(number);
  recursiveCountdown(number - 1);
};

recursiveCountdown(5);
```

Nella console vengono stampati i numeri 5, 4, 3, 2 e 1.

## Cambiare l'ordine di esecuzione

Otteniamo i nostri cinque numeri. Ma se volessimo contare in avanti? Invece di scrivere una funzione nuova, basta **scambiare l'ordine** tra il log e la chiamata ricorsiva:

```js
const recursiveCountdown = (number) => {
  if (number < 1) {
    return;
  }
  recursiveCountdown(number - 1);
  console.log(number);
};

recursiveCountdown(5);
```

Ora nella console vengono stampati i numeri 1, 2, 3, 4 e 5.

## Seguire le chiamate nello stack

Perché funziona? Per capirlo bisogna conoscere lo **stack delle chiamate** (*call stack*), cioè il modo in cui JavaScript tiene traccia e risolve le chiamate di funzione. Lo stack funziona come una coda di tipo **LIFO** (*last-in-first-out*, l'ultimo a entrare è il primo a uscire).

Per vederlo meglio, aggiungiamo dei log alla funzione:

```js
const recursiveCountdown = (number) => {
  console.log(`Function execution started for number: ${number}`);
  if (number < 1) {
    console.log(`Base case reached, begin resolving stack`);
    return;
  }
  console.log(`Calling recursiveCountdown with number: ${number - 1}`);
  recursiveCountdown(number - 1);
  console.log(`Function execution completed for number: ${number}`);
};

recursiveCountdown(5);
```

Abbiamo aggiunto quattro istruzioni chiave: il primo log viene eseguito quando una chiamata inizia a essere eseguita; il terzo subito prima della chiamata ricorsiva; il quarto quando l'esecuzione della funzione termina. Il risultato è:

```
Function execution started for number: 5
Calling recursiveCountdown with number: 4
Function execution started for number: 4
Calling recursiveCountdown with number: 3
Function execution started for number: 3
Calling recursiveCountdown with number: 2
Function execution started for number: 2
Calling recursiveCountdown with number: 1
Function execution started for number: 1
Calling recursiveCountdown with number: 0
Function execution started for number: 0
Base case reached, begin resolving stack
Function execution completed for number: 1
Function execution completed for number: 2
Function execution completed for number: 3
Function execution completed for number: 4
Function execution completed for number: 5
```

### Come lo stack gestisce le chiamate ricorsive

Ecco cosa succede passo per passo:

1. Quando chiamiamo `recursiveCountdown(5)`, la chiamata viene aggiunta allo stack.
2. Quando questa chiamata arriva al punto in cui deve chiamare `recursiveCountdown(4)`, deve fermarsi e attendere il risultato. Nel frattempo `recursiveCountdown(4)` viene aggiunta allo stack, **sopra** `recursiveCountdown(5)`.
3. Lo stesso accade con `recursiveCountdown(3)` (sopra la 4), `recursiveCountdown(2)` (sopra la 3), `recursiveCountdown(1)` (sopra la 2) e infine `recursiveCountdown(0)` (sopra la 1): ognuna si ferma ad aspettare la chiamata successiva.
4. `recursiveCountdown(0)` non chiama altre funzioni: raggiunge il caso base e fa `return` in anticipo. Poiché la sua esecuzione è terminata, la chiamata è **risolta** e viene rimossa dallo stack.
5. A questo punto `recursiveCountdown(1)` non è più in attesa: è in cima allo stack e può riprendere l'esecuzione. Si risolve, viene rimossa dallo stack e permette a `recursiveCountdown(2)` di riprendere.
6. Lo stesso accade per la 2 (che sblocca la 3), per la 3 (che sblocca la 4) e per la 4 (che sblocca la 5).
7. Infine `recursiveCountdown(5)` si risolve e viene rimossa dallo stack. Lo stack è ora vuoto e la ricorsione è completa.

Questo è il funzionamento di base della ricorsione in JavaScript. È un concetto complesso: conviene fare pratica con codice e istruzioni di log finché non ci si sente a proprio agio con il comportamento dello stack delle chiamate.

[GRAFICO / IMMAGINE: schema dello stack delle chiamate di `recursiveCountdown(5)` che cresce fino a `recursiveCountdown(0)` e poi si svuota in ordine inverso]

## Capire lo stack overflow

Come curiosità: abbiamo detto che l'assenza di un caso base può far andare in crash il codice per esaurimento della memoria. Succede perché la ricorsione continua ad accumulare chiamate nello stack finché questo **va in overflow** (*stack overflow*), proprio come suggerisce il nome della nota community di programmatori.
