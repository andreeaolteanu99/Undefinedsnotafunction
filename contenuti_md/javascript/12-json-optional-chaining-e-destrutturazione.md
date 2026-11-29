# JSON, optional chaining e destrutturazione di oggetti

## Cos'è JSON

**JSON** sta per *JavaScript Object Notation*: è un formato di dati leggero, basato su testo, usato comunemente per scambiare dati tra un server e un'applicazione web. Il suo successo nello sviluppo web dipende dal fatto che è sia **interpretabile da una macchina** sia **leggibile da una persona**.

Poiché è indipendente dal linguaggio, i dati JSON si possono inviare facilmente da un'applicazione Java a una Python, oppure da JavaScript a C#.

JSON supporta diversi tipi di dato: oggetti, array, stringhe, booleani, `null` e numeri. Ecco un esempio di oggetto JSON:

```json
{
  "name": "Alice",
  "age": 30,
  "isStudent": false,
  "list of courses": ["Mathematics", "Physics", "Computer Science"]
}
```

JSON usa coppie chiave-valore separate da virgole. **Ogni chiave deve essere racchiusa tra doppi apici**, altrimenti si ottiene un errore.

### Accedere ai valori

Per leggere i dati di un oggetto JSON si usa la notazione a punto o quella a parentesi quadre. Nel primo esempio si usa la notazione a punto per leggere `age`:

```js
import data from "./example.json" with { type: "json" };
console.log(data.age);
```

Questo esempio usa un'istruzione `import` per importare l'oggetto JSON nel file, così da potervi accedere.

Con la notazione a parentesi si accede per esempio all'array dei corsi:

```js
import data from "./example.json" with { type: "json" };
console.log(data["list of courses"]);
```

La notazione a parentesi è particolarmente utile qui perché la chiave contiene più parole separate da spazi: con la notazione a punto si otterrebbe un errore.

In sintesi, JSON può contenere molti tipi di dato, compresi array e oggetti annidati, e se ne leggono i valori con la notazione a punto o a parentesi.

## `JSON.stringify()` e `JSON.parse()`

Due metodi permettono di convertire tra stringhe JSON e oggetti JavaScript.

### `JSON.stringify()`

Converte un oggetto JavaScript in una **stringa JSON**. È utile per memorizzare o trasmettere dati in un formato facilmente condivisibile tra sistemi.

```js
const user = {
  name: "John",
  age: 30,
  isAdmin: true
};

const jsonString = JSON.stringify(user);
console.log(jsonString);
```

Il metodo accetta due parametri facoltativi.

**Il *replacer*** (funzione o array): con un array si specificano le proprietà da includere nel risultato.

```js
const developerObj = {
  firstName: "Jessica",
  isAwesome: true,
  isMusician: true,
  country: "USA",
};

// risultato: {"firstName":"Jessica","country":"USA"}
console.log(JSON.stringify(developerObj, ["firstName", "country"]));
```

Delle quattro proprietà di `developerObj` vengono convertite solo `firstName` e `country`.

**Lo *spacer***: controlla la spaziatura (indentazione) del risultato.

```js
console.log(JSON.stringify(developerObj, null, 2));
/* risultato
{
  "firstName": "Jessica",
  "isAwesome": true,
  "isMusician": true,
  "country": "USA"
}
*/
```

Nella maggior parte dei casi questi due parametri non servono, ma è utile sapere che esistono.

### `JSON.parse()`

Converte una **stringa JSON** in un oggetto JavaScript. È molto usato quando si ricevono dati JSON da un server web o da `localStorage` e li si deve manipolare nell'applicazione.

```js
const jsonString = '{"name":"John","age":30,"isAdmin":true}';
const userObject = JSON.parse(jsonString);
console.log(userObject);
// Risultato:
// { name: 'John', age: 30, isAdmin: true }
```

In questo modo i dati si possono usare nel programma come un normale oggetto JavaScript.

## Optional chaining (`?.`)

L'**operatore di optional chaining** (`?.`) permette di accedere in sicurezza a proprietà e metodi di un oggetto senza preoccuparsi che esistano: è una "rete di sicurezza" per oggetti che potrebbero avere parti mancanti.

Accedere a una proprietà inesistente restituisce `undefined`:

```js
const person = {
  name: "Alice",
  age: 30
};

console.log(person.name); // "Alice"
console.log(person.job);  // undefined
```

Il problema nasce quando si tenta di accedere a una proprietà *di* un oggetto che potrebbe non esistere:

```js
const person = {
  name: "Alice",
  age: 30
};

console.log(person.address.street); // Genera un errore!
```

Questo codice genera un `TypeError` (*Uncaught TypeError*): poiché `person.address` è `undefined`, non si può leggere la proprietà `street`. È qui che torna utile `?.`:

```js
const user = {
  name: "John",
  profile: {
    email: "john@example.com",
    address: {
      street: "123 Main St",
      city: "Somewhere"
    }
  }
};

console.log(user?.profile?.address?.street); // "123 Main St"
console.log(user?.profile?.phone?.number);   // undefined
```

Con `?.` si dice a JavaScript di proseguire l'operazione solo se l'oggetto (o il valore a sinistra di `?.`) esiste e **non è `null` né `undefined`**. Se il valore a sinistra è `null` o `undefined`, JavaScript restituisce `undefined` invece di proseguire e generare un errore.

L'optional chaining è più utile quando non si è sicuri che una proprietà o un metodo esista: previene gli errori e rende il codice più robusto.

## Destrutturazione di oggetti

La **destrutturazione di oggetti** (*object destructuring*) permette di estrarre valori da un oggetto e assegnarli a variabili in modo più conciso e leggibile. Fa parte della specifica ES6 (ECMAScript 2015) e semplifica il codice, soprattutto con oggetti complessi o quando servono più valori insieme: invece di leggere le proprietà una alla volta, se ne estraggono diverse con una sola istruzione.

```js
const person = { name: "Alice", age: 30, city: "New York" };
const { name, age } = person;

console.log(name); // Alice
console.log(age);  // 30
```

Qui `name` e `age` vengono estratte da `person` e assegnate a variabili con lo stesso nome.

### Assegnare nomi di variabile diversi

Si può assegnare il valore estratto a una variabile con un nome diverso, utile per evitare conflitti con variabili già esistenti o quando si preferisce un altro nome:

```js
let person = { name: "Alice", age: 30, city: "New York" };
let { name: personName, age: personAge } = person;

console.log(personName); // Alice
console.log(personAge);  // 30
```

### Valori predefiniti

Se una proprietà non esiste nell'oggetto, si può indicare un valore di riserva:

```js
let person = { name: "Alice", age: 30, city: "New York" };
let { name, age, country = "Unknown" } = person;

console.log(country); // Unknown
```

Poiché `country` non esiste in `person`, riceve il valore predefinito `"Unknown"`.

### Destrutturazione annidata

Si possono estrarre anche proprietà annidate usando un ulteriore paio di parentesi graffe:

```js
const recipe = {
  name: "Chocolate Cake",
  ingredients: {
    flour: "2 cups",
    sugar: "1 cup"
  }
};

// Estrae `flour` da `ingredients`
const { ingredients: { flour } } = recipe;
console.log(flour); // "2 cups"
```

È equivalente ad accedere direttamente alla proprietà:

```js
const flour = recipe.ingredients.flour;
console.log(flour); // "2 cups"
```

### Il parametro *rest* negli oggetti

Combinata con `...`, la destrutturazione raccoglie le proprietà rimanenti in un nuovo oggetto:

```js
const { job, city, ...remainingProperties } = person;
```

### Notazione abbreviata nella creazione di oggetti

La notazione abbreviata (*shorthand*) è il procedimento inverso: crea un oggetto a partire da variabili con lo stesso nome delle proprietà.

```js
let name = "Bob";
let age = 25;
let person = { name, age };
```

Destrutturazione e notazione abbreviata rendono il codice più conciso ed espressivo, e sono particolarmente utili con strutture dati complesse o per passare più parametri alle funzioni.
