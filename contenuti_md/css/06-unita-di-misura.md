# Unità di misura in CSS

Proprietà come larghezza, altezza, padding e margini richiedono di specificare un'unità di misura. In CSS le unità di lunghezza si dividono in due categorie: assolute e relative. Le unità assolute hanno una lunghezza fissa e non dipendono da nulla; le unità relative sono calcolate rispetto a qualcos'altro, per esempio la dimensione dello schermo o quella dell'elemento genitore.

## Unità assolute

L'unità assoluta più comune è il pixel (`px`), un'unità fissa che garantisce un controllo preciso delle dimensioni. In CSS 1px equivale a 1/96 di pollice. Si tratta però di una misura standardizzata per il layout: la dimensione fisica effettiva di un pixel può variare a seconda dello schermo.

```css
.box {
  width: 100px;
  height: 100px;
  background-color: red;
}
```

La scatola rossa è larga e alta `100px` e mantiene queste dimensioni al variare dello schermo: su un dispositivo piccolo come su un monitor grande resta di `100px`.

[GRAFICO / IMMAGINE: quadrato rosso di 100px per 100px]

I pixel si usano in genere quando serve un controllo preciso su dimensioni, spaziature e layout, e talvolta per margini, padding e bordi. L'esempio seguente imposta un margine di `10px` su due box:

```html
<div class="box"></div>
<div class="box"></div>
```

```css
.box {
  width: 100px;
  height: 100px;
  background-color: red;
  margin: 10px;
}
```

Il margine è lo spazio esterno alla scatola, quindi ogni box ha `10px` di spazio su tutti i lati.

Esistono altre unità assolute:

| Unità | Descrizione |
| --- | --- |
| `px` | Pixel; 1px = 1/96 di pollice |
| `in` | Pollici; pari a 96px |
| `cm` | Centimetri; 1 pollice = 2,54 cm, quindi 1cm ≈ 37,8px |
| `mm` | Millimetri; pari a 1/10 di centimetro |
| `q` | Quarti di millimetro; pari a 1/40 di centimetro |
| `pc` | Pica; pari a 1/6 di pollice |
| `pt` | Punti; pari a 1/72 di pollice |

> **Nota.** Il materiale originale definisce il centimetro come «25.2/64 di pollice» (circa 0,394 pollici): è un'approssimazione del valore esatto 1/2,54 ≈ 0,3937 pollici, qui riportato nella forma usuale (*Integrazione editoriale.*).

La maggior parte di queste unità è pensata per la stampa, non per gli schermi. Il pixel è la più usata, ma è bene sapere che le altre esistono.

## Percentuali

Le percentuali sono unità relative che esprimono dimensioni e altre proprietà come proporzione dell'elemento genitore: `width: 50%` significa che l'elemento occupa metà della larghezza del contenitore. Sono molto utili per layout responsive, che si adattano a schermi di dimensioni diverse, per esempio un monitor da 17 pollici, un tablet da 9 o un cellulare.

```html
<div class="container">
  <div class="box"></div>
</div>
```

```css
.container {
  width: 400px;
  height: 200px;
  background-color: lightgray;
}

.box {
  width: 50%;
  height: 100%;
  background-color: red;
}
```

Il box rosso è largo `200px` (metà di `400px`) e alto quanto il contenitore.

[GRAFICO / IMMAGINE: contenitore grigio di 400px per 200px con un box rosso che ne occupa la metà sinistra]

Le percentuali sono ideali per layout fluidi: un contenitore con `width: 80%` occupa sempre l'80% della larghezza del genitore, qualunque sia il dispositivo.

```css
.parent {
  width: 100%;
  height: 300px;
  background-color: lightblue;
}

.child {
  width: 80%;
  height: 100%;
  background-color: red;
}
```

### Immagini flessibili

Applicando `max-width: 100%` alle immagini, queste si riducono sugli schermi piccoli mantenendo le proporzioni:

```html
<img src="https://placehold.co/150x150" alt="Example Product Image" />
```

```css
img {
  max-width: 100%;
  height: auto;
}
```

In una card si può combinare la percentuale con un limite in pixel:

```css
.product-card img {
  width: 100%;
  max-width: 320px;
}
```

### Dimensioni del testo

Meno comune è l'uso delle percentuali per i font: `font-size: 120%` rende il testo più grande del 20% rispetto a quello del genitore.

```html
<div class="text-container">
  Parent text.
  <p class="text">This is some example text.</p>
</div>
```

```css
.text-container {
  font-size: 16px;
}

.text {
  font-size: 120%;
}
```

### Centratura verticale

Le percentuali sono utili anche per centrare verticalmente un elemento. L'elemento viene posizionato al 50% dall'alto del contenitore e poi `transform` lo sposta indietro di metà della sua altezza:

```html
<div class="centered"></div>
```

```css
.centered {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 300px;
  height: 300px;
  background-color: red;
}
```

### Attenzione alle percentuali

Una percentuale è sempre relativa a qualcosa: per le proprietà orizzontali come `width` è relativa alla larghezza del genitore; per quelle verticali come `height` è di solito relativa all'altezza del genitore, se questa è specificata. Annidando elementi con dimensioni in percentuale si possono ottenere risultati inattesi, e le altezze in percentuale possono essere problematiche se il genitore non ha un'altezza definita.

## Le unità `em` e `rem`

Sono due unità relative, basate sulla dimensione del carattere.

### L'unità `em`

L'unità `em` è relativa al `font-size` dell'elemento. Se si usano gli `em` per `font-size`, la dimensione del testo è relativa al `font-size` dell'elemento genitore.

```html
<p class="para">I am a paragraph element</p>

<div class="blue-box"></div>
```

```css
.para {
  font-size: 20px;
  margin-bottom: 1.5em;
  border: 2px solid red;
}

.blue-box {
  background-color: blue;
  color: white;
  padding: 10px;
  width: 100px;
  height: 100px;
}
```

Il paragrafo ha `font-size` di `20px` e `margin-bottom` di `1.5em`: il margine è 1,5 volte il `font-size` del paragrafo, cioè 30 pixel. Il bordo di `2px solid red` rende visibile il margine, che crea uno spazio netto tra il paragrafo e il box blu.

Se la proprietà `font-size` fosse rimossa da `.para`, il margine inferiore sarebbe relativo al `font-size` dell'elemento genitore, qui `body`, che per impostazione predefinita è `16px`.

Gli `em` sono adatti a componenti modulari come pulsanti o card: padding, margini e bordi scalano in proporzione al `font-size` e le proporzioni restano coerenti.

### L'unità `rem`

Definire i `font-size` in pixel crea problemi agli utenti: nelle impostazioni del browser si può cambiare la dimensione predefinita del carattere, e chi ha disabilità visive può aumentarla per leggere meglio. Se i `font-size` sono in pixel, il testo non scala in proporzione al resto del contenuto.

Per la tipografia si usa quindi l'unità `rem` (*root em*), relativa al `font-size` dell'elemento radice, cioè `html`. Per impostazione predefinita il `font-size` di `html` è `16px`; se l'utente lo aumenta nelle impostazioni del browser, aumenta anche quello di `html` e tutti i valori in `rem` scalano in proporzione. Se il `font-size` non è impostato esplicitamente su `html`, si applica il valore predefinito.

```html
<p>This is regular text.</p>
<p class="para">This text is slightly larger.</p>
```

```css
.para {
  font-size: 1.2rem;
  margin-bottom: 1.5em;
  border: 2px solid red;
}
```

Con `1.2rem` il `font-size` del paragrafo è 1,2 volte quello dell'elemento radice: se l'utente non ha modificato il valore predefinito, è `19.2px` (1,2 per `16px`).

Un altro esempio con `font-size` esplicito sulla radice (il valore predefinito di `html` è `16px`, qui impostato esplicitamente tramite una classe):

```css
.example { font-size: 16px; }
.product-card { padding: 1.5rem; }
.price { font-size: 2rem; }

/* Padding product-card = 24px = (16*1.5) */
/* font-size price = 32px = (16*2) */
```

I `rem` sono preferiti ai pixel per la tipografia perché scalano con le impostazioni del browser, rendendo i contenuti più accessibili a chi ha disabilità visive. Aiutano inoltre a mantenere spaziature e layout coerenti tra gli elementi, privilegiando la coerenza rispetto alla precisione.

| Unità | Relativa a |
| --- | --- |
| `%` | Dimensione dell'elemento genitore (o `font-size` del genitore per i font) |
| `em` | `font-size` dell'elemento (del genitore se usata in `font-size`) |
| `rem` | `font-size` dell'elemento radice `html` |

## Le unità `vh` e `vw`

`vh` e `vw` sono unità relative al viewport e permettono di dimensionare gli elementi in base alla finestra del browser. `vh` sta per *viewport height* e `1vh` è l'1% dell'altezza del viewport; `vw` sta per *viewport width* e `1vw` è l'1% della sua larghezza. Un elemento con altezza `100vh` occupa tutta l'altezza del viewport, indipendentemente dai pixel effettivi del dispositivo.

Sono utili per layout a schermo intero o elementi che mantengono una proporzione dello schermo, come una sezione *hero* che riempie sempre la finestra:

```html
<section class="hero">
  <h1>100vh / 100vw Example</h1>
  <p>This section fills the entire browser window.</p>
</section>
```

```css
body {
  margin: 0;
  font-family: sans-serif;
  border: 5px dashed #333;
}

.hero {
  height: 100vh;
  width: 100vw;
  background-color: #add8e6; 
  padding: 2em;
}

.hero h1 {
  font-size: 2em;
  margin-bottom: 0.5em;
}

.hero p {
  font-size: 1em;
}
```

La sezione ha sempre le dimensioni del viewport, qualunque sia lo schermo.

[GRAFICO / IMMAGINE: sezione azzurra a tutta finestra con titolo e paragrafo, bordo tratteggiato sul body]

Le due unità si possono usare anche per la tipografia, ottenendo testi che si adattano alla finestra:

```html
<h1>Responsive Heading</h1>
<p>The h1 heading scales with the viewport width.</p>
```

```css
h1 {
  font-size: 5vw;
}
```

I titoli `h1` hanno un `font-size` pari al 5% della larghezza del viewport e il testo scala con la finestra. Questi valori reagiscono in tempo reale ai ridimensionamenti, senza ricaricare la pagina.

Vanno usati con giudizio:

- impostare i font solo in `vw` può rendere il testo troppo piccolo su schermi stretti o troppo grande su schermi larghi;
- sui dispositivi mobili l'altezza del viewport può cambiare quando compare o scompare la barra degli indirizzi, causando spostamenti inattesi del layout se si usa molto `vh`.

In sintesi, `vh` e `vw` sono adatti a sezioni a schermo intero, al mantenimento delle proporzioni e a design che scalano con fluidità, ma conviene combinarli con altre tecniche CSS.

## La funzione `calc()`

`calc()` consente di eseguire calcoli direttamente nel foglio di stile per determinare dinamicamente il valore di una proprietà, per esempio calcolando dimensioni in base al viewport o ad altri elementi.

### Nozioni sulle funzioni

`calc()` è una funzione CSS. Una funzione è un blocco di codice che svolge un compito specifico; alcune sono già definite in CSS e si usano passando i valori necessari. Eseguire il compito di una funzione si dice "chiamarla", e i valori passati sono detti *argomenti*. Per chiamare una funzione si scrive il nome seguito dagli argomenti tra parentesi, separati da virgole, senza spazio tra il nome e la parentesi aperta:

```css
function(argument1, argument2, argument3)
```

`calc()` richiede un solo argomento, un'*espressione*, cioè una combinazione di valori e operatori che produce un risultato:

```css
calc(expression)
```

L'espressione viene *valutata*: valori e operatori sono ridotti a un unico valore, che viene assegnato alla proprietà in cui si esegue il calcolo.

### Valori e operatori supportati

Si possono eseguire calcoli su lunghezze, angoli, tempi, percentuali e numeri, e combinare unità diverse come pixel, percentuali ed em. Gli operatori sono addizione (`+`), sottrazione (`-`), moltiplicazione (`*`) e divisione (`/`). Con più operandi e operatori vale la normale precedenza degli operatori, ed è possibile usare parentesi per stabilire l'ordine delle operazioni. Per addizione e sottrazione tutti gli operandi devono avere la rispettiva unità (`px`, `em`, `%`).

### Larghezza responsive

```html
<div>Hello, World!</div>
```

```css
div {
  color: white;
  background-color: #1b1b32;
  width: calc(50% - 20px);
}
```

La larghezza è calcolata dinamicamente: l'espressione ha due operandi con unità diverse e un operatore di sottrazione. Il valore `50%` dipende dalla larghezza del contenitore, a cui si sottraggono `20px`. Il `div` è quindi largo circa metà del suo contenitore e, se questo viene ridimensionato, la larghezza viene ricalcolata automaticamente. Questo è il vantaggio principale di `calc()`: determinare il valore di una proprietà in base a elementi diversi dell'applicazione o del viewport. L'espressione può contenere anche altre funzioni CSS e variabili.

### Buone pratiche e regole di validità

- Gli operatori `+` e `-` devono essere circondati da spazi. `calc(100% -30px)` non è valida, mentre `calc(100% - 30px)` lo è. Per `*` e `/` non è obbligatorio, ma è consigliato.
- Si possono annidare più chiamate a `calc()`.
- Se nell'espressione si usa lo zero come lunghezza, occorre indicare l'unità: `calc(100% - 0)` non è valida, mentre `calc(100% - 0px)` lo è.
- Con la moltiplicazione, uno degli operandi deve essere privo di unità. `calc(5px * 50px)` non è valida; lo sono `calc(5 * 50px)` e `calc(5px * 50)`.
- Con la divisione, dividere per un numero senza unità scala il valore mantenendone l'unità: `calc(50% / 5)`. Dividere due valori con la stessa unità è valido, ma le unità si annullano e si ottiene un numero senza unità (come `10`), utilizzabile solo per alcune proprietà (come `line-height` o `flex-grow`):

```css
calc(50% / 5%)
```

Con `calc()` si impostano dinamicamente i valori delle proprietà per ottenere design flessibili e responsive.
