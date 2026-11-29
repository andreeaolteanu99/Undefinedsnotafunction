# Sfondi e bordi

Sfondi e bordi definiscono l'aspetto di una pagina e dei suoi elementi. Questo modulo descrive le proprietà che controllano le immagini di sfondo (dimensione, ripetizione, posizione, comportamento allo scorrimento), le considerazioni di accessibilità da tenere presenti quando si progettano gli sfondi e i diversi modi di aggiungere bordi attorno alle immagini.

## Immagini di sfondo

Per controllare come viene mostrata un'immagine di sfondo si hanno a disposizione diverse proprietà: `background-image`, `background-size`, `background-repeat`, `background-position` e `background-attachment`.

La proprietà `background-image` imposta l'immagine di sfondo di un elemento. In questo esempio l'immagine di un gatto diventa lo sfondo dell'elemento `body`:

```html
<style>
  body {
    background-image: url("https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg");
  }
</style>
```

Negli esempi seguenti si mostrano solo le dichiarazioni aggiunte di volta in volta, riferite alla stessa regola su `body` e allo stesso `background-image`.

### La proprietà `background-size`

`background-size` imposta la dimensione dell'immagine di sfondo. I valori principali sono:

- `contain`: ridimensiona l'immagine alla massima grandezza possibile senza ritagliarla né deformarla;
- `cover`: ridimensiona l'immagine in modo che copra l'intero elemento, mantenendo le proporzioni (l'immagine può risultare ritagliata).

```css
body {
  background-image: url("https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg");
  background-size: contain;
  min-height: 100px;
}
```

Con `min-height: 100px` l'immagine di sfondo resta visibile e il layout mantiene un'altezza minima di base, anche con pochissimo contenuto.

Con `cover` l'immagine copre tutto l'elemento `body`:

```css
body {
  background-size: cover;
  min-height: 100px;
}
```

### La proprietà `background-repeat`

Per impostazione predefinita le immagini di sfondo si ripetono sia in orizzontale sia in verticale fino a riempire l'elemento (è il motivo per cui negli esempi precedenti l'immagine appare ripetuta). La proprietà `background-repeat` permette di controllare questo comportamento.

| Valore | Effetto |
| --- | --- |
| `no-repeat` | L'immagine non si ripete |
| `repeat-x` | L'immagine si ripete solo in orizzontale |
| `repeat-y` | L'immagine si ripete solo in verticale |

```css
body {
  background-image: url("https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg");
  background-size: contain;
  background-repeat: no-repeat;
  min-height: 100px;
}
```

Con `background-size: contain` e `background-repeat: no-repeat` l'immagine compare una sola volta. Gli esempi con `repeat-x` e `repeat-y` sono identici, con il valore corrispondente al posto di `no-repeat`.

### La proprietà `background-position`

`background-position` stabilisce in quale punto dell'elemento compare l'immagine. Si possono usare le parole chiave `top`, `bottom`, `left`, `right` e `center`, oppure valori in pixel o in percentuale.

```css
body {
  background-image: url("https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg");
  background-size: contain;
  background-repeat: no-repeat;
  background-position: center top;
  min-height: 100px;
}
```

L'immagine è posizionata al centro in orizzontale e in alto in verticale.

### La proprietà `background-attachment`

`background-attachment` determina se l'immagine di sfondo scorre insieme al contenuto o resta ferma quando si fa scorrere la pagina. I valori principali sono:

- `scroll` (predefinito): l'immagine scorre con il contenuto;
- `fixed`: l'immagine resta nella stessa posizione sullo schermo.

```css
body {
  background-image: url("https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg");
  background-position: center top;
  background-attachment: fixed;
}
```

### La proprietà abbreviata `background`

Più proprietà si possono riunire in un'unica riga con la proprietà abbreviata `background`:

```css
body {
  background: center top fixed
    url("https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg");
}
```

L'esempio combina `background-image`, `background-position` e `background-attachment`. Padroneggiare queste proprietà dà un controllo preciso su come le immagini di sfondo vengono mostrate.

## Accessibilità degli sfondi

Gli sfondi definiscono l'aspetto generale di una pagina, ma il loro uso richiede attenzione perché i contenuti restino fruibili e leggibili da tutti, comprese le persone con disabilità visive.

### Contrasto tra sfondo e testo

La questione principale è garantire un **contrasto** sufficiente tra sfondo e testo. Il contrasto è la differenza di chiarezza o scurezza tra due colori. Senza contrasto adeguato, chi ha una vista debole o è daltonico può avere difficoltà a leggere.

Le Web Content Accessibility Guidelines (WCAG) raccomandano un rapporto di contrasto minimo di **4,5:1** per il testo normale e di **3:1** per il testo grande.

Per esempio, testo bianco su sfondo grigio chiaro ha un contrasto scarso, mentre testo bianco su sfondo blu scuro offre un buon contrasto e migliora la leggibilità per tutti.

Esempio di contrasto scarso:

```html
<p style="color: lightgray; background-color: whitesmoke;">
   This is an example of poor contrast.
</p>
```

Esempio di buon contrasto:

```html
<p style="color: white; background-color: darkslategray;">
  This is an example of good contrast.
</p>
```

### Sfondi complessi

Conviene evitare di collocare il testo su sfondi affollati o complessi, come immagini o gradienti con molti colori: rendono difficile distinguere il testo dallo sfondo, indipendentemente dal contrasto.

### Il colore come unico mezzo di informazione

Non si dovrebbe usare il colore come unico modo per trasmettere un'informazione. Indicare un errore o un successo solo con il rosso o il verde, per esempio, è problematico per chi è daltonico. Oltre al colore conviene usare simboli o testo: accanto a un messaggio d'errore rosso si può inserire un'icona o usare il grassetto, per chiarire che si tratta di un errore.

### Audio e video di sfondo

Meno frequenti, ma rilevanti, sono audio e video in sottofondo. Musica di sottofondo o video in riproduzione automatica possono distrarre, in particolare chi ha disabilità cognitive. Se è presente un audio di sottofondo, bisogna sempre offrire un modo per silenziarlo o metterlo in pausa.

Tenendo conto di questi aspetti si realizzano progetti più inclusivi, con contenuti leggibili e utilizzabili da chiunque.

## Bordi attorno alle immagini

In CSS esistono diversi modi per aggiungere un bordo a un'immagine, ciascuno con opzioni di stile e livelli di controllo differenti.

### La proprietà `border`

Il modo più diretto è la proprietà abbreviata `border`, che imposta in un colpo solo spessore, stile e colore del bordo.

```html
<link rel="stylesheet" href="styles.css">

<img src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg" alt="A cute cat lying on its back.">
```

```css
img {
  border: 2px solid red;
}
```

La regola aggiunge a tutti gli elementi `img` un bordo rosso pieno spesso 2 pixel. Spessore, stile (per esempio `dashed`, `dotted` o `double`) e colore si adattano alle esigenze del design.

### Bordi sui singoli lati

Per un controllo maggiore sui singoli lati si usano le proprietà specifiche di ciascuno:

```css
img {
  border-top: 10px solid red;
  border-right: 10px dashed green;
  border-bottom: 10px dotted blue;
  border-left: 10px double purple;
}
```

Così ogni lato dell'immagine può avere uno stile di bordo diverso.

### La proprietà `outline`

Un altro modo di ottenere un effetto simile al bordo è `outline` (contorno). A differenza di `border`, `outline` non modifica le dimensioni dell'elemento né il layout.

```css
img {
  outline: 3px solid gold;
}
```

L'immagine riceve un contorno dorato senza cambiare dimensione o posizione.

### Angoli arrotondati con `border-radius`

Per arrotondare gli angoli del bordo si usa `border-radius` insieme a `border`:

```css
img {
  border: 2px solid black;
  border-radius: 10px;
}
```

Queste tecniche si possono combinare e personalizzare per creare effetti di bordo originali; la scelta dipende dalle esigenze del design e dalla complessità desiderata.

### Riepilogo

| Proprietà | Uso | Influisce sulle dimensioni |
| --- | --- | --- |
| `border` | Bordo con spessore, stile e colore | Sì |
| `border-top`, `border-right`, `border-bottom`, `border-left` | Bordo diverso per ogni lato | Sì |
| `outline` | Contorno attorno all'elemento | No |
