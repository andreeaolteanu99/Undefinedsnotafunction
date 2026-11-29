# Liste e link

Elenchi e link sono tra gli elementi più frequenti di una pagina web. Questo modulo spiega come regolare la spaziatura delle voci di un elenco con `margin` o `line-height`, come personalizzare i marcatori con le proprietà `list-style`, perché gli stili predefiniti dei link sono importanti per l'usabilità e come definire l'aspetto dei diversi stati di un link.

## Spaziatura delle voci di elenco

Margini e altezza di riga sono strumenti fondamentali per distanziare le voci di un elenco e migliorarne leggibilità e aspetto.

### Spaziatura con `margin`

Si possono creare spazi tra le voci applicando proprietà `margin` agli elementi `li`. Il metodo controlla lo spazio *esterno* a ciascuna voce, aumentando o riducendo la distanza tra le voci.

Si consideri un elenco non ordinato con tre voci:

```html
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>
```

Per impostazione predefinita HTML non inserisce molto spazio tra le voci. Per aggiungere spazio sotto ciascuna voce si usa `margin-bottom`:

```css
li {
  margin-bottom: 40px;
}
```

Ogni voce dell'elenco riceve `40px` di margine inferiore.

### Spaziatura con `line-height`

Un altro modo è la proprietà `line-height`, che regola lo spazio verticale tra le righe di testo all'interno di una singola voce.

Il suo effetto principale riguarda le righe di una stessa voce; può influire indirettamente sulla spaziatura complessiva tra le voci solo se ciascuna contiene una sola riga di testo. Se una voce ha più righe, `line-height` agisce sulla distanza tra quelle righe e non regola direttamente lo spazio tra voci distinte. Per controllare la distanza tra le voci vere e proprie si usano invece le proprietà `margin` o `padding`.

Applicata allo stesso elenco:

```css
li {
  line-height: 2; 
}
```

`line-height: 2;` imposta l'altezza di riga al doppio della dimensione del font, creando più spazio verticale all'interno di ciascuna voce.

| Proprietà | Cosa regola |
| --- | --- |
| `margin` (es. `margin-bottom`) | Lo spazio esterno a ciascuna voce, cioè la distanza tra le voci |
| `line-height` | Lo spazio verticale tra le righe di testo di una voce |

## Le proprietà `list-style`

La proprietà `list-style` controlla l'aspetto degli elenchi, sia ordinati (`ol`) sia non ordinati (`ul`). È una proprietà abbreviata che raggruppa tre proprietà:

- `list-style-type`
- `list-style-position`
- `list-style-image`

### `list-style-type`

Definisce il tipo di marcatore o di numerazione. Per gli elenchi non ordinati si può scegliere fra diversi stili di punto, come dischi (*disc*), cerchi (*circle*) o quadrati (*square*). Per gli elenchi ordinati si possono usare sistemi di numerazione diversi, come numeri decimali, numeri romani o caratteri alfabetici.

```html
<ul style="list-style-type: square;">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>
```

I punti dell'elenco diventano quadrati. È la più usata delle tre proprietà, perché incide direttamente sull'aspetto del marcatore o della numerazione.

### `list-style-position`

Controlla la posizione del marcatore o del numero rispetto al contenuto della voce. I valori possibili sono due:

- `outside` (predefinito): il marcatore compare fuori dal contenuto;
- `inside`: il marcatore compare dentro il contenuto, quindi il testo che va a capo si allinea con il marcatore.

```html
<ul style="list-style-position: inside;">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>
<ul style="list-style-position: outside;">
  <li>Item 4</li>
  <li>Item 5</li>
  <li>Item 6</li>
</ul>
```

L'esempio applica `inside` e `outside` a due elenchi diversi. La proprietà è utile per controllare l'allineamento del contenuto, soprattutto quando una voce occupa più righe.

[GRAFICO / IMMAGINE: due elenchi puntati uno sotto l'altro: il primo (Item 1, Item 2, Item 3) con i marcatori dentro il contenuto (`inside`), il secondo (Item 4, Item 5, Item 6) con i marcatori fuori dal contenuto (`outside`)]

### `list-style-image`

Permette di usare un'immagine come marcatore delle voci, per dare all'elenco uno stile personale.

```html
<head>
  <style>
    ul {
      list-style-image: url('https://cdn.freecodecamp.org/platform/universal/freecodecamp-org-gravatar.jpeg');
      list-style-position: inside;
    }
  </style>
</head>
<body>
  <ul>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
  </ul>
</body>
```

I punti sono sostituiti da un logo personalizzato. L'immagine scelta deve essere piccola e adatta al design della pagina: se è troppo grande o complessa rende l'elenco più difficile da leggere.

### La proprietà abbreviata `list-style`

Le tre proprietà si combinano in un'unica dichiarazione `list-style`. L'ordine dei valori non è rilevante e si possono indicare tutti e tre insieme.

```html
<ul style="list-style: square inside url('https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg');">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>
```

Le voci usano marcatori quadrati, posizionati all'interno del contenuto, con un'immagine personalizzata come punto elenco. Se l'immagine non è disponibile o non viene mostrata, si ricorre ai marcatori quadrati come *fallback*.

## Importanza degli stili predefiniti dei link

Gli stili predefiniti dei link hanno un ruolo cruciale per usabilità e accessibilità. Di norma i link non visitati sono blu e quelli visitati viola: è uno standard che gli utenti si aspettano e su cui fanno affidamento per navigare. Lo scopo principale è fornire indizi visivi chiari che permettano di distinguere gli elementi interattivi da quelli che non lo sono, un presupposto di un'esperienza di navigazione intuitiva.

Gli stili predefiniti equivalgono a:

```html
<link rel="stylesheet" href="styles.css">

<a href="/">Example link</a>
```

```css
a:link {
  color: blue;
  text-decoration: underline;
}

a:visited {
  color: purple;
}
```

Svolgono diverse funzioni:

- il blu dei link non visitati risalta sulla maggior parte degli sfondi e dei testi, rendendo i link facili da individuare; questo contrasto permette di scorrere rapidamente la pagina alla ricerca di elementi di navigazione o informazioni importanti;
- la sottolineatura rafforza l'idea che il testo sia cliccabile, un ulteriore indizio visivo particolarmente utile a chi è daltonico o fatica a distinguere i colori;
- il cambio di colore dei link visitati (di norma in viola) aiuta a tenere traccia dei percorsi già fatti, utile nei siti ampi o nelle ricerche, perché evita di tornare per errore sulle stesse pagine.

Senza alcun CSS personalizzato, la maggior parte dei browser mostra i link di questo esempio in blu e sottolineati; dopo il clic il colore diventa viola, dando un riscontro immediato sulla cronologia di navigazione.

```html
<p>Learn more about <a href="https://www.example.com/cats">cats</a> and <a href="https://www.example.com/dogs">dogs</a>.</p>
```

### Personalizzare mantenendo i principi

I designer modificano spesso questi stili per adeguarli all'estetica del sito, ma ne vanno mantenuti i principi di fondo. Chi cambia gli stili predefiniti deve assicurarsi che:

- i link siano chiaramente distinguibili dal testo normale;
- vi sia una differenza visibile tra link visitati e non visitati;
- i colori scelti abbiano un contrasto sufficiente con lo sfondo.

Un esempio di stile personalizzato:

```css
a:link {
  color: blue;
  text-decoration: none;
  border-bottom: 1px solid blue;
}

a:visited {
  color: purple;
  border-bottom: 1px solid purple;
}
```

Si mantiene la combinazione blu e viola, ma la sottolineatura è sostituita da un bordo inferiore, per un aspetto più moderno.

Oltre agli stati predefinito e visitato, i link hanno di norma anche gli stati `hover` e `active`:

```css
a:hover {
  color: red;
}

a:active {
  color: darkorange;
}
```

Questi stati danno riscontro immediato durante l'interazione e migliorano l'usabilità complessiva del sito.

In sintesi, si possono personalizzare gli stili dei link, ma i principi alla base di quelli predefiniti vanno rispettati: contribuiscono a un'esperienza web usabile e accessibile e aiutano a navigare e a interagire con i contenuti. Nel progettare gli stili dei link si dà sempre priorità a chiarezza ed esperienza dell'utente.

## Stili dei diversi stati dei link

Un link può trovarsi in stati diversi: `link`, `visited`, `hover`, `focus` e `active`. Distinguerli visivamente aiuta a riconoscere i link e dà un riscontro chiaro dopo le interazioni, con vantaggi per usabilità e accessibilità. Gli stili degli stati indicano quali link sono già stati visitati, con quale link si sta interagendo e che cosa accadrà al clic. Per chi ha disabilità visive o cognitive, stili distinti rendono la navigazione molto più semplice e intuitiva; in generale, stati chiari offrono un riscontro immediato, riducono la confusione e migliorano la navigabilità del sito.

### Le pseudo-classi

Gli stati si definiscono con le **pseudo-classi** (*pseudo-classes*). Una pseudo-classe è una parola chiave aggiunta a un selettore che indica uno stato particolare dell'elemento selezionato. Per esempio `:hover` può cambiare il colore di un pulsante quando il puntatore ci passa sopra, mentre `:visited` cambia il colore di un link già visitato. Le pseudo-classi permettono di applicare stili in base allo stato di un elemento o all'interazione dell'utente, senza markup HTML aggiuntivo.

Sintassi, in cui `A` è il selettore e `:B` la pseudo-classe:

```css
A:B {
  property: value;
}
```

### I cinque stati

| Pseudo-classe | Quando si applica |
| --- | --- |
| `:link` | Link non visitato; segnala che è cliccabile |
| `:visited` | Link già visitato o cliccato; aiuta a tenere traccia di quelli già aperti |
| `:hover` | Il puntatore è sopra il link; indica che è interattivo |
| `:focus` | Il link ha il focus, per esempio con la navigazione da tastiera; migliora l'accessibilità |
| `:active` | Il link è in corso di clic; conferma che l'azione è stata registrata |

Esempio con `:link`, che cambia il colore predefinito blu in `red` per i link non visitati:

```html
<link rel="stylesheet" href="styles.css">

<a href="/">Example link</a>
```

```css
/* Normal state (unvisited link) */
a:link { 
  color: red;
}
```

Esempio con `:visited`: il link diventa `green` dopo essere stato visitato.

```html
<a href="https://www.freecodecamp.org/learn/" target="_blank">freeCodeCamp</a>
```

```css
/* Visited link */
a:visited {
  color: green;
}
```

Esempio con `:hover`: il link diventa verde quando il mouse ci passa sopra.

```css
/* Hover state */
a:hover {
  color: green;
}
```

Esempio con `:focus`: si usa la proprietà `outline` per applicare un contorno arancione pieno quando il link ha il focus.

```css
/* Focus state */
a:focus {
  outline: 2px solid orange;
}
```

Esempio con `:active`: il link diventa subito rosa (`pink`) nel momento del clic.

```css
/* Active state */
a:active {
  color: pink;
}
```
