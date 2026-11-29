# Overflow, trasformazioni e filtri

Questo modulo tratta tre strumenti CSS per controllare la presentazione degli elementi: `overflow`, che gestisce il contenuto eccedente le dimensioni del contenitore; `transform`, che modifica l'aspetto di un elemento (spostamento, rotazione, scala) senza alterare il layout; `filter`, che applica effetti grafici come sfocatura, variazioni di colore e di contrasto.

## Overflow

L'*overflow* (traboccamento) descrive come un elemento gestisce il contenuto che supera o eccede le sue dimensioni. Per esempio, il testo di un `div` può uscire dai bordi del contenitore.

L'overflow è bidimensionale: l'asse x determina l'overflow orizzontale e l'asse y quello verticale. Le proprietà `overflow-x` e `overflow-y` controllano i due assi separatamente.

Gli esempi seguenti usano `overflow-y` su un `div` alto `200px` che contiene cinque paragrafi di testo:

```html
<div>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
  <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
</div>
```

### Nascondere il contenuto eccedente: `hidden`

Con il valore `hidden` il contenuto in eccesso viene nascosto del tutto:

```css
div {
  height: 200px;
  overflow-y: hidden;
}
```

Il problema del traboccamento è risolto, ma il contenuto in più diventa completamente irraggiungibile.

### Rendere l'elemento scorrevole: `scroll`

Con il valore `scroll` l'elemento diventa scorrevole:

```css
div {
  height: 200px;
  overflow-y: scroll;
}
```

Il contenitore si trasforma in un elemento scorrevole e permette di vedere tutto il contenuto scorrendolo in modo indipendente dallo scorrimento della pagina. In alternativa si può lasciare la decisione al browser con il valore `auto`.

[GRAFICO / IMMAGINE: riquadro alto 200px con barra di scorrimento verticale che contiene più paragrafi di testo]

Lo scorrimento verticale è in genere considerato accettabile, mentre quello orizzontale è spesso messo in discussione, perché di solito non è una scelta di design comune.

| Valore | Effetto |
| --- | --- |
| `hidden` | Nasconde il contenuto eccedente, che non è più raggiungibile |
| `scroll` | Rende l'elemento scorrevole |
| `auto` | Lascia al browser la decisione di mostrare lo scorrimento |

## La proprietà `transform`

La proprietà `transform` permette di modificare la presentazione visiva degli elementi senza influire sul layout degli altri. Consente di applicare diverse trasformazioni, come ruotare, scalare, inclinare (*skew*) o traslare (spostare) un elemento nello spazio 2D o 3D.

Funziona applicando una trasformazione matematica al sistema di coordinate dell'elemento: se ne possono quindi cambiare forma e posizione mantenendo intatti il suo posto originario e il flusso del documento.

L'esempio di partenza è un riquadro rosso. Al `body` è assegnato un bordo nero pieno, per rendere visibile il `.box` annidato al suo interno:

```html
<div class="box"></div>
```

```css
body {
  border: 2px solid black;
}

.box {
  width: 200px;
  height: 200px;
  background-color: red;
}
```

### `translate`

La funzione `translate` sposta un elemento dalla posizione corrente.

```css
.box {
  width: 200px;
  height: 200px;
  background-color: red;
  transform: translate(50px, 100px);
}
```

La regola sposta l'elemento con classe `box` di 50 pixel verso destra e di 100 pixel verso il basso rispetto alla posizione originale.

### `rotate`

La funzione `rotate` ruota un elemento attorno a un punto fisso.

```css
.box {
  margin: 100px;
  width: 200px;
  height: 200px;
  background-color: red;
  transform: rotate(45deg);
}
```

L'elemento ruota di quarantacinque gradi in senso orario.

### `scale`

La funzione `scale` modifica le dimensioni di un elemento.

```css
.box {
  margin: 100px;
  width: 200px;
  height: 200px;
  background-color: red;
  transform: scale(1.5, 2);
}
```

L'elemento diventa una volta e mezzo più largo e due volte più alto rispetto alle dimensioni originali.

### Combinare più trasformazioni

Più trasformazioni si possono combinare in un'unica dichiarazione:

```css
.box {
  margin: 100px;
  width: 200px;
  height: 200px;
  background-color: red;
  transform: translate(50px, 50px) rotate(45deg) scale(1.5);
}
```

L'elemento viene spostato di 50 pixel verso destra e verso il basso, ruotato di 45 gradi e ingrandito di una volta e mezzo.

### Considerazioni sull'accessibilità

Per quanto efficace per creare design accattivanti, `transform` richiede attenzione all'accessibilità.

- **Ordine di lettura degli screen reader.** Gli screen reader potrebbero non rendere fedelmente il contenuto trasformato. Se `transform` riordina visivamente gli elementi, gli screen reader continuano a leggere il contenuto nell'ordine originale del DOM, con il rischio di confondere chi li usa.
- **Ridimensionamento del testo.** Con `scale` applicato al testo, evitare dimensioni troppo piccole o troppo grandi: un testo minuscolo è difficile da leggere, uno troppo grande può uscire dal contenitore e diventare illeggibile. Per ridimensionare il testo è in genere preferibile ricorrere alle proprietà tipografiche appropriate.
- **Movimento e percezione della profondità.** Se `transform` serve per animazioni, occorre pensare a chi è sensibile al movimento: animazioni eccessive o rapide possono causare disagio o, per alcune persone, scatenare crisi epilettiche. Conviene offrire un modo per ridurre o disattivare le animazioni. Con le trasformazioni 3D va ricordato che non tutti percepiscono la profondità allo stesso modo: le informazioni importanti trasmesse tramite effetti 3D devono essere disponibili anche in forma 2D o testuale.
- **Nascondere i contenuti correttamente.** Se `transform` serve a nascondere o mostrare contenuto, questo deve restare accessibile a screen reader e navigazione da tastiera. Un contenuto da nascondere va nascosto davvero, per esempio con `display: none;` o `visibility: hidden;`, e non soltanto spostato fuori dallo schermo.
- **Dimensione dei bersagli interattivi.** Applicando `transform` a elementi interattivi come pulsanti o link, l'area cliccabile deve restare intuitiva e facile da raggiungere. Un pulsante trasformato in modo drastico può essere visivamente confuso o difficile da cliccare, soprattutto per chi ha difficoltà motorie.

In sintesi, `transform` va usata con responsabilità: gli elementi trasformati vanno verificati con diverse tecnologie assistive, valutando modi alternativi per accedere a informazioni o funzioni che le trasformazioni potrebbero compromettere.

## La proprietà `filter`

La proprietà `filter` applica effetti grafici agli elementi di una pagina. È particolarmente utile per modificare la presentazione di immagini, sfondi e persino testo senza intervenire sulla risorsa originale. Permette effetti come sfocatura, variazioni cromatiche e regolazioni del contrasto.

### Sintassi

```css
selector {
  filter: function(amount);
}
```

`function` è lo specifico effetto da applicare e `amount` è di solito un valore che ne determina l'intensità.

### `blur`

```html
<img src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg" alt="A cute orange cat lying on its back.">
```

```css
img {
  filter: blur(2px);
}
```

`blur` applica una sfocatura gaussiana: il valore, in pixel, rappresenta il raggio della sfocatura. La regola sfoca di 2 pixel tutte le immagini della pagina. È utile per creare profondità o per oscurare parti di un'immagine.

[GRAFICO / IMMAGINE: un simpatico gatto arancione sdraiato sulla schiena (immagine usata in tutti gli esempi dei filtri; qui con `blur(2px)`) — fonte: https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg]

### `brightness`

`brightness` regola la luminosità: con `0%` l'elemento diventa completamente nero, con valori superiori al `100%` la luminosità aumenta. L'HTML è lo stesso dell'esempio precedente.

```css
img {
  filter: brightness(150%);
}
```

La regola aumenta del `50%` la luminosità dell'immagine. Serve a far risaltare le immagini o a ottenere un effetto sbiadito.

### `grayscale`

`grayscale` converte l'elemento in scala di grigi. Il valore è una percentuale: `100%` indica grigi completi, `0%` lascia l'immagine invariata.

```css
img {
  filter: grayscale(100%);
}
```

La regola converte l'immagine in scala di grigi completa. Si usa per un aspetto vintage o per dare meno risalto a certi elementi.

### `sepia`

`sepia` applica un viraggio seppia. Come `grayscale`, usa una percentuale.

```css
img {
  filter: sepia(80%);
}
```

La regola applica un effetto seppia all'`80%`, adatto a un aspetto vintage o d'epoca.

### `hue-rotate`

`hue-rotate` ruota la tonalità (*hue*) dell'elemento. Il valore è in gradi e rappresenta una rotazione lungo il cerchio dei colori.

```css
img {
  filter: hue-rotate(90deg);
}
```

La regola ruota di `90` gradi la tonalità dell'immagine. Può servire a ottenere effetti psichedelici o a modificare la combinazione cromatica complessiva.

### Combinare più filtri

Si possono applicare più filtri allo stesso elemento separandoli con uno spazio:

```css
img {
  filter: contrast(150%) brightness(110%) sepia(30%);
}
```

La regola applica un contrasto maggiore, una luminosità leggermente aumentata e un tenue effetto seppia. Combinando i filtri si ottengono effetti visivi complessi e originali, adatti alle esigenze del progetto.

### Riepilogo delle funzioni

| Funzione | Argomento | Effetto |
| --- | --- | --- |
| `blur()` | pixel | Sfocatura gaussiana (raggio) |
| `brightness()` | percentuale | `0%` nero, oltre `100%` più luminoso |
| `grayscale()` | percentuale | `100%` scala di grigi completa, `0%` invariato |
| `sepia()` | percentuale | Viraggio seppia |
| `hue-rotate()` | gradi | Rotazione della tonalità |

Esistono altre funzioni, come `contrast`, `invert` e `saturate`. Come per ogni strumento potente, i filtri vanno usati per migliorare il design senza sovraccaricare gli utenti né compromettere l'accessibilità.
