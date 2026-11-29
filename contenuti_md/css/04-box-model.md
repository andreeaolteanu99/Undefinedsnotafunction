# Il box model

Ogni elemento HTML viene rappresentato dal browser come una scatola rettangolare. Il *box model* descrive come questa scatola è composta e come se ne calcolano le dimensioni. Conoscerlo permette di controllare misure, spazi e bordi degli elementi, per esempio quelli di una card.

## Larghezza e altezza

Le proprietà `width` e `height` controllano le dimensioni di un elemento. Possono essere espresse in pixel (`px`), percentuali (`%`), unità del viewport (`vw`, `vh`) e altre unità.

### Le proprietà `width` e `height`

`width` specifica la larghezza di un elemento. Se non è indicata, il valore predefinito è `auto`: il browser determina la larghezza in base al contenuto, al genitore e al tipo di `display`. Un `div` con `width: auto`, per esempio, si estende fino a riempire tutta la larghezza del contenitore.

Anche `height` vale `auto` per impostazione predefinita, quindi l'altezza si adatta al contenuto.

```html
<head>
  <style>
    .box {
      width: 100px;
      height: 100px;
      background-color: skyblue;
    }
  </style>
</head>
<body>
  <div class="box"></div>
</body>
```

Il `div` con classe `box` occupa `100px` in larghezza e in altezza e ha sfondo `skyblue`. Il pixel è un'unità di misura fissa, che consente un controllo preciso delle dimensioni.

[GRAFICO / IMMAGINE: quadrato azzurro (skyblue) di 100px per 100px]

### Le proprietà `min-width` e `min-height`

`min-width` indica la larghezza minima che un elemento può avere: anche se il contenuto è più piccolo, l'elemento non scende sotto questo valore. `min-height` fa lo stesso per l'altezza.

```html
<head>
  <style>
    .box {
      width: 50px;
      min-width: 100px;
      height: 50px;
      min-height: 100px;
      background-color: lightcoral;
    }
  </style>
</head>
<body>
  <div class="box"></div>
</body>
```

Anche se `width` e `height` valgono `50px`, la scatola risulta di `100px` per `100px`, perché `min-width` e `min-height` sono maggiori e prevalgono. In questo modo gli elementi non diventano troppo piccoli, a vantaggio della coerenza e dell'usabilità del design.

### Le proprietà `max-width` e `max-height`

`max-width` indica la larghezza massima che un elemento può raggiungere, anche se lo spazio disponibile sarebbe maggiore. `max-height` fa lo stesso per l'altezza, indipendentemente dalla quantità di contenuto.

```html
<head>
  <style>
    .box {
      width: 200px;
      max-width: 150px;
      height: 200px;
      max-height: 150px;
      background-color: lightgreen;
    }
  </style>
</head>
<body>
  <div class="box"></div>
</body>
```

Anche se la scatola è impostata a `200px` per `200px`, `max-width` e `max-height` la limitano a `150px` per `150px`. Quando i valori massimi sono inferiori a `width` e `height`, hanno la precedenza.

### Precedenza tra le proprietà

`min-width` e `min-height` prevalgono su `width` e `height`, mentre `max-width` e `max-height` limitano le dimensioni quando i valori le superano. Per esempio, con `width: 600px` e `max-width: 500px` l'elemento è largo `500px`. In questo modo le dimensioni restano entro l'intervallo desiderato, qualunque sia il valore di `width` e `height`.

| Proprietà | Effetto |
| --- | --- |
| `width`, `height` | Dimensione dell'elemento (predefinito: `auto`) |
| `min-width`, `min-height` | Dimensione minima; prevale su `width` e `height` |
| `max-width`, `max-height` | Dimensione massima; prevale su `width` e `height` se più piccola |

## Le componenti del box model

Ogni elemento è circondato da una scatola formata da quattro parti, elencate dall'interno verso l'esterno:

- **content** (area del contenuto): lo spazio che contiene il contenuto vero e proprio, come testo o immagini;
- **padding**: lo spazio interno, tra l'area del contenuto e il bordo;
- **border**: il bordo, cioè il confine visibile dell'elemento;
- **margin**: lo spazio esterno al bordo, che separa l'elemento dagli altri.

Il contenuto è la parte più interna della scatola.

[GRAFICO / IMMAGINE: diagramma del box model con il riquadro arancione del contenuto al centro, circondato da tre bordi esterni annidati privi di etichetta — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-is-the-css-box-model-1.png]

Queste quattro componenti sono essenziali per calcolare la larghezza e l'altezza totali di un elemento.

### Il padding

Il `padding` aggiunge spazio attorno al contenuto, tra il contenuto e il bordo, migliorandone la leggibilità. Si possono impostare valori diversi per i quattro lati con `padding-top`, `padding-right`, `padding-bottom` e `padding-left`.

```css
p {
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 30px;
  padding-left: 40px;
  border: 2px solid black;
}
```

[GRAFICO / IMMAGINE: diagramma del box model con l'area arancione del contenuto racchiusa nell'area azzurra del padding, circondata da due contorni esterni privi di etichetta — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-is-the-css-box-model-2.png]

Il padding si trova all'interno del bordo, a differenza del margine, che sta all'esterno. La proprietà abbreviata `padding` accetta da uno a quattro valori, con le stesse regole illustrate più avanti per `margin`. Questo esempio con la forma abbreviata imposta `15px` in alto, `5px` a destra, `2px` in basso e `8px` a sinistra:

```css
padding: 15px 5px 2px 8px;
```

### Il bordo

Il bordo è il contorno visibile dell'elemento. Si personalizza con la proprietà `border`, che raccoglie larghezza, stile e colore:

```css
border: 5px solid blue;
```

[GRAFICO / IMMAGINE: diagramma del box model con l'area arancione del contenuto, l'area azzurra del padding e un'area blu scuro del bordo, circondate da un contorno esterno privo di etichetta — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-is-the-css-box-model-3.png]

Se un valore è omesso si usa il predefinito: `medium` per la larghezza, `none` per lo stile e il colore corrente del testo per il colore.

La forma abbreviata `border` applica gli stessi valori a tutti i lati. Per lati diversi si usano `border-width`, `border-style` e `border-color`:

```css
border-width: 2px 4px 7px 12px;
border-style: dashed solid solid dashed;
border-color: blue red green black;
```

Ciascuna di queste proprietà accetta fino a quattro valori, applicati in senso orario a partire dall'alto. Con un solo valore, questo vale per tutti e quattro i lati.

### Il margine

Il margine è lo spazio esterno al bordo e determina la distanza tra un elemento e quelli circostanti. Aiuta a separare gli elementi e a definire la struttura del layout. Come per il padding, i valori dei quattro lati si possono impostare con la proprietà `margin`.

[GRAFICO / IMMAGINE: diagramma del box model con quattro aree annidate; dal centro: area arancione del contenuto, area azzurra del padding, area blu scuro del bordo e area grigia esterna del margine — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-is-the-css-box-model-4.png]

```css
margin: 3px 12px 9px 7px;
```

In questo esempio il margine è di `3px` in alto, `12px` a destra, `9px` in basso e `7px` a sinistra.

## Margin e padding

Il margine controlla lo spazio esterno a un elemento, separandolo dagli altri; il padding controlla lo spazio interno, migliorando leggibilità ed estetica del contenuto.

### Le proprietà `margin`

I margini dei quattro lati sono `margin-top`, `margin-right`, `margin-bottom` e `margin-left`. Dato questo HTML con tre paragrafi:

```html
<p>Paragraph one</p>
<p>Paragraph two</p>
<p>Paragraph three</p>
```

l'esempio seguente applica `20px` solo in alto a ciascun paragrafo, con un bordo nero su tutti e quattro i lati per rendere visibile lo spazio:

```css
p {
  margin-top: 20px;
  border: 2px solid black;
}
```

Esempio con tutti e quattro i lati, applicato a un paragrafo posto tra due `span` (anche negli esempi successivi sulla forma abbreviata):

```html
<span>Paragraph one</span>
<p>Paragraph two</p>
<span>Paragraph three</span>
```


```css
p {
  margin-top: 10px;
  margin-right: 20px;
  margin-bottom: 30px;
  margin-left: 40px;
  border: 2px solid black;
}
```

### La forma abbreviata di `margin`

La proprietà `margin` accetta uno, due, tre o quattro valori. La stessa logica vale per `padding`.

| Valori | Significato | Esempio |
| --- | --- | --- |
| Uno | Lo stesso valore su tutti e quattro i lati | `margin: 10px;` |
| Due | Il primo per alto e basso, il secondo per sinistra e destra | `margin: 10px 20px;` |
| Tre | Alto, poi sinistra e destra insieme, poi basso | `margin: 10px 20px 30px;` |
| Quattro | Alto, destra, basso, sinistra (senso orario) | `margin: 10px 20px 30px 40px;` |

Per esempio, `margin: 10px 20px 30px;` assegna `10px` in alto, `20px` a sinistra e a destra e `30px` in basso. Con quattro valori, `margin: 10px 20px 30px 40px;` assegna `10px` in alto, `20px` a destra, `30px` in basso e `40px` a sinistra.

## Il margin collapsing

Il *margin collapsing* (collasso dei margini) si verifica quando due margini verticali entrano in contatto: invece di sommarsi, si fondono in un unico margine pari al maggiore dei due. Il fenomeno riguarda solo i margini verticali (superiore e inferiore), non quelli orizzontali (sinistro e destro). Spesso confonde chi inizia, ma è pensato per ottenere spaziature più uniformi nei documenti.

### Elementi fratelli adiacenti

Il caso più semplice è quello di due elementi fratelli:

```html
<style>
  .box1 {
    margin-bottom: 20px;
    background-color: lightblue;
  }
  .box2 {
    margin-top: 30px;
    background-color: lightgreen;
  }
</style>

<div class="box1">Box 1</div>
<div class="box2">Box 2</div>
```

Ci si potrebbe aspettare una distanza di 50 pixel (20 più 30), ma per effetto del collasso lo spazio reale è di 30 pixel, il maggiore dei due margini.

[GRAFICO / IMMAGINE: due box adiacenti separati da uno spazio di 30px, non di 50px]

### Genitore e primo o ultimo figlio

I margini possono collassare anche tra un elemento e il suo primo o ultimo figlio, se nulla separa il margine del genitore da quello del figlio: né bordo, né padding, né contenuto in linea (*inline*), né *clearance*.

```html
<style>
  .parent {
    margin-top: 40px;
    background-color: lightyellow;
  }
  .child {
    margin-top: 30px;
    background-color: lightpink;
  }
</style>

<div class="parent">
  <div class="child">Child element</div>
</div>
```

Il figlio non si trova a 70 pixel dall'alto (40 più 30): i margini collassano e si usa il maggiore, cioè 40 pixel.

### Elementi vuoti

Se un elemento non ha contenuto, padding né bordo, i suoi margini superiore e inferiore possono collassare in uno solo:

```html
<style>
  .empty-block {
    margin-top: 20px;
    margin-bottom: 10px;
    height: 0;
  }
  .next-block {
    background-color: lightgray;
  }
</style>

<div class="empty-block"></div>
<div class="next-block">Next block</div>
```

I margini di `empty-block` collassano in un unico margine di 20 pixel, il maggiore dei due.

### Come evitare il collasso

Un padding (o un bordo) sul genitore impedisce il collasso tra genitore e figlio:

```html
<style>
  .parent {
    margin-top: 40px;
    padding-top: 1px;
    background-color: lightyellow;
  }
  .child {
    margin-top: 30px;
    background-color: lightpink;
  }
</style>

<div class="parent">
  <div class="child">Child element</div>
</div>
```

Il padding di un pixel sul genitore evita il collasso: tra la parte superiore del genitore e il contenuto del figlio ci sono in totale 71 pixel. Sapere quando il collasso avviene e come prevenirlo rende i layout più prevedibili e manutenibili.

## `content-box` e `border-box`

La proprietà `box-sizing` determina come si calcolano larghezza e altezza di un elemento. Può valere `content-box` (predefinito) oppure `border-box`. Si può applicare a tutti gli elementi del documento con il selettore universale:

```css
* {
  box-sizing: border-box;
}
```

### Il modello `content-box`

Con `content-box`, `width` e `height` determinano le dimensioni della sola area del contenuto, senza padding, bordo e margine. Questo modello serve quando occorre un controllo preciso sull'area del contenuto.

La larghezza totale si ottiene sommando alla larghezza del contenuto il padding sinistro e destro e i bordi sinistro e destro. Analogamente, l'altezza totale è data dall'altezza del contenuto più il padding superiore e inferiore e i bordi superiore e inferiore.

```css
div {
  width: 300px;
  height: 200px;
  padding: 20px;
  border: 4px solid black;
}
```

Applicata a un semplice `<div></div>`, con `content-box` l'area del contenuto è di 300px per 200px. La larghezza totale visualizzata è 300px (contenuto) + 40px (padding) + 8px (bordi) = 348px; l'altezza si calcola allo stesso modo.

### Il modello `border-box`

Con `border-box`, `width` e `height` includono contenuto, padding e bordo (ma non il margine): sono le dimensioni totali dell'elemento. Questo modello conviene quando la dimensione complessiva deve restare fissa anche se cambiano padding o bordi, cosa spesso utile nei layout responsive.

### Confronto

Due `div` con le stesse misure ma diverso `box-sizing` risultano di dimensioni diverse:

```html
<link rel="stylesheet" href="styles.css">
<div class="box" id="red-div"></div>
<div class="box" id="blue-div"></div>
```

```css
.box {
  width: 300px;
  height: 200px;
  padding: 20px;
  border: 4px solid black;
  margin: 10px;
}

#red-div {
  box-sizing: content-box;
  background-color: red;
}

#blue-div {
  box-sizing: border-box;
  background-color: blue;
}
```

I due elementi hanno gli stessi `width`, `height`, `padding`, `border` e `margin`; cambiano solo il colore e il valore di `box-sizing`, con un effetto importante sulle dimensioni finali.

[GRAFICO / IMMAGINE: due box con le stesse misure; quello rosso (`content-box`) risulta più grande di quello blu (`border-box`)]

| Modello | `width` e `height` includono | Larghezza totale dell'esempio |
| --- | --- | --- |
| `content-box` | Solo il contenuto | 300px + 40px + 8px = 348px |
| `border-box` | Contenuto, padding e bordo | 300px |

La scelta dipende dalle esigenze del progetto. `border-box` è sempre più diffuso per la sua semplicità e flessibilità: la misura finale è più prevedibile e le card risultano coerenti, ma è utile conoscere entrambi i modelli. Un errore comune è ritrovarsi con una larghezza maggiore del previsto perché il padding si aggiunge a `width` in modalità `content-box`; ad esempio, una card con `width: 100%`, bordo e padding supera il contenitore se il box model non è `border-box`.

```css
* { box-sizing: border-box; }

.product-card {
  width: 100%;
  border: 1px solid grey;
  padding: 1.5rem;
}
```

## Il CSS reset

Un *CSS reset* è un foglio di stile che rimuove tutta o parte della formattazione predefinita applicata dai browser agli elementi HTML. Per esempio, paragrafi e titoli hanno margini predefiniti anche se non sono definiti esplicitamente, e lo stesso accade con molte altre proprietà. Inoltre i browser non applicano gli stessi stili predefiniti: quelli di Chrome possono differire da quelli di Firefox o di Edge, con risultati incoerenti da evitare il più possibile.

Rimuovere gli stili predefiniti offre una base uniforme per il design e riduce le differenze tra browser e dispositivi. Semplifica anche la stilizzazione, perché restano visibili solo gli stili scritti esplicitamente. Esistono due approcci: i reset personalizzati e quelli di terze parti.

### Reset personalizzati

Sono fogli di stile scritti da zero per le esigenze del progetto. Offrono grande flessibilità sugli stili da azzerare, ma richiedono tempo per essere sviluppati e mantenuti. Una regola molto comune azzera margini e padding di tutti gli elementi:

```html
<h1>Example Heading</h1>
<p>This is a paragraph.</p>
```

```css
* {
  margin: 0;
  padding: 0;
}
```

Di solito si scrive all'inizio del foglio di stile. L'asterisco è il selettore universale e corrisponde a tutti gli elementi, che così hanno margine e padding predefiniti pari a zero sui quattro lati. Da questa base si personalizzano gli elementi con selettori più specifici, scritti più in basso nel foglio di stile. Lo stesso approccio permette di azzerare gli stili di qualsiasi altro elemento, scegliendo gli opportuni selettori.

### Reset di terze parti

Per risparmiare tempo si possono usare fogli di stile già pronti, da scaricare e aggiungere al progetto.

- `Normalize.css` uniforma gli stili di molti elementi HTML mantenendo però alcuni stili predefiniti utili, in particolare quelli importanti per l'accessibilità. Corregge inoltre bug e incoerenze comuni.
- `sanitize.css` è una libreria che rende coerenti gli stili predefiniti nei principali browser moderni. È sviluppata insieme a `Normalize.css`, quindi le due evolvono in parallelo. Offre anche fogli di stile separati per scopi specifici, come la normalizzazione di moduli e tipografia.

Si sceglie l'opzione più adatta al progetto, ed è possibile combinare reset di terze parti e reset personalizzati.

### Accessibilità e prestazioni

Un reset non deve eliminare stili utili a screen reader e ad altre tecnologie assistive, perché l'applicazione deve essere accessibile a tutti. Conviene anche considerare l'impatto sulle prestazioni: i fogli di stile aggiuntivi devono essere scaricati prima che si applichino gli stili personalizzati.

Grazie ai reset si parte da una base neutra per realizzare il design, ottenendo un'esperienza più uniforme tra browser e dispositivi.

## Errori frequenti

- Selettore che non corrisponde all'elemento voluto.
- Regola duplicata e più specifica che prevale su quella attesa.
- Confusione tra `margin` (spazio esterno) e `padding` (spazio interno).
- `width` con padding e bordo che producono dimensioni inattese, quando non si usa `border-box`.
