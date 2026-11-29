# Eventi

## Cosa sono gli eventi

Il browser registra tutti i tipi di eventi, e lo script risponde a questi eventi aggiornando il contenuto della pagina e rendendola più interattiva:

- le **interazioni** dell'utente creano gli eventi (per esempio il click o il tap su un link);
- gli eventi **lanciano codice**;
- il codice **risponde all'utente** intervenendo sul DOM.

Quando l'utente fa clic su un pulsante o cambia qualcosa in un form, si parla di **evento**. Nei programmi serve un modo per ascoltare questi eventi e rispondervi.

### Tipi di evento più comuni

| Categoria | Eventi |
|---|---|
| Eventi UI | `load`, `unload`, `error`, `resize` |
| Eventi da tastiera | `keydown`, `keyup`, `keypress` |
| Eventi del mouse | `click`, `dblclick`, `mouseover`, `mouseout`, … |
| Eventi di focus | `focus` / `focusin`, `blur` / `focusout` |
| Eventi dei moduli | `input`, `change`, `submit`, `reset`, `copy`, `cut`, `paste`, `select` |

> **Nota editoriale.** Nel PDF alcuni nomi compaiono con refusi (`dbclick`, `scrollup`): qui è riportato `dblclick`; `scrollup` non è un evento standard e non è ripreso.

### I tre passi per gestire un evento

1. selezionare il **nodo dell'elemento** a cui lo script deve rispondere;
2. indicare **quale evento** lancerà la risposta (*binding*, cioè il collegamento);
3. indicare il **codice da eseguire**.

## L'oggetto `Event`

L'oggetto `Event` è un "carico" (*payload*) che viene generato quando l'utente interagisce in qualche modo con la pagina: un clic su un pulsante, il focus su un campo, o anche lo scuotimento del dispositivo mobile. Come ogni oggetto JavaScript ha una serie di proprietà utili, e quelle disponibili dipendono dall'evento che lo ha generato.

- **`type`**: tutti gli oggetti `Event` hanno questa proprietà. Indica il tipo di evento che ha generato il carico, per esempio `"keydown"` o `"click"`. I valori corrispondono a quelli che si passano a `addEventListener()`, dove si può catturare e usare l'oggetto `Event`.
- **`target`**: tutti gli oggetti `Event` hanno anche questa proprietà, un riferimento all'oggetto che ha generato l'evento. Di solito è un oggetto `HTMLElement`, oppure `Document` o `Window`, ma può essere anche qualcosa di più specifico come un `AudioContext`.

Gli eventi hanno anche **metodi**, cioè funzioni esposte come proprietà dell'oggetto:

- **`preventDefault()`**: impedisce il comportamento predefinito dell'evento. Per esempio, per gestire da soli l'invio di un form si può chiamare `preventDefault()` per evitare che il browser provi a inviare i dati come richiesta POST.
- **`stopPropagation()`**: impedisce all'evento di "risalire" (propagarsi) agli elementi genitori (vedi la sezione su bubbling e delegation).

Esistono poi molte proprietà specifiche di particolari implementazioni dell'oggetto `Event`: per esempio un `FetchEvent` ha una proprietà `request` che contiene la richiesta che ha generato l'evento. Quando non si sa quali proprietà siano disponibili, si può stampare in console l'oggetto `Event` in questione o consultare la documentazione.

## Tre modi per collegare un evento

| Modo | Note |
|---|---|
| **Gestore di eventi HTML** (*inline*) | es. `onclick="hide()"` nell'HTML; sconsigliato |
| **Gestore di eventi del DOM** (tradizionale) | alto supporto dei browser; si può collegare **una sola** funzione per evento |
| **Listener di eventi** (`addEventListener()`) | metodo moderno, da preferire |

## `addEventListener()`

Il metodo `addEventListener()` serve ad ascoltare un evento. Accetta due argomenti: l'evento da ascoltare e una funzione che verrà chiamata quando l'evento si verifica.

```js
element.addEventListener("event", listener);
```

- `element` è l'elemento HTML da monitorare;
- `event` è il tipo di evento da ascoltare, per esempio `"click"`;
- `listener` è l'oggetto che riceverà la notifica quando l'evento si verifica. Nella maggior parte dei casi è una funzione definita da noi per gestire l'evento.

Il PDF presenta la sintassi con un terzo argomento booleano:

```js
elemento.addEventListener('evento', nomeFunzione, Boolean);
```

Il terzo argomento riguarda il **flusso dell'evento** (legato alla risalita e al richiamo dell'evento, vedi più avanti) e di solito è impostato a `false`.

Esempio con una funzione freccia anonima:

```js
element.addEventListener("click", () => {
  // code to run when the click event occurs
});
```

### Passare un riferimento a funzione

Si può anche passare il riferimento a una funzione definita a parte, il che può rendere il codice più leggibile e manutenibile:

```js
function handleClick() {
  // code to run when the click event occurs
}

element.addEventListener("click", handleClick);
```

### L'interfaccia `EventListener`

L'argomento `listener` può anche essere `null`, oppure un oggetto che usa l'interfaccia `EventListener`, la quale definisce un unico metodo, `handleEvent()`, chiamato automaticamente ogni volta che si verifica l'evento ascoltato. Questa interfaccia permette allo stesso oggetto di gestire più eventi, se serve. Nella maggior parte dei casi non è necessaria: basta passare una funzione.

### L'evento `click`

Esempio: un pulsante con `id` uguale a `btn`; si vuole mostrare un alert quando viene premuto. Prima si accede all'elemento nel codice JavaScript, poi si aggiunge il listener:

```html
<button id="btn">Show alert</button>
<script src="index.js"></script>
```

```js
const btn = document.getElementById("btn");

btn.addEventListener("click", () => alert("You clicked the button"));
```

A ogni clic sul pulsante l'utente vede a schermo il messaggio `You clicked the button`.

### L'evento `input`

L'evento `"input"` viene generato quando cambia il valore di un elemento `input`. Qui si vuole stampare in console il valore del campo a ogni carattere digitato:

```html
<input type="text" id="input" placeholder="Type something" />
<script src="index.js"></script>
```

```js
const input = document.getElementById("input");

input.addEventListener("input", () => {
  console.log(input.value);
});
```

### Altri eventi

Con `addEventListener()` si possono ascoltare molti altri eventi; tra i più comuni: `mouseover`, `mouseout`, `keydown`, `keyup` e `submit`.

## `removeEventListener()`

Il metodo `removeEventListener()` rimuove un listener aggiunto in precedenza a un elemento con `addEventListener()`. È utile quando si vuole smettere di ascoltare un certo evento su un elemento. Sintassi:

```js
element.removeEventListener("event", listener);
```

Come `addEventListener()`, accetta come argomenti l'evento da rimuovere e la funzione listener aggiunta in precedenza (che deve essere **lo stesso riferimento a funzione**).

Il **terzo argomento**, opzionale, può essere un valore booleano `useCapture` oppure un oggetto di opzioni con una proprietà `capture`. Il valore di `capture` deve coincidere con quello usato quando il listener è stato aggiunto, così come il tipo di evento e la funzione. Se omesso, il valore predefinito è `false`. Le opzioni `passive` e `once` usate in fase di aggiunta non influiscono sulla corrispondenza per la rimozione. Nella maggior parte dei casi bastano comunque i primi due argomenti.

### Esempio completo

Si vuole alternare il colore di sfondo tra grigio e blu con un listener. HTML e CSS:

```html
<link rel="stylesheet" href="styles.css" />
<h1>Event Listener examples</h1>
<button id="btn">Change background color</button>
<script src="index.js"></script>
```

```css
button {
  background: linear-gradient(135deg, #4da3ff, #007bff);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
  box-shadow: 0 4px 10px rgba(0, 123, 255, 0.2);
}

button:hover {
  background: linear-gradient(135deg, #66b3ff, #3399ff);
  box-shadow: 0 6px 14px rgba(0, 123, 255, 0.3);
  transform: translateY(-2px);
}
```

Si accede al pulsante e all'elemento `body`:

```js
const bodyEl = document.querySelector("body");
const btn = document.getElementById("btn");
```

Poi si crea la funzione che alterna i due colori, usando una variabile booleana `isBgColorGrey` per tenere traccia del colore corrente (se lo sfondo è grigio lo si porta a blu, e viceversa), e la si collega al pulsante:

```js
let isBgColorGrey = true;

function toggleBgColor() {
  bodyEl.style.backgroundColor = isBgColorGrey ? "blue" : "grey";
  isBgColorGrey = !isBgColorGrey;
}

btn.addEventListener("click", toggleBgColor);
```

A ogni clic sul pulsante lo sfondo del `body` passa da grigio a blu e viceversa.

Si aggiunge ora all'HTML un paragrafo che servirà a rimuovere il listener quando ci si passa sopra con il mouse:

```html
<p id="para">MouseOver this text to remove the event listener</p>
```

Si aggiunge un listener `mouseover` al paragrafo, con una funzione che rimuove il listener dal pulsante:

```js
const para = document.getElementById("para");

para.addEventListener("mouseover", () => {
  btn.removeEventListener("click", toggleBgColor);
});
```

Quando il mouse passa sopra il paragrafo, il listener dell'evento `click` del pulsante viene rimosso e il colore di sfondo non cambia più al clic.

Codice JavaScript completo:

```js
const bodyEl = document.querySelector("body");
const para = document.getElementById("para");
const btn = document.getElementById("btn");

let isBgColorGrey = true;

function toggleBgColor() {
  bodyEl.style.backgroundColor = isBgColorGrey ? "blue" : "grey";
  isBgColorGrey = !isBgColorGrey;
}

btn.addEventListener("click", toggleBgColor);

para.addEventListener("mouseover", () => {
  btn.removeEventListener("click", toggleBgColor);
});
```

Esempi reali d'uso di `removeEventListener()`: rimuovere i listener quando si chiude una finestra modale in un'applicazione web, oppure quando un utente effettua il logout.

## Gestori di eventi inline e perché usare `addEventListener()`

Esiste un altro modo, **sconsigliato**, di gestire gli eventi: i **gestori di eventi inline** (*inline event handlers*), cioè attributi speciali di un elemento HTML che eseguono codice JavaScript quando si verifica un evento. Esempio con un pulsante:

```html
<button onclick="alert('Hello World!')">Show alert</button>
```

Quando l'utente clicca il pulsante viene chiamata la funzione `alert` e compare una finestra con il messaggio `Hello World!`.

Un altro modo è chiamare una funzione definita in un tag `script` del documento HTML. Qui la funzione `changeBgColor` viene chiamata da un gestore `click` inline:

```html
<script>
  function changeBgColor() {
    document.body.style.backgroundColor = "lightblue";
  }
</script>

<button onclick="changeBgColor()">Change background color</button>
```

Al clic viene chiamata `changeBgColor` e lo sfondo della pagina diventa azzurro. Anche se è possibile, questo approccio **non è una buona pratica**, per due motivi:

- con un gestore inline si può collegare **un solo** listener per elemento; per collegarne più di uno bisogna usare `addEventListener()`;
- i gestori inline **mescolano HTML e JavaScript**, rendendo il codice più difficile da leggere e mantenere. È meglio tenere separati HTML e JavaScript collegando i listener con `addEventListener()`.

I gestori inline non sono raccomandati nel JavaScript moderno: la buona pratica è attenersi ad `addEventListener()`.

### Il gestore tradizionale (`onevento`)

Il **gestore di eventi del DOM** (o gestore tradizionale) ha un supporto molto alto nei browser, ma permette di collegare una sola funzione per evento. Sintassi:

```js
elemento.onevento = nomeFunzione;
```

Le **parentesi vengono omesse** perché non si vuole che la funzione venga eseguita subito, ma solo quando si verifica l'evento. Esempio:

```js
div.onclick = rimuovi;
```

## L'evento `DOMContentLoaded`

L'evento `DOMContentLoaded` viene generato quando tutto il documento HTML è stato caricato e analizzato (*parsed*). Se ci sono fogli di stile esterni o immagini, `DOMContentLoaded` **non** aspetta che vengano caricati: attende solo l'HTML. È diverso dall'evento `load`, che invece aspetta che sia stato caricato tutto, compresi fogli di stile esterni, immagini e così via.

Sintassi:

```js
document.addEventListener("DOMContentLoaded", function () {
  console.log("DOM is loaded.");
});
```

Quando il DOM è caricato, la funzione viene eseguita e in console compare il messaggio `DOM is loaded.`.

### Esempio: cambiare un'immagine

Nell'HTML c'è un'immagine:

```html
<h1>Image Change on DOM Loaded</h1>
<img
  id="example-img"
  src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg"
  alt="Cat relaxing"
/>

<script src="index.js"></script>
```

Si crea una funzione che cambia gli attributi `src` e `alt` dell'immagine:

```js
function changeImg() {
  const img = document.getElementById("example-img");
  img.src =
    "https://cdn.freecodecamp.org/curriculum/responsive-web-design-principles/FCCStickers-CamperBot200x200.jpg";
  img.alt = "CamperBot sticker";
  console.log("image was just changed");
}
```

Poi si controlla se il DOM è ancora in caricamento (`document.readyState`) e, in quel caso, si aggiunge un listener per `DOMContentLoaded`; se l'evento è già stato generato, si chiama direttamente `changeImg`:

```js
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", changeImg);
} else {
  console.log("DOMContentLoaded has already fired");
  changeImg();
}
```

Eseguendo il codice e ricaricando la pagina, si vede l'immagine cambiare dopo il caricamento del DOM: succede molto in fretta, ma si nota un leggero sfarfallio (*flicker*) durante il cambio.

`DOMContentLoaded` è utile quando si vuole eseguire del codice JavaScript appena il DOM è caricato, ma prima che tutte le risorse esterne (immagini, fogli di stile) siano state caricate.

## L'evento `change`

L'evento `change` viene generato quando l'utente modifica il valore di certi elementi di input. Più precisamente:

- quando una **checkbox** viene selezionata o deselezionata;
- quando un **radio button** viene selezionato;
- quando l'utente fa una selezione in qualcosa come un selettore di date o un menu a tendina;
- quando un campo **perde il focus** (l'utente passa al campo successivo con Tab oppure clicca fuori dal form) dopo che il valore è stato modificato;
- quando l'utente conferma in altro modo il valore, per esempio premendo Invio dopo aver digitato del testo.

> **Attenzione.** L'evento `change` **non** viene generato mentre l'utente digita in un campo: si attiva solo dopo che il focus è passato a un altro elemento.

Esempio con un menu a tendina:

```html
<select id="select-menu">
  <option value="option1">Option 1</option>
  <option value="option2">Option 2</option>
  <option value="option3">Option 3</option>
</select>
<script src="index.js"></script>
```

```js
const selectMenu = document.getElementById("select-menu");
selectMenu.addEventListener("change", (event) => {
  console.log(`You selected: ${event.target.value}`);
});
```

A ogni selezione di un'opzione diversa viene generato l'evento `change` e il valore selezionato viene stampato in console.

L'evento `change` genera comunque un oggetto `Event`, ma, a differenza della maggior parte degli altri eventi, non ne genera un'implementazione personalizzata: le uniche proprietà e metodi disponibili sono quelli dell'oggetto `Event` di base. L'evento `input`, invece, genera un oggetto dedicato `InputEvent` e **viene** generato mentre l'utente digita contenuto in un campo. Queste differenze vanno ricordate, perché si può restare "intrappolati" dai diversi tempi di attivazione dei due eventi.

## Bubbling e delegation

### Il bubbling (propagazione)

Il **bubbling** (o *propagazione*) indica come un evento "risale" (*bubbles up*) verso gli oggetti genitori quando viene generato. Si consideri:

```html
<p>
  <span>Click me~!</span>
</p>
```

L'elemento `p` è il genitore di `span`. Cliccando su `span`, l'elemento `span` diventa il **target** dell'evento `click`. Quell'evento però risale anche al genitore: `p` può riceverlo e gestirlo come serve. Per vederlo si può collegare un listener a `p`:

```js
const paragraph = document.querySelector("p");
paragraph.addEventListener("click", (event) => {
  console.log(event.target);
});
```

Cliccando sullo `span`, in console compare `<span>Click me~!</span>`. L'evento si propaga al genitore `p`, che lo gestisce nel proprio listener e mostra il target dell'evento. Il target resta lo `span`, perché è lo `span` ad aver ricevuto il clic iniziale.

#### Vedere l'evento risalire

Per essere sicuri di come funziona, si espande il codice con un listener anche sullo `span`:

```js
const paragraph = document.querySelector("p");
const span = document.querySelector("span");
paragraph.addEventListener("click", (event) => {
  console.log("P listener: ");
  console.log(event.target);
});
span.addEventListener("click", (event) => {
  console.log("Span listener: ");
  console.log(event.target);
});
```

Dopo il clic sullo `span`, in console si vede l'ordine della risalita: prima il listener dello `span`, poi quello di `p`:

```text
"Span listener: "
<span>Click me~!</span>
"P listener: "
<span>Click me~!</span>
```

[GRAFICO / IMMAGINE: schema del bubbling, con l'evento che parte dallo `span` e risale al `p`, poi agli antenati]

#### Fermare la propagazione

Con `stopPropagation()` si può impedire la propagazione. La si chiama nel listener dello `span`:

```js
const paragraph = document.querySelector("p");
const span = document.querySelector("span");
paragraph.addEventListener("click", (event) => {
  console.log("P listener: ");
  console.log(event.target);
});
span.addEventListener("click", (event) => {
  console.log("Span listener: ");
  console.log(event.target);
  event.stopPropagation();
});
```

Cliccando di nuovo sullo `span`, il listener di `p` non viene attivato:

```text
"Span listener: "
<span>Click me~!</span>
```

L'evento non raggiunge mai l'elemento `p`, perché durante l'elaborazione per l'elemento figlio `span` gli è stato detto di fermare la propagazione.

### La delegation (delega degli eventi)

La **event delegation** può essere pensata come il processo opposto: prendere un evento catturato e **delegarne la gestione a un altro elemento**.

Riprendendo il codice, si modifica in modo che il clic su uno `span` lo colori di rosso:

```js
const paragraph = document.querySelector("p");
const span = document.querySelector("span");
paragraph.addEventListener("click", (event) => {});
span.addEventListener("click", (event) => {
  event.target.style.color = "red";
});
```

#### Delegare a un elemento genitore

Se invece di uno `span` ce ne fossero venti, o se se ne creassero altri al volo con JavaScript? Invece di collegare un listener a ogni singolo `span`, si può usare **un solo listener sul `p`** per tutti: la gestione dei clic sugli `span` viene delegata al genitore `p`.

```js
const paragraph = document.querySelector("p");
paragraph.addEventListener("click", (event) => {
  event.target.style.color = "red";
});
```

Non c'è più alcun listener sullo `span`: la gestione dell'evento è stata delegata a `p`. Con più `span`:

```html
<p>
  <span>Click me~!</span>
  <span>Click me~!</span>
  <span>Click me~!</span>
  <span>Click me~!</span>
</p>
```

a ogni clic **direttamente su uno `span`**, il testo di quell'elemento diventa rosso.

#### Cliccare sull'elemento genitore

Poiché il listener è collegato al genitore `p`, anche cliccare in un punto qualsiasi di `p`, compreso lo spazio vuoto attorno o tra gli `span`, genera l'evento. In quel caso `event.target` è l'elemento `p` stesso, quindi il colore rosso viene applicato a `p`. E poiché `color` è una proprietà CSS **ereditata**, tutti e quattro gli `span` diventano rossi insieme.

Con un solo listener, quindi, si è permesso a un evento `click` di risalire dagli `span` al genitore `p` e si è delegata a `p` la logica del clic.

La propagazione e la delega degli eventi possono essere argomenti complessi, specie con elementi molto annidati come le tabelle: è bene approfondirli e sperimentare con il codice di questi esempi.
