# CSS Grid

CSS Grid è un sistema di layout che permette di costruire con facilità impaginazioni complesse e adattabili. Divide lo spazio in righe e colonne, come una griglia invisibile sulla quale posizionare con precisione gli elementi della pagina. Questo modulo presenta le basi di Grid, le unità e le funzioni per definire le tracce, il posizionamento degli elementi e i criteri per scegliere tra Grid e Flexbox.

## Cos'è CSS Grid

Si può immaginare Grid come una griglia invisibile sul pavimento di una stanza, che aiuta a collocare ogni arredo esattamente dove serve. Quando si costruisce un sito occorre spesso disporre elementi diversi nella pagina e, prima di Grid, farlo in layout complessi era talvolta laborioso. Grid semplifica il lavoro suddividendo la pagina in righe e colonne e creando una struttura a griglia.

Si consideri un contenitore `div` con più elementi al suo interno:

```html
<div class="container">
  <div class="item">Item 1</div>
  <div class="item">Item 2</div>
  <div class="item">Item 3</div>
  <div class="item">Item 4</div>
  <div class="item">Item 5</div>
  <div class="item">Item 6</div>
</div>
```

Per disporli a griglia si imposta `display: grid` sul contenitore (*parent*) e si definiscono le colonne:

```css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
}

.item {
  background-color: lightgray;
  padding: 20px;
  text-align: center;
  border: 1px solid #ccc;
}
```

[GRAFICO / IMMAGINE: sei riquadri grigi disposti su due righe di tre colonne, separati da uno spazio di 20px]

Il browser crea una griglia con tre colonne di larghezza uguale (è il significato di `1fr 1fr 1fr`) e inserisce uno spazio di 20 pixel tra gli elementi. Come in Flexbox, il contenitore definisce la struttura e i figli diretti diventano gli elementi della griglia; il contenitore definisce le *tracce* (righe e colonne), che cooperano per formare le celle.

## Differenze tra Grid e Flexbox

Flexbox è un altro modello di layout molto utile, ma ha caratteristiche diverse:

| Aspetto | Flexbox | Grid |
| --- | --- | --- |
| Dimensioni | monodimensionale: una sola riga o una sola colonna alla volta | bidimensionale: righe e colonne insieme |
| Approccio | *content-first*: il layout si adatta al contenuto | *layout-first*: si crea prima la struttura e poi vi si collocano gli elementi |
| Controllo del posizionamento | più limitato | più preciso: si può indicare a un elemento esattamente quali righe e colonne occupare |

Per confronto, un contenitore flex che distribuisce gli elementi lungo l'asse principale:

```css
.container {
  display: flex;
  justify-content: space-between;
}
```

Grid e Flexbox hanno ciascuno i propri punti di forza e spesso i layout migliori usano entrambi: ad esempio Grid per l'impaginazione generale e Flexbox per allineare gli elementi all'interno di ogni area della griglia.

## Colonne flessibili con l'unità `fr`

La proprietà `grid-template-columns` imposta la dimensione di ciascuna colonna. Si possono usare le percentuali: nell'esempio, ogni colonna occupa il `25%` del contenitore, e `gap` crea lo spazio tra le colonne.

```html
<div class="grid-container">
  <div class="col"></div>
  <div class="col"></div>
  <div class="col"></div>
  <div class="col"></div>
</div>
```

```css
html,
body {
  width: 90%;
  height: 50%;
}

.grid-container {
  display: grid;
  grid-template-columns: 25% 25% 25% 25%;
  gap: 15px;
  background-color: darkgray;
  height: 100%;
}

.col {
  background-color: darkslateblue;
}
```

In alternativa si usa l'unità `fr`, un'**unità frazionaria** che rappresenta una frazione dello spazio disponibile nel contenitore. Lo stesso esempio riscritto con `fr` cambia solo la regola del contenitore:

```css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 15px;
  background-color: darkgray;
  height: 100%;
}
```

Ogni colonna occupa una frazione dello spazio disponibile: essendo quattro, ciascuna ottiene una quota uguale. L'unità `fr` distribuisce lo spazio in modo flessibile e proporzionale e consente layout che si adattano a schermi diversi senza dover ricalcolare i valori in pixel. Per questo conviene preferirla nella maggior parte delle griglie.

## Spazio tra le tracce: `gap`

Una **traccia** (*track*) è lo spazio compreso tra due linee adiacenti della griglia. Le linee vengono create automaticamente da Grid; con "tracce" ci si riferisce in genere alle righe e alle colonne del layout.

Per creare spazio tra le tracce si usano tre proprietà:

- `column-gap`: spazio tra le colonne;
- `row-gap`: spazio tra le righe;
- `gap`: abbreviazione delle due precedenti.

Valori accettati: pixel, `em`, percentuali e la parola chiave `normal`, che nelle griglie equivale a `0`. Per `gap` sono ammessi anche valori `calc()`, mentre non si possono usare unità `fr`.

Esempio con `column-gap` su una griglia a quattro colonne:

```html
<div class="grid-container">
  <div></div>
  <div></div>
  <div></div>
  <div></div>
</div>
```

```css
.grid-container {
  display: grid;
  height: 100px;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  column-gap: 10px;
}

.grid-container div {
  background-color: darkblue;
}
```

Per ottenere due righe di riquadri con più spazio tra le righe si dimezzano le colonne e si aggiunge `row-gap`:

```css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 10px;
  row-gap: 30px;
}

.grid-container div {
  height: 100px;
  background-color: darkblue;
}
```

La sintassi dell'abbreviazione `gap` è:

```css
gap: row-value optional-column-value;
```

Con un solo valore, questo si applica sia alle righe sia alle colonne. Con due valori, il primo riguarda le righe e il secondo le colonne:

```css
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px 10px;
}
```

Gli stili di `.grid-container div` restano quelli dell'esempio precedente.

## Ripetere le tracce con `repeat()`

Scrivere `grid-template-columns: 1fr 1fr 1fr 1fr` è valido, ma esiste un modo più breve per ripetere in tutto o in parte l'elenco delle tracce: la funzione `repeat()`. Riceve il numero di ripetizioni e le tracce da ripetere.

```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: 10px;
}

.box {
  width: 100px;
  height: 100px;
  background-color: darkblue;
}
```

Il risultato visivo è identico a quello della versione estesa, ma la scrittura è più concisa.

`repeat()` accetta qualsiasi sequenza valida per righe o colonne. Nell'esempio seguente la prima e la terza colonna misurano 20 pixel, la seconda e la quarta una unità frazionaria:

```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(2, 20px 1fr);
  column-gap: 10px;
}

.grid-container div {
  height: 100px;
  background-color: darkblue;
}
```

Si può anche scrivere ogni valore per esteso, ma `repeat()` è utile soprattutto per ripetere un determinato schema di tracce.

## Griglia esplicita e griglia implicita

La **griglia esplicita** è la parte della griglia definita intenzionalmente con `grid-template-rows` e `grid-template-columns`.

La **griglia implicita** è costituita dalle righe e dalle colonne create automaticamente dal browser quando si collocano elementi non previsti da quelle proprietà, o fuori dalle tracce esplicite. Le proprietà che ne controllano le dimensioni sono `grid-auto-rows` e `grid-auto-columns`.

Nell'esempio si definiscono solo due colonne esplicite:

```html
<div class="grid-container">
  <div class="grid-item">Item 1</div>
  <div class="grid-item">Item 2</div>
  <div class="grid-item">Item 3</div>
  <div class="grid-item">Item 4</div>
  <div class="grid-item">Item 5</div>
  <div class="grid-item">Item 6</div>
</div>
```

```css
.grid-container {
  display: grid;
  grid-template-columns: 100px 100px; /* Only 2 explicit columns */
}

.grid-item {
  background-color: burlywood;
  border: 1px solid orangered;
  padding: 0.5rem;
  margin: 0.5rem;
}
```

Gli elementi 1 e 2 riempiono la prima riga, uno per ciascuna colonna esplicita. Gli elementi successivi iniziano nuove righe: l'elemento 3 va nella prima colonna della seconda riga, il 4 nella seconda colonna della seconda riga, e così via. Le righe non sono state dichiarate, quindi sono create dal browser e fanno parte della griglia implicita.

| Aspetto | Griglia esplicita | Griglia implicita |
| --- | --- | --- |
| Controllo delle dimensioni | completamente personalizzabile con `grid-template-rows` e `grid-template-columns` | governata da `grid-auto-rows` e `grid-auto-columns`, altrimenti `auto` |
| Comportamento predefinito | non cambia se non viene modificata esplicitamente | si adatta automaticamente agli elementi collocati fuori dalla griglia esplicita |
| Complessità | richiede più pianificazione della struttura | più semplice per contenuti non strutturati o variabili |
| Flessibilità | struttura rigida con righe e colonne definite | flessibile, si adatta ai contenuti inseriti dinamicamente |
| Prestazioni | potenzialmente migliori, perché il layout è predefinito | possono richiedere calcoli aggiuntivi del browser per generare la griglia implicita |
| Uso tipico | struttura prevedibile e definita in anticipo | layout dinamici, con contenuto sconosciuto o in continuo cambiamento |

## La funzione `minmax()`

La funzione `minmax()` definisce l'intervallo di dimensioni di una traccia, cioè quanto spazio può occupare una riga o una colonna. Oltre alle unità `px`, `rem`, `em` e `fr`, permette di fissare una dimensione minima e una massima.

```css
minmax(min, max)
```

- `min` è la dimensione minima della traccia (in pixel, percentuale o `auto`) e garantisce che non si restringa oltre quel valore;
- `max` è la dimensione massima, impostabile con le stesse unità, e limita quanto la traccia può crescere.

La dimensione effettiva varia dinamicamente tra i due valori in base al contenuto e alla dimensione del contenitore.

```html
<div class="grid-container">
  <div>
    <h2>Item 1</h2>
  </div>
  <div>
    <h2>Item 2</h2>
  </div>
</div>
```

```css
.grid-container {
  display: grid;
  grid-template-columns: minmax(150px, 300px) 1fr;
  gap: 20px;
}

.grid-container > div {
  background: crimson;
  padding: 20px;
  text-align: center;
}
```

La prima colonna, `minmax(150px, 300px)`, è larga almeno `150px` e al massimo `300px`, a seconda dello spazio disponibile. La seconda, `1fr`, occupa tutto lo spazio rimanente, perché non ci sono altre colonne con cui spartirlo.

Rispetto alle dimensioni fisse e persino all'unità `fr`, `minmax()` è più flessibile e risulta ideale per layout adattabili.

`minmax()` si combina con `repeat()`. Ad esempio, la dichiarazione seguente genera tre colonne ampie almeno `2rem` e al massimo `5rem`:

```css
grid-template-columns: repeat(3, minmax(2rem, 5rem));
```

## Posizionare gli elementi: `grid-column` e `grid-row`

Le proprietà `grid-column` e `grid-row` stabiliscono il posizionamento orizzontale e verticale di un elemento nella griglia, indicando dove inizia e dove finisce in base alle **linee della griglia**, cioè i confini tra le righe e le colonne definite con `grid-template-rows` e `grid-template-columns`.

```css
grid-row: <start-line> / <end-line>;
grid-column: <start-line> / <end-line>;
```

`<start-line>` è la linea da cui l'elemento parte e `<end-line>` quella in cui termina. Le linee si contano a partire da 1, non da 0. Il numero di linee dipende dalle tracce dichiarate: ogni riga e ogni colonna è delimitata da una linea di inizio e una di fine.

Esempio di griglia con 4 colonne e 3 righe:

```html
<div class="grid">
  <div class="item1">1</div>
  <div class="item2">2</div>
  <div class="item3">3</div>
  <div class="item4">4</div>
  <div class="item5">5</div>
  <div class="item6">6</div>
  <div class="item7">7</div>
  <div class="item8">8</div>
  <div class="item9">9</div>
  <div class="item10">10</div>
  <div class="item11">11</div>
  <div class="item12">12</div>
</div>
```

```css
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* 4 equal columns */
  grid-template-rows: repeat(3, 100px); /* 3 equal rows */
  gap: 10px;
}

.grid > div {
  display: grid;
  place-items: center;
  background: crimson;
  color: white;
  font-size: 4rem;
}
```

[GRAFICO / IMMAGINE: griglia di 12 riquadri rossi numerati, su 3 righe e 4 colonne]

Per far occupare al primo elemento le prime due colonne:

```css
.item1 {
  grid-column: 1 / 3;
}
```

L'elemento parte dalla colonna 1 e termina subito prima della linea 3: occupa quindi due colonne e il quarto elemento viene spinto sulla seconda riga. Per fargli occupare anche due righe si aggiunge `grid-row: 1 / 3`:

```css
.item1 {
  grid-column: 1 / 3;
  grid-row: 1 / 3;
}
```

Con la parola chiave `span` si indica invece quante tracce attraversare: `1 / 3` equivale a `1 / span 2`.

```css
.item1 {
  grid-column: 1 / span 2;
  grid-row: 1 / span 2;
}
```

La tecnica si applica a qualsiasi elemento. Nell'esempio seguente, con 7 elementi, 4 colonne e 4 righe, si ottiene un layout in stile *masonry* (a blocchi di altezza e larghezza diverse):

```html
<div class="grid">
  <div class="item1">1</div>
  <div class="item2">2</div>
  <div class="item3">3</div>
  <div class="item4">4</div>
  <div class="item5">5</div>
  <div class="item6">6</div>
  <div class="item7">7</div>
</div>
```

```css
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr); /* 4 equal columns */
  grid-template-rows: repeat(4, 100px); /* 4 equal rows */
  gap: 10px;
}

.grid > div {
  display: grid;
  place-items: center;
  background: crimson;
  color: white;
  font-size: 4rem;
}

.item1 {
  grid-column: 1 / span 2;
}

.item4 {
  grid-column: 1 / span 3;
}

.item6 {
  grid-column: 1 / span 2;
}

.item7 {
  grid-column: 3 / span 2;
}
```

[GRAFICO / IMMAGINE: layout a blocchi con sette riquadri rossi di larghezze diverse su una griglia di quattro colonne]

## Aree con nome: `grid-template-areas`

La proprietà `grid-template-areas` permette di disegnare il layout assegnando nomi (le *aree della griglia*) alle sue parti. I nomi si associano poi agli elementi con la proprietà `grid-area`.

```css
grid-template-areas:
 'header header header'
 'left-sidebar main right-sidebar'
 'footer footer footer';
```

Dalla sintassi si ricava che:

- valori come `header` e `main` sono i nomi delle aree;
- ogni valore separato da spazio all'interno di una stringa corrisponde a una colonna;
- ogni stringa rappresenta una riga della griglia.

Il modello dell'esempio descrive quindi un contenitore di 3 righe per 3 colonne. Dopo aver definito il modello, `grid-area` collega ciascun elemento alla regione con nome corrispondente.

Un esempio classico è il layout *Holy Grail*, uno schema di pagina con intestazione, piè di pagina, due barre laterali e un'area di contenuto principale. Assicura la priorità al contenuto principale, mentre le barre laterali e le altre sezioni si adattano nel layout. Esistono molte soluzioni per realizzarlo, ma `grid-template-areas` insieme a `grid-area` è la più semplice.

```html
<div class="grid-container">
  <div class="header">
    <h2>Header</h2>
  </div>
  <div class="sidebar-left">
    <h2>Left Sidebar</h2>
  </div>
  <div class="main"><h2>Main Content</h2></div>
  <div class="sidebar-right">
    <h2>Right Sidebar</h2>
  </div>
  <div class="footer">
    <h2>Footer</h2>
  </div>
</div>
```

```css
.grid-container {
  display: grid;
  grid-template-areas:
    'header header header'
    'sidebar-left main sidebar-right'
    'footer footer footer';
  gap: 10px;
  background-color: #2196F3;
  padding: 10px;
}

.header {
  grid-area: header;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 20px;
  text-align: center;
}

.sidebar-left {
  grid-area: sidebar-left;
}

.main {
  grid-area: main;
}

.sidebar-right {
  grid-area: sidebar-right;
}

.footer {
  grid-area: footer;
}
```

Per brevità, le regole di `.sidebar-left`, `.main`, `.sidebar-right` e `.footer` mostrano solo `grid-area`: nell'originale ripetono gli stessi `background-color`, `padding` e `text-align` di `.header`.

[GRAFICO / IMMAGINE: layout Holy Grail con intestazione in alto, tre colonne al centro (barra sinistra, contenuto, barra destra) e piè di pagina in basso, su sfondo azzurro]

`grid-template-areas` e `grid-area` possono essere usate anche indipendentemente l'una dall'altra. La prima serve a definire il layout visivo mappando le aree con nome nel contenitore; la seconda posiziona i singoli elementi, indicando righe e colonne oppure facendo riferimento alle aree definite con `grid-template-areas`.

## Come scegliere tra Flex e Grid

Il criterio è la relazione tra gli elementi: un gruppo disposto in una sola direzione si presta a Flexbox, mentre una struttura che combina righe e colonne si presta a Grid.

| Area della pagina | Relazione tra gli elementi | Sistema |
| --- | --- | --- |
| Navbar | lineare | Flex |
| Hero | due colonne | Grid |
| CTA (gruppo di pulsanti) | gruppo lineare | Flex |
| Catalogo (card) | righe e colonne | Grid |

I due sistemi si combinano: nelle card del catalogo, ad esempio, la griglia dispone le card e un contenitore flex allinea le CTA al loro interno.

## Esempio di layout desktop completo

Un layout desktop può essere costruito scegliendo per ogni area il sistema adatto e motivando la scelta: navbar e footer con Flex, hero a due colonne con Grid, catalogo a tre colonne con Grid, CTA allineate nelle card con Flex. Il catalogo si esprime così:

```css
.product-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 24px;
}
```

La navbar usa invece Flex:

```css
.nav-row {
  display: flex;
  gap: 24px;
}
```

## Errori frequenti

- Applicare le proprietà al figlio sbagliato: le tracce si definiscono sul contenitore.
- Usare `margin` al posto di `gap` per separare le celle.
- Definire colonne fragili, con dimensioni rigide: sono preferibili `fr`, `repeat()` e `minmax()`.
- Non motivare la scelta tra Flex e Grid per ciascuna area.
