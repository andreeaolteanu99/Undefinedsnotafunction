# Map e Set

## Cos'è un `Set` e in cosa differisce da un `WeakSet`

In JavaScript `Set` è un oggetto predefinito per gestire collezioni di dati. Permette di memorizzare **valori unici** di qualsiasi tipo, sia primitivi sia riferimenti a oggetti. Un `Set` garantisce che ogni valore compaia **una sola volta**: per questo è utile per eliminare i duplicati da un array o per gestire collezioni di valori distinti.

Il `WeakSet` è invece un tipo particolare di `Set`, con meno funzionalità, che permette di memorizzare riferimenti **deboli** a oggetti e *symbol*. A differenza di `Set`, un `WeakSet` **non supporta i valori primitivi** come numeri o stringhe.

I riferimenti agli oggetti contenuti in un `WeakSet` sono "deboli": non impediscono che gli oggetti vengano eliminati dal *garbage collector* se non esistono altri riferimenti a essi. In parole semplici, se un oggetto non è usato da nessun'altra parte del codice, viene rimosso automaticamente per liberare memoria.

## Creare un `Set`

Per creare un `Set` si usa il costruttore `Set` e lo si assegna a una variabile:

```js
const myFirstSet = new Set();
```

Si può anche inizializzare il `Set` con dei valori:

```js
const treeSet = new Set(["Baobab", "Jackalberry", "Mopane Tree", "Breadfruit"]);
```

Stampando il `Set` nella console, l'output è questo:

```js
/*
Set(4) {"Baobab", "Jackalberry", "Mopane Tree", "Breadfruit"}
  [[Entries]]
  0: "Baobab"
    value: "Baobab"
  1: "Jackalberry"
    value: "Jackalberry"
  2: "Mopane Tree"
    value: "Mopane Tree"
  3: "Breadfruit"
    value: "Breadfruit"
  size: 4
  [[Prototype]]: Set
*/
```

## Aggiungere elementi a un `Set`

Se il `Set` non è stato inizializzato con dei valori, si usa il metodo `add()` per aggiungere un elemento:

```js
const treeSet = new Set();

// Add items to the treeSet
treeSet.add("Baobab");
treeSet.add("Jackalberry");
treeSet.add("Mopane Tree");
treeSet.add("Breadfruit");
```

Il risultato e il suo aspetto nella console restano gli stessi. I **duplicati vengono ignorati**:

```js
const treeSet = new Set();

// Add items to the treeSet
treeSet.add("Baobab");
treeSet.add("Jackalberry");
treeSet.add("Mopane Tree");
treeSet.add("Breadfruit");
treeSet.add("Baobab"); // duplicate item will be ignored

console.log(treeSet);
// Set(4) {"Baobab", "Jackalberry", "Mopane Tree", "Breadfruit"}
```

## Metodi e proprietà di `Set`

Oltre ad `add()`, per manipolare un `Set` si possono usare questi metodi:

- `delete()`
- `clear()`
- `has()`
- `entries()`
- `forEach()`
- `keys()`
- `values()`

Negli esempi seguenti si parte sempre da questo `Set`:

```js
const treeSet = new Set();

// Add items to the treeSet
treeSet.add("Baobab");
treeSet.add("Jackalberry");
treeSet.add("Mopane Tree");
treeSet.add("Breadfruit");
```

### `delete()`

Rimuove dal `Set` l'elemento specificato:

```js
treeSet.delete("Breadfruit");

console.log(treeSet); // Set(3) {"Baobab", "Jackalberry", "Mopane Tree"}
```

### `has()`

Verifica se un valore esiste nel `Set`:

```js
console.log(treeSet.has("Breadfruit")); // false
```

### `entries()`

Restituisce un iteratore del `Set` contenente, per ogni elemento, un array nel formato `[valore, valore]`:

```js
console.log(treeSet.entries());
// SetIterator {"Baobab" => "Baobab", "Jackalberry" => "Jackalberry", "Mopane Tree" => "Mopane Tree"}
```

### `keys()` e `values()`

Mostrano i valori contenuti nel `Set`. `keys()` è semplicemente un **alias** di `values()`:

```js
console.log("Keys: ", treeSet.keys());
console.log("Values: ", treeSet.values());
// Keys: SetIterator {"Baobab", "Jackalberry", "Mopane Tree"}
// Values: SetIterator {"Baobab", "Jackalberry", "Mopane Tree"}
```

### `forEach()`

Permette di scorrere il `Set`:

```js
treeSet.forEach((tree) => console.log(tree));
/*
Baobab
Jackalberry
Mopane Tree
*/
```

### `clear()`

Rimuove tutti gli elementi del `Set`:

```js
treeSet.clear();

console.log(treeSet); // Set(0) {size: 0}
```

### La proprietà `size`

La proprietà `size` restituisce il numero di elementi del `Set` (nell'esempio, dopo aver eliminato `"Breadfruit"` e prima di `clear()`):

```js
console.log(treeSet.size); // 3
```

## Lavorare con un `WeakSet`

Come per `Set`, esiste un costruttore `WeakSet`:

```js
const treeWeakSet = new WeakSet();
```

Un `WeakSet` dispone solo dei metodi `add()`, `delete()` e `has()`, e accetta **oggetti**:

```js
const treeWeakSet = new WeakSet();

const baobab = { name: "Baobab" };
const jackalberry = { name: "Jackalberry" };
const mopaneTree = { name: "Mopane Tree" };
const breadfruit = { name: "Breadfruit" };

treeWeakSet.add(baobab);
treeWeakSet.add(jackalberry);
treeWeakSet.add(mopaneTree);
treeWeakSet.add(breadfruit);

treeWeakSet.delete(jackalberry);
console.log(treeWeakSet.has(jackalberry)); // false

console.log(treeWeakSet);
```

Nell'output il contenuto del `WeakSet` appare così:

```js
/*
WeakSet {{…}, {…}, {…}}
  [[Entries]]
    0: value: {name: "Mopane Tree"}
    1: value: {name: "Baobab"}
    2: value: {name: "Breadfruit"}
  [[Prototype]]: WeakSet
*/
```

Il contenuto è visibile perché le variabili degli oggetti mantengono ancora riferimenti forti, che li tengono in memoria. Un `WeakSet` **non è iterabile**: non c'è modo di scorrerne gli elementi o di accedervi da codice. Quello che si vede nell'output è solo un aiuto per il debugging.

Sono supportati solo *symbol* e oggetti. Aggiungere un valore primitivo, come un numero o una stringa, provoca un errore:

```js
treeWeakSet.add("Alan Smith");

console.log(treeWeakSet); // Invalid value used in weak set
//    at WeakSet.add (<anonymous>)
```

## Differenze tra `Set` e `WeakSet`

La differenza principale: un `Set` può memorizzare qualsiasi valore, un `WeakSet` solo oggetti. Il riepilogo:

| Caratteristica | `Set` | `WeakSet` |
|---|---|---|
| Tipo di valori memorizzati | qualsiasi tipo di dato | solo oggetti |
| Riferimenti | forti | deboli |
| Iterazione | supportata con `forEach` e cicli | non supportata |
| Metodi e proprietà | `add()`, `delete()`, `has()`, `keys()`, `values()`, `size` e altri | solo `add()`, `delete()` e `has()` |
| Caso d'uso | collezione generica di valori unici; rimozione dei duplicati da un array | tracciamento efficiente in memoria dei riferimenti a oggetti |

## Cos'è un oggetto `Map` e in cosa differisce da un `WeakMap`

In JavaScript una `Map` è un oggetto predefinito che memorizza **coppie chiave-valore**, in modo simile a un oggetto. A differenza degli oggetti standard, però, consente **chiavi di qualsiasi tipo**, inclusi oggetti e funzioni.

Un `WeakMap` è una collezione di coppie chiave-valore simile a una `Map`, ma con **riferimenti deboli per le chiavi**. Le chiavi devono essere oggetti, mentre i valori possono essere di qualsiasi tipo. Il rapporto tra `WeakMap` e `Map` è analogo a quello tra `WeakSet` e `Set` visto sopra.

## Creare una `Map`

Per creare una `Map` si usa il costruttore `Map()` preceduto da `new`:

```js
const myFirstMap = new Map();
```

Si può inizializzare con dei valori (array di coppie `[chiave, valore]`):

```js
const myTreesMap = new Map([
 [{ type: 'deciduous' }, 'Maple tree'],
 [['forest', 'grove'], 'Pine tree'],
 [42, 'Oak tree'],
 [true, 'Birch tree'],
 [function() { return 'I am a function key'; }, 'Willow tree'],
]);
```

Se la `Map` non è stata inizializzata, si usa il metodo `set()` per aggiungere le coppie:

```js
const myTreesMap = new Map();
myTreesMap.set({ type: 'deciduous' }, 'Maple tree');
myTreesMap.set([1, 2], 'Pine tree');
myTreesMap.set(42, 'Oak tree');
myTreesMap.set(true, 'Birch tree');
myTreesMap.set(function() { return "I'm a function key"; }, 'Willow tree');

console.log(myTreesMap);
```

Nella console la `Map` appare così:

```js
/*
Map(5) {{…} => 'Maple tree', Array(2) => 'Pine tree', 42 => 'Oak tree', true => 'Birch tree', ƒ => 'Willow tree'}
  [[Entries]]
    0:{Object => "Maple tree"}
      key: {type: 'deciduous'}
      value: "Maple tree"
    1:{Array(2) => "Pine tree"}
      key: (2)
      value: "Pine tree"
    2:{42 => "Oak tree"}
      key: 42
      value: "Oak tree"
    3:{true => "Birch tree"}
      key: true
      value: "Birch tree"
    4:{function () { return "I'm a function key"; } => "Willow tree"}
      key: f ()
      value: "Willow tree"
    size: 5
    [[Prototype]]: Map
*/
```

## Metodi e proprietà di `Map`

- `get(chiave)`: restituisce il valore associato alla chiave specificata;
- `has(chiave)`: verifica se una chiave esiste nella `Map`;
- `delete(chiave)`: rimuove una coppia chiave-valore;
- `clear()`: rimuove tutte le coppie chiave-valore;
- `entries()`: restituisce le voci della `Map` in un `MapIterator`;
- `forEach()`: scorre le voci della `Map`;
- `size`: indica il numero di coppie chiave-valore.

## Lavorare con un `WeakMap`

Per creare un `WeakMap` si usa il costruttore `WeakMap()`:

```js
const myFirstWeakMap = new WeakMap();
```

Su un `WeakMap` sono disponibili i metodi `set()`, `get()`, `has()` e `delete()`. Ecco come assegnare elementi con `set()`:

```js
const myTreeWeakMap = new WeakMap();

myTreeWeakMap.set({ id: 1 }, 'Maple tree');
myTreeWeakMap.set({ id: 2 }, 'Pine tree');
myTreeWeakMap.set({ id: 3 }, 'Oak tree');
myTreeWeakMap.set({ id: 4 }, 'Birch tree');
myTreeWeakMap.set({ id: 5 }, 'Willow tree');

console.log(myTreeWeakMap);
```

Nella console il `WeakMap` appare così:

```js
/*
WeakMap {{…} => 'Willow tree', {…} => 'Maple tree', {…} => 'Pine tree', {…} => 'Oak tree'}
  [[Entries]]
    No properties
  [[Prototype]]: WeakMap
*/
```

> **Nota.** L'output del sorgente mostra quattro voci anche se il codice ne aggiunge cinque. È un comportamento possibile (*Integrazione editoriale.*): le chiavi sono oggetti senza altri riferimenti nel programma, quindi il *garbage collector* può eliminarle in qualsiasi momento, e la console può mostrare meno voci di quelle inserite. Anche l'ordine delle voci non è garantito.

## Differenze tra `Map` e `WeakMap`

| Caratteristica | `Map` | `WeakMap` |
|---|---|---|
| Tipo di chiave | qualsiasi tipo di dato: stringhe, numeri, oggetti o anche funzioni | solo oggetti |
| Caso d'uso | quando serve associare dati a chiavi di qualsiasi tipo | quando serve associare dati solo a oggetti |
| Iterazione | si può scorrere con `forEach()`, `keys()`, `values()` o `entries()` | non è iterabile |
| Proprietà `size` | presente, indica il numero di coppie chiave-valore | assente |

[GRAFICO / IMMAGINE: facoltativo, schema di confronto tra riferimenti forti (`Set`/`Map`) e riferimenti deboli (`WeakSet`/`WeakMap`) rispetto al garbage collector]
