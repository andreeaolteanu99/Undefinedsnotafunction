# Accessibilità e CSS

Questo modulo presenta due aspetti pratici dell'accessibilità nel CSS: gli strumenti per verificare il contrasto dei colori e le tecniche per nascondere contenuti senza renderli inaccessibili a chi usa tecnologie assistive.

## Strumenti per verificare il contrasto dei colori

Un buon contrasto tra colori è fondamentale per l'accessibilità e la leggibilità di un sito. Diversi strumenti aiutano sviluppatori e designer a controllare e mantenere rapporti di contrasto adeguati.

### WebAIM Color Contrast Checker

Uno strumento molto diffuso è il Color Contrast Checker di WebAIM. È uno strumento online in cui si inseriscono i colori di primo piano e di sfondo di un progetto, per vedere subito se rispettano gli standard delle *Web Content Accessibility Guidelines* (WCAG). È semplice da usare e dà un riscontro immediato sul superamento o meno dei requisiti di contrasto.

Basta visitare il sito e inserire i codici esadecimali dei due colori. Lo strumento calcola il rapporto di contrasto e indica se rispetta il livello AA o AAA delle WCAG 2.0. Ecco un esempio di valori di colore nel CSS:

```html
<link rel="stylesheet" href="styles.css">
<p>Hello, World!</p>
```

```css
body {
  background-color: #FFFFFF;
  color: #333333;
}
```

Qui si imposta uno sfondo bianco (`#FFFFFF`) e un testo grigio scuro (`#333333`). Questi codici si possono inserire nello strumento di WebAIM per verificarne il rapporto di contrasto.

### TPGi Colour Contrast Analyzer

Un altro strumento utile è il Colour Contrast Analyzer di TPGi. È un'applicazione desktop con funzioni più avanzate rispetto agli strumenti online:

- consente di analizzare intere pagine web, non soltanto singole coppie di colori;
- dispone di un selettore di colore (*color picker*, o contagocce) che preleva i colori direttamente dallo schermo, utile per controllare i contrasti di progetti esistenti;
- offre simulazioni di diversi tipi di deficit della visione dei colori, per verificare che il progetto sia accessibile anche a chi ha varie forme di daltonismo.

Per usarlo occorre scaricare e installare l'applicazione. Una volta installata, il contagocce permette di selezionare i colori sullo schermo e di vedere subito il rapporto di contrasto. Questo è particolarmente comodo con progetti complessi o per controllare siti già online.

### Limiti degli strumenti automatici

Questi strumenti garantiscono testi leggibili sullo sfondo, un aspetto essenziale per tutti e ancor più per chi ha disabilità visive. Vanno però usati insieme alla verifica manuale e ai riscontri degli utenti: contesti ed esigenze diverse possono richiedere aggiustamenti che gli strumenti automatici non suggeriscono. Un uso regolare di questi strumenti porta a progetti non solo gradevoli, ma anche inclusivi, e migliora l'esperienza di tutti i visitatori.

## Nascondere contenuti senza renderli inaccessibili

Nascondere contenuti in una pagina è una pratica comune, ma va fatto senza compromettere l'accessibilità. Le diverse tecniche influiscono in modo diverso sul modo in cui le tecnologie assistive interpretano e presentano i contenuti.

Una nozione preliminare: l'*albero di accessibilità* (*accessibility tree*) è la struttura che le tecnologie assistive, come gli screen reader, usano per interpretare i contenuti di una pagina e interagire con essi. Rappresenta contenuto e significato semantico in una forma comprensibile per tali tecnologie.

### `display: none`

Il metodo più comune è `display: none`:

```html
<link rel="stylesheet" href="styles.css">
<p class="hidden">Hidden text</p>
<p>Visible text</p>
```

```css
.hidden {
  display: none;
}
```

Il contenuto viene nascosto alla vista, ma anche rimosso dall'albero di accessibilità: screen reader e altre tecnologie assistive non possono accedervi. Questo metodo va quindi usato solo quando si vuole eliminare del tutto il contenuto, sia dalla presentazione visiva sia dall'accessibilità.

### `visibility: hidden`

```html
<link rel="stylesheet" href="styles.css">
<p class="hidden">Hidden text</p>
<p>Visible text</p>
```

```css
.hidden {
  visibility: hidden;
}
```

`visibility: hidden` nasconde il contenuto alla vista ma lo mantiene nel flusso del documento, quindi occupa ancora spazio nella pagina. Come `display: none`, lo rimuove però anche dall'albero di accessibilità, per cui gli screen reader non possono leggerlo. Va usato solo quando il contenuto deve essere nascosto a tutti, comprese le persone che usano tecnologie assistive.

### Contenuto visivamente nascosto (`.sr-only`)

Per contenuti da nascondere alla vista ma lasciare accessibili agli screen reader si usa una tecnica detta *visually hidden* o *screen reader only*. Un esempio comune è la classe `.sr-only`:

```html
<link rel="stylesheet" href="styles.css">
<p class="sr-only">Hidden text</p>
<p>Visible text</p>
```

```css
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

La regola usa proprietà come `position`, `clip` e `white-space`. Per il momento basta sapere che nasconde efficacemente il contenuto alla vista, lasciandolo accessibile agli screen reader. È utile per fornire contesto aggiuntivo a chi usa uno screen reader senza modificare il layout visivo.

### L'attributo `hidden`

Per attivare e disattivare la visibilità di un contenuto si può usare l'attributo `hidden`:

```html
<p hidden>This content is hidden</p>
<p>This content is visible</p>
```

L'attributo `hidden` è supportato dalla maggior parte dei browser moderni e nasconde il contenuto sia alla vista sia all'albero di accessibilità. Si può commutare facilmente con JavaScript.

### Riepilogo

| Tecnica | Nascosto alla vista | Occupa spazio | Accessibile agli screen reader |
| --- | --- | --- | --- |
| `display: none` | sì | no | no |
| `visibility: hidden` | sì | sì | no |
| `.sr-only` | sì | no (ridotto a 1px) | sì |
| attributo `hidden` | sì | no | no |

Nota (*Integrazione editoriale.*): le lezioni dichiarano esplicitamente solo l'ingombro di `visibility: hidden`. Gli altri valori della colonna «Occupa spazio» derivano dal funzionamento delle tecniche: la classe `.sr-only` usa `position: absolute` e dimensioni di 1px, quindi esce dal flusso; l'attributo `hidden` equivale a `display: none`.

### Cautela con i contenuti importanti

Conviene essere prudenti quando si nascondono contenuti importanti. Se un'informazione è essenziale per comprendere o usare il sito, deve essere visibile e accessibile a tutti. I contenuti si nascondono solo quando questo migliora davvero l'esperienza d'uso.
