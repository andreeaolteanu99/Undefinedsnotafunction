# Pseudo-classi e pseudo-elementi

Le pseudo-classi permettono di selezionare un elemento in base al suo stato o alla sua posizione nel documento, gli pseudo-elementi di stilizzare parti specifiche di un elemento o di inserire contenuto senza aggiungere HTML. Questo modulo presenta le principali famiglie di pseudo-classi (azione dell'utente, input, location, strutturali, funzionali) e alcuni pseudo-elementi di uso comune.

## Cosa sono le pseudo-classi

Le **pseudo-classi** sono parole chiave CSS che consentono di selezionare un elemento in base al suo stato o alla sua posizione. Lo stato o la posizione possono indicare, per esempio:

- che l'elemento è attivo;
- che il mouse si trova sopra di esso;
- che è il primo o l'ultimo figlio del genitore;
- che un link è già stato visitato;
- che l'elemento è disabilitato.

Una pseudo-classe si aggiunge al selettore con i due punti (`:`) seguiti dal nome della pseudo-classe:

```css
selector:pseudo-class {
  /* CSS properties */
}
```

Alcuni esempi per i casi appena elencati.

`:active` seleziona lo stato attivo di un elemento, per esempio un pulsante mentre viene premuto:

```html
<button>Example Button</button>
```

```css
button:active {
  background: greenyellow;
}
```

`:hover` definisce lo stato di un elemento quando il puntatore vi passa sopra, come un pulsante o un link:

```html
<a href="#">Hover over me!</a>
```

```css
a:hover {
  text-decoration: none;
  color: white;
  background: crimson;
}
```

`:first-child` seleziona l'elemento che è il primo figlio del proprio genitore. Nell'esempio si colpisce il primo paragrafo di un `div`:

```html
<div class="container">
  <p>first child</p>
  <p>second child</p>
  <p>third child</p>
  <p>last child</p>
</div>
```

```css
.container p:first-child {
  background: lightcoral;
  padding: 0.4rem;
}
```

Il primo paragrafo riceve lo sfondo `lightcoral` e un `padding` di `0.4rem` su tutti e quattro i lati.

`:last-child` seleziona l'ultimo figlio del genitore. Con lo stesso HTML:

```css
.container p:last-child {
  background: lightcoral;
  padding: 0.4rem;
}
```

`:visited` stila un link già visitato dall'utente:

```html
<a href="https://www.example.com" target="_blank">Visit Example.com</a>
```

```css
a:visited {
  color: purple;
}
```

`:disabled` stila un elemento interattivo disabilitato:

```html
<button disabled>Disabled Button</button>
```

```css
button:disabled {
  background-color: lightgray;
}
```

Le pseudo-classi consentono quindi di adattare lo stile alle interazioni dell'utente, rendendo il sito più dinamico. Oltre a quelle viste esistono, tra le altre, `:focus`, `:first-of-type`, `:last-of-type`, `:nth-of-type`, `:modal`, `:enabled`, `:checked` e `:required`.

## Pseudo-classi di azione dell'utente

Il riscontro visivo è un elemento centrale del web design: quando si passa sopra un pulsante o si fa clic su un link, l'utente deve ricevere un segnale che gli faccia capire lo stato degli elementi interattivi, per esempio se un link è già stato visitato. Le pseudo-classi di azione dell'utente (*user action*) forniscono questo riscontro senza bisogno di JavaScript. Comprendono `:hover`, `:active`, `:focus` e `:visited`, tra le altre.

### `:active`

`:active` applica gli stili quando l'elemento viene attivato dall'utente, per esempio durante il clic su un pulsante o su un link. Offre un riscontro immediato che conferma il riconoscimento dell'azione.

```html
<a href="#">Example link</a>
```

```css
a:active {
  color: crimson;
}
```

### `:hover`

`:hover` si attiva quando il mouse, o un altro dispositivo di puntamento, si trova sopra l'elemento. È molto usata per dare riscontro su pulsanti, link o qualsiasi elemento che debba reagire all'attenzione dell'utente.

```html
<button class="btn">Hover Over Me</button>
```

```css
.btn:hover {
  background-color: darkgreen;
  color: white;
  cursor: pointer;
}
```

### `:focus`

`:focus` applica gli stili quando un elemento ottiene il focus, di solito tramite la navigazione da tastiera o facendo clic in un campo di un form. Non serve solo come riscontro visivo, ma è essenziale per l'accessibilità: chi usa prevalentemente la tastiera deve poter individuare con facilità l'elemento con cui sta interagendo.

```html
<form>
  <input type="text" />
</form>
```

```css
input:focus {
  outline: 2px solid darkgreen;
  border-radius: 4px;
}
```

### `:visited`

`:visited` seleziona i link già visitati, aiutando l'utente a distinguere le pagine già viste da quelle ancora da visitare. Nell'esempio il testo del link visitato diventa ciano:

```html
<a href="https://www.example.com" target="_blank">Visit Example.com</a>
```

```css
a:visited {
  color: cyan;
}
```

### `:checked`

`:checked` stila gli elementi di un form, come checkbox e radio button, quando sono selezionati. È utile per personalizzare l'aspetto di questi controlli, anche se i browser ne forniscono uno stile predefinito.

L'esempio seguente realizza una checkbox personalizzata per l'accettazione dei termini. Usa alcune proprietà non trattate in questa sezione (`position`, `transition`, `transform`), usate qui solo per mostrare come si costruisce una checkbox personalizzata.

```html
<form>
  <label>
  Agree <input class="checkbox" type="checkbox" />
  </label>
</form>
```

```css
.checkbox {
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid #ccc;
  border-radius: 4px;
  display: inline-block;
  position: relative;
  cursor: pointer;
  transition: all 0.25s ease;
  vertical-align: middle;
}

.checkbox:hover {
  border-color: #888;
}

.checkbox:checked {
  background-color: #4caf50;
  border-color: #4caf50;
}

.checkbox:checked::after {
  content: "";
  position: absolute;
  left: 4px;
  top: 0px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.checkbox:focus {
  outline: 2px solid #90caf9;
  outline-offset: 2px;
}
```

[GRAFICO / IMMAGINE: checkbox personalizzata, vuota e poi selezionata con sfondo verde e segno di spunta bianco]

La proprietà `appearance` impostata su `none` rimuove lo stile predefinito che il browser applica alle checkbox. Quando la casella viene selezionata, assume lo sfondo verde e il segno di spunta, creato con `::after` e ruotato con `transform`.

### Altre pseudo-classi di azione

- `:focus-within`: applica gli stili a un elemento quando lui stesso o uno dei suoi discendenti ha il focus.
- `:enabled`: seleziona pulsanti e altri elementi attualmente abilitati.
- `:disabled`: seleziona pulsanti e altri elementi disabilitati.
- `:target`: applica gli stili all'elemento indicato dal frammento dell'URL (la parte dopo il simbolo `#`).

## Pseudo-classi di input

L'aspetto e il comportamento dei campi di input contano molto nella costruzione dei form: un form i cui campi reagiscono alle azioni dell'utente migliora l'esperienza d'uso e non deve generare confusione o frustrazione. CSS offre diverse pseudo-classi pensate per gli input.

### `:focus`

Seleziona un campo quando l'utente lo seleziona o vi fa clic, mettendo in evidenza il campo in cui sta scrivendo:

```html
<form>
  <input type="text" />
</form>
```

```css
input:focus {
  border: 2px solid crimson;
  outline: none;
}
```

### `:hover`

Si attiva quando il cursore si trova sopra l'elemento. Fornisce un riscontro prima dell'interazione e segnala che il campo è pronto a ricevere un'azione.

```html
<form>
  <input type="text" />
</form>
```

```css
input:hover {
  background-color: orange;
}
```

Nell'esempio lo sfondo del campo diventa arancione al passaggio del mouse.

### `:checked`

Stila in modo diverso un radio button o una checkbox quando vengono selezionati, così l'utente vede subito quali opzioni ha scelto. L'esempio completo della checkbox personalizzata è quello già mostrato tra le pseudo-classi di azione dell'utente.

### `:required`

Seleziona gli input che hanno l'attributo `required`, segnalando che il campo va compilato per poter inviare il form.

```html
<form action="#">
  <label for="name">Name:</label>
  <input type="text" id="name" name="name" required />

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" required />

  <label for="phone">Phone Number:</label>
  <input type="tel" id="phone" name="phone" />

  <button type="submit">Submit</button>
</form>
```

```css
input:required {
  border: 2px solid orange;
}
```

### `:valid` e `:invalid`

Nella validazione dei form, `:valid` stila i campi che rispettano i criteri di validazione e `:invalid` quelli che non li rispettano. Di norma si usa il verde per gli input validi e il rosso per quelli non validi.

```html
<form>
  <label for="email">Email:</label>
  <input type="email" id="email" name="email" />
</form>
```

```css
input:valid {
  border-color: green;
}
```

```css
input:invalid {
  border-color: crimson;
}
```

Il secondo blocco CSS si applica allo stesso HTML del primo.

### `:disabled`

Seleziona gli input disabilitati, cioè dotati dell'attributo `disabled`, che impedisce all'utente di interagirvi: un campo disabilitato non può essere cliccato, né ricevere il focus, né essere modificato.

Nell'esempio il campo disabilitato riceve uno sfondo `lightgray` e il cursore `not-allowed`:

```html
<form>
  <label for="name">Name:</label>
  <input class="text-input" type="text" id="name" name="name" disabled />
</form>
```

```css
.text-input:disabled {
  background-color: lightgray;
  cursor: not-allowed;
}
```

Il valore `cursor: not-allowed` cambia l'aspetto del cursore in un simbolo di divieto (di solito un cerchio attraversato da una barra diagonale), segnalando che l'elemento non è interattivo e che l'azione non è consentita.

### Altre pseudo-classi di input

- `:autofill`: applica gli stili ai campi che il browser compila automaticamente con dati salvati.
- `:optional`: stila gli input non obbligatori, che possono restare vuoti.
- `:in-range` e `:out-of-range`: stilano gli elementi in base a se il valore rientra o meno nei limiti di intervallo specificati.

## Pseudo-classi di posizione (location)

Le pseudo-classi *location* servono a stilare i link e gli elementi a cui si fa riferimento nel documento corrente. Consentono di applicare stili in base al fatto che un link sia stato visitato o che un elemento sia la destinazione corrente della navigazione. Sono:

- `:link`
- `:visited`
- `:any-link`
- `:local-link`
- `:target`

### `:link`

Seleziona tutti i link non ancora visitati, e permette di stilarli prima del clic, per esempio con il colore principale del sito.

```html
<a target="_blank" href="https://www.example.com">Visit Example.com</a>
```

```css
a:link {
  color: magenta;
}
```

Ogni link non ancora cliccato appare magenta. Dopo il clic lo stile di `:link` non si applica più e subentra `:visited`.

### `:visited`

Entra in gioco dopo il clic e seleziona i link già visitati. Nell'esempio lo stato visitato diventa `purple`:

```css
a:visited {
  color: purple;
}
```

`:visited` aiuta l'utente a distinguere i link visitati da quelli che non lo sono.

### `:any-link`

Combina `:link` e `:visited`: corrisponde a qualsiasi elemento `a` con attributo `href`, visitato o no.

```css
a:any-link {
  color: crimson;
}
```

### `:local-link`

Seleziona i link che puntano allo stesso documento, utile per distinguere i link interni da quelli esterni. Al momento nessun browser supporta `:local-link`.

### `:target`

Seleziona l'elemento che corrisponde all'identificatore di frammento dell'URL corrente, per esempio `#section1`. È molto utile nelle pagine con navigazione interna. Nell'esempio, la sezione verso cui l'utente naviga viene evidenziata:

```html
<nav id="table-of-contents">
  <ul>
    <li><a href="#section1">Introduction</a></li>
    <li><a href="#section2">Features</a></li>
  </ul>
</nav>

<section id="section1">
  <h2>Introduction</h2>
  <p>This is the introduction section.</p>
</section>

<section id="section2">
  <h2>Features</h2>
  <p>This section describes the features.</p>
</section>
```

```css
section:target {
  background-color: green;
  border: 2px solid green;
  padding: 10px;
}
```

Al clic su uno dei link di navigazione, la sezione corrispondente assume lo sfondo verde.

## Pseudo-classi strutturali (tree-structural)

Le pseudo-classi strutturali selezionano gli elementi in base alla loro posizione nell'albero del documento, cioè nella struttura gerarchica degli elementi HTML. Sono:

- `:root`
- `:empty`
- `:nth-child(n)`
- `:nth-last-child(n)`
- `:first-child`
- `:last-child`
- `:only-child`
- `:nth-of-type`
- `:first-of-type`
- `:last-of-type`
- `:only-of-type`

### `:root`

Di norma corrisponde all'elemento `html`, il livello più alto del documento, e permette di applicare uno stile comune a tutta la pagina.

```html
<h1>Welcome to My Website</h1>
<p>This is a sample paragraph to demonstrate the :root pseudo-class.</p>
```

```css
:root {
  background: black;
  color: aliceblue;
}
```

`:root` si usa spesso anche per definire le variabili CSS, che consentono di memorizzare valori e riutilizzarli nel foglio di stile:

```css
:root {
  --main-font: 'Arial, sans-serif';
  --primary-color: blue;
  --secondary-color: green;
}
```

### `:empty`

Anche gli elementi vuoti, cioè privi di figli a parte eventuali spazi bianchi, fanno parte dell'albero del documento. `:empty` li seleziona. Nell'esempio l'HTML contiene due voci di lista vuote, stilate in modo diverso dalle altre:

```html
<ul>
  <li>Item 1</li>
  <li></li> <!-- This list is empty -->
  <li>Item 2</li>
  <li></li> <!-- Another empty list -->
  <li>Item 3</li>
</ul>
```

```css
:empty {
  background: black;
}
```

Per le voci vuote l'intervento più pratico è probabilmente non mostrarle affatto (stesso HTML):

```css
:empty {
  display: none;
}
```

### `:nth-child(n)` e `:nth-last-child(n)`

`:nth-child(n)` seleziona gli elementi in base alla posizione all'interno del genitore; `:nth-last-child(n)` fa lo stesso contando dalla fine. Il valore `n` può essere un numero preciso o una parola chiave come `odd` (dispari) o `even` (pari). Sono molto utili per stilare le celle di una tabella in base alla posizione.

Nell'esempio, un listino prezzi di frutta ha le righe colorate in modo alternato:

```html
<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Apple</td>
    <td>$1.00</td>
  </tr>
  <tr>
    <td>Banana</td>
    <td>$0.50</td>
  </tr>
  <tr>
    <td>Orange</td>
    <td>$0.80</td>
  </tr>
</table>
```

```css
th,
td {
  border: 1px solid lightgray;
  padding: 8px;
}

tr:nth-child(even) {
  background-color: orangered;
}

tr:nth-child(odd) {
  background-color: lightgreen;
}
```

### `:first-child`, `:last-child` e `:only-child`

Queste tre pseudo-classi agiscono sugli elementi all'interno di un contenitore (o dell'intero documento):

- `:first-child` seleziona il primo elemento del genitore;
- `:last-child` seleziona l'ultimo elemento del genitore;
- `:only-child` seleziona l'elemento che è l'unico figlio del genitore.

Nell'esempio, `:first-child` e `:last-child` selezionano rispettivamente `Item 1` e `Item 3`:

```html
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>
```

```css
li:first-child {
  background-color: orangered;
}

li:last-child {
  background-color: lightgreen;
}
```

Se nella pagina sono presenti altre liste non ordinate, la selezione va resa più specifica, per esempio anteponendo una classe o un selettore del contenitore.

Per `:only-child`, l'esempio seguente ha due `div` contenitore: viene selezionato solo il `div` che è l'unico figlio del proprio contenitore.

```html
<div class="container">
  <div>This is the only item in this container.</div>
</div>

<div class="container">
  <div>This is one of two items in this container.</div>
  <div>Here is the second item.</div>
</div>
```

```css
.container div:only-child {
  border: 2px solid crimson;
  padding: 10px;
  background-color: lightblue;
}
```

### `:first-of-type` e `:last-of-type`

Selezionano la prima e l'ultima occorrenza di un certo tipo di elemento all'interno del genitore. Servono ad applicare uno stile particolare alla prima o all'ultima istanza di quel tipo tra i fratelli.

Nell'esempio, in ciascuna `section` vengono selezionati il primo e l'ultimo paragrafo:

```html
<section>
  <h2>Introduction</h2>
  <p>This is the first paragraph in the first section</p>
  <p>This is the second paragraph in the first section</p>
</section>

<section>
  <h2>Details</h2>
  <p>This is the first paragraph in the second section.</p>
  <p>This is the second paragraph in the second section.</p>
</section>
```

```css
section p:first-of-type {
  background-color: lightgreen;
}

section p:last-of-type {
  background-color: lightblue;
}
```

### `:nth-of-type(n)`

Seleziona un elemento in base alla sua posizione tra i fratelli dello stesso tipo. Nell'esempio, `:nth-of-type(2)` colpisce il secondo paragrafo del contenitore:

```html
<div class="container">
  <p>First paragraph</p>
  <p>Second paragraph</p>
  <p>Third paragraph</p>
</div>
```

```css
p:nth-of-type(2) {
  color: red;
  font-weight: bold;
}
```

### `:only-of-type`

Seleziona un elemento se è l'unico del proprio tipo all'interno del genitore. È utile per dare risalto a elementi singoli o per stilarli in modo diverso quando non fanno parte di un gruppo.

Nell'esempio ci sono due `div`, uno dei quali contiene un solo paragrafo: la regola si applica soltanto al primo contenitore.

```html
<div class="container">
  <p>The only paragraph</p>
</div>

<div class="container">
  <p>The first paragraph</p>
  <p>The second paragraph</p>
</div>
```

```css
p:only-of-type {
  border: 4px solid green;
}
```

## Pseudo-classi funzionali

Le pseudo-classi funzionali selezionano gli elementi in base a condizioni o relazioni più complesse. A differenza delle pseudo-classi che indicano uno stato (come `:hover` o `:focus`), accettano degli argomenti tra parentesi: da qui il nome. Le principali sono:

- `:is()`
- `:where()`
- `:has()`
- `:not()`

### `:is()`

Serve a stilare un gruppo di elementi che condividono solo alcune caratteristiche. Si pensi ai diversi tipi di pulsante di un sito: elementi `button`, link con l'aspetto di pulsanti e `input` di tipo `submit` e `reset`. Senza `:is()` occorre un selettore lungo e ripetitivo:

```html
<button>Example Button</button>
<a href="#" class="button">Link styled like a button</a>
<input type="submit" value="Submit" />
<input type="reset" value="Reset" />
```

```css
button,
a.button,
input[type='submit'],
input[type='reset'] {
  background-color: darkblue;
  color: white;
  border: 1px solid darkblue;
  padding: 10px 20px;
  text-decoration: none;
  border-radius: 5px;
  cursor: pointer;
  display: inline-block;
  margin: 5px;
  font-size: 16px;
  text-align: center;
}

button:hover,
a.button:hover,
input[type='submit']:hover,
input[type='reset']:hover {
  background-color: blue;
  border-color: blue;
}
```

Con `:is()` il selettore diventa più compatto e leggibile (le dichiarazioni sono le stesse):

```css
:is(button, a.button, input[type='submit'], input[type='reset']) {
  background-color: darkblue;
  color: white;
  border: 1px solid darkblue;
  padding: 10px 20px;
  text-decoration: none;
  border-radius: 5px;
  cursor: pointer;
  display: inline-block;
  margin: 5px;
  font-size: 16px;
  text-align: center;
}

:is(button, a.button, input[type='submit'], input[type='reset']):hover {
  background-color: blue;
  border-color: blue;
}
```

### `:where()`

Funziona come `:is()`, ma **non aumenta la specificità** dei selettori. È quindi ideale per applicare stili senza influire sulla specificità delle altre regole. Per esempio, si può azzerare `margin` e `padding` dei titoli con la certezza che l'azzeramento non interferisca con stili più specifici definiti in seguito:

```html
<h1>Page Title</h1>
<h2>Subtitle</h2>
<h3>A point</h3>
<p>Example paragraph.</p>
<p>Example paragraph.</p>
<p>Example paragraph.</p>
```

```css
:where(h1, h2, h3) {
  margin: 0;
  padding: 0;
}
```

### `:has()`

Prima dell'introduzione di `:has()` era difficile stilare un elemento genitore in base ai suoi figli. Questa pseudo-classe applica gli stili a un genitore in base alla presenza o allo stato dei suoi elementi figli. Nell'esempio, il CSS si applica solo agli `article` che contengono un `h2`:

```html
<article>
  <h2>Subheading</h2>
  <p>Lorem ipsum dolor sit amet.</p>
</article>

<article>
  <h3>A point</h3>
  <p>Lorem ipsum dolor sit amet.</p>
  <p>Lorem ipsum dolor sit amet.</p>
</article>
```

```css
article:has(h2) {
  border: 2px solid hotpink;
}
```

### `:not()`

È indicata quando si vogliono stilare più elementi con una o più eccezioni. Nell'esempio, ogni pulsante che non sia primario riceve lo sfondo grigio:

```html
<button class="primary">Primary Button</button>
<button class="secondary">Secondary Button</button>
<button class="danger">Another Secondary Button</button>
```

```css
button {
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  border: none;
  color: white;
}

button.primary {
  background-color: deepskyblue;
}

button:not(.primary) {
  background-color: grey;
}
```

## Pseudo-elementi

Il prefisso "pseudo" significa "non reale": i **pseudo-elementi** sono elementi virtuali, che non corrispondono direttamente a nessun elemento HTML effettivo. Permettono di stilare parti specifiche del contenuto di un elemento o di inserire contenuto prima o dopo di esso, senza aggiungere markup.

### Sintassi

Un pseudo-elemento si aggiunge al selettore dell'elemento di partenza con il doppio due punti (`::`). Il selettore può essere di qualsiasi tipo, per esempio una classe o un ID.

```css
selector::pseudo-element {
  property: value;
}
```

Il doppio due punti distingue i pseudo-elementi dalle pseudo-classi, che ne usano uno solo. Un pseudo-elemento non può esistere in modo indipendente: l'elemento a cui è associato si chiama *originating element* (elemento di origine).

### `::before` e `::after`

Come suggeriscono i nomi, `::before` inserisce contenuto subito prima del contenuto dell'elemento e `::after` subito dopo.

Nel primo esempio si aggiunge una stella prima del testo `Learn More` di un pulsante, usando `::before` e il posizionamento assoluto:

```html
<button class="cta-button">Learn More</button>
```

```css
.cta-button {
  background-color: lightseagreen;
  color: white;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  position: relative;
}

.cta-button::before {
  content: "⭐";
  position: absolute;
  left: 3px;
  top: 8px;
  font-size: 0.75rem;
}
```

La proprietà `content` indica il contenuto da inserire, qui una stella. Il contenuto inserito non solo si può aggiungere, ma anche stilare.

[GRAFICO / IMMAGINE: pulsante "Learn More" su sfondo verde acqua con una stella a sinistra del testo]

Lo stesso pulsante con `::after`:

```html
<button class="cta-button">Learn More</button>
```

```css
.cta-button {
  background-color: orange;
  border: none;
  padding: 10px 30px;
  cursor: pointer;
  position: relative;
}

.cta-button::after {
  content: '➡️';
  position: absolute;
  right: 5px;
  bottom: 6px;
  font-size: 1.125rem;
  transition: transform 0.3s ease;
}
```

Nel pseudo-elemento `::after`, la proprietà `transition` anima i cambiamenti in 0,3 secondi con un effetto di *easing*, producendo una variazione graduale invece di un salto improvviso.

A un pseudo-elemento si può associare anche una pseudo-classe, per esempio per definire lo stato `:hover` del contenuto inserito:

```css
.cta-button {
  background-color: orange;
  border: none;
  padding: 10px 30px;
  cursor: pointer;
  position: relative;
}

.cta-button::after {
  content: "➡️";
  position: absolute;
  right: 5px;
  bottom: 6px;
  font-size: 1.125rem;
  transition: transform 0.3s ease;
}

.cta-button:hover::after {
  transform: translateX(2px);
}
```

Con `transform: translateX(2px)` nello stato hover, il contenuto si sposta di `2px` verso destra ogni volta che il puntatore passa sul pulsante; la `transition` definita su `::after` fa sì che lo spostamento duri `0.3s`. La proprietà `transform`, in generale, permette di ruotare, inclinare, scalare o traslare un elemento in una direzione.

### `::first-letter`

Seleziona la prima lettera del contenuto di un elemento e permette di stilarla:

```html
<p>freeCodeCamp lets you learn to code without having to pay.</p>
```

```css
p::first-letter {
  font-size: 4rem;
}
```

### `::marker`

Seleziona il simbolo (puntino o numerazione) delle voci di una lista. Consente di rafforzare l'identità del sito personalizzando i marcatori secondo la palette di colori. Nell'esempio si cambiano colore e dimensione dei marcatori di una lista non ordinata e di una ordinata:

```html
<ul>
  <li>Unordered list item 1</li>
  <li>Unordered list item 2</li>
  <li>Unordered list item 3</li>
  <li>Unordered list item 4</li>
</ul>

<ol>
  <li>Ordered list item 1</li>
  <li>Ordered list item 2</li>
  <li>Ordered list item 3</li>
  <li>Ordered list item 4</li>
</ol>
```

```css
li::marker {
  color: crimson;
  font-size: 1.5em;
  font-weight: bold;
}
```

### Altri pseudo-elementi

Esistono molti altri pseudo-elementi, tra cui `::placeholder`, `::spelling-error` e `::selection`.
