# Variabili CSS

Le proprietà personalizzate CSS (*custom properties*), dette anche variabili CSS, sono entità definite da chi scrive il codice che contengono valori specifici da riutilizzare in tutto il documento. Rendono i fogli di stile più efficienti, manutenibili e flessibili. Questo modulo illustra come dichiararle, usarle con `var()`, condividere una palette, ridefinirle per temi e media query, e controllarne il comportamento con la regola `@property`.

## Definire le variabili CSS

Il nome di una proprietà personalizzata inizia con due trattini (`--`) seguiti dal nome. Conviene scegliere nomi che descrivono il ruolo del valore, non il valore stesso.

Le variabili globali si dichiarano di solito nel selettore `:root`. `:root` è una pseudo-classe CSS che rappresenta l'elemento radice del documento, il genitore di livello più alto nell'albero DOM: in HTML seleziona il tag `html`. È quindi il luogo in cui si definiscono i valori condivisi. Poiché le proprietà sono ereditate, tutti i file `.html` che hanno accesso al `.css` in cui è definito `:root` possono usare le variabili.

```css
:root {
  --main-color: #3498db;
}
```

L'esempio dichiara la proprietà `--main-color` con valore `#3498db`. Un insieme più ampio di valori condivisi può avere questo aspetto:

```css
:root {
  --testo: #17233c;
  --sfondo: #f4f6f8;
  --accento: #173b67;
  --spazio: 1rem;
}
```

## Usare un valore con `var()`

Per leggere una variabile si usa la funzione `var()`, indicando il nome della proprietà, che deve corrispondere esattamente a quello dichiarato. Lo stesso valore si può riutilizzare in più regole.

```html
<button class="button">Click Me</button>
```

```css
:root {
  --main-color: #3498db;
}

.button {
  background-color: var(--main-color);
}
```

Qui il colore di sfondo degli elementi con classe `button` assume il valore memorizzato in `--main-color`. Con la palette sopra definita:

```css
body {
  color: var(--testo);
  background: var(--sfondo);
}

.button {
  background: var(--accento);
}
```

### Una palette condivisa

Una variabile può essere usata per lo stesso scopo in più elementi, per esempio un unico colore di accento:

```css
header, footer {
  background: var(--accento);
}

.button {
  background: var(--accento);
}
```

Cambiando i valori in `:root` (cioè scegliendo un'altra palette) si aggiornano tutti gli elementi che usano quelle variabili, con una sola modifica.

## Cascata e ridefinizione

Le proprietà personalizzate seguono la cascata CSS: si possono ridefinire per elementi o contesti specifici.

```html
<div class="alert">This is an alert message.</div>
```

```css
.alert {
  --main-color: #e74c3c;
  background-color: var(--main-color);
}
```

Gli elementi con classe `alert` usano un valore diverso di `--main-color`, che sostituisce la definizione globale.

## Valori di fallback in `var()`

Se una proprietà personalizzata non è definita o non è valida, `var()` accetta un secondo argomento che funge da valore di *fallback*:

```html
<div class="text">This is some text.</div>
```

```css
:root {
  --text-color: green;
}

.text {
  color: var(--text-color, green);
}
```

Se `--text-color` non fosse definita, `color` assumerebbe il valore `green`.

## Variabili e temi

Le proprietà personalizzate sono molto utili per creare design con temi. Si può definire un insieme di variabili per ogni tema:

```html
<div class="light-theme">
  <p>This is some light themed text.</p>
</div>
```

```css
:root {
  --bg-color: black;
}

body {
  background-color: var(--bg-color);
}

.light-theme {
  --bg-color: white;
  --text-color: black;
  background-color: var(--bg-color);
  color: var(--text-color);
  padding: 10px;
}
```

Cambiare tema diventa semplice come aggiungere o rimuovere una classe sull'elemento `body`.

## Variabili e media query

Le variabili si possono usare con le media query per layout responsive:

```html
<div class="card">
  <h2>Responsive Design</h2>
  <p>Resize the window to see the card adapt!</p>
</div>
```

```css
:root {
  --card-width: 90%;
  --card-bg: #f0f0f0;
  --card-padding: 1rem;
  --text-color: #333;
}

/* Tablet screens and up */
@media (min-width: 600px) {
  :root {
    --card-width: 70%;
    --card-bg: #e8f5e9;
    --card-padding: 1.5rem;
  }
}

/* Desktop screens and up */
@media (min-width: 1024px) {
  :root {
    --card-width: 50%;
    --card-bg: #d0f0ff;
    --card-padding: 2rem;
  }
}

body {
  font-family: system-ui, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #fafafa;
}

.card {
  width: var(--card-width);
  background-color: var(--card-bg);
  padding: var(--card-padding);
  color: var(--text-color);
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  text-align: center;
  transition: all 0.3s ease;
}
```

[GRAFICO / IMMAGINE: scheda centrata nella pagina che cambia larghezza, colore di sfondo e spaziatura passando da mobile a tablet a desktop]

I valori si modificano in un unico punto invece che in tutto il foglio di stile, riducendo la ripetizione, soprattutto per i valori complessi usati di frequente.

## Variabili che riferiscono altre variabili

Una proprietà personalizzata può fare riferimento a un'altra:

```html
<button class="button">Click Me</button>
```

```css
:root {
  --primary-color: #3498db;
  --button-bg: var(--primary-color);
}

button {
  background-color: var(--button-bg);
}
```

In questo modo si creano relazioni tra aspetti diversi dello stile e si mantengono più facilmente coerenti i temi del sito.

## Supporto dei browser

Le proprietà personalizzate sono ben supportate nei browser moderni, mentre quelli più vecchi potrebbero non riconoscerle. Quando si usano funzionalità recenti conviene avere sempre una soluzione di riserva (*fallback*).

## La regola `@property`

La regola `@property` permette di definire proprietà personalizzate con un controllo maggiore sul loro comportamento, compresi il tipo, il valore iniziale e la possibilità di animarle. Estende la funzionalità delle proprietà personalizzate.

### Sintassi

```css
@property --property-name {
  syntax: '<type>';
  inherits: true | false;
  initial-value: <value>;
}
```

- `--property-name` è il nome della proprietà e, come ogni proprietà personalizzata, deve iniziare con due trattini.
- `syntax` definisce il tipo della proprietà, per esempio `<color>`, `<length>`, `<number>`, `<percentage>` o tipi più complessi.
- `inherits` stabilisce se la proprietà eredita il valore dall'elemento genitore.
- `initial-value` imposta il valore predefinito.

Esempio:

```html
<button class="button">Click Me</button>
```

```css
@property --main-color {
  syntax: '<color>';
  inherits: false;
  initial-value: #3498db;
}

.button {
  background-color: var(--main-color);
}
```

`--main-color` è definita come valore di tipo colore, non ereditato, con valore iniziale `#3498db`.

### Animare le proprietà personalizzate

Uno dei vantaggi principali di `@property` è poter animare le proprietà personalizzate, cosa impossibile in precedenza:

```html
<div class="gradient-box"></div>
```

```css
@property --gradient-angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}

.gradient-box {
  width: 100px;
  height: 100px;
  background: linear-gradient(var(--gradient-angle), red, blue);
  transition: --gradient-angle 0.5s;
}

.gradient-box:hover {
  --gradient-angle: 90deg;
}
```

Passando con il puntatore sull'elemento, il gradiente si anima in modo fluido, risultato non ottenibile con le proprietà personalizzate standard.

[GRAFICO / IMMAGINE: riquadro 100x100 con gradiente da rosso a blu la cui angolazione passa da 0deg a 90deg al passaggio del mouse]

### Fallback con `@property`

I fallback sono fondamentali per far sì che gli stili degradino in modo graduale nei browser che non supportano una funzionalità. Con `@property` agiscono su due livelli: per la regola stessa e per l'uso della proprietà.

**Browser che non supportano la regola.** Si dichiara la proprietà anche nel modo tradizionale. I browser che supportano `@property` usano la versione definita con maggior rigore, gli altri ripiegano sulla dichiarazione standard:

```css
:root {
  --main-color: #3498db;
}

@property --main-color {
  syntax: '<color>';
  inherits: false;
  initial-value: #3498db;
}

body {
  background-color: var(--main-color);
}
```

**Fallback con `var()`.** Come per le proprietà personalizzate standard, si può indicare un valore di riserva nella funzione `var()`:

```css
.button {
  background-color: var(--main-color, #3498db);
}
```

Anche se `--main-color` non è definita o non è valida, il pulsante ha comunque un colore di sfondo.

**Fallback sicuri rispetto al tipo.** `@property` consente anche fallback legati al tipo:

```html
<div class="box">Colored box</div>
```

```css
@property --padding {
  syntax: '<length>';
  inherits: false;
  initial-value: 10px;
}

.box {
  width: 100px;
  height: 100px;
  background-color: darkred;
  color: white;
  padding: var(--padding);
}
```

Se si prova a impostare `--padding` su un valore non valido, per esempio un colore, il browser ripiega sul valore iniziale di `10px`, mantenendo la coerenza del tipo.

### Supporto dei browser per `@property`

La regola `@property` è considerata ampiamente disponibile in tutti i principali motori dei browser moderni (Chrome, Edge, Opera, Firefox e Safari) dall'inizio del 2024. Per supportare browser precedenti occorre fornire CSS di riserva, come descritto sopra.

`@property` va usata con giudizio e sempre con fallback adeguati: l'obiettivo è migliorare l'esperienza nei browser che la supportano, garantendo la funzionalità di base negli altri.

## Da ricordare

- Le variabili si dichiarano con `--nome` in `:root` e si leggono con `var(--nome)`.
- Si possono ridefinire in un contesto più specifico e fornire un valore di fallback.
- Modificando i valori in `:root` si aggiornano tutte le regole che li usano.
