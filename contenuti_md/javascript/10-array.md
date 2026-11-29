# Array

## Cos'è un array

Un **array** è una collezione ordinata di valori, ciascuno identificato da un indice numerico. I valori possono essere di tipi diversi: numeri, stringhe, booleani, oggetti e persino altri array. Gli array servono a memorizzare un intero elenco di valori correlati ed è utile usarli soprattutto quando non si sa in anticipo quanti elementi conterranno: non occorre infatti specificarne la dimensione.

Per creare un array si usano le parentesi quadre `[]`, separando i valori con una virgola (**dichiarazione standard**):

```js
let fruits = ["apple", "banana", "orange"];
```

Qui la variabile `fruits` contiene un array di tre stringhe. In alternativa si può usare il **costruttore** `Array`:

```js
let colors = new Array('bianco', 'rosso', 'blu');
```

Le caratteristiche principali degli array sono:

- sono **a base zero** (*zero-indexed*): il primo elemento ha indice `0`, il secondo `1`, e così via;
- hanno la proprietà `length`, che restituisce il numero di elementi;
- sono **dinamici**: la loro dimensione può cambiare dopo la creazione, aggiungendo o rimuovendo elementi con metodi come `push()`, `pop()`, `shift()`, `unshift()` e `splice()`;
- in JavaScript sono a tutti gli effetti degli oggetti.

```js
let fruits = ["apple", "banana", "orange"];
console.log(fruits[0]);     // "apple"
console.log(fruits[2]);     // "orange"
console.log(fruits.length); // 3
```

## Accedere agli elementi e aggiornarli

Si accede a un elemento indicando il suo indice tra parentesi quadre. Se l'indice non esiste, JavaScript restituisce `undefined`:

```js
let fruits = ["apple", "banana", "cherry"];
console.log(fruits[1]); // "banana"
console.log(fruits[3]); // undefined
```

Per **aggiornare** un elemento basta assegnare un nuovo valore a un indice:

```js
let fruits = ["apple", "banana", "cherry"];
fruits[1] = "blueberry";
console.log(fruits); // ["apple", "blueberry", "cherry"]
```

Assegnando un valore a un indice che non esiste ancora si **aggiunge** un nuovo elemento:

```js
let fruits = ["apple", "banana", "cherry"];
fruits[3] = "date";
console.log(fruits); // ["apple", "banana", "cherry", "date"]
```

> **Attenzione:** se si assegna un valore a un indice molto più grande della lunghezza attuale, gli indici intermedi restano vuoti (vengono creati elementi non definiti), con possibili comportamenti inattesi.

## Lunghezza e array vuoti di lunghezza fissa

La proprietà `length` restituisce il numero di elementi:

```js
const fruits = ['apple', 'banana', 'orange'];
console.log(fruits.length); // 3
```

Un array può avere **slot vuoti** (*empty slots*): è una condizione diversa dall'avere elementi con valore `undefined`. Un array di questo tipo è detto **sparso** (*sparse array*):

```js
const sparseArray = [1, , , 4];
console.log(sparseArray.length); // 4
```

Anche se gli elementi definiti sono solo due (`1` e `4`), la lunghezza è `4`, perché è pari all'indice più alto (3) più uno.

Per creare un array vuoto di lunghezza fissa ci sono diversi modi.

**Costruttore `Array()` con un argomento numerico** — crea un array sparso con tutti gli slot vuoti:

```js
const emptyArray = new Array(5);
console.log(emptyArray.length); // 5
console.log(emptyArray);        // [ , , , , ]
```

**`Array.from()` con la lunghezza** — a differenza di `new Array(n)`, tutti gli elementi esistono e hanno valore `undefined`:

```js
const fixedLengthArray = Array.from({ length: 5 });
console.log(fixedLengthArray.length); // 5
console.log(fixedLengthArray);        // [undefined, undefined, undefined, undefined, undefined]
```

**`fill()`** — riempie l'array con un valore predefinito:

```js
const filledArray = new Array(3).fill(0);
console.log(filledArray); // [0, 0, 0]
```

> **Nota:** se si riempie l'array con oggetti, tutti gli slot fanno riferimento allo **stesso** oggetto. Se servono copie indipendenti, bisogna usare una funzione di callback o `Array.from()`.

Inizializzare array di lunghezza prefissata è utile soprattutto negli algoritmi e nelle strutture dati.

## Aggiungere e rimuovere elementi all'inizio e alla fine

Gli array sono dinamici. Quattro metodi permettono di aggiungere o rimuovere elementi alle estremità: `push()`, `pop()`, `shift()` e `unshift()`. Tutti **modificano l'array originale**.

| Metodo | Dove agisce | Cosa fa | Valore restituito |
|---|---|---|---|
| `push()` | fine | aggiunge uno o più elementi | nuova lunghezza |
| `pop()` | fine | rimuove l'ultimo elemento | l'elemento rimosso |
| `unshift()` | inizio | aggiunge uno o più elementi | nuova lunghezza |
| `shift()` | inizio | rimuove il primo elemento | l'elemento rimosso |

`push()` e `unshift()` possono aggiungere più elementi in una volta sola; `pop()` e `shift()` ne rimuovono sempre uno solo.

### `push()`

```js
const fruits = ["apple", "banana"];
const newLength = fruits.push("orange");
console.log(newLength); // 3
console.log(fruits);    // ["apple", "banana", "orange"]
```

Si noti che `fruits` è dichiarato con `const` ma l'array può comunque essere modificato. Questo perché `const` crea un **riferimento** all'array: l'array è mutabile, ma non è possibile **riassegnare** la costante a un nuovo valore:

```js
const fruits = ["apple", "banana"];
fruits = ["This", "will", "not", "work"];
console.log(fruits); // Uncaught TypeError: Assignment to constant variable.
```

### `pop()`

```js
let fruits = ["apple", "banana", "orange"];
let lastFruit = fruits.pop();
console.log(fruits);    // ["apple", "banana"]
console.log(lastFruit); // "orange"
```

### `unshift()`

```js
let numbers = [2, 3];
let newLength = numbers.unshift(1);
console.log(numbers);   // [1, 2, 3]
console.log(newLength); // 3
```

### `shift()`

```js
let colors = ["red", "green", "blue"];
let firstColor = colors.shift();
console.log(colors);     // ["green", "blue"]
console.log(firstColor); // "red"
```

## Altri metodi utili (dal PDF)

Il PDF del corso elenca altri metodi per gli array, senza esempi dettagliati:

- `concat()` → crea un nuovo array unendone due (è usato più avanti per le copie, vedi sotto);
- `sort()` → ordina gli elementi dell'array;
- `reverse()` → inverte l'ordine degli elementi (vedi la sezione sull'inversione di una stringa).

## Trovare l'indice di un elemento: `indexOf()`

Il metodo `indexOf()` restituisce il **primo indice** in cui un elemento compare nell'array, oppure `-1` se l'elemento non è presente.

```js
array.indexOf(element, fromIndex)
```

- `element` è il valore da cercare;
- `fromIndex` (facoltativo) è la posizione da cui iniziare la ricerca; se omesso, si parte dall'inizio.

```js
let fruits = ["apple", "banana", "orange", "banana"];
let index = fruits.indexOf("banana");
console.log(index); // 1
```

```js
let fruits = ["apple", "banana", "orange"];
let index = fruits.indexOf("grape");
console.log(index); // -1
```

Con il secondo argomento la ricerca parte da un indice preciso:

```js
let colors = ["red", "green", "blue", "yellow", "green"];
let index = colors.indexOf("green", 3);
console.log(index); // 4
```

Qui la ricerca parte dall'indice 3 (`"yellow"`) e trova `"green"` all'indice 4.

## Verificare la presenza di un valore: `includes()`

Il metodo `includes()` restituisce `true` se l'array contiene l'elemento indicato, `false` altrimenti. È utile quando serve solo sapere se un valore c'è, senza conoscerne la posizione.

```js
let fruits = ["apple", "banana", "orange", "mango"];
console.log(fruits.includes("banana")); // true
console.log(fruits.includes("grape"));  // false
```

Con le stringhe `includes()` è **sensibile alle maiuscole**:

```js
let fruits = ["apple", "banana", "orange"];
console.log(fruits.includes("banana")); // true
console.log(fruits.includes("Banana")); // false
```

Accetta un secondo parametro facoltativo, la posizione da cui iniziare la ricerca:

```js
let numbers = [10, 20, 30, 40, 50, 30, 60];
console.log(numbers.includes(30, 3)); // true
console.log(numbers.includes(30, 4)); // true
```

In entrambi i casi esiste un `30` dopo l'indice indicato (all'indice 5), quindi il risultato è `true`.

`includes()` usa il confronto di **uguaglianza stretta** (`===`), quindi distingue i tipi:

```js
let mixedArray = [1, "2", 3, "4", 5];
console.log(mixedArray.includes(2));   // false
console.log(mixedArray.includes("2")); // true
```

## Aggiungere e rimuovere elementi in mezzo: `splice()`

Il metodo `splice()` permette di aggiungere o rimuovere elementi in **qualsiasi posizione** dell'array. **Modifica l'array originale** e restituisce un array con gli elementi rimossi (vuoto se non è stato rimosso nulla).

```js
array.splice(startIndex, itemsToRemove, item1, item2)
```

- `startIndex`: indice da cui iniziare a modificare l'array;
- `itemsToRemove` (facoltativo): quanti elementi rimuovere; se omesso, vengono rimossi tutti gli elementi da `startIndex` alla fine;
- `item1, item2, …`: elementi da aggiungere, a partire da `startIndex`.

### Rimuovere elementi

```js
let fruits = ["apple", "banana", "orange", "mango", "kiwi"];
let removed = fruits.splice(2, 2);
console.log(fruits);  // ["apple", "banana", "kiwi"]
console.log(removed); // ["orange", "mango"]
```

`splice(2, 2)` parte dall'indice 2 e rimuove 2 elementi.

### Aggiungere elementi

```js
let colors = ["red", "green", "blue"];
colors.splice(1, 0, "yellow", "purple");
console.log(colors); // ["red", "yellow", "purple", "green", "blue"]
```

Il secondo parametro `0` indica che non viene rimosso alcun elemento prima dell'inserimento.

### Rimuovere e aggiungere insieme

```js
let numbers = [1, 2, 3, 4, 5];
numbers.splice(1, 2, 6, 7, 8);
console.log(numbers); // [1, 6, 7, 8, 4, 5]
```

Si parte dall'indice 1, si rimuovono 2 elementi (`2` e `3`) e si inseriscono `6`, `7` e `8`.

### Rimuovere un elemento di cui si conosce il valore

Un caso d'uso frequente combina `indexOf()` e `splice()`:

```js
let fruits = ["apple", "banana", "orange", "mango"];
let indexToRemove = fruits.indexOf("orange");
if (indexToRemove !== -1) {
    fruits.splice(indexToRemove, 1);
}
console.log(fruits); // ["apple", "banana", "mango"]
```

Prima si cerca l'indice con `indexOf()`; poi si verifica che sia diverso da `-1` (cioè che l'elemento esista) e solo allora si rimuove un elemento a partire da quella posizione.

### Svuotare un array

```js
let array = [1, 2, 3, 4, 5];
array.splice(0);
console.log(array); // []
```

### Considerazioni sulle prestazioni

Con array molto grandi `splice()` può essere meno efficiente di altri metodi, soprattutto se modifica l'inizio dell'array, perché deve spostare tutti gli elementi successivi. Se si lavora solo alle estremità, `push()`, `pop()`, `unshift()` e `shift()` sono più adatti.

## Copie superficiali (*shallow copy*)

Una **copia superficiale** di un array è un nuovo array con gli stessi elementi dell'originale.

- Se l'array contiene solo valori primitivi (numeri, stringhe…), la copia è completamente indipendente.
- Se contiene altri array (o oggetti), originale e copia **condividono i riferimenti** agli array interni: modificando qualcosa dentro un array interno condiviso, il cambiamento si vede in entrambi.

Le copie superficiali sono utili per modificare la struttura di primo livello (aggiungere, rimuovere, riordinare elementi) senza toccare l'array originale.

Tre modi comuni per ottenerle:

**`concat()`** — unisce due o più array in uno nuovo; usato con un array vuoto e uno solo, ne produce una copia:

```js
const originalArray = [1, 2, 3];
const copyArray = [].concat(originalArray);
console.log(copyArray);                   // [1, 2, 3]
console.log(copyArray === originalArray); // false
```

La copia ha gli stessi elementi ma è un oggetto array diverso, per questo il confronto stretto restituisce `false`.

**`slice()`** — chiamato senza argomenti restituisce una copia superficiale dell'intero array:

```js
const originalArray = [1, 2, 3];
const copyArray = originalArray.slice();
console.log(copyArray);                   // [1, 2, 3]
console.log(copyArray === originalArray); // false
```

**Operatore spread (`...`)** — introdotto con ES6, "espande" gli elementi dell'array in uno nuovo:

```js
const originalArray = [1, 2, 3];
const copyArray = [...originalArray];
console.log(copyArray);                   // [1, 2, 3]
console.log(copyArray === originalArray); // false
```

Tutti e tre i metodi creano nuovi oggetti array, quindi la copia si può modificare senza influire sull'originale:

```js
const originalArray = [1, 2, 3];
const copyArray = [...originalArray];
copyArray.push(4);
console.log(originalArray); // [1, 2, 3]
console.log(copyArray);     // [1, 2, 3, 4]
```

Un esempio di uso pratico è mutare una copia con `splice()` lasciando intatto l'originale:

```js
let original = [1, 2, 3, 4, 5];
let copy = [...original];
copy.splice(2, 1, 6);
console.log(original); // [1, 2, 3, 4, 5]
console.log(copy);     // [1, 2, 6, 4, 5]
```

## Array monodimensionali e bidimensionali

Un **array monodimensionale** è come una singola fila di armadietti: ogni armadietto contiene un elemento e vi si accede direttamente conoscendone il numero. Ogni elemento si raggiunge con **un solo indice**:

```js
let fruits = ["apple", "banana", "cherry", "date"];
console.log(fruits[2]); // "cherry"
```

Un **array bidimensionale** è come una griglia di armadietti, con righe e colonne. È sostanzialmente un **array di array** ed è adatto a rappresentare dati con struttura a griglia: una scacchiera, un foglio di calcolo, i pixel di un'immagine. Per accedere a un elemento servono **due indici**: uno per la riga e uno per la colonna.

```js
let chessboard = [
    ["R", "N", "B", "Q", "K", "B", "N", "R"],
    ["P", "P", "P", "P", "P", "P", "P", "P"],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    [" ", " ", " ", " ", " ", " ", " ", " "],
    ["p", "p", "p", "p", "p", "p", "p", "p"],
    ["r", "n", "b", "q", "k", "b", "n", "r"]
];
console.log(chessboard[0][3]); // "Q"
```

Qui `chessboard` rappresenta la posizione iniziale di una partita a scacchi. Per raggiungere la regina (`"Q"`) si usa `[0][3]`: il primo indice (`0`) seleziona la prima riga, il secondo (`3`) la quarta colonna di quella riga.

La differenza sta quindi nel modo di accedere e organizzare i dati: gli array monodimensionali (un solo indice) sono adatti a dati lineari come liste e sequenze e bastano per molti compiti; quelli bidimensionali sono preziosi per dati più complessi e strutturati. Poiché ogni elemento dell'array esterno è a sua volta un array, questa struttura annidata è molto flessibile ma richiede attenzione per evitare errori.

## Destrutturazione di array

La **destrutturazione** (*array destructuring*) permette di estrarre valori da un array e assegnarli a variabili con una sintassi più concisa e leggibile. È particolarmente utile con funzioni che restituiscono più valori.

```js
let fruits = ["apple", "banana", "orange"];
let [first, second, third] = fruits;
console.log(first);  // "apple"
console.log(second); // "banana"
console.log(third);  // "orange"
```

Senza destrutturazione si dovrebbe scrivere:

```js
const fruits = ["apple", "banana", "orange"];
const first = fruits[0];
const second = fruits[1];
const third = fruits[2];
```

### Saltare elementi

Si possono ignorare gli elementi che non interessano lasciando una virgola "vuota":

```js
let colors = ["red", "green", "blue", "yellow"];
let [firstColor, , thirdColor] = colors;
console.log(firstColor); // "red"
console.log(thirdColor); // "blue"
```

### Valori predefiniti

Se l'array ha meno elementi delle variabili da assegnare, si possono indicare valori predefiniti:

```js
let numbers = [1, 2];
let [a, b, c = 3] = numbers;
console.log(a); // 1
console.log(b); // 2
console.log(c); // 3
```

### La sintassi *rest*

I tre puntini (`...`) catturano in un nuovo array gli elementi rimanenti non ancora destrutturati:

```js
let fruits = ["apple", "banana", "orange", "mango", "kiwi"];
let [first, second, ...rest] = fruits;
console.log(first);  // "apple"
console.log(second); // "banana"
console.log(rest);   // ["orange", "mango", "kiwi"]
```

L'elemento *rest* deve essere **sempre l'ultimo** del pattern di destrutturazione.

## Invertire una stringa con i metodi di stringhe e array

Invertire una stringa è un esercizio classico che si risolve combinando metodi di stringhe e array in tre passaggi:

1. dividere la stringa in un array di caratteri (`split()`);
2. invertire l'array (`reverse()`);
3. riunire i caratteri in una stringa (`join()`).

### `split()`

Il metodo `split()` divide una stringa in un array di sottostringhe, in base a un **separatore**. Se non si indica alcun separatore, restituisce un array con la stringa originale come unico elemento. Separatori comuni:

- stringa vuota `""` → divide in singoli caratteri;
- spazio `" "` → divide a ogni spazio;
- trattino `"-"` → divide a ogni trattino.

```js
let str = "hello";
let charArray = str.split("");
console.log(charArray); // ["h", "e", "l", "l", "o"]
```

### `reverse()`

`reverse()` inverte l'ordine degli elementi **sul posto** (*in place*): modifica l'array originale invece di crearne uno nuovo.

```js
let charArray = ["h", "e", "l", "l", "o"];
charArray.reverse();
console.log(charArray); // ["o", "l", "l", "e", "h"]
```

### `join()`

`join()` crea e restituisce una nuova stringa concatenando tutti gli elementi dell'array, separati dal separatore indicato. Con una stringa vuota i caratteri vengono uniti senza separatori:

```js
let reversedArray = ["o", "l", "l", "e", "h"];
let reversedString = reversedArray.join("");
console.log(reversedString); // "olleh"
```

Le stringhe in JavaScript sono **immutabili**, quindi non si possono invertire direttamente: bisogna convertirle in array, invertire l'array e riconvertirlo in stringa.
