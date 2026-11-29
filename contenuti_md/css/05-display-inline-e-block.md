# Display: elementi inline, block e inline-block

In HTML e CSS gli elementi si comportano in modo diverso nel layout a seconda del valore della proprietà `display`. I tre comportamenti fondamentali sono `block`, `inline` e `inline-block`: determinano come un elemento occupa lo spazio e come interagisce con quelli vicini. Comprendere questa differenza è essenziale per controllare la disposizione dei contenuti in una pagina.

## Elementi block-level

Gli elementi *block-level* occupano per impostazione predefinita tutta la larghezza disponibile, estendendosi per l'intera larghezza del contenitore. Iniziano sempre su una nuova riga e spingono il contenuto successivo a quella seguente, creando un "blocco" di contenuto. Di questi elementi si possono regolare larghezza e altezza.

Hanno per impostazione predefinita `display: block;`, che li fa estendere alla larghezza del contenitore e comparire su una nuova riga. Sono block-level, tra gli altri, `div`, paragrafi, titoli, liste ordinate e non ordinate ed elementi `section`.

```html
<p style="border: 2px solid red;">
  First paragraph
</p>
<p>Second paragraph</p>
```

Nell'esempio il primo paragrafo ha un bordo rosso. I due paragrafi non condividono la stessa riga perché sono block-level per impostazione predefinita, e ciascuno occupa l'intera larghezza del contenitore, qui l'elemento `body`.

[GRAFICO / IMMAGINE: due paragrafi impilati verticalmente, il primo con bordo rosso a tutta larghezza]

Gli elementi block-level sono adatti quando il contenuto deve disporsi in verticale, come paragrafi, sezioni o blocchi più ampi, e si usano comunemente per definire struttura e layout della pagina.

## Elementi inline

Gli elementi *inline*, a differenza di quelli block-level, occupano solo la larghezza necessaria e non iniziano su una nuova riga. Scorrono insieme al contenuto, permettendo a testo e altri elementi inline di apparire accanto a loro.

Hanno per impostazione predefinita `display: inline;`, che li mantiene nel flusso del contenuto senza andare a capo. Sono inline, per esempio, `span`, `a` e `img`.

```html
<p>This is a
  <span style="color: red; border: 2px solid green;">red</span>
  word inside a paragraph.
</p>
```

Qui un `span` è annidato in un paragrafo; ha testo rosso e un bordo verde per evidenziare la parola. Lo `span` occupa soltanto lo spazio della parola "red" e non sposta il contenuto seguente su una nuova riga.

[GRAFICO / IMMAGINE: frase con la parola "red" in rosso e bordo verde, sulla stessa riga del testo]

Gli elementi inline si usano per formattare porzioni piccole di testo o contenuto all'interno di una riga: enfatizzare una parola, creare collegamenti, applicare stili a parti di un paragrafo. Larghezza e altezza non hanno effetto su di essi.

## `inline-block`

`inline-block` è un comportamento ibrido. Come gli elementi inline, resta nel flusso del testo senza andare a capo; come gli elementi block-level, accetta `width` e `height` e quindi le proprietà del box model.

La differenza chiave rispetto a `inline` è questa: un elemento inline non consente di controllare la dimensione, mentre un elemento `inline-block` offre il pieno controllo delle dimensioni pur restando in linea con il resto del contenuto.

```html
<link href="styles.css" rel="stylesheet">

<div class="container">
  <span class="inline-block-element element1">Inline-Block</span>
  <span class="inline-block-element element2">Inline-Block</span>
</div>
```

```css
.inline-block-element {
  display: inline-block;
  width: 150px;
  height: 100px;
}

.element1 {
  background-color: lightblue;
}

.element2 {
  background-color: lightgreen;
}
```

Un `div` con classe `container` contiene due `span`, ciascuno con `display: inline-block` e con larghezza e altezza definite. I due elementi appaiono affiancati, perché si comportano come inline, ma hanno dimensioni specifiche, tipiche degli elementi block-level.

[GRAFICO / IMMAGINE: due rettangoli affiancati di 150px per 100px, uno azzurro e uno verde]

Rimuovendo `display: inline-block` e lasciando invariato il resto, gli `span` tornano al comportamento inline predefinito:

```css
.inline-block-element {
  width: 150px;
  height: 100px;
}
```

`width` e `height` vengono ignorati, anche se definiti, e gli elementi occupano solo lo spazio necessario al contenuto.

`inline-block` è utile per layout che richiedono allineamento e controllo delle dimensioni all'interno di un flusso di testo continuo.

### Confronto tra i tre valori

| Valore | Va a capo? | Occupa | Accetta `width` e `height` |
| --- | --- | --- | --- |
| `block` | Sì, inizia su una nuova riga | Tutta la larghezza disponibile | Sì |
| `inline` | No, resta sulla stessa riga | Solo lo spazio del contenuto | No |
| `inline-block` | No, resta sulla stessa riga | Dimensioni impostate | Sì |

L'esempio seguente mette a confronto i tre valori su dei collegamenti, con padding e sfondo arancione:

```html
<div>
  <a href="#" class="block">BLOCK</a>
  <a href="#" class="inline">INLINE</a>
  <a href="#" class="inline-block">INLINE-BLOCK</a>
</div>
```

```css
a { padding: 10px; background-color: orange; }
.block { display: block; width: 100px; }
.inline { display: inline; width: 100px; } /* width non ha effetto */
.inline-block { display: inline-block; width: 100px; }
```

## Il flusso normale

Il *flusso normale* (*normal flow*) è il modo in cui il browser dispone gli elementi per impostazione predefinita: nell'ordine in cui compaiono nel codice HTML. Gli elementi block-level si dispongono dall'alto in basso, mentre quelli inline scorrono lungo la riga.

```html
<header>
<main>
  <article>
<footer>
```

Gli elementi vengono visualizzati nel browser nello stesso ordine in cui sono scritti. Se il flusso normale è sufficiente per ottenere il layout desiderato, conviene evitare la proprietà `position`, riservandola agli elementi che devono uscire dal flusso.
