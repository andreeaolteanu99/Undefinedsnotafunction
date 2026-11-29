# Cicli

## Cosa sono i cicli e l'iterazione

I **cicli** (*loop*) servono a ripetere più volte un blocco di codice. Ogni singola esecuzione del blocco si chiama **iterazione**.

Alcuni esempi tipici:

- un programma che deve stampare un elenco di elementi può usare un ciclo per stampare ogni elemento;
- in un gioco, un ciclo può spostare un personaggio sullo schermo di un certo numero di pixel a ogni ripetizione.

Come le istruzioni condizionali, anche i cicli si basano su una **condizione**: finché la condizione è verificata (`true`) il blocco di codice tra parentesi graffe viene eseguito; poi la condizione viene ricontrollata e, se è ancora `true`, il codice viene ripetuto. Il ciclo termina quando la condizione diventa `false`.

JavaScript offre diversi tipi di ciclo:

| Ciclo | Quando si usa |
|---|---|
| `for` | eseguire un blocco di codice un numero determinato di volte |
| `for...of` | scorrere i valori di un oggetto iterabile (array, stringhe) |
| `for...in` | scorrere le proprietà enumerabili di un oggetto |
| `while` | ripetere il codice finché la condizione resta `true` (numero di ripetizioni non noto) |
| `do...while` | come `while`, ma il blocco viene eseguito almeno una volta |

[GRAFICO / IMMAGINE: diagramma di flusso di un ciclo: verifica della condizione → se `true` esecuzione del blocco e ritorno alla verifica, se `false` uscita dal ciclo]

## Il ciclo `for`

### Sintassi

```js
for (initialization; condition; increment or decrement) {
  // code block to be executed
}
```

Le tre parti tra parentesi sono:

- **inizializzazione**: viene eseguita una sola volta, prima dell'inizio del ciclo. Di solito serve a inizializzare una **variabile contatore**, cioè una variabile che tiene traccia di quante volte il ciclo è stato eseguito;
- **condizione**: viene valutata prima di ogni iterazione. Se è `true`, il blocco di codice viene eseguito; se è `false`, il ciclo termina e l'esecuzione prosegue con il codice successivo;
- **incremento o decremento** (aggiornamento): viene eseguito dopo ogni iterazione e di solito modifica il contatore.

### Esempio

```js
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```

Passo per passo:

1. Si inizializza il contatore `i` a `0`. Per convenzione, nei cicli `for` il contatore si chiama spesso `i`.
2. Si controlla la condizione `i < 5`: essendo `i` uguale a `0`, la condizione è `true` e il blocco viene eseguito. Nella console compare `0`.
3. Si esegue l'incremento `i++`: ora `i` vale `1`.
4. Si ricontrolla la condizione: `1 < 5` è ancora `true`, quindi il blocco viene eseguito di nuovo.
5. Il processo si ripete finché `i` vale `5`: a quel punto la condizione è `false` e il ciclo si ferma.

Il risultato nella console è `0, 1, 2, 3, 4`.

> Nota: il materiale introduttivo del corso mostra lo stesso ciclo con `var` e `document.write(i)` al posto di `let` e `console.log(i)`. Il funzionamento è identico; qui si usano `let` e `console.log`, che sono le forme più comuni.

### Cicli infiniti

Bisogna fare attenzione a non scrivere una condizione che resta **sempre vera**: in questo caso il ciclo continua a girare per sempre e il programma si blocca. Questo errore si chiama **ciclo infinito**.

```js
// Attenzione: la condizione è sempre true, il ciclo non termina mai
for (let i = 0; i >= 0; i++) {
  console.log(i);
}
```

### Cicli annidati

È possibile **annidare** i cicli, cioè inserire un ciclo all'interno di un altro. Questa tecnica è utile, per esempio, per scorrere strutture a più dimensioni come gli array bidimensionali.

Con un po' di pratica, anche i cicli `for`, che all'inizio possono sembrare complicati, diventano naturali.

## Il ciclo `for...of`

Il ciclo `for...of` si usa per scorrere i **valori** di un **iterabile**. Esempi di iterabili sono gli array e le stringhe.

### Sintassi

```js
for (variable of iterable) {
  // code block to be executed
}
```

La variabile rappresenta il valore corrente dell'iterabile: in un array di numeri è il numero corrente, in una stringa è il carattere corrente.

### Esempio con un array di numeri

```js
const numbers = [1, 2, 3, 4, 5];

for (const num of numbers) {
  console.log(num);
}
```

La variabile `num` rappresenta il numero corrente: alla prima iterazione vale `1`, alla seconda `2`, e così via. Nel corpo del ciclo il valore viene stampato nella console.

### Esempio con una stringa

```js
const str = 'freeCodeCamp';

for (let char of str) {
  console.log(char);
}
```

Qui `char` rappresenta il carattere corrente e a ogni iterazione viene stampato un carattere della stringa.

### `let` o `const`?

Nella dichiarazione della variabile di un ciclo `for...of` si può usare sia `let` sia `const`. Con `const` bisogna però assicurarsi che il valore della variabile **non venga modificato** all'interno del ciclo, altrimenti si ottiene un errore:

```js
const numbers = [1, 2, 3, 4, 5];

for (const num of numbers) {
  console.log(num);
  num = num + 1; // This will cause an error
}
```

Se serve modificare il valore della variabile nel corpo del ciclo, si usa `let`.

### Esempio con un array di oggetti

```js
const people = [
  { name: 'John', age: 30 },
  { name: 'Jane', age: 25 },
  { name: 'Jim', age: 40 }
];

for (const person of people) {
  console.log(`${person.name} is ${person.age} years old`);
}
```

La variabile `person` rappresenta l'oggetto corrente dell'array; nel corpo del ciclo si stampa un messaggio con le sue proprietà. I messaggi saranno `John is 30 years old`, `Jane is 25 years old` e `Jim is 40 years old`.

Il ciclo `for...of` è molto utile per scorrere i valori di un iterabile: è facile da leggere e rende il codice più conciso.

## Il ciclo `for...in`

Il ciclo `for...in` è pensato per scorrere le **proprietà di un oggetto**. Itera su tutte le proprietà **enumerabili** dell'oggetto, comprese quelle **ereditate** e quelle **non numeriche**.

- Una **proprietà ereditata** è una proprietà che l'oggetto riceve dalla sua catena di prototipi (*prototype chain*).
- Una **proprietà non numerica** è una proprietà il cui nome non è un numero né una stringa convertibile in numero.

### Sintassi

```js
for (variable in object) {
  // code block to be executed
}
```

La variabile rappresenta la proprietà corrente (il suo nome) dell'oggetto che si sta scorrendo.

### Scorrere le proprietà di un oggetto

```js
const fruit = {
  name: 'apple',
  color: 'red',
  price: 0.99
};

for (const prop in fruit) {
  console.log(fruit[prop]);
}
```

`prop` contiene il nome della proprietà corrente e `fruit[prop]` (notazione a parentesi) permette di accedere al suo valore. Alla prima iterazione `prop` vale `name`, alla seconda `color` e così via. Nella console compaiono `apple`, `red` e `0.99`.

### Scorrere un oggetto annidato

```js
const person = {
  name: 'John',
  age: 30,
  address: {
    street: '123 Main St',
    city: 'Anytown',
    state: 'CA'
  }
};

for (const prop in person) {
  console.log(person[prop]);
}
```

La proprietà `address` è a sua volta un oggetto: il ciclo scorre le proprietà di `person` e stampa l'intero oggetto `address`. Nella console compare:

```
John
30
{ street: '123 Main St', city: 'Anytown', state: 'CA' }
```

### Annidare cicli `for...in`

Per scorrere anche le proprietà dell'oggetto `address` si può annidare un secondo ciclo `for...in` nel primo:

```js
function isObject(obj) {
  return typeof obj === 'object' && !Array.isArray(obj) && obj !== null;
}

for (const prop in person) {
  if (isObject(person[prop])) {
    for (const nestedProp in person[prop]) {
      console.log(person[prop][nestedProp]);
    }
  } else {
    console.log(person[prop]);
  }
}
```

La funzione `isObject()` verifica se un valore è un oggetto:

- `Array.isArray()` controlla se il valore è un array; anteponendo l'operatore logico NOT (`!`) si controlla che **non** lo sia. Non basta `typeof` uguale a `'object'`, perché in JavaScript anche gli array sono oggetti;
- `obj !== null` esclude `null`: a causa di un bug storico del linguaggio, `typeof null` restituisce `'object'`.

Se la condizione è `true`, un secondo ciclo `for...in` scorre le proprietà dell'oggetto annidato (`nestedProp` è la proprietà corrente). Nella console compare:

```
"John"
30
"123 Main St"
"Anytown"
"CA"
```

### Quando usare `for...in`

Il ciclo `for...in` è utile per scorrere le proprietà di un oggetto. **Non è consigliato** per scorrere gli elementi di un array: per quello è meglio usare `for...of` oppure metodi degli array come `forEach`, `map`, `filter` e `reduce`.

### Riepilogo: `for...in` e `for...of`

| | `for...in` | `for...of` |
|---|---|---|
| Itera su | proprietà enumerabili degli oggetti | oggetti iterabili come stringhe, array, liste |
| La variabile contiene | il nome della proprietà | il valore dell'elemento |

## Il ciclo `while`

Il ciclo `while` esegue un blocco di codice finché la condizione è `true`.

```js
while (condition) {
  // code block to be executed
}
```

La condizione viene controllata **prima** dell'esecuzione del blocco: se è `false` fin dall'inizio, il blocco non viene eseguito nemmeno una volta.

Il `while` è utile quando **non si sa in anticipo quante volte** il codice dovrà essere eseguito.

```js
let counter = 0;
while(counter < 5) {
  console.log(counter);
  counter++;
}
```

Il contatore `counter` parte da `0`. Il ciclo continua finché `counter` è minore di `5`; a ogni iterazione si stampa il valore e lo si incrementa di `1`.

## Il ciclo `do...while`

Il ciclo `do...while` è simile al `while`, con una differenza fondamentale: il blocco di codice viene eseguito **almeno una volta** prima che la condizione venga controllata.

```js
do {
  // code block to be executed
} while (condition);
```

Dopo ogni esecuzione del blocco si controlla la condizione: se è `true` il ciclo continua, se è `false` si ferma.

```js
let counter = 0;
do {
  console.log(counter);
  counter++;
} while (counter < 5);
```

Questo ciclo stampa il valore di `counter`, lo incrementa di `1` e solo dopo verifica se `counter` è ancora minore di `5`.

Nella maggior parte dei casi si usa più spesso il `while` rispetto al `do...while`, ma è bene conoscerli entrambi e sapere quando usare l'uno o l'altro.

## Le istruzioni `break` e `continue`

- `break` serve a **uscire subito** da un ciclo;
- `continue` serve a **saltare l'iterazione corrente** e passare alla successiva.

### `break`

```js
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break;
  }
  console.log(i);
}
```

Il ciclo parte da `0` e dovrebbe continuare finché `i` è minore di `10`. Quando `i` è uguale a `5`, però, `break` interrompe il ciclo in anticipo. L'output è quindi `0, 1, 2, 3, 4`.

`break` è utile quando si vuole uscire dal ciclo al verificarsi di una certa condizione: per esempio, se si cerca un valore specifico in un array, si può uscire dal ciclo non appena lo si trova.

### `continue`

```js
for (let i = 0; i < 10; i++) {
  if (i === 5) {
    continue;
  }
  console.log(i);
}
```

Quando `i` è uguale a `5`, `continue` salta l'iterazione corrente e il ciclo passa alla successiva. L'output è `0, 1, 2, 3, 4, 6, 7, 8, 9`: il numero `5` viene saltato.

### Etichette (*label*)

Sia `break` sia `continue` possono essere usati con le **etichette** per indicare a quale ciclo si riferiscono. Ciò è utile con i cicli annidati, quando dal ciclo interno si vuole controllare il flusso del ciclo esterno.

```js
outerLoop: for (let i = 0; i < 3; i++) {
  innerLoop: for (let j = 0; j < 3; j++) {
    if (i === 1 && j === 1) {
      break outerLoop;
    }
    console.log(`i: ${i}, j: ${j}`);
  }
}
```

Il ciclo esterno ha l'etichetta `outerLoop` e quello interno `innerLoop`. Quando `i` è `1` e `j` è `1`, `break outerLoop` interrompe il ciclo esterno e, di conseguenza, anche quello interno. Nella console compare:

```
"i: 0, j: 0"
"i: 0, j: 1"
"i: 0, j: 2"
"i: 1, j: 0"
```

Nella maggior parte dei casi non serve usare le etichette con `break` e `continue`, ma è utile sapere che questa possibilità esiste.

## Riepilogo

- Un ciclo ripete un blocco di codice finché una condizione è `true`.
- `for`: numero di ripetizioni noto; inizializzazione, condizione e aggiornamento sono scritti nell'intestazione.
- `for...of`: scorre i **valori** di array, stringhe e altri iterabili.
- `for...in`: scorre i **nomi delle proprietà** di un oggetto; da evitare per gli array.
- `while` e `do...while`: numero di ripetizioni non noto; il `do...while` esegue il blocco almeno una volta.
- `break` interrompe il ciclo, `continue` salta all'iterazione successiva; con le etichette si può agire su cicli annidati.
- Attenzione ai **cicli infiniti**: la condizione deve poter diventare `false`.
