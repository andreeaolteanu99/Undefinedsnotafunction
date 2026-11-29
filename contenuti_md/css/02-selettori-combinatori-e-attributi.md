# Selettori: combinatori e attributi

Oltre ai selettori di tipo, di classe e di id, il CSS offre strumenti per selezionare gli elementi in base alla loro posizione nel documento (i **combinatori**) o in base agli attributi HTML che possiedono (i **selettori di attributo**). Questo modulo presenta i quattro combinatori principali e le varie forme del selettore di attributo, con esempi su link, lingue e liste ordinate.

## Combinatori CSS

I **combinatori** definiscono la relazione tra due selettori. Permettono di selezionare gli elementi in base al loro rapporto con altri elementi, ottenendo regole più precise ed efficienti. I quattro combinatori principali sono il discendente, il figlio, il fratello successivo e i fratelli successivi.

| Combinatore | Simbolo | Seleziona |
|---|---|---|
| Discendente | spazio | Gli elementi annidati a qualsiasi profondità in un antenato |
| Figlio | `>` | Gli elementi che sono figli diretti di un genitore |
| Fratello successivo | `+` | L'elemento che segue immediatamente un altro |
| Fratelli successivi | `~` | Tutti i fratelli che seguono un elemento |

### Combinatore discendente

Il combinatore discendente seleziona gli elementi corrispondenti al secondo selettore, purché siano annidati in un antenato corrispondente al primo. L'antenato può essere il genitore, il nonno o qualsiasi elemento più in alto nell'albero del documento.

```html
<link rel="stylesheet" href="styles.css">

<figure>
  <img src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg" alt="Relaxing Cat">
  <figcaption>A relaxing cat with a border</figcaption>
</figure>
```

```css
figure img {
  border: 4px solid red;
}
```

[GRAFICO / IMMAGINE: immagine «Relaxing Cat» (un gatto che si rilassa) con bordo rosso continuo di 4px e, sotto, la didascalia «A relaxing cat with a border» — fonte: https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg]

La regola seleziona tutte le immagini contenute in un elemento `figure` e applica un bordo continuo (`solid`) rosso su tutti e quattro i lati. Tra i due selettori si inserisce uno **spazio**: `figure` è l'antenato e `img` il discendente. Se una `figure` contiene più immagini, il combinatore discendente è un buon modo per applicare lo stesso bordo a ciascuna.

### Combinatore figlio

Il combinatore figlio (`>`) seleziona gli elementi che sono **figli diretti** di un genitore specificato. Colpisce solo gli elementi con quel genitore preciso, rendendo la regola più mirata ed evitando di formattare per errore gli elementi annidati più in profondità.

Si consideri la struttura seguente:

```html
<div class="container">
  <p>First</p>
  <div>
    <p>Second</p>
  </div>
  <div>
    <p>Third</p>
  </div>
</div>
```

Il `div` ha classe `container` e contiene un elemento `p` come figlio diretto ("First"), seguito da due `div`, ciascuno con un `p` ("Second" e "Third"). Il primo `p` è figlio diretto di `.container`; gli altri due sono annidati in altri `div` e sono quindi discendenti più lontani.

Per formattare solo il figlio diretto si scrive:

```css
.container > p {
  color: blue;
}
```

La regola colpisce soltanto il paragrafo figlio diretto di `.container`, che diventa blu. I due paragrafi annidati nei `div` non sono figli diretti e restano invariati.

### Combinatore del fratello successivo

Il combinatore del fratello successivo (`+`) seleziona un elemento che **segue immediatamente** un elemento specificato, con cui condivide lo stesso genitore. È utile per formattare un elemento in base alla sua posizione rispetto a quello che lo precede.

Nell'esempio, un elemento `figure` contiene un `img` seguito da un `figcaption`, che è dunque il fratello immediatamente successivo dell'immagine:

```html
<figure>
  <img
    src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg"
    alt="A cute orange cat lying on its back."
  />
  <figcaption>A cute orange cat lying on its back.</figcaption>
</figure>
```

Per aggiungere un bordo nero attorno al `figcaption` si usa:

```css
img + figcaption {
  border: 4px solid black;
}
```

[GRAFICO / IMMAGINE: immagine di un gatto arancione sdraiato sulla schiena, senza bordo, con sotto la didascalia «A cute orange cat lying on its back.» circondata da un bordo nero continuo di 4px — fonte: https://cdn.freecodecamp.org/curriculum/cat-photo-app/relaxing-cat.jpg]

La regola seleziona il `figcaption` che segue direttamente l'`img` e gli applica un bordo di `4px solid black`.

### Combinatore dei fratelli successivi

Il combinatore dei fratelli successivi (`~`) seleziona **tutti** i fratelli di un elemento specificato che lo seguono nel documento. A differenza del combinatore `+`, che colpisce solo il fratello immediatamente successivo, il combinatore `~` raggiunge qualsiasi fratello che venga dopo, con maggiore flessibilità.

```html
<div class="container">
  <h2>Subheading</h2>
  <p>First paragraph.</p>
  <p>Second paragraph.</p>
  <p>Third paragraph.</p>
  <p>Another paragraph element</p>
</div>
```

Qui un `h2` è seguito da quattro paragrafi, tutti suoi fratelli. Per formattare tutti i paragrafi che seguono l'`h2`:

```css
h2 ~ p {
  color: green;
}
```

Tutti i paragrafi successivi all'`h2` hanno il testo verde, anche quando non sono il fratello immediato.

### Perché i combinatori sono utili

Conoscere e usare i combinatori permette di applicare stili precisi agli elementi HTML, con maggiore controllo e flessibilità nel design. Si possono così scrivere regole più articolate e mirate, che migliorano sia l'aspetto sia la funzionalità delle pagine.

## Selettori di attributo

Il **selettore di attributo** permette di selezionare gli elementi HTML in base ai loro attributi, o addirittura a determinati valori di questi attributi. È utile per formattare gli elementi in modo dinamico o quando i soli nomi di classe non offrono una selezione abbastanza precisa. Si scrive tra parentesi quadre dopo il selettore dell'elemento.

### Presenza di un attributo: `href` e `title`

Il caso più semplice seleziona gli elementi che **possiedono** un certo attributo, qualunque ne sia il valore. Per esempio, si possono selezionare tutti i link che hanno un attributo `href`, utile per dare uno stile uniforme a tutti i link di una pagina.

```html
<link rel="stylesheet" href="styles.css">
<a href="https://example.com">Example link with an href attribute</a>
<a>Example link without an href attribute</a>
```

```css
a {
  display: block;
}

a[href] {
  color: blue;
  text-decoration: underline;
}
```

La regola `a[href]` applica colore blu e sottolineatura ai soli link con `href`, garantendo uno stile coerente per tutti i collegamenti cliccabili. Il link senza `href` non viene toccato.

Allo stesso modo si possono selezionare i link con un attributo `title`, che spesso fornisce informazioni aggiuntive: formattarli in modo diverso segnala che sono disponibili ulteriori dettagli.

```html
<link rel="stylesheet" href="styles.css">
<a href="https://example.com" title="Example link with a title attribute">Example link with a title attribute</a>
<a>Example link without a title or href attribute</a>
```

```css
a {
  display: block;
}

a[title] {
  font-weight: bold;
  text-decoration: none;
}
```

Questa regola applica il grassetto e rimuove la sottolineatura dai link con `title`, distinguendoli visivamente dagli altri.

#### Più attributi insieme

I selettori di attributo si possono **concatenare** per ottenere una selezione ancora più precisa. Per formattare i link che hanno sia `href` sia `title`:

```html
<link rel="stylesheet" href="styles.css">
<a href="https://example.com" title="Example link with a title attribute">Example link with a title attribute</a>
<a>Example link without a title or href attribute</a>
```

```css
a {
  display: block;
}

a[href][title] {
  display:block;
  color: green;
}
```

Solo i link con entrambi gli attributi ricevono il testo verde.

### Corrispondenza sul valore

Oltre alla semplice presenza, si può confrontare il **valore** dell'attributo con diverse sintassi.

| Sintassi | Significato |
|---|---|
| `[attr]` | L'attributo è presente |
| `[attr="valore"]` | Il valore coincide esattamente |
| `[attr~="valore"]` | Il valore compare come parola in un elenco separato da spazi |
| `[attr^="valore"]` | Il valore inizia con la stringa indicata |
| `[attr$="valore"]` | Il valore termina con la stringa indicata |

#### Parola in un elenco separato da spazi (`~=`)

La sintassi `[attr~=value]` seleziona gli elementi in cui il valore dell'attributo contiene, tra le parole separate da spazi, quella indicata. Si consideri un'ancora con più classi:

```html
<a href="https://example.com" class="btn primary large">Visit Example Site</a>
```

Per selezionarla:

```html
<link rel="stylesheet" href="styles.css">
<a href="https://example.com" class="btn primary large">Visit Example Site</a>
```

```css
a[class~="primary"] {
  color: red;
  font-weight: bold;
}
```

Il selettore colpisce tutte le ancore il cui attributo `class` contiene la parola `"primary"`.

#### Valore che inizia con una stringa (`^=`)

Per selezionare gli elementi il cui valore dell'attributo **inizia** con una certa stringa si usa `[attr^=value]`.

```html
<link rel="stylesheet" href="styles.css">
<a href="https://example.com" class="btn primary large">Visit Example Site</a>
```

```css
a[href^="https://"] {
  color: green;
  text-decoration: underline;
}
```

Il selettore `a[href^="https://"]` individua tutte le ancore il cui `href` comincia con `"https://"`.

#### Valore che termina con una stringa (`$=`)

Per selezionare gli elementi il cui valore **termina** con una certa stringa si usa `[attr$=value]`.

```html
<link rel="stylesheet" href="styles.css">
<a href="https://example.com">Visit Example Site</a>
```

```css
a[href$=".com"] {
  color: darkgreen;
  text-decoration: underline dotted;
}
```

Il selettore `a[href$=".com"]` individua tutte le ancore il cui `href` termina con `.com`.

I selettori di attributo non migliorano solo l'aspetto della pagina, ma anche l'accessibilità, perché rendono più riconoscibili gli elementi interattivi, come i link, in base ai loro attributi.

### Gli attributi `lang` e `data-lang`

Nei siti multilingua o quando si usano attributi personalizzati capita spesso di dover formattare gli elementi in base alla lingua del contenuto o a particolari valori di dati. Gli attributi `lang` e `data-lang` servono proprio a questo, e il selettore di attributo permette di applicare gli stili di conseguenza.

L'attributo HTML `lang` specifica la lingua del contenuto di un elemento. Può essere utile formattare in modo diverso gli elementi a seconda della lingua in cui sono scritti.

```html
<link rel="stylesheet" href="styles.css">
<p lang="en">This is an English paragraph.</p>
<p lang="fr">Ceci est un paragraphe en français.</p>
```

```css
p[lang="en"] {
  font-style: italic;
}
```

La regola applica il corsivo a ogni paragrafo il cui attributo `lang` è impostato sull'inglese (`en`). Può servire a mettere in evidenza il testo inglese in un documento che contiene più lingue.

Lo stesso vale per `data-lang`, un **attributo di dati personalizzato** (*custom data attribute*). Gli attributi `data-*` servono a memorizzare informazioni aggiuntive negli elementi, per esempio la lingua usata in una specifica porzione di testo.

```html
<link rel="stylesheet" href="styles.css">
<p data-lang="fr">Ceci est un paragraphe en français.</p>
<p data-lang="en">This is a paragraph in English.</p>
```

```css
p[data-lang="fr"] {
  color: blue;
}
```

Ogni elemento `p` con `data-lang` impostato sul francese (`fr`) ha il testo blu. Così si identificano e si formattano rapidamente le sezioni di contenuto in base alle informazioni contenute in `data-lang`.

Selettori di questo tipo consentono uno stile condizionale basato sui metadati incorporati nell'HTML, rendendo le pagine più dinamiche e sensibili al contesto.

### L'attributo `type` nelle liste ordinate

Nelle liste ordinate HTML, l'attributo `type` stabilisce lo stile della numerazione: numerica, alfabetica o in numeri romani. Si imposta sull'elemento `ol`:

| Valore di `type` | Numerazione |
|---|---|
| `1` | Numerica (1, 2, 3, ...) |
| `A` | Lettere maiuscole (A, B, C, ...) |
| `a` | Lettere minuscole (a, b, c, ...) |
| `I` | Numeri romani maiuscoli (I, II, III, ...) |
| `i` | Numeri romani minuscoli (i, ii, iii, ...) |

Con il selettore di attributo si può prendere di mira una lista con un `type` preciso:

```html
<link rel="stylesheet" href="styles.css">
<ol type="A">
  <li>Item 1</li>
  <li>Item 2</li>
</ol>
```

```css
ol[type="A"] {
  color: purple;
  font-weight: bold;
}
```

La regola applica testo viola e grassetto a ogni lista ordinata con numerazione alfabetica maiuscola, cioè con `type="A"`.

Analogamente, si possono selezionare le liste con numeri romani minuscoli tramite `type="i"`:

```html
<link rel="stylesheet" href="styles.css">
<ol type="i">
  <li>Item 1</li>
  <li>Item 2</li>
</ol>
```

```css
ol[type="i"] {
  color: green;
}
```

Questa regola rende verde il testo di tutte le liste ordinate con numeri romani minuscoli.

Poter formattare le liste ordinate in base al loro attributo `type` offre un maggiore controllo sull'aspetto delle liste, permettendo di personalizzarle in funzione di come è strutturato il contenuto.
