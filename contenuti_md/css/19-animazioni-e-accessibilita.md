# Animazioni e accessibilità

Le animazioni CSS permettono di creare effetti dinamici e coinvolgenti senza ricorrere a JavaScript. Se usate con criterio migliorano l'esperienza d'uso, ma possono anche creare seri problemi ad alcune persone. Questo modulo illustra il funzionamento delle animazioni CSS, le questioni di accessibilità che le riguardano e il modo in cui la media query `prefers-reduced-motion` aiuta a gestirle.

## Le animazioni CSS

Un'animazione CSS fa passare un elemento da uno stile a un altro in modo graduale, nell'arco di una durata stabilita. Si compone di due parti: la regola `@keyframes` e la proprietà `animation`.

### La regola `@keyframes`

La regola `@keyframes` definisce le fasi dell'animazione e indica quali stili l'elemento deve avere nei vari momenti. Esempio:

```css
@keyframes slide-in {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(0);
  }
}
```

La regola, di nome `slide-in`, descrive un'animazione che sposta un elemento da sinistra verso destra. Le percentuali indicano l'avanzamento dell'animazione: `0%` è l'inizio e `100%` la fine. La funzione `translateX` controlla la posizione orizzontale dell'elemento mentre entra nella vista.

### La proprietà `animation`

Per applicare l'animazione a un elemento si usa la proprietà `animation`. Nell'esempio seguente l'animazione viene anche ripetuta all'infinito, così da poterla osservare di continuo.

```html
<link rel="stylesheet" href="styles.css">
<div class="sliding-element">Hello, I slide in!</div>
```

```css
@keyframes slide-in {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(0);
  }
}

.sliding-element {
  animation: slide-in 2s ease-out infinite;
}
```

[GRAFICO / IMMAGINE: anteprima di un riquadro con il testo "Hello, I slide in!" che entra da sinistra ripetutamente]

L'animazione `slide-in` viene applicata con una durata di 2 secondi e la funzione di temporizzazione `ease-out`.

### Le proprietà individuali

`animation` è una scorciatoia (*shorthand*) per diverse proprietà singole:

| Proprietà | Funzione |
| --- | --- |
| `animation-name` | indica la regola `@keyframes` da usare |
| `animation-duration` | stabilisce quanto dura l'animazione |
| `animation-timing-function` | definisce come procede l'animazione nel tempo, per esempio `ease`, `linear`, `ease-in-out` |
| `animation-delay` | imposta un ritardo prima dell'avvio |
| `animation-iteration-count` | indica quante volte l'animazione si ripete |
| `animation-direction` | stabilisce se l'animazione procede in avanti, all'indietro o in alternanza |
| `animation-fill-mode` | specifica lo stile dell'elemento prima e dopo l'animazione |
| `animation-play-state` | permette di mettere in pausa e riprendere l'animazione |

Usate singolarmente, queste proprietà danno un controllo più preciso:

```html
<link rel="stylesheet" href="styles.css">
<div class="complex-animation">Watch my colors change!</div>
```

```css
.complex-animation {
  animation-name: color-change;
  animation-duration: 3s;
  animation-timing-function: linear;
  animation-delay: 1s;
  animation-iteration-count: infinite;
  animation-direction: alternate;
}

@keyframes color-change {
  0% {
    background-color: red;
  }
  50% {
    background-color: blue;
  }
  100% {
    background-color: green;
  }
}
```

Questo codice crea un'animazione in cui il colore di sfondo dell'elemento passa di continuo dal rosso al blu e al verde.

### Animazioni attivate da eventi

Gli effetti animati possono essere attivati da eventi, come il passaggio del mouse su un elemento:

```html
<link rel="stylesheet" href="styles.css">
<button class="button">Hover over me!</button>
```

```css
.button {
  background-color: blue;
  transition: background-color 0.3s;
}

.button:hover {
  background-color: red;
}
```

Questo esempio usa la proprietà `transition`, più semplice per gli effetti di base, e mostra come il CSS sappia rendere animati anche gli elementi interattivi.

### Uso con moderazione

Le animazioni CSS sono potenti, ma vanno usate con misura. Un uso eccessivo può peggiorare le prestazioni e risultare fastidioso o problematico per chi ha particolari esigenze di accessibilità. Conviene sempre prevedere la possibilità di ridurre o disattivare le animazioni per chi preferisce meno movimento.

## Problemi di accessibilità delle animazioni

Le animazioni possono migliorare l'aspetto di un sito e l'esperienza d'uso, ma pongono sfide di accessibilità per alcune persone.

- **Disagio fisico.** Chi soffre di disturbi vestibolari o di sensibilità al movimento può avere vertigini, nausea o mal di testa davanti a certi tipi di movimento sullo schermo.
- **Distrazione.** Le animazioni possono distrarre le persone con disabilità cognitive o disturbi dell'attenzione.
- **Lampeggiamenti.** Effetti rapidi di lampeggiamento o stroboscopici sono particolarmente critici, perché possono scatenare crisi epilettiche nelle persone con epilessia fotosensibile. Come regola generale, si evitano contenuti che lampeggiano più di tre volte al secondo.
- **Difficoltà di lettura.** Le animazioni possono rendere difficile concentrarsi sul contenuto o leggerlo. Il problema riguarda soprattutto chi ha una vista debole o difficoltà di lettura e fatica a seguire un testo in movimento o un layout che cambia.

## La media query `prefers-reduced-motion`

Per affrontare questi problemi il CSS offre la media query `prefers-reduced-motion`. Permette di rilevare se l'utente ha richiesto, a livello di sistema, animazioni ed effetti di movimento ridotti.

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Questo frammento disattiva la maggior parte delle animazioni e delle transizioni per chi ha indicato la preferenza per il movimento ridotto. Ecco come funziona:

- la regola `@media` verifica se l'utente preferisce il movimento ridotto; in caso affermativo applica gli stili racchiusi;
- all'interno della media query il selettore `*` colpisce tutti gli elementi e sovrascrive le proprietà di animazione e transizione;
- `animation-duration` e `transition-duration` sono portate a un valore minuscolo (`0.01ms`): l'animazione di fatto scompare, ma può comunque arrivare a conclusione, cosa che può essere importante per alcune funzionalità;
- `animation-iteration-count: 1` fa sì che le animazioni cicliche vengano eseguite una sola volta;
- `scroll-behavior: auto` disattiva lo scorrimento fluido (*smooth scrolling*);
- la dichiarazione `!important` garantisce che queste regole prevalgano sugli altri stili di animazione.

### Un approccio mirato

Il metodo appena visto riduce davvero il movimento, ma è un intervento generalizzato. Per un controllo più preciso si possono definire alternative a movimento ridotto specifiche per ciascuna animazione:

```css
.animated-element {
  transition: transform 0.3s ease-in-out;
}

@media (prefers-reduced-motion: reduce) {
  .animated-element {
    transition: none;
  }
}
```

In questo caso la `transition` viene disattivata solo per un elemento specifico, quando è richiesto il movimento ridotto. Si possono così offrire esperienze alternative, meno ricche di movimento, a chi ne ha bisogno.

## Buone pratiche

L'obiettivo non è eliminare ogni movimento dal sito, ma offrire opzioni che permettano a tutti di interagire con i contenuti in modo confortevole. Un certo movimento può restare utile per l'usabilità e per il *feedback* visivo, anche per chi preferisce il movimento ridotto.

- Usare le animazioni con criterio e non solo come decorazione.
- Evitare movimenti ampi e inattesi.
- Fornire, quando possibile, comandi per mettere in pausa, fermare o nascondere le animazioni.
- Usare `prefers-reduced-motion` per offrire un'alternativa a basso movimento, in modo che il contenuto resti accessibile e confortevole anche per le persone sensibili al movimento.
