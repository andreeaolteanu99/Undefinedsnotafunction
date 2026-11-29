# Responsive web design

Il *responsive web design* è un approccio allo sviluppo web che mira a creare siti capaci di offrire un'esperienza di visualizzazione e di interazione ottimale su un'ampia gamma di dispositivi, dai computer desktop agli smartphone. Il principio fondamentale è l'adattabilità: il sito modifica impaginazione e contenuti in base alle dimensioni dello schermo e alle capacità del dispositivo. Questo modulo descrive i componenti del responsive design, le *media query*, i *breakpoint* più diffusi e l'approccio *mobile first*, con esempi di catalogo prodotti e di barra di navigazione.

## Componenti del responsive design

Il responsive design si basa tipicamente su tre componenti:

- **Griglie fluide** (*fluid grids*): usano unità relative, come le percentuali, al posto di unità fisse come i pixel, così il contenuto si ridimensiona e si riorganizza in base alla dimensione dello schermo.
- **Immagini flessibili**: si ridimensionano all'interno dei loro contenitori, evitando di uscirne sugli schermi piccoli.
- **Media query**: permettono di applicare stili diversi in base alle caratteristiche del dispositivo, in primo luogo la larghezza del *viewport* (l'area visibile della pagina nel browser).

Il responsive design è una filosofia di progettazione, non una tecnologia specifica: si appoggia in larga misura a funzionalità CSS come le media query ed è agevolato dai moderni strumenti di layout.

## Rapporto con Grid e Flexbox

Tra il responsive design e strumenti come CSS Grid e Flexbox esiste un rapporto simbiotico: il primo è un concetto, un approccio; i secondi sono strumenti pratici che rendono l'implementazione molto più semplice ed efficiente.

CSS Grid è un sistema di layout bidimensionale che consente disposizioni complesse ed è ottimo sia per l'impaginazione generale sia per i layout dei singoli componenti. Rispetto ai metodi più datati, come i *float* o i layout basati su tabelle, Flexbox e Grid offrono maggiore flessibilità e controllo, richiedono meno codice e sono progettati pensando alla responsività.

Nei design responsive i due sistemi si usano spesso insieme: Flexbox per i componenti e i layout monodimensionali, Grid per la struttura complessiva della pagina e i layout bidimensionali. La scelta dipende dalle esigenze specifiche del layout.

### Esempio di griglia responsive

La griglia parte con una sola colonna sugli schermi piccoli, passa a due colonne su quelli di dimensioni medie e a tre su quelli più grandi:

```html
<div class="grid-container">
  <div class="grid-item">Item 1</div>
  <div class="grid-item">Item 2</div>
  <div class="grid-item">Item 3</div>
</div>
```

```css
.grid-container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 768px) {
  .grid-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1024px) {
  .grid-container {
    grid-template-columns: 1fr 1fr 1fr;
  }
}
```

### Altre funzionalità CSS e HTML utili

- La funzione `calc()` permette di mescolare unità diverse ed eseguire calcoli, utile per layout flessibili.
- Le immagini responsive sono un altro aspetto cruciale: l'attributo `srcset` e l'elemento `picture` di HTML5 consentono di servire file immagine diversi in base alle capacità del dispositivo, evitando che sugli schermi piccoli o a bassa risoluzione si scarichino immagini inutilmente grandi.

## Media query

Le media query sono un componente fondamentale del responsive design: permettono di applicare stili diversi in base alle caratteristiche del dispositivo o del browser, adattando la presentazione senza modificare il contenuto. Una media query è composta da un tipo di media e da una o più espressioni che verificano condizioni specifiche. Se le condizioni sono vere, si applicano gli stili corrispondenti. Poiché la condizione riguarda il viewport, il sito si adatta al dispositivo di chi lo visita.

### Sintassi

```css
@media mediatype and (feature: value) {
  /* CSS rules go here */
}
```

`mediatype` indica il tipo di media a cui la query si applica; la coppia `feature: value` definisce la condizione da soddisfare. La sintassi CSS all'interno del blocco resta invariata: le regole si scrivono come di consueto. Il comportamento è simile a quello di un `if`: se la condizione è vera, le regole contenute si applicano; altrimenti no.

### Tipi di media

I tipi di media descrivono la categoria generale del dispositivo.

| Tipo | Descrizione |
| --- | --- |
| `all` | adatto a tutti i dispositivi; è il valore predefinito se non si specifica un tipo |
| `print` | per materiale paginato e documenti visualizzati a schermo in anteprima di stampa |
| `screen` | destinato principalmente agli schermi |

In passato esistevano altri tipi, come `handheld` e `tv`, ma la maggior parte è stata deprecata a favore delle caratteristiche, che permettono di individuare i dispositivi con maggiore precisione.

### Caratteristiche di media

Le caratteristiche (*media feature*) descrivono aspetti specifici dello *user agent*, del dispositivo di output o dell'ambiente.

| Caratteristica | Descrizione |
| --- | --- |
| `width`, `height` | larghezza e altezza del viewport; spesso usate con i prefissi `min-` o `max-` per gli intervalli |
| `aspect-ratio` | rapporto tra larghezza e altezza del viewport |
| `orientation` | orientamento del dispositivo: `landscape` (orizzontale) o `portrait` (verticale) |
| `resolution` | risoluzione del dispositivo di output, in punti per pollice (dpi) o per centimetro (dpcm) |
| `hover` | verifica se il meccanismo di input principale può eseguire l'*hover* sugli elementi |
| `prefers-color-scheme` | rileva se l'utente ha richiesto un tema chiaro o scuro |

```css
@media screen and (min-width: 768px) {
  /* Styles for screens at least 768px wide */
}

@media screen and (aspect-ratio: 16/9) {
  /* Styles for screens with a 16:9 aspect ratio */
}

@media screen and (orientation: landscape) {
  /* Styles for landscape orientation */
}

@media screen and (min-resolution: 300dpi) {
  /* Styles for high-resolution screens */
}

@media (hover: hover) {
  /* Styles for devices that support hover */
}

@media (prefers-color-scheme: dark) {
  /* Styles for dark mode */
}
```

### `min-width` e `max-width`

- `min-width` applica le regole da quella larghezza in poi;
- `max-width` le applica fino a quella larghezza.

In entrambi i casi la soglia è inclusa. Con `min-width: 768px`:

| Larghezza | Condizione | Stili applicati |
| --- | --- | --- |
| 767px | falsa | quelli esterni alla `@media` |
| 768px | vera | quelli interni alla `@media` |
| 900px | vera | quelli interni alla `@media` |

Con `max-width: 768px`:

| Larghezza | Condizione | Stili applicati |
| --- | --- | --- |
| 500px | vera | quelli interni alla `@media` |
| 768px | vera | quelli interni alla `@media` |
| 769px | falsa | quelli esterni alla `@media` |

Il ragionamento si può riformulare così: per impostazione predefinita si usa lo stile di base del sito; se l'utente accede da un certo schermo, determinati componenti cambiano stile in un modo; se accede da un altro schermo, cambiano in un altro modo; e così via.

Esempio sulla spaziatura di una griglia di prodotti:

```css
.product-grid {
  display: grid;
  gap: 1rem;
}

@media (min-width: 768px) {
  .product-grid {
    display: grid;
    gap: 2rem;
  }
}

/* se la width del viewport è inferiore a 768px, nella
product grid si applica gap: 1rem; se la width del
viewport è 768px o maggiore, si applica gap: 2rem; */
```

### Combinare più condizioni

Le condizioni si combinano con operatori logici. `and` unisce più caratteristiche, mentre `not` e `only` servono a negare o isolare una media query:

```css
@media screen and (min-width: 768px) and (orientation: landscape) {
  /* Styles for landscape screens at least 768px wide */
}
```

Più query separate da virgole funzionano come un operatore "or":

```css
@media screen and (min-width: 768px), print {
  /* Styles for screens at least 768px wide OR for print */
}
```

### Media query e cascata

Le media query non aumentano la specificità: raggruppano soltanto regole condizionali. All'interno di ciascuna valgono le normali regole della cascata CSS. Se due regole hanno la stessa specificità e sono entrambe vere, vince quella scritta dopo.

## Breakpoint

I *breakpoint* (punti di interruzione) sono i punti del design in cui layout e contenuti si modificano per adattarsi a schermi di dimensioni diverse. In CSS si implementano con le media query, di solito sulla larghezza del viewport. Ad esempio, un breakpoint a 768 pixel può distinguere il layout mobile da quello tablet:

```css
/* Styles for screens wider than 768px */
@media screen and (min-width: 768px) {
  body {
    font-size: 1.125rem;
  }
}
```

Da 768 pixel di larghezza in su, la dimensione del testo sale a `1.125rem`, cioè 18 pixel.

### Breakpoint comuni

Non esiste una soluzione valida per tutti: i breakpoint appropriati dipendono dal design e dal contenuto del sito. Alcuni insiemi sono però molto usati come punto di partenza. Il primo corrisponde alle categorie principali di dispositivi:

| Dispositivi | Larghezza |
| --- | --- |
| Piccoli (smartphone) | fino a 640px |
| Medi (tablet) | da 641px a 1024px |
| Grandi (desktop) | da 1025px in su |

Una suddivisione più granulare:

| Dispositivi | Larghezza |
| --- | --- |
| Extra small | fino a 576px |
| Small | da 577px a 768px |
| Medium | da 769px a 992px |
| Large | da 993px a 1200px |
| Extra large | da 1201px in su |

Altri esempi diffusi, espressi con `min-width`:

| Dispositivi | Larghezza |
| --- | --- |
| Extra small | meno di 576px |
| Small | 576px o più |
| Medium | 768px o più |
| Large | 992px o più |
| Extra large | 1200px o più |
| Extra extra large | 1400px o più |

Questi valori sono pratiche comuni, non regole rigide, e la scelta migliore per un progetto va determinata dal contenuto e dal design, non da numeri arbitrari o da dimensioni di dispositivi. La tendenza attuale è inoltre verso un approccio più fluido, in cui i design si adattano gradualmente a un'ampia gamma di dimensioni invece di cambiare drasticamente a soglie fisse.

Anche l'impostazione dei breakpoint dovrebbe quindi partire da dispositivi reali. Come riferimenti indicativi si possono considerare smartphone (circa 570px), tablet (circa 780px), laptop (circa 1024px) e desktop (oltre 1024px).

Nota: le soglie indicate nelle slide del corso (circa 570, 780 e 1024px) differiscono leggermente da quelle dei valori comuni elencati sopra (576, 768, 992, 1200px); sono tutte indicazioni di partenza, non standard.

## Approccio mobile first

Il *mobile first* è una filosofia di progettazione e una strategia di sviluppo che dà priorità alla realizzazione del sito per i dispositivi mobili prima di quella per gli schermi più grandi. La versione mobile è il punto di partenza e viene poi arricchita progressivamente per schermi e dispositivi con più risorse. È l'opposto dell'approccio tradizionale, in cui i siti erano progettati prima per il desktop e poi ridotti o adattati agli schermi piccoli.

### Principio e motivazioni

- **Essenzialità**: i contenuti e le funzionalità più importanti vengono resi disponibili e ottimizzati per primi sugli schermi più piccoli. Questo obbliga a concentrarsi sull'essenziale e porta a un'esperienza più snella ed efficiente su tutti i dispositivi.
- **Abitudini d'uso**: i dispositivi mobili rappresentano ormai oltre la metà del traffico web globale, e molti utenti accedono a internet principalmente dallo smartphone.
- **Prestazioni**: i dispositivi mobili hanno spesso meno potenza di calcolo e possono essere collegati a reti più lente. Progettare prima per il mobile incentiva a ottimizzare fin dall'inizio, a vantaggio di tutti i dispositivi.
- **Priorità dei contenuti**: lo spazio limitato impone di decidere con attenzione che cosa è davvero essenziale e come presentarlo, dando spesso un'esperienza più mirata e facile da usare, che può poi essere ampliata per gli schermi grandi senza perdere l'essenza del contenuto.
- **SEO**: Google utilizza il *mobile-first indexing*, cioè usa prevalentemente la versione mobile dei contenuti per indicizzazione e posizionamento; privilegiare l'esperienza mobile può quindi migliorare posizionamento e visibilità.

Non mancano le difficoltà: partire dal mobile può limitare la creatività sugli schermi grandi, può essere difficile immaginare all'inizio funzionalità complesse su dispositivi mobili, e può risultare complicato convincere le parti interessate (*stakeholder*) a dare priorità al mobile, specie se sono abituate a vedere prima i design desktop. Nonostante ciò, l'approccio resta una strategia efficace: favorisce l'efficienza, si concentra su contenuti e funzionalità essenziali ed è in linea con il comportamento degli utenti.

### Implementazione con le media query

In CSS il mobile first si realizza con le media query `min-width`, che arricchiscono progressivamente il design per gli schermi più grandi. Gli stili di base, fuori da ogni media query, sono quelli per il mobile:

```html
<div class="container">
  <h1>Responsive Design</h1>
  <p>This is a simple example of responsive design using media queries.</p>
</div>
```

```css
/* Base styles for mobile */
.container {
  width: 100%;
  padding: 10px;
}

/* Styles for larger screens */
@media screen and (min-width: 768px) {
  body {
    font-size: 1.2rem;
  }

  .container {
    width: 750px;
    margin: 0 auto;
    padding: 20px;
  }
}

@media screen and (min-width: 1024px) {
  .container {
    width: 960px;
  }
}
```

Un secondo esempio, con tre paragrafi di testo, usa lo stesso schema (base per il mobile, poi tablet e desktop):

```css
/* Base styles for mobile */
.container {
  width: 100%;
  padding: 15px;
}

/* Styles for tablets */
@media screen and (min-width: 768px) {
  .container {
    width: 750px;
    margin: 0 auto;
  }
}

/* Styles for desktops */
@media screen and (min-width: 1024px) {
  .container {
    width: 960px;
  }
}
```

## Esempio: catalogo prodotti da mobile a desktop

Il catalogo si costruisce in tre passaggi, dallo schermo più stretto al più largo.

### Base mobile: una colonna

Si parte dalla finestra stretta: una colonna deve essere già leggibile. Il primo stile sta fuori dalle media query ed è la base mobile first.

```css
.product-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spazio);
}
```

Qui `var(--spazio)` è un valore condiviso, definito come variabile CSS.

### Tablet: due colonne

La regola si aggiunge dopo quella di base e cambia soltanto il numero di colonne; gli altri stili restano validi.

```css
@media (min-width: 768px) {
  .product-grid {
    grid-template-columns:
      repeat(2, minmax(0, 1fr));
  }
}
```

Sotto i 768px si ha una colonna; da 768px, due.

### Desktop: tre colonne

La seconda soglia viene scritta dopo la prima. A 1024px sono vere entrambe le condizioni, ma, a parità di specificità, vince la regola successiva.

```css
@media (min-width: 1024px) {
  .product-grid {
    grid-template-columns:
      repeat(3, minmax(0, 1fr));
  }
}
```

[GRAFICO / IMMAGINE: griglia `.product-grid` con una colonna sotto i 768px, due colonne da 768px e tre colonne da 1024px]

## Esempio: navigazione responsive

Anche la barra di navigazione deve cambiare: sugli schermi stretti i link stanno in colonna, con più spazio tornano in riga. L'ordine nell'HTML rimane lo stesso.

```css
.nav-links {
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  .nav-links { flex-direction: row; }
}
```

Su mobile si può anche usare un menu a espansione con un'icona personalizzata (per esempio l'icona *hamburger*) e mostrare le voci della navigazione con gli elementi `details` e `summary`:

```html
<details>
  <summary>
    <nav>…</nav>
  </summary>
</details>
```

## Da ricordare

- Il viewport e le media query guidano l'adattamento del layout (e, con esse, le variabili definite in `:root` per i valori condivisi).
- Si parte dagli stili base, senza media query, per lo schermo più stretto, e si aggiungono regole con `min-width` per gli schermi più grandi.
- Le modifiche vanno verificate su più schermi.
