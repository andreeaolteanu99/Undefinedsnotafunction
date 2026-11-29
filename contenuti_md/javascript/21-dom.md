# Il DOM: Web API, selezione e manipolazione dei nodi

## Cos'è un'API e cosa sono le Web API

**API** sta per *Application Programming Interface* (interfaccia di programmazione di un'applicazione). Un'API stabilisce un insieme di regole e protocolli che permettono alle applicazioni software di comunicare tra loro e scambiarsi dati in modo efficiente. Si può pensare alle API come a costrutti che permettono agli sviluppatori di creare funzionalità più complesse a partire da "mattoni" più semplici già implementati.

Esistono vari tipi di API. Le **Web API** sono progettate specificamente per le applicazioni web e, per lo sviluppo JavaScript lato client, ne esistono di diversi tipi. **Non fanno parte di JavaScript in sé.** Di solito si dividono in due categorie: **API del browser** e **API di terze parti**.

### API del browser

Le API del browser (*browser API*) espongono dati del browser, a cui si può accedere e che si possono manipolare con JavaScript. Danno anche accesso a varie funzionalità: modificare la struttura del sito, gestire gli eventi, lavorare con l'archiviazione dei dati, comunicare in rete. Alcuni esempi molto usati:

- la **DOM API**, per manipolare gli elementi HTML, i loro stili e i loro attributi (è un concetto fondamentale dello sviluppo web, trattato in tutto questo modulo);
- la **Storage API**, per salvare dati in locale sul dispositivo dell'utente;
- altre API per gestire le interazioni dell'utente, ottenere informazioni dal browser (per esempio la posizione corrente dell'utente) e lavorare con elementi come video e audio.

Le API del browser sono strumenti utili per costruire applicazioni web potenti e sono già incluse nel browser.

### API di terze parti

Le API di terze parti (*third-party API*) non sono integrate nel browser: bisogna recuperarne il codice in qualche modo e, di solito, sono accompagnate da una documentazione dettagliata che spiega come usare i loro servizi. Un esempio è la **Google Maps API**, che permette di mostrare mappe interattive in un sito. Esistono API di terze parti di molti tipi: meteo, social media, pagamenti, dati, traduzione e altro; basta trovare quella adatta alle proprie esigenze.

Le Web API sono strumenti essenziali per costruire applicazioni web moderne, capaci di interagire con servizi e fonti di dati diversi.

## Gli oggetti built-in: BOM, DOM e oggetti globali

Gli **oggetti built-in** (predefiniti) rappresentano elementi come la finestra del browser e la pagina web mostrata al suo interno. Mettono a disposizione una vasta gamma di metodi e informazioni. Si dividono in tre grandi gruppi:

| Gruppo | Contenuto |
|---|---|
| **BOM** (*Browser Object Model*) | oggetti che rappresentano la finestra o la scheda del browser |
| **DOM** (*Document Object Model*) | un modello della pagina web corrente costruito con oggetti; l'oggetto al vertice della gerarchia è `document` |
| **Oggetti globali** | `String`, `Number`, `Boolean`, `Date`, `Math` |

## Cos'è il DOM e come accedere agli elementi

**DOM** sta per *Document Object Model*. È un'interfaccia di programmazione che permette di interagire con i documenti HTML: descrive il modo in cui i browser rappresentano una pagina HTML e il modo in cui JavaScript può accedere al suo contenuto e aggiornarlo mentre la pagina è mostrata nella finestra del browser.

Il DOM è un insieme di regole a sé stante, implementato dai principali browser, e si occupa fondamentalmente di due cose:

- creare un **modello** della pagina HTML sotto forma di **albero del DOM**;
- permettere di accedere al contenuto della pagina tramite i metodi e le proprietà degli oggetti del modello (il DOM è, appunto, un'API).

Con il DOM si possono aggiungere, modificare o eliminare elementi in una pagina, e si può anche rendere il sito interattivo facendo in modo che gli elementi ascoltino gli eventi e reagiscano ad essi.

### L'albero del DOM

Quando un browser carica una pagina web crea un modello: l'albero del DOM. Un documento HTML è rappresentato come un albero di **nodi**, di quattro tipi:

- il nodo **documento** (l'oggetto `document`);
- i nodi **elemento** (`<h1>`, `<a>`, `<body>`, …), uno per ogni elemento HTML del documento;
- i nodi **attributo** (`class`, `href`, …);
- i nodi **di testo** (che non possono avere nodi figli nella gerarchia).

Ecco un esempio di documento:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <title>DOM Example</title>
  </head>
  <body>
    <h1>What is the DOM?</h1>
    <h2>Let's learn about the DOM</h2>
  </body>
</html>
```

Questo è lo schema della sua struttura DOM di base:

```text
Document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1
        └── h2
```

[GRAFICO / IMMAGINE: schema ad albero del DOM per la pagina d'esempio, con `Document` come radice]

Naturalmente la struttura può essere più dettagliata e complessa, a seconda del markup HTML della pagina. In questo esempio:

- il documento HTML è il **nodo radice** della gerarchia e ha un solo figlio, l'elemento `html`, che è la radice del documento HTML perché tutti gli altri nodi discendono da esso;
- l'elemento `html` ha due figli: `head` e `body`;
- `head` contiene i **metadati** sul documento, cioè informazioni essenziali sulla pagina;
- `body` contiene il **contenuto visibile** della pagina.

Questi elementi sono accessibili da JavaScript: si possono usare nel codice e persino modificare dinamicamente. È questo il potere del DOM e delle Web API.

### Selezionare un singolo elemento

Per accedere a un elemento si usano, tra gli altri, i metodi `getElementById()` e `querySelector()`. Sono Web API perché offrono modi standard di interagire con il DOM tramite JavaScript.

| Metodo | Cosa fa |
|---|---|
| `getElementById('id')` | seleziona un singolo elemento dato il valore del suo attributo `id` |
| `querySelector('selettoreCss')` | seleziona il **primo** elemento che corrisponde al selettore CSS indicato (per esempio `'li.cool'`) |

Con `getElementById()` si ottiene l'oggetto che rappresenta l'elemento HTML con l'`id` specificato. Gli `id` devono essere unici in ogni documento HTML, quindi il metodo restituisce un solo oggetto `Element`. L'`id` va passato come stringa, tra virgolette:

```html
<div id="container">
  <h1>Hello, World!</h1>
  <p>Welcome to learning about the DOM.</p>
</div>
<script src="index.js"></script>
```

```js
const container = document.getElementById("container");
console.log(container);
```

Questa riga recupera l'elemento con `id` uguale a `container` e assegna l'oggetto a una costante. Stampando l'oggetto in console si vede l'elemento, con tutto il suo contenuto.

`querySelector()` è più generico di `getElementById()`: restituisce il primo elemento del documento che corrisponde al selettore CSS passato come argomento. Per esempio, per ottenere l'elemento che corrisponde al selettore `section`:

```html
<section>
  <h2>Section Title</h2>
  <p>This is a section of the webpage.</p>
</section>
<script src="index.js"></script>
```

```js
const sectionEl = document.querySelector("section");
console.log(sectionEl);
```

Per selezionare un elemento tramite il nome di una **classe**, il nome va preceduto da un punto (`.`), come nei CSS:

```html
<link rel="stylesheet" href="styles.css">
<div class="highlight">
  <p>This content is highlighted.</p>
</div>
<script src="index.js"></script>
```

```css
body {
  background-color: lightgray;
}

.highlight {
  background-color: yellow;
}
```

```js
const highlightEl = document.querySelector(".highlight");
console.log(highlightEl);
```

### Selezionare più elementi

Per ottenere più elementi insieme esistono altri metodi:

| Metodo | Cosa fa |
|---|---|
| `getElementsByClassName('classe')` | seleziona tutti gli elementi in base al valore dell'attributo `class` |
| `getElementsByTagName('nomeTag')` | seleziona tutti gli elementi che hanno il tag indicato |
| `querySelectorAll('selettoreCss')` | seleziona tutti gli elementi che corrispondono al selettore CSS (per esempio `'li.cool'`) |

> **Nota editoriale.** Nel PDF i primi due metodi compaiono con il nome al singolare (`getElementByClassName`, `getElementByTagName`) e, per `querySelectorAll`, si dice che «restituisce solo il primo elemento»: sono refusi. I nomi corretti sono quelli sopra e `querySelectorAll()` restituisce **tutti** gli elementi corrispondenti, come spiegato nella sezione successiva.

Quando si usano questi metodi di selezione multipla, JavaScript restituisce sempre una collezione di nodi, anche quando trova un solo elemento.

## Le relazioni tra i nodi nell'albero del DOM

Come in un albero vero, in cui rami grandi e piccoli sono collegati in una struttura gerarchica, anche i nodi del DOM hanno relazioni dirette e indirette. Usiamo questo documento di esempio:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>DOM Tree Example</title>
  </head>
  <body>
    <h1>Heading 1</h1>
    <p>Paragraph 1</p>
    <ul>
      <li>List item 1</li>
      <li>List item 2</li>
    </ul>
  </body>
</html>
```

Partendo dall'alto, la **radice** dell'albero è l'elemento `html`: il contenitore di primo livello di tutto il contenuto del documento. Tutti gli altri nodi ne sono discendenti. Sotto la radice si trovano gli altri nodi della gerarchia:

- un **nodo genitore** (*parent*) è un elemento che ne contiene altri;
- un **nodo figlio** (*child*) è un elemento contenuto in un altro. Nell'esempio, `body` è il genitore dell'elemento paragrafo e il paragrafo è figlio di `body`;
- i **nodi fratelli** (*sibling*) sono elementi che hanno lo stesso genitore. I due elementi `li` condividono lo stesso genitore `ul`, quindi sono fratelli; allo stesso modo `h1` e il paragrafo sono fratelli perché hanno lo stesso genitore `body`;
- i **nodi discendenti** (*descendant*) sono elementi contenuti in un altro elemento, direttamente o indirettamente: un elemento è discendente di un altro se lo si raggiunge scendendo nell'albero a partire dall'antenato. Nell'esempio, gli `li` sono discendenti di `body`, perché ne sono contenuti indirettamente;
- un **nodo antenato** (*ancestor*) è un elemento che si trova più in alto di un altro nella gerarchia. Nell'esempio, `body` è un antenato degli `li`.

[GRAFICO / IMMAGINE: albero del DOM dell'esempio con le relazioni genitore, figlio, fratello, discendente, antenato]

Capire queste relazioni è essenziale per manipolare e navigare l'albero del DOM con JavaScript.

### Navigare tra i nodi (*traversing*)

A partire dal nodo di un elemento si possono selezionare altri elementi correlati tramite cinque proprietà:

| Proprietà | Esempio |
|---|---|
| `.parentNode` | da `<li>` a `<ul>` |
| `.previousSibling` | da `<li>` al `<li>` precedente |
| `.nextSibling` | da `<li>` al `<li>` successivo |
| `.firstChild` | da `<ul>` al suo primo `<li>` |
| `.lastChild` | da `<ul>` al suo ultimo `<li>` |

Il traversing può risultare difficile perché alcuni browser aggiungono nodi di testo quando nel codice ci sono spazi vuoti.

## Il metodo `querySelectorAll()`

Il metodo `querySelectorAll()` restituisce l'elenco di tutti gli elementi del DOM che corrispondono a un dato selettore CSS. Si chiama sull'oggetto `document`, passando come argomento una stringa con i selettori CSS:

```js
document.querySelectorAll(selectors);
```

L'argomento deve essere una stringa di selettori CSS valida, altrimenti viene sollevata un'eccezione `SyntaxError`.

Il metodo restituisce un oggetto **`NodeList`**, una collezione di nodi che corrispondono al selettore. Contiene un oggetto `Element` per ogni elemento trovato; se non ci sono corrispondenze la lista è vuota. Gli elementi sono nell'ordine in cui compaiono nel documento HTML. Alcuni esempi di selezione:

```js
// tutti gli elementi di un certo tipo
document.querySelectorAll("div");

// tutti gli elementi con una certa classe
document.querySelectorAll(".rounded");

// tutti gli elementi con un certo id
document.querySelectorAll("#logo");

// tutti gli elementi con un certo attributo, per esempio i link verso un URL preciso
document.querySelectorAll("a[href='https://www.freecodecamp.org/']");

// selettori più complessi: tutti gli li dentro un ul con classe "ingredients"
document.querySelectorAll("ul.ingredients li");
```

Poiché il metodo restituisce una collezione di nodi, conviene assegnarla a una variabile per lavorare poi con i singoli elementi:

```js
const matches = document.querySelectorAll(selectors);
```

Con questa lista non ordinata di tre elementi:

```html
<ul class="ingredients">
  <li>Flour</li>
  <li>Cheese</li>
  <li>Water</li>
</ul>
```

si possono selezionare tutti gli `li` dentro l'`ul` con classe `ingredients` e salvare il risultato nella costante `matches`:

```js
const matches = document.querySelectorAll("ul.ingredients li");
```

Il risultato è una collezione di tre nodi, ciascuno dei quali rappresenta un elemento `li`:

```js
// NodeList(3)
{
  0: `<li>Flour</li>`,
  1: `<li>Cheese</li>`,
  2: `<li>Water</li>`,
  length: 3,
}
```

### `NodeList`: una collezione simile a un array

Una `NodeList` è una collezione **simile a un array** (*array-like*): si può accedere agli elementi tramite indice e la si può scorrere, ma **non è un array** e non ha tutti i metodi degli array. Per esempio, `map()` non è disponibile direttamente su una `NodeList`. Quando servono i metodi degli array si può creare un array con `Array.from(matches)` oppure con `[...matches]`.

> **Nota editoriale.** Il PDF afferma che alle `NodeList` si possono applicare «proprietà e metodi tipici degli array» e cita `.length` e `.item()`. Il testo sorgente precisa invece che non hanno tutti i metodi degli array: qui si segue la versione più precisa del sorgente. Direttamente su una `NodeList` sono disponibili `forEach()` e i metodi per iterare `keys()`, `values()` ed `entries()` (*Integrazione editoriale.*); metodi come `map()`, `filter()` o `reduce()` richiedono invece la conversione in array.

Le `NodeList` hanno in particolare:

- `.length`: il numero di elementi presenti nella lista;
- `.item(indice)`: restituisce il nodo all'indice indicato (per esempio `.item(0)`). Lo stesso risultato si ottiene più semplicemente con la sintassi a parentesi quadre degli array.

Si può mostrare la collezione in console, controllarne la lunghezza e leggere i singoli elementi tramite indice (il primo è all'indice 0):

```js
console.log(matches);
console.log(matches.length);
```

Output della lunghezza: un intero che indica il numero di nodi della collezione.

```text
3
```

```js
console.log(matches[0]);
console.log(matches[1]);
console.log(matches[2]);
```

Output (gli elementi vengono stampati uno per volta):

```html
<li>Flour</li>
<li>Cheese</li>
<li>Water</li>
```

Si può anche scorrere la collezione con un ciclo `for`:

```js
for (let i = 0; i < matches.length; i++) {
  console.log(matches[i]);
}
```

L'output è esattamente lo stesso, ma questo approccio è molto utile per lavorare con tutti gli elementi della collezione.

In sintesi, `querySelectorAll()` è uno strumento potente per selezionare più elementi in base ai selettori CSS e manipolarli poi come serve.

## Creare nuovi nodi: `innerHTML` e `createElement()`

### Con `innerHTML`

`innerHTML` è una proprietà degli oggetti `Element` con cui si imposta il loro markup HTML. Assegnando una stringa a un elemento esistente si definisce la sua struttura HTML, creando tutti i nodi necessari. È come scrivere HTML dentro una stringa.

Partiamo da un `div` vuoto:

```html
<div id="container">
  <!-- Add new elements here -->
</div>
```

Si seleziona l'elemento tramite `id` e si imposta il suo `innerHTML` con una stringa che contiene tutto il markup necessario per rappresentare i nodi e la struttura voluti. In questo caso si crea una lista non ordinata di ingredienti per la pizza (formaggio e pomodoro):

```html
<div id="container"></div>
<script src="index.js"></script>
```

```js
const container = document.getElementById("container");
container.innerHTML = "<ul><li>Cheese</li><li>Tomato</li></ul>";
```

La stringa può essere scritta anche su più righe, se rende il markup più comprensibile: l'importante è che rappresenti correttamente la struttura HTML desiderata. Dopo l'esecuzione, ispezionando il markup si vede:

```html
<div id="container">
  <ul>
    <li>Cheese</li>
    <li>Tomato</li>
  </ul>
</div>
```

I nuovi nodi sono stati creati e aggiunti dinamicamente al DOM dopo che la stringa è stata analizzata (*parsed*).

> **Attenzione alla sicurezza.** `innerHTML` è utile in certi scenari, ma comporta rischi di sicurezza: non va usato se non si ha il pieno controllo della stringa. Se la stringa è inserita dall'utente, un utente malintenzionato potrebbe inserire contenuto dannoso nel sito. Per questo di solito si raccomanda di usare `textContent` per inserire testo semplice.

### Con `createElement()`

Un altro modo per creare un nodo è il metodo `createElement()`, che crea un nuovo elemento a partire dal nome del tag. Per esempio, per creare un elemento immagine si passa il tag `img` come stringa e si assegna il nuovo oggetto a una variabile:

```js
const img = document.createElement("img");
```

Il metodo restituisce un nuovo oggetto `HTMLElement` se il documento è un `HTMLDocument`; altrimenti restituisce un oggetto `Element`.

Il nuovo elemento deve poi essere aggiunto al DOM come figlio di un elemento esistente con `appendChild()` (vedi la sezione sotto), oppure inserito in una posizione specifica con altri metodi: si sceglie quello più adatto alle proprie esigenze.

```html
<div id="container"></div>
<script src="index.js"></script>
```

```js
const container = document.getElementById("container");
const img = document.createElement("img");
img.src = "https://cdn.freecodecamp.org/curriculum/cat-photo-app/lasagna.jpg";
img.alt = "A slice of lasagna on a plate.";
container.appendChild(img);
```

Creare nodi con `innerHTML` e `createElement()` permette di manipolare dinamicamente la struttura e il contenuto di un sito, e combinare queste tecniche è utile per costruire applicazioni web interattive.

### Con `createTextNode()`

Il PDF cita anche `createTextNode()`, che crea un nuovo **nodo di testo**. La manipolazione del DOM (`createElement()`, `createTextNode()`, `appendChild()`, `removeChild()`) è un'alternativa a `innerHTML` per aggiungere nuovo contenuto a una pagina, ed è la tecnica da usare al posto di `innerHTML` quando serve evitarne i rischi. Esempio (*Integrazione editoriale.*):

```js
const paragraph = document.createElement("p");
const text = document.createTextNode("Hello, World!");

paragraph.appendChild(text);
document.body.appendChild(paragraph);
```

A differenza di `innerHTML`, il testo passato a `createTextNode()` non viene mai interpretato come HTML.

## Differenza tra `innerText`, `textContent` e `innerHTML`

Sono tre proprietà con cui, in JavaScript, si legge o si modifica il contenuto di un elemento HTML. Sembrano simili, ma hanno differenze importanti: la scelta dipende dal caso d'uso. Quando si lavora con il nodo di un elemento (e non con il suo nodo di testo), questo può contenere del codice HTML, quindi la tecnica da usare dipende dal contenuto dell'elemento.

| Proprietà | Cosa legge / scrive |
|---|---|
| `innerHTML` | testo e codice HTML (restituisce il contenuto dell'elemento come stringa) |
| `textContent` | solo testo |
| `innerText` | solo testo, ma solo quello **visibile** |

### `innerText`

`innerText` rappresenta il **testo visibile** dell'elemento e dei suoi discendenti. Non include il testo nascosto né i tag HTML, ma solo il testo renderizzato. Per esempio, con questo `div` che contiene due paragrafi:

```html
<div id="container">
  <p>Hello, World!</p>
  <p>I'm learning JavaScript</p>
</div>
<script src="index.js"></script>
```

```js
const container = document.getElementById("container");
console.log(container.innerText);
```

Il testo restituito, che include quello dei discendenti, è:

```text
Hello, World!
I'm learning JavaScript
```

`innerText` restituisce solo il testo visibile **nel momento in cui viene richiesto**. Se un elemento figlio è nascosto, il suo testo non compare. Con il secondo paragrafo nascosto:

```html
<div id="container">
  <p>Hello, World!</p>
  <p hidden>I'm learning JavaScript</p>
</div>
```

stampando di nuovo `container.innerText` l'output non contiene più il testo del secondo paragrafo.

Si può anche **impostare** `innerText`, ma questo sostituisce il testo esistente e aggiunge un elemento di interruzione di riga (`br`) per ogni a capo:

```js
const container = document.getElementById("container");
container.innerText = "JavaScript is awesome!";
```

Poiché `innerText` tiene conto della visibilità, leggerne il valore attiva un processo chiamato **reflow**, che ricalcola la posizione di alcuni elementi del sito. È un processo che può essere oneroso dal punto di vista computazionale, quindi conviene evitare di attivarlo se possibile. Il PDF sconsiglia l'uso di `innerText` per problemi di supporto dei browser, interazione con i CSS e prestazioni.

### `textContent`

`textContent` restituisce il **testo semplice** di un elemento, compreso quello di tutti i suoi discendenti. La differenza più importante rispetto a `innerText` è che `textContent` restituisce **sempre l'intero contenuto testuale**, indipendentemente dal fatto che sia visibile o nascosto. Con lo stesso esempio HTML:

```js
const container = document.getElementById("container");
console.log(container.textContent);
```

si ottiene il testo dell'elemento e dei suoi discendenti, **mantenendo indentazione e spaziatura**. Anche se il secondo paragrafo è nascosto (`<p hidden>…</p>`), il suo testo viene comunque incluso. `textContent` include inoltre il contenuto di elementi come `script` e `style`.

Se si assegna un nuovo valore a `textContent`, tutti i nodi figli vengono rimossi e sostituiti da un unico nodo di testo con la nuova stringa:

```js
const container = document.getElementById("container");
container.textContent = "New content";
```

### Confronto con `innerHTML`

`innerHTML` permette di impostare il contenuto HTML interno di un elemento ed è utile per inserire dinamicamente nuovo HTML nel DOM. Tuttavia, come visto, è un rischio per la sicurezza se non si ha il controllo della stringa, per esempio quando contiene dati inseriti dall'utente: se quei dati sono dannosi, possono causare gravi problemi di sicurezza. Per evitarlo si raccomanda di usare `textContent` per inserire testo semplice.

### Riepilogo delle differenze

- `innerText`: testo **visibile**, tiene conto dello stile (nascosto/non nascosto); la lettura causa un reflow.
- `textContent`: **tutto** il testo, visibile o no, incluso quello di `script` e `style`; la scrittura sostituisce i nodi figli con un solo nodo di testo.
- `innerHTML`: legge e scrive **markup HTML**; da non usare con stringhe fuori dal proprio controllo.

## Aggiungere e rimuovere nodi: `appendChild()` e `removeChild()`

A volte serve aggiungere o rimuovere nodi dal DOM, e ci sono alcune Web API per farlo. Qui si vedono `appendChild()` e `removeChild()`.

| Metodo | Cosa fa |
|---|---|
| `createElement()` | crea l'elemento |
| `createTextNode()` | crea un nuovo nodo di testo |
| `appendChild()` | aggiunge un nodo come figlio dell'elemento indicato |
| `removeChild()` | rimuove l'elemento figlio (dopo aver salvato il contenitore genitore in una variabile) |

### `appendChild()`

Il metodo `appendChild()` aggiunge un nodo **in fondo** alla lista dei figli di un nodo genitore specificato. Sintassi di base:

```js
parentNode.appendChild(newNode);
```

Esempio: nell'HTML c'è una lista non ordinata con `id` `desserts` che contiene due voci, *Cake* e *Pie*:

```html
<ul id="desserts">
  <li>Cake</li>
  <li>Pie</li>
</ul>
```

Per accedere alla lista nel file JavaScript si usa `getElementById()`; la variabile `dessertsList` memorizza il riferimento all'elemento `ul`. Poi si crea un nuovo elemento `li` con `createElement()` e lo si aggiunge in fondo ai figli dell'`ul` con `appendChild()`:

```js
const dessertsList = document.getElementById("desserts");
const listItem = document.createElement("li");

dessertsList.appendChild(listItem);
```

Eseguendo il codice, un nuovo elemento `li` viene aggiunto alla fine dei figli dell'`ul`. Il problema è che il nuovo elemento è **vuoto**: per dargli del testo si usa la proprietà `textContent`:

```js
const dessertsList = document.getElementById("desserts");
const listItem = document.createElement("li");

listItem.textContent = "Cookies";
dessertsList.appendChild(listItem);
```

Ora la lista mostra *Cake*, *Pie* e *Cookies*.

### `removeChild()`

Per rimuovere un nodo dal DOM si usa `removeChild()`. Sintassi di base:

```js
parentNode.removeChild(childNode);
```

Esempio: si vuole rimuovere l'ultimo paragrafo da questo elemento `section`:

```html
<section id="example-section">
  <h2>Example sub heading</h2>
  <p>first paragraph</p>
  <p>second paragraph</p>
</section>
```

Si accede alla `section` con `getElementById()`, poi all'ultimo paragrafo con `querySelector()`, usando la pseudo-classe `:last-of-type` per selezionare l'ultimo elemento `p` dentro la sezione:

```js
const sectionEl = document.getElementById("example-section");
const lastParagraph = document.querySelector("#example-section p:last-of-type");
```

Avendo sia il nodo genitore sia il nodo figlio, si può rimuovere l'ultimo paragrafo:

```js
sectionEl.removeChild(lastParagraph);
```

### Quando servono

Aggiungere o rimuovere nodi è necessario quando si lavora con **contenuti dinamici**. Esempi reali: carrelli della spesa, liste di cose da fare (*to-do list*), feed dei social media.

## Navigator, Window e Document

Lavorando con il DOM si incontrano spesso le interfacce `Navigator`, `Window` e `Document`. Un'**interfaccia** è un insieme di metodi e proprietà che definiscono un particolare oggetto.

### L'interfaccia `Navigator`

`Navigator` fornisce informazioni sull'ambiente del browser, come la stringa *user agent*, la piattaforma e la versione del browser. Lo *user agent string* è una stringa di testo che identifica il browser e il sistema operativo in uso.

```js
console.log(navigator.userAgent);
```

Il risultato è una stringa con le informazioni su browser e sistema operativo, per esempio:

```text
Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36
```

Può essere utile per mostrare contenuti diversi in base al browser o al sistema operativo dell'utente.

Un'altra proprietà utile è `language`, che restituisce la lingua del browser e permette di mostrare i contenuti nella lingua preferita dall'utente:

```js
console.log(navigator.language);
```

Il risultato è una stringa con il codice della lingua del browser: se la lingua preferita è l'inglese, restituisce `en-US`.

### L'interfaccia `Window`

`Window` rappresenta la finestra del browser che contiene il documento DOM. Offre metodi e proprietà per interagire con la finestra: ridimensionarla, aprire nuove finestre, navigare verso URL diversi. Un esempio con la proprietà `innerWidth`:

```js
console.log(window.innerWidth);
```

Il risultato è la larghezza della finestra del browser in pixel; per esempio, se la finestra è larga 800 pixel, restituisce `800`.

Un altro esempio è la proprietà `location`, che fornisce informazioni sull'URL corrente della finestra:

```js
console.log(window.location);
```

Il risultato è un oggetto con informazioni sull'URL corrente, come protocollo, nome host e percorso (*pathname*).

Nella maggior parte dei casi non serve interagire direttamente con `Window`, perché è disponibile automaticamente nello scope globale. Si può quindi accedere a `location` senza scrivere `window`:

```js
console.log(location);
```

Si ottengono gli stessi risultati di `window.location`.

### L'interfaccia `Document`

`Document` rappresenta il documento DOM mostrato nella finestra del browser. Offre metodi e proprietà per interagire con il DOM: selezionare elementi, crearne di nuovi, modificarne il contenuto. Un esempio con la proprietà `document.children`:

```html
<p>Hello, World!</p>
<script src="index.js"></script>
```

```js
console.log(document.children);
```

Il risultato è un oggetto `HTMLCollection` che contiene tutti gli elementi figli del documento.

Esistono molte altre proprietà e metodi nelle interfacce `Document`, `Window` e `Navigator`: questa sezione ne dà solo un'idea di base.

## Gli attributi: `setAttribute()` e altri metodi

Gli attributi degli elementi HTML si possono aggiungere e modificare anche dal file JavaScript. Per controllare e gestire gli attributi dei tag HTML esistono questi metodi:

| Metodo | Cosa fa |
|---|---|
| `hasAttribute('nomeAttributo')` | controlla se l'elemento ha l'attributo indicato |
| `getAttribute('class')` | restituisce il valore dell'attributo |
| `setAttribute('class', 'blue')` | aggiunge un attributo o ne aggiorna il valore |
| `removeAttribute('class')` | rimuove l'attributo |

`hasAttribute()`, `getAttribute()` e `removeAttribute()` sono citati nel PDF; i sorgenti di testo sviluppano solo `setAttribute()`. `hasAttribute()` restituisce un **booleano** (`true` se l'attributo è presente); `getAttribute()` restituisce `null` se l'attributo non esiste (*Integrazione editoriale.*).

### `setAttribute()`

Sintassi di base:

```js
setAttribute(attribute, value);
```

**Aggiungere un attributo.** Si parte da un elemento `p` nell'HTML:

```html
<p id="para">I am a paragraph</p>
```

Per aggiungere un attributo `class` si seleziona prima l'elemento con `getElementById()`, poi si usa `setAttribute()` con il valore `my-class`. Si usa `outerHTML` per stampare l'intero elemento HTML, attributi compresi:

```js
const para = document.getElementById("para");
para.setAttribute("class", "my-class");

console.log(`${para.outerHTML}`);
```

**Aggiornare un attributo esistente.** Se l'elemento ha già l'attributo, `setAttribute()` ne aggiorna il valore. Qui un `div` ha la classe `my-class`:

```html
<div class="my-class"></div>
```

e per portare il valore a `example` si richiama `setAttribute()`:

```js
const divEl = document.querySelector(".my-class");
divEl.setAttribute("class", "example");

console.log(`${divEl.outerHTML}`);
```

### Quando usarlo

Esempi reali: in una **galleria di immagini dinamica** potrebbe servire aggiornare l'attributo `src` di un'immagine quando l'utente clicca su una miniatura; nella **validazione di un form** può servire aggiungere a un `input` attributi come `required` o `minlength`.
