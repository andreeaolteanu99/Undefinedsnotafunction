# Funzioni di ordine superiore e callback

## Cos'è una funzione callback

In JavaScript una **funzione callback** è una funzione passata come argomento a un'altra funzione, in modo che quest'ultima possa invocarla in un momento preciso. È un concetto fondamentale per capire molti aspetti del linguaggio, compreso il funzionamento del metodo `forEach`.

Si immagini una funzione che, al suo interno, deve fare qualcosa più volte. Invece di scrivere tutto il codice in un'unica grande funzione, si può passare una seconda funzione (la callback) da eseguire ogni volta che serve quell'operazione specifica. Questo rende il codice più flessibile e modulare.

## Il metodo `forEach`

`forEach` è un metodo degli array che permette di scorrere ogni elemento e di eseguire un'operazione su ciascuno. L'operazione da eseguire è definita in una funzione callback che si passa a `forEach`.

```js
let numbers = [1, 2, 3, 4, 5];

numbers.forEach(function(number) {
  console.log(number * 2);
});
```

La callback riceve un parametro che rappresenta ogni elemento dell'array e viene chiamata **una volta per ogni elemento, in ordine**. In questo caso moltiplica ogni numero per 2 e ne stampa il risultato:

```
2
4
6
8
10
```

`forEach` si occupa lui stesso del ciclo: non serve scrivere un `for`.

Si può usare anche una **funzione freccia** come callback, per un codice più conciso:

```js
let numbers = [1, 2, 3, 4, 5];
numbers.forEach(number => console.log(number * 2));
```

Il risultato è identico a quello dell'esempio precedente.

### I tre argomenti della callback

La callback di `forEach` può ricevere fino a tre argomenti: l'**elemento corrente**, il suo **indice** e l'**array** su cui è stato chiamato `forEach`.

```js
let numbers = [1, 2, 3, 4, 5];
numbers.forEach((number, index, array) => {
  console.log(`Element ${number} is at index ${index} in array ${array}`);
});
```

Questo codice stampa, per ogni elemento, il valore, l'indice e l'array originale.

Le callback e metodi come `forEach` sono la base di molti concetti più avanzati, in particolare della programmazione asincrona.

## Cosa sono le funzioni di ordine superiore

Una **funzione di ordine superiore** (*higher-order function*) è una funzione che accetta una o più funzioni come argomenti, restituisce una funzione, oppure fa entrambe le cose. Sono uno strumento potente per rendere il codice più flessibile e riutilizzabile.

### Le funzioni come "cittadini di prima classe"

In JavaScript le funzioni sono *first-class citizens*: possono essere trattate come qualsiasi altro valore, cioè assegnate a variabili, passate come argomenti ad altre funzioni e restituite da funzioni. È questa flessibilità a rendere possibili le funzioni di ordine superiore.

### Passare una funzione come argomento

Un uso frequente è **astrarre operazioni complesse**. Se una funzione applica un'operazione a ogni elemento di un array, invece di scrivere una funzione per ogni operazione si può creare una funzione di ordine superiore che riceve l'operazione come argomento e riutilizzare la stessa struttura con comportamenti diversi.

```js
function operateOnArray(arr, operation) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(operation(arr[i]));
  }
  return result;
}

function double(x) {
  return x * 2;
}

let numbers = [1, 2, 3, 4, 5];
let doubledNumbers = operateOnArray(numbers, double);
console.log(doubledNumbers); // [2, 4, 6, 8, 10]
```

Qui `operateOnArray` è una funzione di ordine superiore: riceve un array e una funzione (`operation`) e applica l'operazione a ogni elemento. La funzione `double` viene passata come argomento, a dimostrazione del fatto che le funzioni possono essere usate come valori.

### Restituire una funzione (function factory)

Le funzioni di ordine superiore possono anche **restituire funzioni**. È utile per creare funzioni specializzate a partire da funzioni più generali; questo schema è detto spesso *function factory*.

```js
function multiplyBy(factor) {
  return function(number) {
    return number * factor;
  }
}

let double = multiplyBy(2);
let triple = multiplyBy(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

`multiplyBy` restituisce una nuova funzione specializzata in base al valore di `factor`: così si creano facilmente funzioni di moltiplicazione personalizzate. (Il fatto che la funzione interna "ricordi" `factor` è un esempio di *closure*.)

### Programmazione dichiarativa

Le funzioni di ordine superiore sono molto usate in JavaScript. Molti metodi degli array, come `map()`, `filter()` e `reduce()`, sono funzioni di ordine superiore: ricevono una funzione e la applicano agli elementi dell'array in modi diversi.

Il loro impiego porta a un codice più **dichiarativo** e comprensibile. Invece di descrivere passo per passo *come* svolgere un compito (programmazione **imperativa**), si descrive *che cosa* si vuole ottenere (programmazione **dichiarativa**), con benefici per leggibilità e manutenzione. Le funzioni di ordine superiore sono una parte fondamentale della programmazione funzionale.

## Il metodo `map()`

`map` crea un **nuovo array** applicando una funzione a ogni elemento dell'array originale. **Non modifica l'array di partenza**: restituisce un nuovo array con i risultati.

```js
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((num) => num * 2);
console.log(numbers); // [1, 2, 3, 4, 5]
console.log(doubled); // [2, 4, 6, 8, 10]
```

La callback viene chiamata su ogni elemento; qui ogni numero è moltiplicato per 2 e il risultato è un nuovo array.

### Gli argomenti della callback di `map`

La callback può accettare fino a tre argomenti.

1. **L'elemento corrente**:

```js
const numbers = [3, 4, 5, 6, 7].map((element) => {
  console.log("Element:", element);
  return element * 2;
});
```

2. **L'indice** dell'elemento corrente:

```js
const numbers = [3, 4, 5, 6, 7].map((element, index) => {
  console.log("Element:", element);
  console.log("Index:", index);
  return element * 2;
});
```

3. **L'array** su cui `map` è stato chiamato:

```js
const numbers = [3, 4, 5, 6, 7].map((element, index, array) => {
  console.log("Element:", element);
  console.log("Index:", index);
  console.log("Array:", array);
  return element * 2;
});
```

## Il metodo `filter()`

`filter` crea un **nuovo array** contenente solo gli elementi che superano un test specificato: è utile per estrarre selettivamente elementi in base a un criterio.

```js
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenNumbers = numbers.filter((num) => num % 2 === 0);

console.log(evenNumbers); // [2, 4, 6, 8, 10]
```

La callback viene applicata a ogni elemento e verifica con l'operatore resto (`%`) se il numero è pari. Se restituisce `true`, il numero entra nel nuovo array; se restituisce `false`, viene escluso.

Come per `map`, la callback di `filter` riceve gli stessi tre argomenti: elemento corrente, indice e array.

Se nessun elemento supera il test, `filter` restituisce un **array vuoto**:

```js
const numbers = [2, 4, 6, 8].filter((num) => num > 10);

console.log(numbers); // []
```

`filter` è molto versatile: si può usare per rimuovere valori `null` o `undefined` da un array, per filtrare oggetti in base alle loro proprietà o per implementare una funzione di ricerca. Ecco come ottenere gli oggetti relativi a persone con meno di 30 anni:

```js
const developers = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 30 },
  { name: "Charlie", age: 35 },
  { name: "David", age: 25 }
];

const youngPeople = developers.filter((person) => person.age < 30);
console.log(youngPeople);

// [{ name: "Alice", age: 25 }, { name: "David", age: 25 }]
```

I metodi `map` e `filter` si usano molto frequentemente: familiarizzare con essi rende il codice più pulito ed efficiente.

## Il metodo `reduce()`

`reduce` elabora un array e lo **riduce a un singolo valore**, che può essere un numero, una stringa, un oggetto o persino un altro array. All'inizio può sembrare complicato, ma capirlo semplifica il codice in molte situazioni.

Il metodo applica una funzione a ogni elemento, in ordine, passando il risultato di ogni calcolo al passo successivo. Questa funzione si chiama spesso **funzione riduttrice** (*reducer*) e ha due parametri principali:

- l'**accumulatore** (*accumulator*), dove si conserva il risultato parziale;
- il **valore corrente** (*current value*), cioè l'elemento che si sta elaborando.

```js
const numbers = [1, 2, 3, 4, 5];
const sum = numbers.reduce(
  (accumulator, currentValue) => accumulator + currentValue,
  0
);

console.log(sum); // 15
```

Qui `reduce` calcola la somma dei numeri. L'accumulatore parte da `0` (il secondo argomento di `reduce`) e a ogni passo gli si somma l'elemento corrente; il risultato diventa il nuovo accumulatore per l'iterazione successiva.

### Il valore iniziale

Il **valore iniziale** (*initial value*) è il secondo argomento di `reduce` ed è il valore da cui parte l'accumulatore (nell'esempio, `0`). Se non lo si indica, `reduce` usa come accumulatore iniziale il **primo elemento** dell'array e parte dal secondo.

Poiché la funzione riduttrice la definisci tu, hai pieno controllo su come l'array viene elaborato e sul tipo di risultato. Questo rende `reduce` molto potente, ma anche un po' difficile da capire all'inizio: con la pratica diventa naturale.

## Concatenare i metodi (method chaining)

Il **method chaining** è una tecnica che consiste nel chiamare più metodi uno dopo l'altro. Si può usare su molti tipi di valori: stringhe, array e oggetti. Anche se le stringhe sono valori primitivi, JavaScript le racchiude temporaneamente in un oggetto `String` quando si usa un metodo di stringa.

```js
const result = "  Hello, World!  "
  .trim()
  .toLowerCase()
  .replace("world", "JavaScript");

console.log(result); // "hello, JavaScript!"
```

Partendo da una stringa, si eseguono in sequenza tre operazioni: eliminare gli spazi ai bordi, convertire in minuscolo e sostituire `world` con `JavaScript`. Ogni metodo restituisce una nuova stringa, che diventa il bersaglio della chiamata successiva.

Il method chaining può migliorare molto la leggibilità in operazioni complesse, per esempio combinando `filter`, `map` e `reduce`:

```js
const transactions = [
  { amount: 100, type: "credit" },
  { amount: 20, type: "cash" },
  { amount: 150, type: "credit" },
  { amount: 50, type: "cash" },
  { amount: 75, type: "credit" }
];

const totalCreditWithBonus = transactions
  .filter((transaction) => transaction.type === "credit")
  .map((transaction) => transaction.amount * 1.1)
  .reduce((sum, amount) => sum + amount, 0);

console.log(totalCreditWithBonus); // 357.5
```

Ogni oggetto dell'array ha un importo (`amount`) e un tipo (`credit`, cioè carta di credito, oppure `cash`, contanti). Si procede così:

1. `filter` crea un nuovo array con le sole transazioni con carta di credito;
2. `map` moltiplica per `1.1` l'importo di ciascuna (un bonus del 10%);
3. `reduce` somma tutti gli importi, ottenendo `357.5`.

Pur rendendo il codice più conciso e leggibile, il method chaining va usato con giudizio: le catene molto lunghe sono difficili da debuggare, perché non è immediato capire quale passaggio causi un problema. In questi casi è buona pratica **spezzare la catena in più passaggi**, per maggiore chiarezza e per facilitare il debugging.

### Concatenare i metodi di un oggetto

Il chaining funziona anche con i metodi di un oggetto: ogni metodo restituisce `this`, cioè l'oggetto corrente, permettendo al metodo successivo di operare su di esso.

```js
const calculator = {
  total: 0,
  add(n) {
    this.total += n;
    return this;
  },
  multiply(n) {
    this.total *= n;
    return this;
  },
  subtract(n) {
    this.total -= n;
    return this;
  },
  getResult() {
    return this.total;
  }
};

const result = calculator.add(5).multiply(2).subtract(3).getResult();
console.log(result); // 7
```

Poiché ogni metodo restituisce lo stesso oggetto, le chiamate si possono concatenare una dopo l'altra.

## Il metodo `sort()`

Esistono molti modi di ordinare i dati; qui ci si concentra sul metodo predefinito `sort`. Questo metodo dispone gli elementi di un array e restituisce un **riferimento all'array ordinato**: non viene creata una copia, perché l'ordinamento avviene **sul posto** (*in place*).

Sintassi:

```js
array.sort(compareFunction);
```

`compareFunction` è un parametro **opzionale**: una funzione che definisce l'ordine.

### Ordinare le stringhe

```js
const fruits = ["Banana", "Orange", "Apple", "Mango"];
fruits.sort();

console.log(fruits); // ["Apple", "Banana", "Mango", "Orange"]
```

Il risultato è un array in ordine alfabetico, che inizia da `Apple`.

### Ordinare i numeri

Con un array di numeri, `sort()` senza funzione di confronto dà risultati inattesi:

```js
const numbers = [414, 200, 5, 10, 3];
numbers.sort();

console.log(numbers); // [10, 200, 3, 414, 5]
```

Ci si aspetterebbe `[3, 5, 10, 200, 414]`, ma `sort` **converte gli elementi in stringhe** e poi confronta le sequenze dei loro valori in unità di codice UTF-16. Le unità di codice UTF-16 sono i numeri che rappresentano i caratteri: per esempio 65, 66 e 67 rappresentano `A`, `B` e `C`. Per questo la stringa `"200"` viene prima di `"3"`.

La soluzione è passare a `sort` una **funzione di confronto**:

```js
const numbers = [414, 200, 5, 10, 3];

numbers.sort((a, b) => a - b);

console.log(numbers); // [3, 5, 10, 200, 414]
```

I parametri `a` e `b` sono i due elementi confrontati. La funzione di confronto deve restituire:

- un valore **negativo** se `a` deve venire prima di `b`;
- un valore **positivo** se `a` deve venire dopo `b`;
- **zero** se `a` e `b` sono equivalenti.

Per esempio, il primo confronto è tra `414` e `200`: `414 - 200` vale `214`, positivo, quindi `414` va dopo `200`. Poi si confrontano `200` e `5`: `200 - 5` vale `195`, positivo, quindi `200` va dopo `5`. Il processo si ripete per tutti gli elementi e si ottiene l'array ordinato.

### Valori `undefined` e celle vuote

Quando `sort` incontra un valore `undefined`, **non lo passa alla funzione di confronto**: i valori `undefined` vengono spostati automaticamente in fondo all'array.

```js
const fruits = ["Banana", undefined, "Apple", "Mango"];
fruits.sort();

console.log(fruits); // ["Apple", "Banana", "Mango", undefined]
```

Allo stesso modo, in un array sparso le **celle vuote** (*empty slots*) vengono conservate e spostate in fondo. Se sono presenti sia valori `undefined` sia celle vuote, prima vengono gli `undefined` e per ultime le celle vuote:

```js
const arr = [, undefined, "banana", "apple"];
arr.sort();

console.log(arr); // ["apple", "banana", undefined, ]
```

Prima le stringhe `"apple"` e `"banana"` vengono ordinate alfabeticamente, poi viene posto `undefined`, infine resta la cella vuota in fondo.

## I metodi `every()` e `some()`

Spesso serve verificare se **tutti** gli elementi di un array soddisfano una condizione, oppure se **almeno uno** la soddisfa. A questo servono `every()` e `some()`, che semplificano il codice e lo rendono più leggibile.

### `every()`

`every()` verifica se **tutti** gli elementi dell'array superano un test implementato dalla funzione fornita. Restituisce `true` se la funzione restituisce `true` per ogni elemento; se un elemento non supera il test restituisce subito `false` e smette di controllare gli altri.

```js
const numbers = [2, 4, 6, 8, 10];
const hasAllEvenNumbers = numbers.every((num) => num % 2 === 0);

console.log(hasAllEvenNumbers); // true
```

La funzione controlla se ogni numero è divisibile per 2 senza resto. Poiché tutti i numeri sono pari, `hasAllEvenNumbers` vale `true`.

### `some()`

`some()` verifica se **almeno un** elemento supera il test. Restituisce `true` non appena trova un elemento che lo supera; se nessun elemento lo supera, restituisce `false`.

```js
const numbers = [1, 3, 5, 7, 8, 9];
const hasSomeEvenNumbers = numbers.some((num) => num % 2 === 0);

console.log(hasSomeEvenNumbers); // true
```

Anche se la maggior parte dei numeri è dispari, `hasSomeEvenNumbers` vale `true` perché esiste almeno un numero pari (`8`).

### Interruzione anticipata

Entrambi i metodi sono utili per validare dati o controllare condizioni sugli array e spesso sostituiscono cicli e condizioni più prolissi. Inoltre **si fermano appena possono stabilire il risultato**: `every()` si ferma al primo risultato `false`, `some()` al primo `true`. Con array molto grandi questo può migliorare le prestazioni.

## Riepilogo dei metodi

| Metodo | Che cosa fa | Restituisce | Modifica l'array originale? |
|---|---|---|---|
| `forEach()` | esegue la callback su ogni elemento | `undefined` | no (di per sé) |
| `map()` | applica la callback a ogni elemento | nuovo array con i risultati | no |
| `filter()` | tiene gli elementi che superano il test | nuovo array (anche vuoto) | no |
| `reduce()` | riduce l'array a un singolo valore | un valore | no |
| `sort()` | ordina gli elementi sul posto | riferimento all'array ordinato | **sì** |
| `every()` | tutti gli elementi superano il test? | `true` / `false` | no |
| `some()` | almeno un elemento supera il test? | `true` / `false` | no |

> *Integrazione editoriale.* Il valore di ritorno di `forEach()` (sempre `undefined`, quindi non concatenabile) e il fatto che `reduce()`, `every()` e `some()` non modifichino l'array non sono esplicitati nei materiali originali: sono riportati nella tabella per completezza.
