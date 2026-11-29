# Introduzione al CSS

CSS (*Cascading Style Sheets*, "fogli di stile a cascata") è il linguaggio che definisce l'aspetto delle pagine web. Questo modulo spiega a cosa serve, come è fatta una regola CSS, in quali modi si collega un foglio di stile a una pagina HTML, a cosa serve l'elemento `meta` per il *viewport* e quali stili applica il browser prima ancora che venga scritta una sola regola.

## Cos'è il CSS e qual è il suo ruolo

CSS è un linguaggio di stile usato per applicare una veste grafica ai documenti HTML. Se l'HTML descrive la struttura di una pagina, il CSS ne determina l'aspetto: layout, colori, caratteri e, in generale, l'impatto visivo complessivo.

Il ruolo principale del CSS è **separare il contenuto di una pagina dalla sua presentazione**. Grazie a questa separazione si possono cambiare l'aspetto e la disposizione degli elementi senza modificare la struttura HTML, ottenendo siti più flessibili e più facili da mantenere.

Un'analogia utile è quella della casa: l'HTML è le fondamenta e la struttura portante, mentre il CSS è la tinteggiatura, la carta da parati e l'arredamento che rendono l'edificio gradevole e riconoscibile.

Il CSS funziona **selezionando gli elementi HTML** e applicando loro degli stili. A titolo di esempio, ecco una barra di navigazione (*navbar*) formattata con poche regole. Non occorre comprendere ora ogni dettaglio del codice: serve a dare un'idea di ciò che si ottiene con un po' di CSS.

```html
<link rel="stylesheet" href="styles.css" />

<nav class="navbar">
    <ul class="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
    </ul>
</nav>
```

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
  background-color: #f4f4f4;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #333;
  padding: 1rem 2rem;
  color: white;
}

.navbar .logo {
  font-size: 1.5rem;
  font-weight: bold;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 1.5rem;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-links a:hover {
  color: #ff9800;
}
```

[GRAFICO / IMMAGINE: anteprima della navbar con sfondo scuro e i collegamenti Home, About, Services e Contact in bianco, con colore arancione al passaggio del mouse]

Un secondo esempio mette a confronto un `button` senza stili e uno personalizzato.

```html
<link rel="stylesheet" href="styles.css" />

<button class="regular-btn">Unstyled Button</button>
<button class="round-btn">Round Button</button>
```

```css
.round-btn {
  font-size: 1rem;
  font-family: 'Segoe UI', sans-serif;
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
  background-color: #2ecc71;
  color: white;
  border-radius: 50px;
  padding: 0.6rem 1.6rem;
}

.round-btn:hover {
  background-color: #27ae60;
  transform: translateY(-2px);
}
```

[GRAFICO / IMMAGINE: due pulsanti affiancati, il primo con l'aspetto predefinito del browser, il secondo verde con angoli completamente arrotondati]

Le proprietà (colore, dimensione del carattere e molte altre) permettono di cambiare radicalmente l'aspetto di una pagina senza toccarne il contenuto.

### Design responsive

Uno dei punti di forza del CSS è la capacità di creare **design responsive**: layout, dimensioni dei caratteri e altri elementi visivi si adattano alla dimensione dello schermo, così che il sito risulti curato su un computer desktop, su un tablet o su uno smartphone. L'esempio seguente usa le *media query* per modificare la disposizione di tre riquadri al variare della larghezza dello schermo.

```html
<link rel="stylesheet" href="styles.css" />

<header class="header">
    <h1>Welcome to My Responsive Site</h1>
    <p>This layout adapts to your screen size!</p>
</header>

<main class="content">
    <section class="box">Box 1</section>
    <section class="box">Box 2</section>
    <section class="box">Box 3</section>
</main>
```

```css
body {
  margin: 0;
  font-family: 'Segoe UI', sans-serif;
  background-color: #f9f9f9;
  color: #333;
}

.header {
  background-color: #4CAF50;
  color: white;
  padding: 2rem;
  text-align: center;
}

.content {
  display: flex;
  gap: 1rem;
  padding: 1rem;
  justify-content: center;
}

.box {
  flex: 1;
  min-width: 200px;
  background-color: #ddd;
  padding: 2rem;
  text-align: center;
  font-size: 1.2rem;
  border-radius: 8px;
  transition: background-color 0.3s;
}

.box:hover {
  background-color: #ccc;
}

/* Responsive: for tablets and below (≤ 768px) */
@media (max-width: 768px) {
  .content {
    flex-direction: column;
    align-items: center;
  }

  .box {
    width: 90%;
    font-size: 1.1rem;
  }
}

/* Responsive: for phones (≤ 480px) */
@media (max-width: 480px) {
  .header {
    padding: 1.5rem 1rem;
  }

  .header h1 {
    font-size: 1.5rem;
  }

  .header p {
    font-size: 1rem;
  }

  .box {
    font-size: 1rem;
    padding: 1.5rem;
  }
}
```

[GRAFICO / IMMAGINE: anteprima del layout con tre riquadri in riga su schermo largo e incolonnati su schermo stretto]

### Cascata e fogli di stile esterni

Il termine "a cascata" deriva dal fatto che gli stili possono essere **ereditati** e **sovrascritti**, secondo una struttura gerarchica.

Il CSS permette inoltre di raccogliere tutte le regole in un **foglio di stile esterno**, collegabile a più pagine HTML. Per i siti di grandi dimensioni è un vantaggio notevole: invece di modificare ogni singola pagina, basta intervenire su un solo file `.css` perché il cambiamento si rifletta su tutte le pagine collegate.

In sintesi, il CSS trasforma semplici documenti HTML in pagine curate, adattabili ai diversi dispositivi e piacevoli da usare.

## Anatomia di una regola CSS

Tutti gli stili di una pagina sono composti da **regole CSS**. Una regola è formata da due parti: un **selettore** e un **blocco di dichiarazioni**.

```css
selector {
  property: value;
}
```

- Il **selettore** è un pattern che identifica gli elementi HTML a cui applicare gli stili. Ne sono esempi i selettori di tipo, di classe e di id.
- Le **parentesi graffe** delimitano il *blocco di dichiarazioni*, cioè l'insieme di stili applicati al selettore (o ai selettori) indicato.
- Ogni **dichiarazione** all'interno del blocco è composta da una **proprietà** e da un **valore**.
- La **proprietà** è l'identificatore CSS che indica quale caratteristica si vuole modificare, per esempio `background-color`.
- Il **valore** è l'impostazione specifica assegnata alla proprietà: con `background-color`, un valore possibile è `purple`, che imposta uno sfondo viola.

Dopo il nome della proprietà si scrivono i due punti (`:`) e dopo il valore il punto e virgola (`;`).

### Esempio con un selettore di tipo

```html
<link rel="stylesheet" href="styles.css">
<h1>Learning about CSS</h1>

<p>Example paragraph element</p>
<p>Another example paragraph element</p>
```

```css
p {
  color: blue;
}
```

Il selettore di tipo `p` individua tutti i paragrafi della pagina. Il blocco contiene una sola dichiarazione, in cui la proprietà `color` ha valore `blue`: il testo di tutti i paragrafi diventa quindi blu.

### Liste di selettori

Per applicare lo stesso insieme di stili a più selettori si crea una **lista di selettori**, separandoli con una virgola.

```html
<link rel="stylesheet" href="styles.css">

<h1 id="title">Example heading</h1>
<h2 class="subheading">Example subheading</h2>
<p>This paragraph is not affected by the selector.</p>
```

```css
#title,
.subheading {
  color: navy;
}
```

Il primo selettore, di tipo id, individua l'elemento il cui attributo `id` vale `title`; i selettori di id iniziano sempre con il simbolo cancelletto (`#`). Dopo la virgola, il selettore di classe individua tutti gli elementi con classe `subheading`; i selettori di classe iniziano sempre con un punto (`.`). L'intera lista riceve lo stesso stile: il testo diventa di colore `navy`, mentre il paragrafo, non selezionato, resta invariato.

### Ricapitolando

| Parte | Funzione | Esempio |
|---|---|---|
| Selettore | Sceglie gli elementi da modificare | `.product-card` |
| Proprietà | Indica che cosa cambia | `border` |
| Valore | Definisce il risultato | `1px solid #c1c5cb` |
| Dichiarazione | Coppia proprietà e valore, terminata da `;` | `padding: 1.5rem;` |

```css
.product-card {
  border: 1px solid #c1c5cb;
  padding: 1.5rem;
}
```

## CSS inline, interno ed esterno

Il CSS può essere applicato a una pagina in tre modi: **inline**, **interno** o **esterno**. Ciascun metodo ha casi d'uso, vantaggi e limiti propri; sapere quando usarli è essenziale per scrivere codice pulito, efficiente e manutenibile.

### CSS inline

Il CSS inline si scrive direttamente nell'elemento HTML, tramite l'attributo `style`, e si applica solo a quell'elemento.

```html
<p style="color: green;">This is an inline-styled paragraph.</p>
```

In questo esempio l'attributo `style` imposta il colore del testo del paragrafo a `green`.

Il CSS inline serve per stili rapidi e occasionali, oppure per sovrascrivere altri stili su un elemento specifico. Nella maggior parte dei casi è però da evitare, perché appesantisce l'HTML e rende il codice più difficile da mantenere. Di norma conviene preferire il CSS interno o esterno, che mantengono gli stili ordinati.

### CSS interno

Il CSS interno si scrive tra i tag `style`, all'interno della sezione `head` del documento HTML. Si applica all'intera pagina ed è utile quando occorre formattare un singolo documento.

```html
<head>
  <style>
    p {
      color: blue;
    }
  </style>
</head>
<body>
  <p>This paragraph is styled using internal CSS.</p>
</body>
```

Qui il CSS interno rende blu il testo di tutti gli elementi `p` della pagina.

Il CSS interno è indicato quando gli stili riguardano una pagina specifica e non servono su più pagine: per esempio nei siti di una sola pagina, o quando gli stili non devono essere riutilizzati altrove. Gli svantaggi sono la mancata riusabilità tra pagine diverse e, come per il CSS inline, la commistione di HTML e CSS, che nei progetti più grandi complica la manutenzione.

### CSS esterno

Il CSS esterno si scrive in un file `.css` separato e si collega al documento HTML con l'elemento `link` nella sezione `head`. Permette di dare uno stile coerente a più pagine ed è il metodo preferito nello sviluppo professionale.

```html
<head>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <p>This paragraph is styled using external CSS.</p>
</body>
```

```css
p {
  color: red;
}
```

Nell'elemento `link`, l'attributo `rel` indica il tipo di relazione tra il documento corrente e la risorsa collegata (in questo caso un foglio di stile), mentre `href` contiene l'URL della risorsa, cioè il punto da cui recuperarla.

Il CSS esterno è ideale per i progetti ampi in cui lo stile deve restare uniforme tra più pagine. Favorisce la **separazione delle responsabilità** (*separation of concerns*): l'HTML si occupa della struttura e il CSS della presentazione, con un codice più manutenibile e scalabile.

### Quale metodo scegliere

| Metodo | Dove si scrive | Ambito | Quando usarlo |
|---|---|---|---|
| Inline | Attributo `style` dell'elemento | Un solo elemento | Stili occasionali o sovrascritture mirate, da evitare di norma |
| Interno | Elemento `style` nell'`head` | Una sola pagina | Pagine singole o stili non riutilizzabili |
| Esterno | File `.css` collegato con `link` | Tutte le pagine collegate | Scelta predefinita, soprattutto per progetti grandi e complessi |

## Il meta viewport

L'elemento `meta` per il *viewport* è un componente fondamentale del design responsive. Si tratta di un elemento HTML speciale che indica al browser come controllare le dimensioni e la scala della pagina sui diversi dispositivi, in particolare su smartphone e tablet.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

L'elemento va inserito nella sezione `head` del documento, in ogni pagina. Le due parti dell'attributo `content` hanno questo significato:

- `width=device-width` imposta la larghezza della pagina uguale a quella dello schermo del dispositivo. È indispensabile per layout che si adattano alle diverse dimensioni dello schermo.
- `initial-scale=1.0` stabilisce il livello di zoom iniziale al caricamento della pagina: il valore 1.0 corrisponde a uno zoom del `100%`, senza alcun ridimensionamento.

Senza questo elemento i browser mobili, di solito, calcolano la pagina con la larghezza di uno schermo desktop e poi la riducono, con il risultato di un testo minuscolo e difficile da leggere. Con il meta viewport, invece, le pagine vengono visualizzate correttamente sui dispositivi mobili.

Va precisato che il meta viewport **da solo non rende responsive un sito**: è una premessa necessaria, ma il comportamento adattivo si ottiene con il CSS.

### Zoom e accessibilità

L'elemento permette anche di controllare se l'utente possa ingrandire o ridurre la pagina. Si può disabilitare lo zoom con `user-scalable=no`, ma in genere è sconsigliato per ragioni di accessibilità: molte persone, in particolare quelle con disabilità visive, dipendono dallo zoom per leggere meglio.

Ecco un esempio di ciò che non conviene fare:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
```

È preferibile progettare il sito in modo che resti responsive e leggibile a qualsiasi livello di zoom, garantendo a tutti un accesso agevole ai contenuti.

## Stili predefiniti del browser

Anche prima di scrivere una riga di CSS, le pagine web mostrano già una formattazione. Si tratta degli **stili predefiniti del browser** (*default browser styles*, detti anche *user-agent styles*). Offrono una formattazione di base che rende leggibili gli elementi HTML in tutti i browser.

Questi stili possono però variare leggermente da un browser all'altro, perciò è importante conoscerli quando si vuole ottenere un aspetto uniforme. Il CSS si occupa dello stile secondo lo standard, mentre il browser aggiunge a valle i propri stili predefiniti: per esempio, Chrome applica dei margini agli elementi `p` anche in assenza di regole di stile.

Di seguito alcuni esempi comuni.

### Titoli

I titoli, da `h1` a `h6`, hanno per impostazione predefinita dimensioni e spessori diversi. L'elemento `h1`, il titolo di livello più alto, è in genere in grassetto e con un carattere più grande rispetto a `h2`, `h3` e così via. I tag dei titoli aiutano a definire la gerarchia e la struttura del contenuto.

```html
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>
```

[GRAFICO / IMMAGINE: sei titoli da h1 a h6 con dimensioni decrescenti]

### L'elemento `hr`

L'elemento `hr` crea una linea orizzontale, usata di norma per separare visivamente le sezioni di contenuto. I browser applicano in genere uno stile semplice: una linea sottile con un po' di spazio sopra e sotto.

```html
<p>Paragraph 1</p>
<p>Paragraph 2</p>
<hr>
<p>Paragraph 3</p>
<p>Paragraph 4</p>
```

### L'elemento `blockquote`

L'elemento `blockquote` indica un brano di testo citato da un'altra fonte. I browser di solito lo rientrano e, talvolta, lo rendono in corsivo. Il rientro distingue la citazione dal resto del testo.

```html
<p>Paragraph 1</p>
<p>Paragraph 2</p>
<blockquote>I think, therefore I am. (Rene Descartes)</blockquote>
<p>Paragraph 3</p>
<p>Paragraph 4</p>
```

In questo esempio il rientro del testo è prodotto dagli stili predefiniti del browser.

### L'elemento `a`

L'elemento ancora (`<a>`) è mostrato per impostazione predefinita in blu e sottolineato, in modo che sia riconoscibile come collegamento.

```html
<p>Paragraph 1</p>
<p>Paragraph 2</p>
<a href="https://freecodecamp.org/">Visit the freeCodeCamp learn page</a>
<p>Paragraph 3</p>
<p>Paragraph 4</p>
```

Il codice contiene quattro paragrafi con un elemento ancora in mezzo, reso in blu e sottolineato per indicare che porta a un'altra pagina.

### Liste non ordinate e ordinate

I browser applicano alle liste una formattazione di base, che comprende il rientro e i pallini o i numeri, a seconda che si usi una lista non ordinata (`ul`) o ordinata (`ol`).

```html
<p>Sample Paragraph</p>
<ol>
  <li>item 1</li>
  <li>item 2</li>
  <li>item 3</li>
</ol>
<ul>
  <li>item</li>
  <li>another item</li>
  <li>yet another item</li>
</ul>
<p>Ending Paragraph</p>
```

Entrambe le liste risultano leggermente rientrate verso destra.

In tutti questi esempi il browser applica spaziature, dimensioni e spessori del carattere predefiniti agli elementi HTML. Se necessario, alcuni di questi stili si possono azzerare con un *CSS reset*.
