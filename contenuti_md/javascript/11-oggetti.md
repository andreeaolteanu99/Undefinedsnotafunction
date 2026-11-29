# Oggetti

## Cos'è un oggetto

In JavaScript un **oggetto** è una struttura dati fondamentale che permette di memorizzare e organizzare dati e funzionalità correlati. Si può immaginare come un contenitore, simile a uno schedario che raccoglie cartelle e documenti diversi. Un oggetto è anche un modello di entità presente nel mondo reale.

Le informazioni contenute in un oggetto si chiamano **proprietà** e sono composte da un nome (o **chiave**) e da un **valore**. All'interno di un oggetto le variabili e le funzioni assumono nuovi nomi:

| Fuori da un oggetto | Dentro un oggetto |
|---|---|
| variabile | **proprietà** |
| funzione | **metodo** |

```js
const exampleObject = {
  propertyName: value,
}
```

Gli oggetti sono estremamente versatili e costituiscono la base di JavaScript: quasi tutto è un oggetto o può essere trattato come tale, compresi array, funzioni e perfino i tipi primitivi (stringhe, numeri) in determinate situazioni. Questa natura "orientata agli oggetti" è una delle ragioni della flessibilità del linguaggio.

## Creare un oggetto: notazione letterale

Il modo più comune per creare un oggetto è la **notazione letterale**, che usa le parentesi graffe. Ogni proprietà ha un nome e un valore separati da due punti:

```js
const person = {
  name: "Alice",
  age: 30,
  city: "New York"
};
```

Qui l'oggetto `person` ha tre proprietà: `name`, `age` e `city`. Un oggetto può contenere valori semplici (stringhe, numeri) ma anche array e altri oggetti.

Un esempio del PDF include anche un metodo (una funzione associata all'oggetto):

```js
var Studente = {
    nome: 'Pippo',
    cognome: 'Ippo',
    voto: 30,

    superaEsame: function() {
        alert('Esame superato !!');
    }
}
```

### Notazione abbreviata delle proprietà (*shorthand*)

Quando il nome della proprietà coincide con il nome di una variabile, si può scrivere il nome una volta sola:

```js
let name = "Bob";
let age = 25;
let person = { name, age };
console.log(person); // { name: "Bob", age: 25 }
```

È utile soprattutto quando una funzione restituisce un oggetto o quando si creano oggetti con molte proprietà:

```js
function createPerson(name, age) {
  return { name, age };
}
let person = createPerson("Charlie", 35);
console.log(person); // { name: "Charlie", age: 35 }
```

## Accedere alle proprietà

Ci sono due modi principali: la **notazione a punto** e la **notazione a parentesi quadre**.

### Notazione a punto

È il modo più comune e diretto:

```js
objectName.propertyName
```

```js
const person = {
  name: "Alice",
  age: 30,
  city: "New York"
};

console.log(person.name); // Alice
console.log(person.age);  // 30
```

È concisa e leggibile, ed è la scelta preferibile quando si conosce il nome esatto della proprietà e questo è un **identificatore JavaScript valido** (cioè non inizia con un numero e non contiene caratteri speciali o spazi).

### Notazione a parentesi quadre

```js
console.log(person["name"]); // Alice
console.log(person["age"]);  // 30
```

È più flessibile, perché consente di usare nomi di proprietà che non sono identificatori validi, per esempio con spazi o che iniziano con un numero:

```js
const oddObject = {
  "1stProperty": "Hello",
  "property with spaces": "World"
};

console.log(oddObject["1stProperty"]);          // Hello
console.log(oddObject["property with spaces"]); // World
```

Permette inoltre di accedere alle proprietà in modo **dinamico**, usando una variabile:

```js
const person = {
  name: "Alice",
  age: 30,
  city: "Wonderland"
};

let propertyName = "city";
console.log(person[propertyName]); // Wonderland
```

Questo la rende particolarmente utile quando il nome della proprietà non è noto mentre si scrive il codice, per esempio perché proviene dall'input dell'utente o da un'altra fonte dinamica.

### Richiamare i metodi

Le due notazioni valgono anche per i metodi (esempio dal PDF):

```js
var StudenteNome = Studente.nome;
var StudenteVoto = Studente.voto;
var EsameSup = Studente.superaEsame();

// con le parentesi quadre
var StudenteNome = Studente['nome'];
var StudenteVoto = Studente['voto'];
var EsameSup = Studente['superaEsame']();
```

## Rimuovere proprietà

Il modo più semplice e comune è l'operatore `delete`, che elimina la proprietà indicata dall'oggetto:

```js
const person = {
  name: "Alice",
  age: 30,
  job: "Engineer"
};

delete person.job;
console.log(person.job); // undefined
```

Dopo la cancellazione l'oggetto `person` non ha più la proprietà `job`.

Un'altra tecnica usa la **destrutturazione con il parametro rest**. In questo caso la proprietà non viene realmente eliminata: si crea un **nuovo oggetto** privo delle proprietà indicate:

```js
const person = {
  name: "Bob",
  age: 25,
  job: "Designer",
  city: "New York"
};

const { job, city, ...remainingProperties } = person;
// { name: "Bob", age: 25 }
console.log(remainingProperties);
```

`job` e `city` vengono estratte e le altre proprietà finiscono nel nuovo oggetto `remainingProperties`.

## Verificare se un oggetto ha una proprietà

Esistono vari metodi, utili soprattutto quando si lavora con dati provenienti da fonti esterne o si deve garantire l'esistenza di una proprietà prima di usarla: il metodo `hasOwnProperty()`, il metodo `Object.hasOwn()`, l'operatore `in` e il confronto con `undefined`.

### `hasOwnProperty()`

Restituisce un booleano che indica se l'oggetto possiede la proprietà indicata come **propria**:

```js
const person = {
  name: "Alice",
  age: 30
};

console.log(person.hasOwnProperty("name")); // true
console.log(person.hasOwnProperty("job"));  // false
```

### `Object.hasOwn()`

È il modo **moderno e consigliato** per verificare se un oggetto ha una proprietà propria (non ereditata): una versione aggiornata e più sicura di `hasOwnProperty()`. La sintassi è `Object.hasOwn(oggetto, nomeProprietà)`:

```js
const person = {
  name: "Alice",
  age: 30
};

console.log(Object.hasOwn(person, "name")); // true
console.log(Object.hasOwn(person, "job"));  // false
```

Punto importante: `Object.hasOwn()` controlla solo se la proprietà **esiste**, non il suo valore. Restituisce `true` anche se il valore è `0`, `false`, `null` o `undefined`:

```js
const user = {
  username: "coder123",
  score: 0,
  isActive: false,
  nickname: null
};

// Object.hasOwn() riconosce correttamente che esistono tutte
console.log(Object.hasOwn(user, "score"));    // true  (il valore è 0, ma la proprietà esiste)
console.log(Object.hasOwn(user, "isActive")); // true  (il valore è false, ma la proprietà esiste)
console.log(Object.hasOwn(user, "nickname")); // true  (il valore è null, ma la proprietà esiste)
console.log(Object.hasOwn(user, "email"));    // false (la proprietà non è mai stata aggiunta)

// Pericolo! Usare direttamente if() dà risultati sbagliati con i valori falsy
if (user.score) {
  console.log("Has score"); // NON viene stampato, anche se la proprietà esiste!
}

// Corretto! Object.hasOwn() dà il risultato giusto
if (Object.hasOwn(user, "score")) {
  console.log("Has score:", user.score); // Has score: 0
}
```

### Operatore `in`

Come `hasOwnProperty()`, restituisce `true` se la proprietà esiste nell'oggetto:

```js
const person = {
  name: "Bob",
  age: 25
};

console.log("name" in person); // true
```

### Confronto con `undefined`

Poiché accedere a una proprietà inesistente restituisce `undefined`, si può controllare che il valore sia diverso da `undefined`:

```js
const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020
};

console.log(car.brand !== undefined); // true
console.log(car.color !== undefined); // false
```

Questo metodo ha però un limite: dà **falsi negativi** se una proprietà ha esplicitamente il valore `undefined`.

In pratica la scelta tra i metodi dipende dalle esigenze del codice.

## Oggetti e array annidati

Spesso si incontrano strutture complesse: oggetti dentro oggetti, o array dentro oggetti. Per navigarle si **concatenano** le notazioni a punto o a parentesi quadre.

### Oggetti annidati

```js
const person = {
  name: "Alice",
  age: 30,
  contact: {
    email: "alice@example.com",
    phone: {
      home: "123-456-7890",
      work: "098-765-4321"
    }
  }
};

console.log(person.contact.phone.work); // "098-765-4321"
```

Si può usare anche la notazione a parentesi, comoda quando i nomi contengono spazi o caratteri speciali, o quando si usano variabili:

```js
console.log(person['contact']['phone']['work']); // "098-765-4321"
```

### Array dentro un oggetto

```js
const person = {
  name: "Alice",
  age: 30,
  addresses: [
    { type: "home", street: "123 Main St", city: "Anytown" },
    { type: "work", street: "456 Market St", city: "Workville" }
  ]
};

console.log(person.addresses[1].city); // "Workville"
```

`person.addresses` è l'array degli indirizzi; con l'indice `1` si seleziona il secondo e con la notazione a punto si legge la città.

## Tipi primitivi e non primitivi

Capire la differenza tra tipi primitivi e non primitivi è importante per scrivere codice corretto, perché i due gruppi si comportano in modo diverso in memoria e quando vengono manipolati.

### Tipi primitivi

Sono la forma più semplice di dato: `number`, `bigint`, `string`, `boolean`, `null`, `undefined` e `symbol`. Rappresentano valori singoli e non sono oggetti. Il valore è memorizzato **direttamente nella variabile** e i primitivi sono **immutabili**: una volta creato, il valore non può cambiare (si può però assegnare un nuovo valore alla variabile).

```js
let num1 = 5;
let num2 = num1;
num1 = 10;
console.log(num2); // 5
```

Assegnando `num1` a `num2` si crea una **copia indipendente**: modificare `num1` non influisce su `num2`.

### Tipi non primitivi

Sono gli **oggetti**: oggetti veri e propri, array e funzioni. Possono contenere più valori come proprietà o elementi. In una variabile non è memorizzato l'oggetto, ma un **riferimento** alla posizione di memoria in cui l'oggetto si trova:

```js
const originalPerson = { name: "John", age: 30 };
const copiedPerson = originalPerson;

originalPerson.age = 31;
console.log(copiedPerson.age); // 31
```

`copiedPerson` e `originalPerson` fanno riferimento allo **stesso oggetto** in memoria. Assegnando un oggetto a un'altra variabile si copia il riferimento, non l'oggetto: una modifica fatta tramite una variabile è visibile da tutte le altre che puntano allo stesso oggetto. Non è una copia superficiale (*shallow copy*), perché non viene creato alcun nuovo oggetto.

## Funzioni e metodi

Funzioni e metodi sono entrambi modi per incapsulare codice riutilizzabile, ma differiscono per definizione, modalità di chiamata e contesto di esecuzione.

Una **funzione** è un blocco di codice riutilizzabile:

```js
function greet(name) {
    return "Hello, " + name + "!";
}

console.log(greet("Alice")); // "Hello, Alice!"
```

Un **metodo** è una funzione associata a un oggetto, definita come sua proprietà, che può accedere ai dati dell'oggetto e manipolarli:

```js
const person = {
    name: "Bob",
    age: 30,
    sayHello: function() {
        return "Hello, my name is " + this.name;
    }
};

console.log(person.sayHello()); // "Hello, my name is Bob"
```

`sayHello` è un metodo dell'oggetto `person`; la parola chiave `this` gli permette di accedere alle proprietà dell'oggetto (vedi la sezione su `this`).

Le differenze principali:

- **Chiamata**: le funzioni si richiamano per nome (`greet("Alice")`); i metodi con la notazione a punto sull'oggetto a cui appartengono (`person.sayHello()`).
- **Contesto**: una funzione normale ha il proprio scope ma non riceve automaticamente un oggetto di contesto. Quando si chiama un metodo con la notazione a punto, la chiamata fornisce l'oggetto (`person`) come valore di `this`, permettendo al metodo di accedere alle sue proprietà e agli altri metodi.
- **Uso**: i metodi aiutano a organizzare il codice in oggetti logici; le funzioni servono per codice più generale e riutilizzabile.

## Il costruttore `Object()`

Un **costruttore** è un tipo speciale di funzione usata per creare e inizializzare oggetti; si invoca con la parola chiave `new` e può inizializzare proprietà e metodi del nuovo oggetto.

Il costruttore `Object()` crea un nuovo oggetto vuoto:

```js
new Object()
```

Questa notazione è detta **notazione a costruttore**. Nell'esempio del PDF si crea un oggetto vuoto e poi si aggiungono proprietà e metodi:

```js
var Studente = new Object();

Studente.nome = 'Pippo';
Studente.superaEsame = function(){ /* ... */ };
```

`Object()` può essere usato anche **senza `new`**: in tal caso si comporta in modo diverso a seconda del tipo di valore passato. Con un numero, per esempio, crea un oggetto "involucro" (*wrapper*):

```js
const num = 42;
const numObj = Object(num); // crea un oggetto wrapper per il numero
console.log(numObj);
console.log(typeof numObj); // "object"
```

Il secondo `console.log` mostra che `numObj` è un oggetto: il costruttore ha trasformato il numero in oggetto.

Passando `undefined` (o `null`) si ottiene un oggetto vuoto:

```js
const newObj = new Object(undefined);
console.log(newObj); // {}
```

Un altro uso è garantire che un valore di tipo sconosciuto sia un oggetto:

```js
function toObject(value) {
  if (value === null || value === undefined) {
    return {};
  }

  if (typeof value === "object") {
    return value;
  }

  return Object(value);
}

console.log(toObject(null));
console.log(toObject(true));
console.log(toObject([1, 2, 3]));
```

Nella funzione `toObject`, la seconda condizione verifica se il valore è di tipo `object` e, se sì, lo restituisce: la condizione vale sia per gli oggetti sia per gli array, che sono tipi particolari di oggetti. Se nessuna condizione è vera, la funzione restituisce `Object(value)`, che converte il valore in oggetto (vale per numeri, stringhe e booleani).

Nella pratica `Object()` si usa raramente per creare oggetti, perché si preferisce la notazione letterale (`const objectLiteral = { name: "Beau" }`); è comunque utile conoscerne le basi.

## Creare più oggetti: funzione costruttore

La notazione a costruttore è molto utile quando si devono rappresentare più elementi simili tra loro. Si usa una **funzione costruttore** come modello per creare gli oggetti:

```js
function Studente(nome, cognome, voto){
    this.nome = nome;
    this.cognome = cognome;
    this.voto = voto;

    this.superaEsame = function(){
        alert('Esame superato !!');
    }
}
```

Le **istanze** dell'oggetto si creano con la parola chiave `new` seguita dalla chiamata alla funzione costruttore:

```js
var Studente1 = new Studente("Mario", "Rossi", 30);
var Studente2 = new Studente("Paolo", "Bianchi", 28);
```

Ogni chiamata con `new` crea un nuovo oggetto.

## La parola chiave `this`

La parola chiave `this` si usa comunemente in funzioni e oggetti e **fa sempre riferimento a un oggetto**, normalmente quello in cui opera la funzione.

- Quando `this` è usato in una funzione nel **contesto globale**, fa riferimento all'oggetto `window`.
- Quando `this` è usato all'interno di un oggetto, e quindi dentro un **metodo**, fa riferimento all'**oggetto contenitore**.

Nell'esempio del costruttore `Studente`, `this.nome = nome` assegna il valore del parametro alla proprietà `nome` dell'oggetto che si sta creando.

Altri due casi (*Integrazione editoriale.*):

- nelle **funzioni freccia** `this` non viene creato: si usa quello dello scope in cui la funzione è definita;
- in **strict mode** (`"use strict"`), in una funzione normale chiamata da sola (non come metodo) `this` vale `undefined` invece di `window`.
