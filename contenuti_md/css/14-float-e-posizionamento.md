# Float e posizionamento

Questo modulo descrive le tecniche CSS per collocare gli elementi in modo diverso dal flusso normale del documento: i *float*, usati per far scorrere il testo attorno a un elemento, e la proprietà `position` con i suoi valori (`static`, `relative`, `absolute`, `fixed`, `sticky`). Chiude con `z-index`, che governa la sovrapposizione degli elementi posizionati, e con gli stati degli elementi interattivi.

## Float

I **float** sono una tecnica nata per consentire al testo di scorrere attorno a un elemento, come un'immagine. Nel tempo gli sviluppatori l'hanno impiegata in modo creativo anche per il design dei layout. Oggi i metodi moderni come Flexbox e Grid sono più diffusi, ma conoscere i float resta importante, soprattutto per lavorare con codice datato o per ottenere effetti di layout particolari.

Quando un elemento è "flottante" (*floated*), viene tolto dal normale flusso del documento e spinto a sinistra o a destra del suo contenitore. Il contenuto che segue scorre attorno all'elemento flottante, riempiendo lo spazio rimanente.

### Testo attorno alle immagini

L'uso classico è far scorrere il testo attorno a un'immagine: l'immagine è flottata su un lato e il testo la avvolge. La tecnica è ancora molto usata negli articoli e nei blog, dove le immagini vanno affiancate al testo.

```html
<div class="container">
  <img src="https://placehold.co/150x150" alt="Placeholder Image">
</div>
```

```css
.container {
  border: 1px solid black;
  padding: 10px;
}

img {
  float: left;
  margin-right: 20px;
}
```

Nell'esempio il contenitore non avvolge l'immagine flottata: l'immagine è fuori dal flusso e il contenitore collassa ad altezza zero, perché non "vede" i figli flottanti.

[GRAFICO / IMMAGINE: contenitore con bordo nero collassato a una linea, con l'immagine flottata a sinistra che ne esce]

### Layout a più colonne

Prima della diffusione di Flexbox e Grid i float erano molto usati per i layout a più colonne: affiancando gli elementi flottanti si ottenevano colonne allineate in orizzontale. Con i float occorre però gestire il problema del collasso dell'elemento genitore quando i figli sono flottanti.

### La tecnica clearfix

La soluzione è la tecnica *clearfix*, applicata alla classe `container` del genitore. Nell'esempio è stato aggiunto anche un paragrafo, per rendere più evidente il collasso: poiché il paragrafo resta nel flusso normale, il contenitore si estende quanto basta per avvolgerlo.

```html
<div class="container">
  <img src="https://placehold.co/150x150" alt="Placeholder Image">
  <p> This is an example of text flowing around a floated image.</p>
</div>
```

```css
.container {
  border: 1px solid black;
}

/* Clearfix CSS */
.container::after {
  content: "";
  display: block;
  clear: both;
}

img {
  float: left;
  margin-right: 20px;
}
```

Le dichiarazioni del clearfix hanno questo significato:

- `::after` è un pseudo-elemento che aggiunge un blocco invisibile dopo il contenuto del contenitore;
- `content: ""` fa sì che il pseudo-elemento esista senza mostrare alcun contenuto;
- `display: block` lo rende un elemento a livello di blocco;
- `clear: both` fa in modo che il pseudo-elemento si posizioni sotto gli elementi flottanti che lo precedono, su entrambi i lati.

Applicato il clearfix, il bordo del contenitore viene visualizzato correttamente. Rimuovendo la regola del clearfix, il contenitore collassa di nuovo. In pratica il clearfix costringe il genitore a "vedere" i figli flottanti, aggiungendo una proprietà `clear` dopo il contenuto flottante.

I float non sono più la scelta preferita per i layout complessi, ma restano essenziali in alcuni scenari: far scorrere il testo attorno alle immagini o lavorare su progetti legacy. Saperli usare e saperli azzerare (*clear*) correttamente è importante per mantenere layout ben strutturati e adattabili.

## Posizionamento

La proprietà `position` controlla come gli elementi vengono collocati nella pagina. I valori trattati sono `static`, `relative`, `absolute`, `fixed` e `sticky`. In generale conviene evitare `position` quando il flusso normale è sufficiente, usandola solo per ciò che deve uscire dal flusso.

### Posizionamento statico

Per impostazione predefinita tutti gli elementi sono posizionati in modo statico (`position: static`): seguono il flusso normale del documento, uno dopo l'altro, dall'alto verso il basso e da sinistra a destra. Non serve alcuna dichiarazione CSS e non si nota alcuna differenza, perché gli elementi restano dove si trovano naturalmente. Ecco un paragrafo con posizionamento statico predefinito:

```html
<p>This paragraph is statically positioned.</p>
```

Nel browser il paragrafo appare nella sua posizione naturale, secondo il flusso del documento.

### Posizionamento relativo

Il posizionamento relativo (`position: relative`) consente di spostare un elemento rispetto alla sua posizione normale senza alterare il flusso del documento. L'elemento viene spostato rispetto alla sua posizione statica assegnandogli nuove coordinate.

```html
<p class="relative">This paragraph is positioned relatively.</p>
```

```css
body {
  border: solid 1px black;
}

.relative {
  position: relative;
  top: 30px;
  left: 30px;
}
```

Il paragrafo appare `30px` più in basso e `30px` più a destra rispetto alla posizione originale, ma lo spazio che occuperebbe nel flusso normale resta riservato. Il posizionamento relativo è utile per spostare leggermente un elemento senza influire sul resto del layout.

Le proprietà di spostamento (`top`, `right`, `bottom`, `left`) si combinano con `position`. Un uso molto frequente di `position: relative` è definire un contenitore come riferimento per i figli posizionati in modo assoluto:

```css
.product-card {
  position: relative;
}
```

### Posizionamento assoluto

Il posizionamento assoluto (`position: absolute`) toglie l'elemento dal normale flusso del documento, rendendolo indipendente dagli altri. L'elemento viene collocato in un proprio livello, del tutto separato dal resto del layout. È utile per funzioni di interfaccia sovrapposte come modali, tooltip o menu a discesa, che possono coprire altri elementi della pagina.

Per impostazione predefinita l'elemento posizionato in modo assoluto viene collocato rispetto all'antenato posizionato più vicino (*containing block*). Se non esiste alcun antenato posizionato, il riferimento è il *containing block* iniziale, di solito il viewport del browser. L'elemento si sposta con le proprietà `top`, `bottom`, `left` e `right`, che indicano la distanza dai bordi del blocco contenitore. Per esempio `top: 30px` e `left: 30px` lo collocano a `30px` dai bordi superiore e sinistro del blocco contenitore.

```html
<div class="positioned">Absolutely Positioned</div>
```

```css
body {
  background-color: #eeeeee;
}

.positioned {
  position: absolute;
  top: 30px;
  left: 30px;
  background-color: coral;
}
```

L'elemento viene rimosso dal flusso e collocato a `30px` dall'alto e da sinistra rispetto al suo blocco contenitore.

Un altro esempio tipico è il badge ancorato all'angolo di una card: l'elemento si aggancia al primo antenato posizionato, qui la card con `position: relative`.

```css
.product-card {
  position: relative;
}

.badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
}
```

[GRAFICO / IMMAGINE: card con un badge ancorato all'angolo (`top: 1rem; right: 1rem`, cioè in alto a destra)]

Il posizionamento assoluto è particolarmente utile per elementi pensati per galleggiare sopra il resto del contenuto, come overlay o finestre modali. Poiché però l'elemento esce dal flusso, può creare vuoti o far collassare altri elementi se non viene gestito con cura.

### Posizionamento fisso

Con `position: fixed` l'elemento esce dal flusso normale e viene collocato rispetto al viewport: rimane nella stessa posizione anche quando l'utente scorre la pagina. Si usa spesso per intestazioni o barre di navigazione che devono restare sempre visibili. Nell'esempio il titolo resta fisso in alto:

```html
<h1>Fixed Header</h1>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.</p>
<p>Sed nisi. Nulla quis sem at nibh elementum imperdiet. Duis sagittis ipsum. Praesent mauris.</p>
<p>Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla.</p>
<p>Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.</p>
<p>Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor.</p>
<p>Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis.</p>
<p>Sed convallis tristique sem. Proin ut ligula vel nunc egestas porttitor. Morbi lectus risus.</p>
<p>Donec congue lacinia dui, a porttitor lectus condimentum laoreet. Nunc eu ullamcorper orci.</p>
<p>Quisque eget odio ac lectus vestibulum faucibus eget in metus. In pellentesque faucibus vestibulum.</p>
<p>Nulla at nulla justo, eget luctus tortor. Nulla facilisi. Duis aliquet egestas purus in blandit.</p>
```

```css
body {
  margin: 0;
  padding-top: 60px;
  font-family: Arial, sans-serif;
  line-height: 1.6;
}

h1 {
  position: fixed;
  top: 0;
  width: 500px;
  background: white;
  padding: 10px;
  border-bottom: 2px solid #ccc;
}

p {
  max-width: 600px;
  margin: 20px auto;
}
```

L'elemento `h1` resta agganciato alla parte alta del viewport e non si muove nemmeno durante lo scorrimento. È una soluzione adatta a elementi di interfaccia persistenti, come intestazioni o navigazione sempre visibili.

### Posizionamento sticky

`position: sticky` si comporta come un ibrido tra relativo e fisso. All'inizio l'elemento si comporta come se fosse posizionato in modo relativo e resta nel flusso del documento; quando l'utente lo fa scorrere oltre una certa soglia, "si appiccica" al viewport (di solito in alto) e si comporta come se fosse fisso. È ideale per barre di navigazione che diventano fisse solo dopo un certo punto dello scorrimento. L'HTML è quello dell'esempio precedente, con il titolo `Sticky Header`:

```css
h1 {
  position: sticky;
  top: 30px;
  left: 30px;
}
```

L'`h1` si comporta normalmente finché lo scorrimento non lo porta a `30px` dal bordo superiore: a quel punto si fissa in alto nel viewport.

Un esempio d'uso tipico è l'intestazione del sito, abbinata a `z-index` perché resti sopra il resto del contenuto:

```css
.site-header {
  position: sticky;
  z-index: 10;
}
```

> **Nota di incongruenza.** Nell'esempio delle slide del corso l'header sticky è mostrato senza una soglia (`top` o un'altra proprietà di spostamento), mentre l'altro esempio usa `top: 30px`. Senza una soglia l'elemento sticky si comporta come un elemento `relative` e non resta mai «attaccato»: per ottenere l'effetto serve almeno una proprietà di spostamento, per esempio `top: 0` (*Integrazione editoriale.*).

### Confronto tra absolute, fixed e sticky

| Valore | Flusso | Riferimento | Comportamento allo scorrimento |
| --- | --- | --- | --- |
| `absolute` | Fuori dal flusso | Antenato posizionato più vicino, altrimenti *containing block* iniziale | Resta nella sua posizione rispetto al riferimento |
| `fixed` | Fuori dal flusso | Viewport | Resta visibile nello stesso punto anche scorrendo la pagina |
| `sticky` | Nel flusso finché non raggiunge la soglia | Viewport, dopo la soglia | Si blocca in posizione dopo aver superato la soglia indicata |

Queste strategie permettono di realizzare layout con elementi flottanti, intestazioni sticky e componenti dinamici, rendendo sempre accessibili le informazioni importanti.

## `z-index` e impilamento

La proprietà `z-index` controlla l'ordine di impilamento verticale (*stacking order*) degli elementi posizionati che si sovrappongono. Quando più elementi sono sovrapposti, il valore di `z-index` stabilisce quale appare sopra: più il valore è alto, più l'elemento è vicino a chi guarda; valori più bassi lo collocano più indietro nella pila.

`z-index` funziona solo sugli elementi posizionati, cioè con un valore di `position` diverso da `static`, come `relative`, `absolute` o `fixed`. Il valore predefinito è `auto`, che mantiene l'elemento nell'ordine di impilamento normale. Conviene usare valori piccoli e motivati, per esempio `10` per l'header del sito e `1` per un badge. L'impilamento avviene all'interno di *stacking context* (contesti di impilamento): un elemento posizionato con `z-index` diverso da `auto` (ma anche, per esempio, un elemento con `opacity` minore di 1 o con `transform`) crea un nuovo contesto, e i suoi discendenti vengono ordinati solo al suo interno. Un figlio con `z-index: 999` non può quindi superare un elemento che sta sopra il suo genitore (*Integrazione editoriale.*).

Esempio con tre riquadri, che nell'HTML sono semplici `div` nel contenitore:

```html
<div class="container">
  <div class="box1">Box 1</div>
  <div class="box2">Box 2</div>
  <div class="box3">Box 3</div>
</div>
```

Il CSS li posiziona in modo che si sovrappongano:

```css
.container {
  position: relative;
  width: 300px;
  height: 300px;
  border: 1px solid black;
}

.box1 {
  position: absolute;
  z-index: 1;
  background: lightcoral;
  top: 20px;
  left: 20px;
  width: 100px;
  height: 100px;
}

.box2 {
  position: absolute;
  z-index: 3;
  background: gold;
  top: 40px;
  left: 40px;
  width: 100px;
  height: 100px;
}

.box3 {
  position: absolute;
  z-index: 2;
  background: lightgreen;
  top: 60px;
  left: 60px;
  width: 100px;
  height: 100px;
}
```

[GRAFICO / IMMAGINE: tre riquadri sovrapposti in diagonale; il giallo (`z-index: 3`) sta sopra il verde (`2`), che sta sopra il corallo chiaro `lightcoral` (`1`)]

Il contenitore ha `position: relative` e tutti i riquadri al suo interno hanno `position: absolute`; ognuno ha un diverso valore di `z-index`, da cui il risultato a livelli sovrapposti: `box2` sopra, poi `box3`, infine `box1`.

`z-index` permette di creare "strati" in una pagina web: gli elementi con valori più alti stanno sopra quelli con valori più bassi. È particolarmente utile per gestire gli elementi sovrapposti nei layout complessi, come modali, pop-up o tooltip.

## Stati e feedback accessibili

Un'interfaccia posizionata con cura deve anche segnalare con chiarezza lo stato degli elementi interattivi. Il risultato atteso di questa parte è osservabile e verificabile: un header sticky, un badge `absolute` e stati `hover` e `focus` visibili, in modo che sia chi usa il mouse sia chi naviga da tastiera riceva un riscontro.

Un esempio di base (*Integrazione editoriale.*; il materiale indica il tema senza svilupparlo):

```css
.btn:hover {
  background-color: navy;
}

.btn:focus-visible {
  outline: 3px solid orange;
  outline-offset: 2px;
}
```

- `:hover` dà un riscontro a chi usa il mouse;
- `:focus-visible` mostra un contorno ben visibile quando l'elemento riceve il focus da tastiera;
- non va mai rimosso l'`outline` predefinito (`outline: none`) senza sostituirlo con un indicatore di focus equivalente.
