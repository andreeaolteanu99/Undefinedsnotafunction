# Stili, timer e animazioni nel DOM

## Manipolare gli stili con `Element.style` e `Element.classList`

A volte serve modificare gli stili di un elemento HTML dal file JavaScript: per esempio per nascondere o mostrare un menu quando l'utente clicca un pulsante. Per farlo si usano le proprietà `Element.style` ed `Element.classList`.

### `Element.style`

`Element.style` è una proprietà di sola lettura (*read-only*) che rappresenta lo **stile inline** di un elemento. Si può usare per leggere o impostare lo stile dell'elemento. Dato un paragrafo con `id` `para`:

```html
<p id="para">This is a paragraph</p>
<script src="index.js"></script>
```

si può cambiare il suo colore in rosso:

```js
const paraEl = document.getElementById("para");
paraEl.style.color = "red";
```

La proprietà `style` permette di impostare molte proprietà CSS: `color`, `background-color`, `font-size`, `font-weight` e così via. Si noti che nel codice JavaScript le proprietà CSS composte da più parole si scrivono in camelCase.

### `Element.classList`

`classList` è anch'essa una proprietà di sola lettura e permette di **aggiungere**, **rimuovere** o **alternare** (*toggle*) classi su un elemento.

**Aggiungere una classe.** Si aggiunge la classe `highlight` a un paragrafo con `id` `para`; nel CSS la classe `highlight` imposta lo sfondo giallo. Nel JavaScript si usa `classList.add()`:

```html
<link rel="stylesheet" href="styles.css" />
<p id="para">This is a paragraph</p>
<script src="index.js"></script>
```

```css
.highlight {
  background-color: yellow;
}
```

```js
const paraEl = document.getElementById("para");
paraEl.classList.add("highlight");
```

Si possono aggiungere **più classi** insieme passandole come argomenti ad `add()`:

```js
classList.add("class1", "class2", "class3");
```

**Rimuovere una classe.** Con `classList.remove()`:

```js
classList.remove("highlight");
```

**Alternare una classe.** Con `classList.toggle()` la classe viene aggiunta se manca e rimossa se è presente. Esempio: un pulsante con `id` `toggle-btn` e un elemento `nav` con `id` `menu`. Nel CSS ci sono gli stili del menu e una classe `show` che porta la proprietà `display` del `.menu` a `block`. Nel JavaScript si accede ai due elementi con `getElementById()` e si aggiunge al pulsante un listener che alterna la classe `show` sul menu a ogni clic:

```html
<link rel="stylesheet" href="styles.css" />
<button id="toggle-btn">Toggle Menu</button>

<nav id="menu" class="menu">
  <ul>
    <li>Home</li>
    <li>About</li>
    <li>Products</li>
  </ul>
</nav>
<script src="index.js"></script>
```

```css
.menu {
  display: none;
  background-color: lightgray;
  width: 50%;
  padding: 10px;
}

.menu.show {
  display: block;
}
```

```js
const menu = document.getElementById("menu");
const toggleBtn = document.getElementById("toggle-btn");

toggleBtn.addEventListener("click", () => menu.classList.toggle("show"));
```

Al primo clic la classe `show` viene aggiunta a `.menu` e il menu compare; al clic successivo `show` viene rimossa e il menu si nasconde di nuovo.

Con `style`, `add()`, `remove()` e `toggle()` si possono manipolare facilmente gli stili di un elemento da JavaScript, creando pagine dinamiche e interattive.

## `setTimeout()` e `setInterval()`

Spesso si vuole che qualcosa accada **dopo un ritardo**, oppure che si ripeta a intervalli regolari: per questo servono `setTimeout()` e `setInterval()`. Entrambi accettano due parametri: una **funzione** e un **ritardo** (*delay*) in millisecondi.

### `setTimeout()`

`setTimeout()` ritarda un'azione per un tempo specificato. Sintassi:

```js
setTimeout(functionToRun, delay);
```

`functionToRun` è il codice da eseguire dopo il ritardo e `delay` è il tempo, in millisecondi, da attendere prima di eseguire la funzione:

```js
setTimeout(function () {
 console.log("This runs after 3 seconds");
}, 3000);
```

Come callback si può usare anche una funzione freccia:

```js
setTimeout(() => {
 console.log("This runs after 3 seconds");
}, 3000);
```

### `setInterval()`

`setInterval()` ripete una funzione a intervalli fissi: è come una sveglia che suona ogni pochi secondi. È perfetto per qualcosa che deve accadere più volte, come aggiornare dei dati o creare un'animazione che si muove in continuazione. Come `setTimeout()`, prende una funzione e un ritardo:

```js
setInterval(functionToRun, delay);
```

`functionToRun` è il codice da eseguire ripetutamente e `delay` è il tempo, in millisecondi, tra un'esecuzione e l'altra:

```js
setInterval(() => {
 console.log("This runs every 2 seconds");
}, 2000);

// Result:
// This runs every 2 seconds
// This runs every 2 seconds
// This runs every 2 seconds
// ...
```

### Fermare un timer: `clearInterval()` e `clearTimeout()`

Poiché `setInterval()` continua a eseguire la funzione a ogni intervallo, di solito serve poterlo fermare con `clearInterval()`. Questo metodo prende l'**ID** del `setInterval()` da fermare, che si può conservare in una variabile. Un modo per fermarlo è farlo dentro un `setTimeout()`, che interrompe l'intervallo dopo un certo tempo:

```js
const intervalID = setInterval(() => {
 console.log("This will stop after 5 seconds");
}, 1000);

setTimeout(() => {
 clearInterval(intervalID);
}, 5000);
```

Anche un timeout si può fermare, con `clearTimeout()`:

```js
let timeoutID = setTimeout(() => {
 console.log("This will not run");
}, 5000);

clearTimeout(timeoutID);
```

Con questo codice il `setTimeout()` non verrà mai eseguito. Un modo più elegante è passare dal DOM: aggiungere a un pulsante un listener per il clic che annulla il timeout:

```html
<h1>Cancel Timeout Example</h1>
<button id="cancelButton">Cancel Timeout</button>
<script src="index.js"></script>
```

```js
let timeoutID = setTimeout(() => {
  console.log("This will run if not canceled");
}, 5000);

document
.querySelector("#cancelButton")
.addEventListener("click", () => {
  clearTimeout(timeoutID);
  console.log("Timeout canceled!");
});
```

Se si clicca il pulsante entro 5 secondi il timeout viene annullato; altrimenti il messaggio compare in console.

## `requestAnimationFrame()` e il ciclo di animazione

Creare animazioni fluide in una pagina può essere complicato, soprattutto se non si sa gestire correttamente i tempi. L'API `requestAnimationFrame()` semplifica il lavoro: è un metodo che permette di **programmare il passo successivo dell'animazione prima del prossimo ridisegno dello schermo** (*repaint*), ottenendo un'esperienza fluida e piacevole.

Il "prossimo ridisegno" è il momento in cui il browser aggiorna la visualizzazione della pagina. Succede più volte al secondo, di solito circa 60 (cioè 60 fotogrammi al secondo) sulla maggior parte degli schermi.

Per usare `requestAnimationFrame()` basta chiamarlo passandogli una funzione di callback:

```js
requestAnimationFrame(callback);
```

La chiamata deve avvenire all'interno di una funzione che gestisce l'animazione, per esempio `animate()`, insieme a una funzione che aggiorna l'animazione, tradizionalmente chiamata `update()`:

```js
function animate() {
 // Update the animation...
 // for example, move an element, change a style, and more.
 update();
 // Request the next frame
 requestAnimationFrame(animate);
}
```

La funzione `update()` è dove "succede la magia": al suo interno si cambia ciò che si vuole animare, per esempio lo stile o la posizione di un elemento:

```js
function update() {
 element.style.transform = `translateX(${position}px)`;
 position += 2;
}
```

Ciò che dà il via all'animazione è la chiamata a `requestAnimationFrame()` con `animate` come argomento, questa volta **fuori** dalla funzione `animate`:

```js
requestAnimationFrame(animate);
```

Il ciclo continua finché non viene fermato.

### Esempio: un rettangolo che scorre

L'HTML contiene un `div` con il testo *freeCodeCamp is Awesome*. Il CSS rende il `div` un rettangolo e nasconde ciò che esce dal viewport a sinistra o a destra. Il JavaScript sposta il rettangolo di 2px verso destra a ogni chiamata di `requestAnimationFrame(animate)`:

```html
<link rel="stylesheet" href="styles.css" />
<div id="rect" class="rect">freeCodeCamp is Awesome</div>
<script src="index.js"></script>
```

```css
body {
  overflow-x: hidden;
}

.rect {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 400px;
  height: 250px;
  border-radius: 5px;
  background-color: #1b1b32;
  color: #f5f6f7;
  font-size: 2rem;
  position: absolute;
}
```

```js
const rect = document.getElementById("rect");

let position = 0;

function update() {
  // Move the rectangle 2px to the right
  rect.style.left = position + "px";
  position += 2;

  if (position > window.innerWidth) {
    // Move the rectangle just outside the left side of the screen
    position = -rect.offsetWidth;
  }
}

function animate() {
  update();

  //request the next frame
  requestAnimationFrame(animate);
}

// Start the animation
requestAnimationFrame(animate);
```

Il risultato nel browser è un "cartello" che scorre da sinistra a destra sullo schermo.

[GRAFICO / IMMAGINE: rettangolo scuro con il testo «freeCodeCamp is Awesome» che si sposta orizzontalmente]

## La Web Animations API (WAAPI)

La **Web Animations API** (WAAPI) permette di creare e controllare animazioni direttamente in JavaScript, in modo più dinamico e quindi più facile da manipolare. Al centro di WAAPI c'è il costruttore `Animation`, che mette a disposizione metodi e proprietà di istanza per animare dinamicamente gli elementi.

Un metodo fondamentale è **`animate()`**: crea un'animazione specificando i **keyframe** (fotogrammi chiave) e **opzioni** come durata (`duration`), direzione (`direction`), andamento (`easing`) e numero di ripetizioni (`iterations`). Sintassi di base:

```js
element.animate(keyframes, options);
```

### Esempio base

```html
<link rel="stylesheet" href="styles.css" />
<div class="square" id="square"></div>
<script src="index.js"></script>
```

```css
body {
  background: #f1f1f1;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
}

.square {
  background: #1b1b32;
  width: 10rem;
  aspect-ratio: 1/1;
}
```

```js
const square = document.querySelector("#square");

const animation = square.animate(
  [{ transform: "translateX(0px)" }, { transform: "translateX(100px)" }],
  {
    duration: 2000, // makes the animation last 2 seconds
    iterations: Infinity, // loops indefinitely
    direction: "alternate", // moves back and forth
    easing: "ease-in-out" // smooth easing
  }
);
```

Il risultato nel browser è un quadrato che si muove avanti e indietro in orizzontale.

> **Nota editoriale.** Il sorgente descrive il quadrato come «blu»: il CSS dell'esempio usa `#1b1b32`, un blu molto scuro, quasi nero.

### Metodi e proprietà di `Animation`

I **metodi di istanza** del costruttore `Animation` comprendono:

| Metodo | Cosa fa (in sintesi) |
|---|---|
| `play()` | avvia (o riprende) l'animazione |
| `pause()` | mette in pausa l'animazione |
| `reverse()` | inverte la direzione di riproduzione (dalla posizione corrente torna verso l'inizio) |
| `finish()` | salta subito alla fine dell'animazione e la conclude |
| `cancel()` | interrompe l'animazione e ne rimuove tutti gli effetti, riportando l'elemento allo stato iniziale |

Le **proprietà di istanza** comprendono: `playbackRate`, `currentTime`, `startTime`, `effect`, `timeline`, `playState`, `finished`, `onfinish`, `oncancel`.

Significato delle proprietà (*Integrazione editoriale.*; i sorgenti si limitano a elencarle e usano nell'esempio solo `play()`, `pause()` e `onfinish`):

| Proprietà | Significato |
|---|---|
| `playbackRate` | velocità di riproduzione (`1` normale, `2` doppia, valori negativi all'indietro) |
| `currentTime` | posizione corrente dell'animazione, in millisecondi |
| `startTime` | istante in cui l'animazione è iniziata (o è programmata per iniziare) |
| `effect` | l'effetto associato (fotogrammi chiave e opzioni di temporizzazione) |
| `timeline` | la linea temporale a cui l'animazione è legata (di solito quella del documento) |
| `playState` | stato corrente: `"idle"`, `"running"`, `"paused"` o `"finished"` |
| `finished` | una Promise che si risolve quando l'animazione termina |
| `onfinish` / `oncancel` | gestori chiamati quando l'animazione termina / viene annullata |

### Esempio con `play()`, `pause()` e `onfinish`

Si modifica l'esempio per controllare l'animazione con due pulsanti, aggiungendo anche una funzione da eseguire a fine animazione:

```html
<link rel="stylesheet" href="styles.css" />
<div class="square" id="square"></div>

<button id="playBtn">Play</button>
<button id="pauseBtn">Pause</button>
<script src="index.js"></script>
```

```css
body {
  background: #f1f1f1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
}
.square {
  background: #1b1b32;
  width: 10rem;
  aspect-ratio: 1/1;
  margin-bottom: 20px;
}
button {
  margin: 10px;
  padding: 10px 20px;
  font-size: 16px;
}
```

```js
const square = document.querySelector("#square");
const playBtn = document.querySelector("#playBtn");
const pauseBtn = document.querySelector("#pauseBtn");

const animation = square.animate(
  [{ transform: "translateX(0px)" }, { transform: "translateX(200px)" }],
  {
    duration: 5000, // Animation lasts 5 seconds
    // iterations: Infinity, // Loops indefinitely
    direction: "alternate", // Moves back and forth
    easing: "ease-in-out" // Smooth easing function
  }
);

// Set the onfinish property to log a message when the animation ends
animation.onfinish = () => {
  console.log("Animation finished!");
};

// Play the animation when the "Play" button is clicked
playBtn.addEventListener("click", () => {
  animation.play();
  console.log("You start the animation");
});

// Pause the animation when the "Pause" button is clicked
pauseBtn.addEventListener("click", () => {
  animation.pause();
  console.log("You pause the animation");
});
```

Nel browser il riquadro si sposta da sinistra a destra quando si preme *Play*.

### WAAPI e animazioni CSS

WAAPI estende le possibilità delle animazioni CSS dando un controllo più dinamico direttamente da JavaScript. Con le **animazioni CSS** si definiscono le animazioni in modo dichiarativo con proprietà come `animation-name`, `animation-duration` e `animation-timing-function`. Si può fare la stessa cosa con il metodo `animate()` di WAAPI.

La differenza è che le animazioni create con `animate()` si controllano in modo più diretto e dinamico, mentre con le animazioni CSS bisogna fare molto di più definendo stili personalizzati e attivandoli dal file JavaScript.

| Quando usare | Strumento |
|---|---|
| Animazioni semplici e dichiarative che partono da sole: effetti hover, transizioni, animazioni che non richiedono molta interazione una volta avviate | **Animazioni CSS** |
| Animazioni che devono rispondere alle interazioni dell'utente (clic, scroll) o che l'utente deve poter mettere in pausa, invertire o accelerare/rallentare dinamicamente | **WAAPI** |

Si possono anche **combinare** WAAPI e animazioni CSS, quando si vuole la semplicità del CSS per l'impostazione di base ma serve controllare le animazioni in fase di esecuzione.

## L'API Canvas

L'**API Canvas** permette di manipolare grafica direttamente nel file JavaScript. Tutto parte da un elemento `canvas` in HTML, che funge da **superficie di disegno** manipolabile con i metodi e le proprietà d'istanza dell'API. Con Canvas si creano forme, testo, animazioni e persino giochi complessi. L'API offre interfacce come `HTMLCanvasElement`, `CanvasRenderingContext2D`, `CanvasGradient`, `CanvasPattern` e `TextMetrics`, che forniscono i metodi e le proprietà per creare grafica in JavaScript.

### Creare il canvas

Per prima cosa si crea un elemento `canvas` nell'HTML:

```html
<canvas id="my-canvas"></canvas>
```

L'elemento `canvas` è rappresentato dall'interfaccia `HTMLCanvasElement`, che fornisce metodi e proprietà per manipolarlo; si possono usare anche metodi e proprietà delle altre interfacce dell'API Canvas.

Si possono dare larghezza e altezza nell'HTML:

```html
<canvas id="my-canvas" width="400" height="400"></canvas>
```

oppure con le proprietà `width` e `height` di `HTMLCanvasElement`:

```js
const canvas = document.getElementById("my-canvas");
canvas.width = 400;
canvas.height = 400;
```

A questo punto non si vede ancora nulla sullo schermo.

### Il contesto di disegno

Dopo aver creato il canvas bisogna accedere al suo **contesto di disegno** con il metodo `getContext()` di `HTMLCanvasElement`. Il contesto più comune è `2d`, che permette di disegnare in due dimensioni:

```js
const canvas = document.getElementById("my-canvas");
const ctx = canvas.getContext('2d');
```

Stampando in console la variabile `ctx` si vedono metodi e proprietà di `CanvasRenderingContext2D` (per creare forme, colori, linee e altro), con i rispettivi valori predefiniti:

```js
console.log(ctx);
```

### Disegnare un rettangolo

Ottenuto il contesto 2D si può iniziare a disegnare. L'API offre diversi metodi e proprietà per forme, linee e testo. Una proprietà è `fillStyle`, che si combina con il metodo `fillRect()` per disegnare un rettangolo o un quadrato:

```html
<html>
  <head>
  </head>
  <body>
    <canvas id="my-canvas" width="400" height="400"></canvas>
    <script src="index.js"></script>
  </body>
</html>
```

```js
const canvas = document.getElementById("my-canvas");

const ctx = canvas.getContext("2d");

// Set the background color
ctx.fillStyle = "crimson";

// Draw a rectangle
ctx.fillRect(1, 1, 150, 100);
```

`fillRect()` accetta **quattro valori numerici**, che rappresentano nell'ordine la coordinata sull'asse x, quella sull'asse y, la larghezza e l'altezza.

### Disegnare testo

Si può disegnare anche del testo. Si parte da un canvas dedicato:

```html
<canvas id="my-text-canvas" width="300" height="70"></canvas>
```

Per disegnare il testo si passa la stringa come primo argomento a `fillText()`, seguita dai valori per gli assi x e y:

```html
<html>
  <head>
  </head>
  <body>
    <canvas id="my-text-canvas" width="300" height="70"></canvas>
    <script src="index.js"></script>
  </body>
</html>
```

```js
const textCanvas = document.getElementById("my-text-canvas");

const textCanvasCtx = textCanvas.getContext("2d");

// Set font family and size
textCanvasCtx.font = "30px Arial";

// Set text color
textCanvasCtx.fillStyle = "crimson";

// Draw the text
textCanvasCtx.fillText("Hello HTML Canvas!", 1, 50);
```

Il risultato nel browser è il testo rosso `Hello HTML Canvas!`.

Con l'API Canvas si può fare molto altro: per esempio combinarla con `requestAnimationFrame()` per creare animazioni personalizzate, visualizzazioni, giochi e altro.

## Aprire e chiudere un elemento `dialog`

Le finestre di dialogo (*dialog*) servono a mostrare all'utente informazioni o azioni importanti. L'elemento HTML predefinito `dialog` permette di crearle facilmente, sia **modali** sia **non modali**:

- un **dialog modale** costringe l'utente a interagire con esso prima di poter accedere al resto dell'applicazione o della pagina: blocca l'interazione con gli altri contenuti finché l'utente non completa un'azione, come chiuderlo o inviare un form;
- un **dialog non modale** permette di continuare a interagire con le altre parti della pagina o dell'applicazione anche mentre è aperto: non impedisce l'accesso al resto del contenuto.

Si usano i metodi `showModal()`, `show()` e `close()`.

### `showModal()`

Quando si vuole che l'utente si concentri su un'azione o un messaggio specifico, si apre il dialog con `showModal()`: viene aggiunto uno **sfondo** (*backdrop*) agli altri elementi della pagina, che vengono disabilitati. È l'ideale per dialog che mostrano form, conferme o informazioni critiche che richiedono un'azione dell'utente. HTML del dialog:

```html
<dialog id="my-modal">
  <p>This is a modal dialog.</p>
</dialog>
```

Inizialmente non si vede nulla perché il dialog è chiuso al primo rendering. Lo si apre automaticamente con `showModal()`:

```html
<dialog id="modal">
  <p>This is a modal dialog.</p>
</dialog>
<script src="index.js"></script>
```

```js
const dialog = document.getElementById("modal");
dialog.showModal();
```

Nel browser compare un modale con il testo `This is a modal dialog.`

È meglio lasciare il controllo all'utente: si aggiunge quindi un listener `click` a un pulsante che chiama `showModal()`:

```html
<dialog id="modal">
  <p>This is a modal dialog.</p>
</dialog>
<button id="open-modal-btn">Open Modal Dialog</button>
<script src="index.js"></script>
```

```js
const dialog = document.getElementById("modal");
const openButton = document.getElementById("open-modal-btn");

openButton.addEventListener("click", () => {
  dialog.showModal();
});
```

### `show()`

Se serve mostrare un dialog **lasciando comunque la possibilità di interagire con il contenuto esterno**, si usa il metodo `show()`:

```js
const dialog = document.getElementById("modal");
const openButton = document.getElementById("open-modal-btn");

openButton.addEventListener("click", () => {
  dialog.show();
});
```

### `close()`

Per chiudere un dialog si aggiunge un pulsante al suo interno e si usa il metodo `close()`:

```html
<dialog id="modal">
  <p>This is a modal dialog.</p>
  <button id="close-modal-btn">Close Modal</button>
</dialog>
<button id="open-modal-btn">Open Modal Dialog</button>
<script src="index.js"></script>
```

```js
const dialog = document.getElementById("modal");
const openButton = document.getElementById("open-modal-btn");
const closeButton = document.getElementById("close-modal-btn");

openButton.addEventListener("click", () => {
  dialog.show();
});

closeButton.addEventListener("click", () => {
  dialog.close();
});
```

> **Nota editoriale.** Nell'ultimo esempio del sorgente il dialog viene aperto con `show()` (non modale) anche se il testo parla di «modal»: il codice è riportato com'è. Per un vero modale si sostituisce `dialog.show()` con `dialog.showModal()`.
