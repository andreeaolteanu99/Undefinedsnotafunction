# Flexbox

Flexbox è un modello di layout unidimensionale che permette di disporre gli elementi in righe o in colonne all'interno di un contenitore, controllandone anche ordine, orientamento, allineamento e dimensioni. Viene usato per costruire siti e applicazioni che si adattano a schermi e orientamenti diversi. Si dice "unidimensionale" perché dispone gli elementi lungo un solo asse alla volta, orizzontale o verticale.

## Quando usare Flexbox

Flexbox è la scelta naturale quando gli elementi hanno una relazione lineare, cioè formano un gruppo disposto in una sola direzione. Esempi tipici sono una barra di navigazione (*navbar*), il piè di pagina (*footer*) o un gruppo di pulsanti di invito all'azione (CTA). Quando invece il layout richiede il controllo contemporaneo di righe e colonne, è più adatto CSS Grid.

## Contenitore e figli (parent e child)

Flexbox si basa su una relazione gerarchica diretta tra due ruoli:

- il **flex container** (*parent*) è l'elemento HTML che racchiude gli altri e al quale si applica `display: flex`;
- i **flex item** (*child*) sono i figli diretti del contenitore. Si dispongono e si allineano secondo le proprietà del contenitore e possono restringersi o espandersi per adattarsi allo spazio disponibile.

Le proprietà di disposizione vanno scritte sul contenitore, non sui figli: assegnarle all'elemento sbagliato è uno degli errori più comuni. Fanno eccezione le proprietà pensate per i singoli elementi, come `align-self` e quelle della famiglia `flex-grow`.

Esempio con un contenitore `main` e tre `div` figli:

```html
<main>
  <div id="first-div"></div>
  <div id="second-div"></div>
  <div id="third-div"></div>
</main>
```

Se nel CSS si impostano soltanto `width`, `height` e `background-color` dei `div`, ogni figlio occupa una riga propria, perché il contenitore non è flex per impostazione predefinita:

```css
div {
  width: 80px;
  height: 50px;
}

#first-div {
  background-color: #4d70b2;
}

#second-div {
  background-color: #5c4db2;
}

#third-div {
  background-color: #4da3b2;
}
```

[GRAFICO / IMMAGINE: tre rettangoli colorati (blu, viola, azzurro) impilati uno sotto l'altro, ciascuno su una riga]

Aggiungendo `display: flex` al contenitore `main`, i `div` si dispongono sulla stessa riga e, se necessario, si restringono:

```css
main {
  display: flex;
}
```

Gli stili dei `div` restano quelli dell'esempio precedente.

[GRAFICO / IMMAGINE: gli stessi tre rettangoli affiancati sulla stessa riga]

Un flex container è di per sé un elemento a livello di blocco (*block-level*): occupa quindi una riga propria rispetto agli altri elementi e contenitori.

Un caso tipico è una navbar, in cui `display: flex` fa condividere la stessa riga al marchio e ai link, e `gap` li separa:

```css
.nav-row {
  display: flex;
  gap: 24px;
}
```

## Il modello flex: asse principale e asse trasversale

Ogni flex container ha due assi:

- l'**asse principale** (*main axis*), lungo il quale si dispongono gli elementi;
- l'**asse trasversale** (*cross axis*), perpendicolare al primo.

L'orientamento degli assi determina l'effetto delle varie proprietà sulla disposizione. Per impostazione predefinita l'asse principale è orizzontale e quello trasversale è verticale.

### `flex-direction`

La proprietà `flex-direction` imposta la direzione dell'asse principale. L'asse trasversale cambia di conseguenza.

| Valore | Asse principale | Effetto |
| --- | --- | --- |
| `row` (predefinito) | orizzontale | elementi sulla stessa riga, nella direzione di scrittura della lingua del browser (da sinistra a destra o da destra a sinistra) |
| `row-reverse` | orizzontale | ordine degli elementi invertito sulla riga |
| `column` | verticale | elementi incolonnati; l'asse trasversale diventa orizzontale |
| `column-reverse` | verticale | elementi incolonnati in ordine inverso |

```css
flex-direction: row; /* Default */
```

Esempio di inversione dell'ordine sulla riga:

```css
main {
  display: flex;
  flex-direction: row-reverse; 
}
```

Per disporre gli elementi in verticale basta impostare `flex-direction: column` sul contenitore: l'asse principale diventa verticale e quello trasversale orizzontale.

```css
main {
  display: flex;
  flex-direction: column; 
}
```

Con `flex-direction: column-reverse` si inverte anche l'ordine verticale:

```css
main {
  display: flex;
  flex-direction: column-reverse; 
}
```


## Le proprietà flex più comuni

Le proprietà seguenti controllano come gli elementi si comportano all'interno del layout, dalla distribuzione a livello di contenitore all'auto-allineamento del singolo elemento. Negli esempi che seguono si assume lo stesso HTML e gli stessi stili dei `div` visti sopra (`width: 80px`, `height: 50px` e i tre colori); vengono mostrate solo le regole rilevanti.

| Proprietà | Si applica a | Funzione |
| --- | --- | --- |
| `flex-direction` | contenitore | direzione dell'asse principale |
| `flex-wrap` | contenitore | gestione degli elementi che non entrano in una riga |
| `flex-flow` | contenitore | abbreviazione di `flex-direction` e `flex-wrap` |
| `justify-content` | contenitore | allineamento e distribuzione sull'asse principale |
| `align-items` | contenitore | allineamento sull'asse trasversale |
| `align-self` | singolo elemento | allineamento trasversale individuale |
| `gap` | contenitore | spazio tra gli elementi |
| `flex-grow`, `flex-shrink`, `flex-basis` | singolo elemento | crescita, restringimento e dimensione iniziale |

### `flex-wrap`

`flex-wrap` stabilisce se gli elementi vadano o no a capo quando non entrano nello spazio del contenitore. Accetta tre valori: `nowrap`, `wrap` e `wrap-reverse`.

`nowrap` è il valore predefinito: gli elementi non vanno a capo, anche se la loro larghezza complessiva supera quella del contenitore. Nell'esempio il contenitore `main` è largo `200px` e i tre `div` insieme misurano `240px` (`80px` ciascuno):

```css
main {
  width: 200px;
  display: flex;
  border: 2px solid #444;
}
```

Gli elementi eccedono la larghezza del contenitore, ma per impostazione predefinita vengono ristretti per rientrare nello spazio disponibile. Per farli andare a capo si imposta `flex-wrap: wrap` sul contenitore:

```css
main {
  width: 200px;
  display: flex;
  flex-wrap: wrap;
  border: 2px solid #444;
}
```

[GRAFICO / IMMAGINE: contenitore bordato largo 200px con due `div` sulla prima riga e il terzo sulla seconda]

Con `wrap-reverse` le righe vengono impilate in ordine inverso.

Anche `gap` si usa spesso insieme a `flex-wrap`: separa gli elementi ed evita di ripetere margini su ciascun figlio.

```css
.nav-links {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
```

### `flex-flow`

`flex-flow` è la proprietà abbreviata che combina `flex-direction` e `flex-wrap`. Nell'esempio imposta `flex-direction` a `column` e `flex-wrap` a `wrap-reverse`:

```css
main {
  width: 200px;
  height: 120px;
  display: flex;
  flex-flow: column wrap-reverse;
  border: 2px solid #444;
}
```

### `justify-content`: asse principale

`justify-content` allinea e distribuisce gli elementi lungo l'asse principale, che può essere orizzontale o verticale a seconda di `flex-direction`.

| Valore | Effetto |
| --- | --- |
| `flex-start` | elementi allineati all'inizio dell'asse principale |
| `flex-end` | elementi allineati alla fine dell'asse principale |
| `center` | elementi centrati lungo l'asse principale |
| `space-between` | primo elemento all'inizio, ultimo alla fine; lo spazio rimanente è distribuito tra gli elementi adiacenti, senza spazio ai bordi |
| `space-around` | spazio distribuito in modo uniforme, con in più uno spazio prima del primo e dopo l'ultimo elemento pari alla metà di quello tra due elementi adiacenti; un elemento singolo risulta centrato |
| `space-evenly` | spazio tra gli elementi, prima del primo e dopo l'ultimo esattamente uguale |

Esempio con `flex-start`; per gli altri valori cambia solo la riga di `justify-content`:

```css
main {
  display: flex;
  justify-content: flex-start;
  border: 2px solid #444;
}
```

```css
justify-content: flex-end;
justify-content: center;
justify-content: space-between;
justify-content: space-around;
justify-content: space-evenly;
```

[GRAFICO / IMMAGINE: confronto dei sei valori di `justify-content` con tre rettangoli in un contenitore bordato]

Nelle navbar `space-between` è molto usato: mette il marchio a un'estremità e i link all'altra.

```css
.nav-row {
  justify-content: space-between;
  align-items: center;
}
```

### `align-items`: asse trasversale

`align-items` distribuisce gli elementi lungo l'asse trasversale, perpendicolare a quello principale. Con la direzione predefinita l'asse trasversale è verticale; se è orizzontale, gli elementi vengono allineati in orizzontale. Negli esempi il contenitore ha `height: 300px`, per dare spazio sull'asse trasversale.

| Valore | Effetto |
| --- | --- |
| `center` | elementi centrati sull'asse trasversale |
| `flex-start` | elementi allineati all'inizio dell'asse trasversale |
| `flex-end` | elementi allineati alla fine dell'asse trasversale |
| `stretch` | elementi estesi fino a riempire il contenitore lungo l'asse trasversale |

```css
main {
  display: flex;
  height: 300px;
  align-items: center;
  border: 2px solid #444;
}
```

`stretch` agisce soltanto sugli elementi la cui dimensione sull'asse trasversale è `auto`: quelli con una dimensione esplicita (per esempio un `height` impostato in un contenitore a riga) non vengono estesi. Nell'esempio il terzo `div` ha quindi `height: auto`:

```css
main {
  display: flex;
  height: 300px;
  align-items: stretch;
  border: 2px solid #444;
}

#third-div {
  background-color: #4da3b2;
  height: auto;
}
```

### `align-self`: un singolo elemento

`align-self` assegna a un singolo elemento un allineamento trasversale diverso da quello del contenitore. Accetta gli stessi valori di `align-items`. Negli esempi il contenitore ha `align-items: flex-start`, mentre il terzo `div` viene modificato:

```css
main {
  display: flex;
  height: 300px;
  align-items: flex-start;
  border: 2px solid #444;
}

#third-div {
  background-color: #4da3b2;
  align-self: stretch;
  height: auto;
}
```

Con `align-self: center`, `align-self: flex-start` o `align-self: flex-end` il terzo elemento viene invece centrato, allineato all'inizio o alla fine dell'asse trasversale; in questi casi non serve `height: auto`.

```css
#third-div {
  background-color: #4da3b2;
  align-self: center; /* oppure flex-start, flex-end */
}
```

### `flex-grow`, `flex-shrink` e `flex-basis`

Queste tre proprietà si applicano ai singoli elementi e regolano come si ripartisce lo spazio sull'asse principale:

- `flex-basis` è la dimensione iniziale dell'elemento;
- `flex-grow` indica se l'elemento può usare lo spazio libero, crescendo oltre la dimensione iniziale;
- `flex-shrink` indica se l'elemento può restringersi quando lo spazio non basta.

```css
.product-card {
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0;
}
```

Esistono altre proprietà e valori flex, ma quelle presentate sono le più usate per costruire layout adattabili.

## Errori frequenti

- Applicare al figlio una proprietà che va scritta sul contenitore (o viceversa).
- Confondere gli assi: `justify-content` agisce sull'asse principale, `align-items` su quello trasversale, e con `flex-direction: column` i loro effetti visivi si scambiano.
- Usare margini individuali ripetuti al posto di `gap`.
