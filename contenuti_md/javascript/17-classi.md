# Classi

## Cosa sono le classi

Nel JavaScript moderno le **classi** sono come dei "progetti" (*blueprint*) che si definiscono nel codice per creare più oggetti dello stesso tipo.

Per esempio, se stai modellando un sistema di magazzino, dovrai creare più oggetti per ogni tipo di prodotto. Ogni prodotto avrà le proprie proprietà e azioni, ma i prodotti dello stesso tipo possono essere creati dallo stesso "progetto": a questo servono le classi.

Le classi si possono definire come **dichiarazione di classe** (*class declaration*) oppure come **espressione di classe** (*class expression*). Questa è la sintassi di base di una dichiarazione:

```js
class MyClassName {
  // Class Methods
  constructor() { ... }
  method1() { ... }
  method2() { ... }
  ...
}
```

Si scrive la parola chiave `class` seguita dal nome della classe. Per i nomi delle classi si usa la convenzione **PascalCase** (e non camelCase).

Il contenuto tra le parentesi graffe è il **corpo della classe** (*class body*): qui si inseriscono il costruttore e i metodi.

## Definire i costruttori

Il **costruttore** (`constructor`) è un metodo speciale che viene chiamato automaticamente quando si crea un nuovo oggetto dalla classe. Di solito serve a inizializzare le proprietà dell'oggetto.

```js
class Dog {
  constructor(name) {
    this.name = name;
  }
}
```

La parola chiave `this` fa riferimento all'**istanza corrente** della classe `Dog` e permette di assegnare la proprietà `name` all'oggetto in corso di creazione (vedi la sezione su `this` più avanti).

## Definire i metodi

Sotto il costruttore si possono definire i **metodi**: funzioni definite dentro una classe che eseguono azioni o operazioni e descrivono i comportamenti che le istanze della classe possono avere. Ecco l'aggiunta del metodo `bark` alla classe `Dog`:

```js
class Dog {
  constructor(name) {
    this.name = name;
  }

  bark() {
    console.log(`${this.name} says woof!`);
  }
}
```

Quando si chiama il metodo `bark`, nella console viene stampato il messaggio con il nome effettivo passato al costruttore. Se si crea un'istanza di `Dog` con il nome `"Buddy"`, chiamare `bark()` su quell'istanza stampa `Buddy says woof!`.

## Istanziare una classe

Una volta definita la classe, si crea un'**istanza** con la parola chiave `new`, il nome della classe e i suoi argomenti. Qui si crea una nuova istanza di `Dog` con il nome `Gino`, assegnata alla variabile `dog`:

```js
const dog = new Dog("Gino");
```

Quando si scrive `new Dog("Gino")`, viene creato il nuovo oggetto e il costruttore viene chiamato automaticamente con gli argomenti indicati.

## Accedere a proprietà e metodi

Si accede alla proprietà `name` con la notazione a punto:

```js
console.log(dog.name);
```

Esempio completo:

```js
class Dog {
  constructor(name) {
    this.name = name;
  }

  bark() {
    console.log(`${this.name} says woof!`);
  }
}

const dog = new Dog("Gino");
console.log(dog.name);
```

Si possono anche chiamare i metodi: qui si chiama `bark()` sull'istanza `dog`:

```js
dog.bark();
```

Esempio completo con la chiamata al metodo:

```js
class Dog {
  constructor(name) {
    this.name = name;
  }
  bark() {
    console.log(`${this.name} says woof!`);
  }
}

const dog = new Dog("Gino");
console.log(dog.name);
dog.bark();
```

## Espressioni di classe

Come anticipato, una classe si può definire anche come **espressione di classe**: la classe è anonima e viene assegnata a una variabile (come per le espressioni funzionali). Ecco l'esempio precedente scritto in questo modo:

```js
const Dog = class {
  constructor(name) {
    this.name = name;
  }

  bark() {
    console.log(`${this.name} says woof!`);
  }
};
```

Nella maggior parte dei casi si usano le dichiarazioni di classe, ma conoscere le espressioni di classe è utile perché possono offrire maggiore flessibilità, soprattutto in situazioni di programmazione dinamica.

Usando le classi e comprendendone la sintassi di base si può scrivere codice riutilizzabile, organizzarlo in unità logiche e favorire la modularità.

## Come funziona la parola chiave `this`

Le classi sono dei "progetti" per creare oggetti. Questi progetti hanno bisogno di un modo generale per riferirsi allo specifico oggetto che viene creato, letto o modificato nel codice: è esattamente lo scopo della parola chiave `this`.

`this` si riferisce al **contesto** in cui il codice deve essere eseguito. Usata dentro un metodo, il suo valore è un riferimento all'oggetto associato a quel metodo. In questo modo si possono accedere alle proprietà e ai metodi dell'oggetto dall'interno della classe e riutilizzare lo stesso metodo su oggetti diversi.

### `this` nei costruttori

Ecco una classe `Dessert` con una proprietà `hasPeanuts`:

```js
class Dessert {
  constructor(hasPeanuts) {
    this.hasPeanuts = hasPeanuts;
  }
}
```

Nel costruttore si usa `this`: ricorda che il costruttore viene chiamato automaticamente alla creazione di un nuovo oggetto della classe. `this` indica al programma che `hasPeanuts` deve diventare una proprietà dell'oggetto **in corso di creazione**. Il lato destro dell'assegnazione assegna il valore del parametro `hasPeanuts` alla proprietà `hasPeanuts` del nuovo oggetto:

```js
this.hasPeanuts = hasPeanuts;
```

### `this` nei metodi

`this` si può usare anche negli altri metodi. Ecco la classe `Dessert` modificata, con due proprietà (`name` e `price`) e un nuovo metodo `showPrice`:

```js
class Dessert {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  showPrice() {
    console.log(`The price of ${this.name} is $${this.price}.`);
  }
}
```

Il metodo `showPrice` stampa nella console un messaggio descrittivo con nome e prezzo dell'oggetto `Dessert`, usando `this` per accedere alle sue proprietà.

Quale valore ha `this` in questo metodo? Si riferisce **all'oggetto su cui il metodo viene chiamato**. Qui si crea una nuova istanza di `Dessert` con nome `"Brownie"` e prezzo 5,99 $:

```js
const brownie = new Dessert("Brownie", 5.99);
```

Si chiama poi il metodo `.showPrice()` su questo oggetto:

```js
brownie.showPrice();
```

Esempio completo:

```js
class Dessert {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  showPrice() {
    console.log(`The price of ${this.name} is $${this.price}.`);
  }
}

const brownie = new Dessert("Brownie", 5.99);
brownie.showPrice();
console.log(brownie);
```

Nella stringa vengono sostituiti nome e prezzo dell'oggetto corrente (`brownie`). Tutto questo avviene grazie a `this`, che fornisce un modo generale per riferirsi all'oggetto corrente all'interno della classe e permette di riutilizzare il metodo su oggetti diversi.

### `this` in funzioni normali e funzioni freccia

Quanto sopra riguarda i metodi degli oggetti, ma `this` ha un valore anche nelle funzioni autonome e nelle funzioni freccia.

**Funzioni normali.** All'interno di una funzione autonoma, `this` di solito si riferisce all'**oggetto globale** (in modalità non *strict*) oppure è `undefined` (in modalità *strict*).

**Funzioni freccia.** Il valore di `this` è un po' diverso: le funzioni freccia **ereditano `this` dallo scope in cui sono definite** e non creano un proprio `this`. Il valore di `this` dipende quindi dal contesto in cui la funzione freccia è *definita*, non da dove o come viene *chiamata*. Questo le rende utili per le callback o per conservare il contesto.

Per lo stesso motivo, però, `this` in una funzione freccia **non si riferisce all'oggetto corrente** nei metodi degli oggetti: è una cosa da tenere presente. Lo stesso vale per le funzioni freccia definite dentro altre funzioni: ereditano `this` dallo scope genitore.

`this` è un potente strumento per accedere agli oggetti e manipolarli, e capirne il funzionamento è essenziale per padroneggiare la programmazione orientata agli oggetti in JavaScript.

## L'ereditarietà tra classi

L'**ereditarietà** (*inheritance*) permette di definire classi che ereditano proprietà e metodi da altre classi.

Per esempio, un'automobile (`Car`) è un tipo di veicolo (`Vehicle`): si può definire una classe `Vehicle` con le proprietà e i metodi più generali, comuni a tutti i veicoli, e poi una classe `Car` che eredita proprietà e metodi di `Vehicle`. Questa relazione "è un" (*is a*) è caratteristica dell'ereditarietà: `Car` è una forma più specializzata di `Vehicle`.

### Classi genitore e classi figlie

Due concetti fondamentali:

- una **classe genitore** (*parent class*, o **superclasse**) fa da "progetto" per altre classi: definisce proprietà e metodi che vengono ereditati;
- una **classe figlia** (*child class*, o **sottoclasse**) eredita proprietà e metodi di un'altra classe e può estenderne le funzionalità aggiungendo nuove proprietà e metodi.

Nell'esempio, `Vehicle` è la classe genitore di `Car`, mentre `Car` è la classe figlia di `Vehicle`. Una classe genitore può avere più classi figlie.

### La parola chiave `extends`

In JavaScript l'ereditarietà si realizza con la parola chiave `extends`, che indica che una classe è figlia di un'altra. Qui, con le sole prime righe delle definizioni, `Car` estende `Vehicle`, quindi eredita da essa:

```js
class Vehicle {
  // Implementation of Vehicle...
}

class Car extends Vehicle {
  // Implementation of Car...
}
```

Supponiamo che `Vehicle` abbia due proprietà, `brand` e `year`, e che `Car` abbia un metodo `honk`. Si noti che `Car` **non ha un proprio costruttore**: vediamo se eredita comunque le proprietà.

```js
class Vehicle {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}

class Car extends Vehicle {
  honk() {
    console.log("Honk! Honk!");
  }
}
```

Per creare un'istanza di `Car` si passano due argomenti, `brand` e `year`. Qui la marca è `freeCodeCamp Motors` e l'anno è 2019:

```js
let myCar = new Car("freeCodeCamp Motors", 2019);
```

Si accede alle proprietà e si chiama il metodo con la notazione a punto:

```js
console.log(myCar.brand);
console.log(myCar.year);
myCar.honk();
```

Esempio completo:

```js
class Vehicle {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}

class Car extends Vehicle {
  honk() {
    console.log("Honk! Honk!");
  }
}

let myCar = new Car("freeCodeCamp Motors", 2019);
console.log(myCar.brand);
console.log(myCar.year);
myCar.honk();
```

L'output è corretto: proprietà e metodo sono definiti nell'istanza di `Car`, e ereditando le proprietà da `Vehicle` si evita molta ripetizione di codice. In questo esempio la classe figlia non aveva proprietà aggiuntive, per questo non serviva un costruttore ma solo un metodo.

### Usare `super()`

Se invece servono **proprietà aggiuntive**, bisogna definire un costruttore.

```js
class Vehicle {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}

class Car extends Vehicle {
  constructor(brand, year, numDoors) {
    super(brand, year);
    this.numDoors = numDoors;
  }
}
```

Questa volta alla sottoclasse `Car` si aggiunge una proprietà `numDoors`. Nel costruttore compare una chiamata a `super()` con gli argomenti `brand` e `year`.

`super()` **invoca il costruttore della superclasse**: con `super(brand, year)` si definiscono di fatto nella sottoclasse le proprietà della superclasse. La riga `this.numDoors = numDoors` definisce invece una nuova proprietà che appartiene esclusivamente a `Car`, il numero di porte. È un modo di **estendere** `Vehicle` con una proprietà esclusiva delle istanze di `Car`: un esempio di *estensibilità*, uno dei vantaggi fondamentali dell'ereditarietà.

Ora, creando un'istanza di `Car`, questa avrà tre proprietà (`brand`, `year` e `numDoors`) e bisogna passare tutti gli argomenti necessari:

```js
let myCar = new Car("freeCodeCamp Motors", 2019, 4);
```

Stampando i valori con `console.log()`:

```js
console.log(myCar.brand);
console.log(myCar.year);
console.log(myCar.numDoors);
```

Esempio completo:

```js
class Vehicle {
  constructor(brand, year) {
    this.brand = brand;
    this.year = year;
  }
}

class Car extends Vehicle {
  constructor(brand, year, numDoors) {
    super(brand, year);
    this.numDoors = numDoors;
  }
}

let myCar = new Car("freeCodeCamp Motors", 2019, 4);
console.log(myCar.brand);
console.log(myCar.year);
console.log(myCar.numDoors);
```

### Vantaggi dell'ereditarietà

I principali vantaggi sono **riusabilità del codice, modularità, estensibilità e migliore struttura del codice**.

- **Riusabilità**: con una gerarchia si riutilizza nella classe figlia il codice già scritto per la classe genitore, evitando ripetizioni.
- **Modularità**: si scompongono sistemi complessi in componenti più semplici lungo la gerarchia.
- **Estensibilità**: poter estendere le funzionalità della classe genitore rende più facile adattarsi a requisiti che cambiano e aggiungere nuove funzionalità in seguito.
- **Struttura**: la struttura gerarchica può rendere il codice più facile da capire e da mantenere.

Questi sono i fondamenti dell'ereditarietà: capirla permette di progettare programmi orientati agli oggetti ben strutturati, manutenibili ed estendibili.

## Proprietà e metodi statici

Le proprietà e i metodi **statici** appartengono alla **classe stessa** e non alle singole istanze. Si accede a essi direttamente tramite il nome della classe, senza creare un'istanza. Vengono definiti nelle classi per racchiudere funzionalità correlate.

### Definire e chiamare i metodi statici

Un metodo statico si definisce scrivendo la parola chiave `static` prima del nome del metodo:

```js
class MyClass {
  static staticMethod() { ... }
}
```

Lo si chiama poi direttamente sulla classe, con la notazione a punto e passando gli eventuali argomenti necessari:

```js
MyClass.staticMethod();
```

Il metodo si chiama **senza creare un'istanza** della classe: è una delle caratteristiche chiave dei metodi statici.

### Esempio: confrontare film con un metodo statico

Supponiamo di creare un'applicazione di film e di voler confrontare i film in base al loro punteggio (`rating`). Questo confronto si può considerare un metodo "di livello più alto", non specifico di un singolo film:

```js
if (movieA.rating < movieB.rating) {
  console.log(`${movieB.title} has a higher rating.`);
}
```

È un metodo più generale, legato alla classe `Movie`. Per leggibilità e manutenibilità conviene definirlo dentro la classe `Movie`, così da tenere vicini tutti i metodi correlati. È dunque un candidato ideale per un metodo statico, qui definito subito sotto il costruttore:

```js
class Movie {

  constructor(title, rating) {
    this.title = title;
    this.rating = rating;
  }

  static compareMovies(movieA, movieB) {
    if (movieA.rating > movieB.rating) {
      console.log(`${movieA.title} has a higher rating.`);
    } else if (movieA.rating < movieB.rating) {
      console.log(`${movieB.title} has a higher rating.`);
    } else {
      console.log("These movies have the same rating.");
    }
  }

}
```

Il metodo statico `compareMovies` ha due parametri, `movieA` e `movieB`, che saranno istanze di `Movie`. I film vengono confrontati in base al punteggio, in una scala da 0 a 100: la logica è implementata con una condizione che stampa il messaggio appropriato in base al film con il punteggio più alto.

Prima di chiamare il metodo servono gli argomenti, cioè le due istanze:

```js
let movieA = new Movie("Movie A", 80);
let movieB = new Movie("Movie B", 45);
```

`movieA` ha un punteggio più alto di `movieB`. Per chiamare il metodo si usa la notazione a punto sulla classe: il nome della classe (`Movie`), un punto e il nome del metodo statico (`compareMovies`), con le due istanze tra parentesi:

```js
Movie.compareMovies(movieA, movieB);
```

Esempio completo:

```js
class Movie {

  constructor(title, rating) {
    this.title = title;
    this.rating = rating;
  }

  static compareMovies(movieA, movieB) {
    if (movieA.rating > movieB.rating) {
      console.log(`${movieA.title} has a higher rating.`);
    } else if (movieA.rating < movieB.rating) {
      console.log(`${movieB.title} has a higher rating.`);
    } else {
      console.log("These movies have the same rating.");
    }
  }

}

let movieA = new Movie("Movie A", 80);
let movieB = new Movie("Movie B", 45);
Movie.compareMovies(movieA, movieB);
console.log(movieA);
```

### Creare oggetti con i factory method

I metodi statici sono utili anche per implementare i **factory method**: un *factory method* è un metodo definito in aggiunta al costruttore per creare oggetti in base a criteri specifici.

Ecco un esempio con una classe `Pizza`. Il metodo statico `createMargherita` è un factory method: lo si può chiamare per creare un'istanza di pizza Margherita con tipo e prezzo già impostati.

```js
class Pizza {
  constructor(type, price) {
    this.type = type;
    this.price = price;
  }

  static createMargherita() {
    return new this("Margherita", 6.99);
  }
}
```

Un aspetto molto importante dei metodi statici: **il valore di `this` in un metodo statico è la classe stessa**, perché il metodo appartiene alla classe. Per questo si può usare `this` per creare una nuova istanza di `Pizza`.

Se si chiama il metodo sulla classe `Pizza` e si assegna l'istanza restituita a una variabile:

```js
let myPizza = Pizza.createMargherita();
```

la si può usare dove serve; per esempio, stamparla nella console:

```js
console.log(myPizza);
```

L'output è:

```
Pizza { type: 'Margherita', price: 6.99 }
```

Con la notazione a punto si possono anche chiamare i suoi metodi e accedere alle sue proprietà:

```js
console.log(myPizza.type);
```

Esempio completo:

```js
class Pizza {
  constructor(type, price) {
    this.type = type;
    this.price = price;
  }

  static createMargherita() {
    return new this("Margherita", 6.99);
  }
}

let myPizza = Pizza.createMargherita();
console.log(myPizza);
console.log(myPizza.type);
```

### Definire e accedere alle proprietà statiche

Oltre ai metodi, con `static` si possono definire anche **proprietà statiche**. Qui c'è la proprietà statica `numberOfPizzasSold`:

```js
class Pizza {
  static numberOfPizzasSold = 0;

  constructor(type) {
    this.type = type;
    Pizza.numberOfPizzasSold++;
  }
}
```

È statica perché non appartiene a una particolare istanza di pizza, ma alla classe stessa. Ha un valore iniziale di `0` e viene aggiornata a ogni creazione di una nuova istanza: creando due pizze, il valore viene aggiornato due volte:

```js
let pizza1 = new Pizza("Margherita");
let pizza2 = new Pizza("Neapolitan");
```

Per leggere il valore di una proprietà statica si usa la notazione a punto sulla classe, perché la proprietà appartiene alla classe:

```js
class Pizza {
  static numberOfPizzasSold = 0;

  constructor(type) {
    this.type = type;
    Pizza.numberOfPizzasSold++;
  }
}

let pizza1 = new Pizza("Margherita");
let pizza2 = new Pizza("Neapolitan");

console.log(Pizza.numberOfPizzasSold);
```

L'output è `2`, perché sono state vendute due pizze. Questi sono i fondamenti di proprietà e metodi statici: comprenderli è essenziale per creare classi riutilizzabili ed efficienti.

## Riepilogo

| Concetto | Descrizione |
|---|---|
| `class` | definisce un "progetto" per creare oggetti dello stesso tipo |
| `constructor` | metodo speciale chiamato alla creazione di un'istanza; inizializza le proprietà |
| `new` | crea un'istanza di una classe |
| `this` | riferimento all'oggetto corrente (nei metodi statici: la classe stessa) |
| `extends` | crea una classe figlia che eredita da una classe genitore |
| `super()` | invoca il costruttore della superclasse |
| `static` | definisce metodi o proprietà che appartengono alla classe e non alle istanze |

> **Nota editoriale.** Nel testo originale un frammento dell'esempio della classe `Dog` (`const dog = new Dog("Gino"); console.log(dog.name); dog.bark();`) compariva fuori posto, dopo la sezione sull'ereditarietà; è stato ricollocato nell'esempio completo di `Dog` nella sezione sull'accesso a proprietà e metodi.
