# Esempio guidato: carosello di contenitori

Un carosello di contenitori è uno scorrimento in linea di box: possono scorrere immagini, sezioni, card e altri elementi. Si usa per mostrare contenuti come quelli di una galleria, di una sezione dedicata ai partner o di una timeline. In questo esempio si costruisce, con solo HTML e CSS, una fila di card che scorre in orizzontale in modo continuo, con la possibilità di fermarla e con un comportamento adeguato per tastiera e movimento ridotto.

Effetto desiderato: una fila di card che scorre in orizzontale da destra verso sinistra all'interno di un'area visibile.

[GRAFICO / IMMAGINE: riquadro rettangolare con una sequenza di card affiancate che si muovono verso sinistra, indicate da frecce]

## Una finestra, una fila

Le card sono già affiancate grazie a Flexbox. L'idea è muovere l'intera fila e non ogni singola card. La finestra (`.carousel-window`) delimita l'area visibile, mentre `overflow: clip` ritaglia ciò che ne esce. La fila (`.events-track`) è il contenitore flex che raccoglie le card.

```css
.carousel-window {
  overflow: clip;
}

.events-track {
  display: flex;
  gap: 1.25rem;
}
```

## Spostare in orizzontale con `translateX()`

La proprietà `transform` cambia la posizione visiva dell'elemento. Il suo valore `translateX()` lo sposta sull'asse orizzontale; un valore negativo lo sposta verso sinistra.

```css
.events-track {
  transform: translateX(-20rem);
}
```

## Le keyframes: partenza e arrivo

Il movimento riceve un nome, qui `scorri-eventi`. Con `from` si indica la partenza e con `to` l'arrivo; il browser calcola da solo le posizioni intermedie.

```css
@keyframes scorri-eventi {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-20rem);
  }
}
```

## Avviare il movimento con `animation`

La proprietà `animation` richiama le keyframes per nome. In questo caso `30s` è la durata di un giro, `linear` mantiene il ritmo costante e `infinite` ripete l'animazione sempre nello stesso verso.

```css
.events-track {
  animation: scorri-eventi 30s linear infinite;
}
```

## Mettere il movimento in pausa

### Con il CSS

La proprietà `animation-play-state` controlla la riproduzione: `paused` ferma l'animazione, `running` la fa proseguire. Con `:hover` la fila si ferma quando il mouse passa sull'area del carosello.

```css
.carousel-window:hover .events-track {
  animation-play-state: paused;
}
```

### Con un controllo HTML

La pausa si può affidare anche a una casella di spunta. Etichetta (`label`) e casella (`checkbox`) sono collegate tramite `for` e `id`. La pseudo-classe `:checked` vale quando la casella è spuntata, e il combinatore `~` seleziona i fratelli successivi: per questo l'ordine degli elementi nell'HTML conta, e la casella deve precedere la finestra del carosello.

```html
<input id="pausa-eventi" type="checkbox">
<label for="pausa-eventi">Pausa</label>
<div class="carousel-window">...</div>
```

```css
#pausa-eventi:checked
  ~ .carousel-window .events-track {
  animation-play-state: paused;
}
```

## Effetto Pac-Man: giro continuo

Per un giro continuo senza interruzioni gli elementi del carosello vengono ripetuti due volte. La fila viene spostata di N card e N spazi (*gap*). Quando il giro finisce non resta alcuno spazio vuoto a destra, perché le card sono N * 2: il nuovo giro si sovrappone esattamente alla seconda fila del giro precedente, e l'animazione ricomincia senza che si noti il salto.

```css
.events-track {
  --card-width: min(88%, 22rem);
}

/* Dentro le keyframes con ipotesi 6 card */
to {
  transform: translateX(calc(
    -6 * (var(--card-width) + 1.25rem)
  ));
}
```

Lo spostamento finale è quindi pari a 6 volte la larghezza di una card (`--card-width`) più il gap di `1.25rem`, nell'ipotesi di 6 card originali.

## Tastiera e movimento ridotto

Per chi naviga con la tastiera la fila in movimento è un ostacolo: le card non devono sfuggire mentre ricevono il focus. La pseudo-classe `:focus-within` vale quando un elemento interno ha il focus. In tal caso si toglie il movimento con `animation: none` e si lascia scorrere il contenuto con `overflow: auto`.

```css
.carousel-window:focus-within {
  overflow: auto;
}

.carousel-window:focus-within
  .events-track {
  animation: none;
}
```

La media query `prefers-reduced-motion` legge la preferenza dell'utente per il movimento ridotto. Quando è attiva, il carosello non si muove da solo e lo scorrimento resta a comando dell'utente.

```css
@media (prefers-reduced-motion: reduce) {
  .carousel-window { overflow: auto; }
  .events-track { animation: none; }
}
```
