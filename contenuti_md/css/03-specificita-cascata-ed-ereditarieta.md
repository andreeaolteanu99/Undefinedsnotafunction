# Specificità, cascata ed ereditarietà

Quando più regole CSS possono applicarsi allo stesso elemento, il browser deve stabilire quale dichiarazione prevale. Questo modulo descrive i meccanismi che rendono prevedibile la scelta: la **specificità** dei selettori, la parola chiave `!important`, l'**algoritmo della cascata** e l'**ereditarietà** degli stili dagli elementi genitori ai figli.

## La specificità

La **specificità** (*specificity*) è il criterio che determina quali stili vengono applicati a un elemento quando più regole possono riguardarlo. Conoscerla permette di risolvere i conflitti tra regole diverse e di ottenere in modo coerente lo stile desiderato. Misura quanto un selettore sia "mirato": viene calcolata in base al tipo di selettori usati, e il confronto riguarda solo le regole in conflitto tra loro.

In ordine decrescente di specificità si trovano:

1. gli stili inline;
2. i selettori di id;
3. i selettori di classe, di attributo e le pseudo-classi;
4. i selettori di tipo e i pseudo-elementi;
5. il selettore universale.

In forma sintetica: elemento < classe < id. Per questo conviene preferire classi dal comportamento prevedibile.

### Stili inline

Gli stili inline, applicati direttamente a un elemento con l'attributo `style`, hanno la specificità più alta. Nell'esempio il primo paragrafo è rosso, mentre gli altri sono blu: lo stile inline prevale sul selettore di tipo `p` definito nel foglio di stile.

```html
<link rel="stylesheet" href="styles.css">

<p style="color: red;">Red paragraph</p>
<p>Other paragraph</p>
<p>Another paragraph</p>
<p>Yet another paragraph</p>
```

```css
p {
  color: blue;
}
```

### Selettori di id

Subito dopo vengono i selettori di id, che hanno una specificità elevata.

```html
<link rel="stylesheet" href="styles.css">

<p id="para-1">Red paragraph</p>
<p>Other paragraph</p>
<p>Another paragraph</p>
<p>Yet another paragraph</p>
```

```css
#para-1 {
  color: red; 
}

p {
  color: blue;
}
```

### Selettori di classe, di attributo e pseudo-classi

Seguono i selettori di classe, i selettori di attributo e le pseudo-classi, con una specificità intermedia. Ne sono esempi `.container` e `.button` (classi), `[type="text"]` (attributo) e `:hover` (pseudo-classe).

Nell'esempio seguente:

- il primo paragrafo è rosso, perché un selettore di id ha specificità maggiore di quella di classi e selettori di tipo;
- il secondo, con classe `.example-para`, è verde;
- il terzo, che ha sia l'id `#para-3` sia la classe `.example-para`, è viola;
- l'ultimo paragrafo è blu.

```html
<link rel="stylesheet" href="styles.css">

<p id="para-1">Example paragraph</p>
<p class="example-para">Other paragraph</p>
<p id="para-3" class="example-para">Another paragraph</p>
<p>Yet another paragraph</p>
```

```css
#para-1 {
  color: red; 
}

#para-3 {
  color: purple;
}

.example-para {
  color: green;
}

p {
  color: blue;
}
```

### Selettori di tipo e pseudo-elementi

I selettori di tipo, come `div` e `h1`, e i pseudo-elementi, come `::before` e `::after`, hanno una specificità più bassa dei gruppi precedenti.

```html
<link rel="stylesheet" href="styles.css">

<p id="para-1">Example paragraph</p>
<p>Other paragraph</p>
<p>Yet another paragraph</p>
```

```css
#para-1 {
  color: red; 
}

p {
  color: blue;
}
```

### Il selettore universale

Il **selettore universale**, rappresentato dall'asterisco `*`, ha la specificità più bassa di tutte. Nell'esempio seguente `*` imposta il colore rosso su tutti gli elementi, ma non si vede alcun elemento rosso, perché i selettori di id e di tipo prevalgono: ciò evidenzia la scarsa specificità di `*`.

```html
<link rel="stylesheet" href="styles.css">

<p id="para-1">Example paragraph</p>
<p>Other paragraph</p>
<p>Yet another paragraph</p>
```

```css
* {
  color: red;
}

#para-1 {
  color: green; 
}

p {
  color: blue;
}
```

### Calcolo del valore di specificità

Il valore di specificità è composto da quattro parti `(a, b, c, d)`:

| Parte | Che cosa conta | Contributo |
|---|---|---|
| `a` | Stili inline | `1` oppure `0` |
| `b` | Selettori di id | `1` per ogni id |
| `c` | Selettori di classe, di attributo e pseudo-classi | `1` per ciascuno |
| `d` | Selettori di tipo e pseudo-elementi | `1` per ciascuno |

Le quattro parti hanno peso decrescente da `a` a `d`:

- gli **stili inline** (`a`) pesano di più e contribuiscono con `1` alla prima parte;
- i **selettori di id** (`b`) hanno il peso successivo;
- i **selettori di classe, di attributo e le pseudo-classi** (`c`) hanno un peso intermedio;
- i **selettori di tipo e i pseudo-elementi** (`d`) hanno il peso minore;
- il **selettore universale** (`*`) contribuisce con `0` e non influisce sulla specificità: la sua presenza in un selettore non ne modifica il valore.

> Nota: l'elenco delle parti indica tra i contributi di `d` anche i selettori universali, ma subito dopo precisa che il selettore universale vale `0`. Qui si adotta quest'ultima indicazione, coerente con il valore `(0, 0, 0, 0)` attribuito a `*`.

### Specificità per origine degli stili

#### CSS inline

Il CSS inline ha la specificità più alta perché si applica direttamente all'elemento, e prevale su qualsiasi CSS interno o esterno. Il suo valore è `(1, 0, 0, 0)`.

```html
<p style="color: red;">This text is red.</p>
```

#### CSS interno

Il CSS interno è definito in un elemento `style` nella sezione `head` del documento HTML e ha una specificità inferiore a quella degli stili inline. CSS interno ed esterno **condividono lo stesso livello di specificità**: conta il selettore usato, non il luogo in cui il CSS è scritto. A parità di specificità, vince la regola che compare per ultima nel documento. Se quindi un foglio di stile esterno è collegato dopo un blocco `style` interno, le sue regole prevalgono; se è collegato prima, vincono quelle interne.

Il valore di specificità dipende dai selettori impiegati: per esempio, un selettore di id nel CSS interno vale `(0, 1, 0, 0)`.

```html
<head>
  <style>
    #text {
      color: blue;
    }
  </style>
</head>
<body>
  <div id="text">This text is blue.</div>
</body>
```

In questo caso il testo è blu, a meno che non intervengano uno stile inline o un selettore più specifico.

#### CSS esterno

Il CSS esterno è collegato con l'elemento `link` nella sezione `head` e scritto in file `.css` separati. Come per il CSS interno, la specificità dipende dai selettori usati. Per i progetti più grandi è l'opzione che garantisce la migliore manutenibilità.

Per esempio, un selettore di classe nel CSS esterno vale `(0, 0, 1, 0)`.

```html
<head>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="text">This text's color is defined in an external CSS file.</div>
</body>
```

```css
.text {
  color: purple;
}
```

Il colore del testo è definito in `styles.css` e viene applicato salvo sovrascritture da parte di un selettore più specifico o di uno stile inline.

## Specificità dei singoli selettori

### Il selettore universale

Il selettore universale (`*`) è un selettore speciale che corrisponde a qualsiasi elemento del documento. Si usa spesso per applicare uno stile a tutti gli elementi della pagina, ad esempio per azzerare o normalizzare gli stili tra browser diversi. Può essere usato sia in un contesto specifico sia globalmente sull'intero documento.

L'esempio azzera `margin` e `padding` di tutti gli elementi, una tecnica comune nei *CSS reset*:

```html
<link rel="stylesheet" href="styles.css">

<h1>Heading element</h1>
<p>example paragraph element</p>
```

```css
* {
  margin: 0;
  padding: 0;
}
```

Il selettore universale ha la specificità più bassa in assoluto: contribuisce con `0` a tutte le parti del valore, cioè `(0, 0, 0, 0)`. Di conseguenza qualsiasi altro selettore (di tipo, di classe, di id) e gli stili inline sovrascrivono gli stili da esso impostati.

```html
<head>
  <style>
    * {
      color: blue;
    }
    p {
      color: red;
    }
    .highlight {
      color: green;
    }
    #unique {
      color: purple;
    }
  </style>
</head>
<body>
  <p id="unique" class="highlight">This text has multiple styles applied.</p>
</body>
```

Nell'esempio:

- `*` imposta il colore del testo su `blue` per tutti gli elementi;
- il selettore di tipo `p` lo sovrascrive impostando `red` per i paragrafi;
- il selettore di classe `.highlight` prevale sul precedente e porta il colore a `green`;
- il selettore di id `#unique`, con la specificità più alta, prevale su tutti gli altri e imposta `purple`.

Il testo del paragrafo risulta quindi viola.

### Selettori di tipo

I selettori di tipo (o selettori di elemento) individuano gli elementi in base al nome del tag. Sono fondamentali nel CSS e permettono di applicare stili a tutte le occorrenze di un certo elemento HTML. Si scrivono semplicemente con il nome del tag.

```html
<link rel="stylesheet" href="styles.css">

<p>Paragraph one</p>
<p>Paragraph two</p>
<p>Paragraph three</p>
```

```css
p {
  color: blue;
}
```

Tutti gli elementi `p` hanno il testo blu.

La specificità di un selettore di tipo è relativamente bassa: il valore è `(0, 0, 0, 1)`. I selettori di tipo vengono quindi sovrascritti da selettori di classe, di id e da stili inline, ma applicano i propri stili finché non sono presenti regole più specifiche.

Nell'esempio seguente due paragrafi hanno la stessa classe `para`:

```html
<link rel="stylesheet" href="styles.css">

<p class="para">I am a paragraph</p>
<p class="para">Here is another paragraph</p>
```

```css
p {
  color: blue;
}

.para {
  color: red;
}
```

Il selettore di tipo colpisce i paragrafi e il selettore di classe quelli con classe `para`. Tutti i paragrafi con classe `para` hanno il testo rosso e non blu, perché i selettori di classe hanno una specificità maggiore di quelli di tipo.

### Selettori di classe

I selettori di classe permettono di individuare più elementi con lo stesso attributo `class` e di applicare uno stile uniforme: sono versatili ed efficienti per formattare un intero sito. Si definiscono con un punto (`.`) seguito dal nome della classe e si possono usare su qualsiasi elemento del documento.

```html
<link rel="stylesheet" href="styles.css">
<p class="highlight">Example paragraph</p>
```

```css
.highlight {
  color: green;
}
```

Ogni elemento con classe `highlight` ha il testo verde.

I selettori di classe hanno specificità maggiore di quelli di tipo, ma minore di quelli di id e degli stili inline. Il valore è `(0, 0, 1, 0)`: possono quindi sovrascrivere i selettori di tipo, ma sono sovrascritti da id e stili inline.

Un selettore di classe si può combinare con altri selettori per creare regole più specifiche, per esempio con un selettore di tipo:

```html
<link rel="stylesheet" href="styles.css">

<p class="bold-text">Example paragraph</p>
<p class="bold-text">Example paragraph</p>
<p>Another paragraph</p>
<p>Yet another paragraph</p>
```

```css
p.bold-text {
  font-weight: bold;
}
```

La regola vale solo per gli elementi `p` che hanno anche la classe `bold-text`, che diventano in grassetto.

### Selettori di id

I selettori di id sono tra i più potenti del CSS: permettono di formattare elementi specifici tramite identificatori univoci e sono molto efficaci per gli elementi che richiedono uno stile esclusivo. Si definiscono con il simbolo cancelletto (`#`) seguito dal nome dell'id. Un id deve essere **unico** all'interno del documento HTML: due elementi non dovrebbero condividere lo stesso id.

```html
<link rel="stylesheet" href="styles.css">
<p id="unique">Example paragraph</p>
<p>Another paragraph</p>
<p>Yet another paragraph</p>
```

```css
#unique {
  color: purple;
}
```

L'elemento con `id` pari a `unique` ha il testo viola.

I selettori di id hanno una specificità molto alta, superiore a quella dei selettori di tipo e di classe, ma inferiore a quella degli stili inline. Il valore è `(0, 1, 0, 0)`: possono quindi sovrascrivere i selettori di classe e di tipo, ma sono sovrascritti dagli stili inline.

### Riepilogo dei valori

| Selettore | Valore di specificità |
|---|---|
| Selettore universale `*` | `(0, 0, 0, 0)` |
| Selettore di tipo, pseudo-elemento | `(0, 0, 0, 1)` |
| Selettore di classe, di attributo, pseudo-classe | `(0, 0, 1, 0)` |
| Selettore di id | `(0, 1, 0, 0)` |
| Stile inline | `(1, 0, 0, 0)` |

## La parola chiave `!important`

La parola chiave `!important` assegna a una dichiarazione la **priorità più alta**, permettendole di prevalere su qualsiasi altra dichiarazione della stessa proprietà. Quando viene usata, il browser applica lo stile indicato indipendentemente dalla specificità degli altri selettori.

Si consideri un paragrafo con stili inline:

```html
<p class="para" style="background-color: lightblue; color: black;">
  This is a paragraph.
</p>
```

Il paragrafo ha sfondo `lightblue` e testo `black`. Il foglio di stile contiene questa regola:

```css
.para {
  background-color: black;
  color: white;
}
```

Poiché gli stili inline hanno la precedenza su selettori di classe, di id e di tipo, lo sfondo nero e il testo bianco non vengono applicati. Per sovrascrivere gli stili inline si usa `!important`:

```css
.para {
  background-color: black !important;
  color: white !important;
}
```

La parola chiave si scrive dopo il valore e prima del punto e virgola. Ora il paragrafo mostra sfondo nero e testo bianco, perché gli stili inline sono stati sovrascritti.

`!important` **non modifica la specificità** del selettore: garantisce soltanto che la dichiarazione venga applicata, anche in presenza di regole in conflitto con specificità maggiore.

### Buone pratiche

- Un uso appropriato di `!important` è la sovrascrittura degli stili di librerie o framework di terze parti, quando non si ha il controllo sul CSS originale.
- L'abuso di `!important` rende il CSS più difficile da mantenere e da correggere, perché interrompe la normale cascata degli stili e può produrre effetti indesiderati.
- Conviene quindi usarlo con parsimonia.

## L'algoritmo della cascata

L'**algoritmo della cascata** (*cascade algorithm*) è il processo con cui il browser decide quali regole CSS applicare quando più stili riguardano lo stesso elemento. Garantisce che vengano usati gli stili più appropriati, in base a un insieme di criteri ben definiti, valutati in quest'ordine.

1. **Rilevanza.** Il browser filtra tutte le regole CSS e individua quelle che si applicano davvero all'elemento: ciò comprende la corrispondenza dei selettori e le eventuali *media query* attive. Una media query è una tecnica CSS che applica stili in base alle caratteristiche del dispositivo o del viewport, come larghezza, altezza o orientamento.
2. **Origine e importanza.** Il CSS può provenire da fonti diverse: gli stili predefiniti del browser (*user-agent*), quelli impostati dall'utente e quelli scritti dall'autore della pagina. L'algoritmo valuta poi l'importanza delle regole, dando priorità a quelle contrassegnate con `!important`, che prevalgono sulle altre indipendentemente dalla fonte.
3. **Specificità.** Se due regole con la stessa origine e lo stesso livello di importanza si applicano all'elemento, prevale quella con specificità maggiore. I selettori più specifici hanno la precedenza su quelli più generici.
4. **Ordine di apparizione.** Se tutto il resto è uguale, conta l'ordine: tra due regole con la stessa specificità si applica quella che compare per ultima nel CSS. Per questo l'ordine in cui si scrivono gli stili può influire sul risultato.

Un esempio: nel file HTML c'è un solo paragrafo e nel CSS due regole che lo riguardano.

```html
<link rel="stylesheet" href="styles.css">

<p>example paragraph</p>
```

```css
p {
  color: blue;
}

p {
  color: green; 
}
```

La prima regola rende blu il testo di tutti i paragrafi, la seconda lo rende verde. Le due regole hanno la stessa specificità, quindi vince l'ultima: il colore applicato è il **verde**.

Un aspetto da ricordare è che il browser **combina** le dichiarazioni invece di sostituire tutto: se due regole in competizione impostano proprietà in parte diverse, le dichiarazioni non in conflitto restano valide. Per esempio:

```css
.price { color: navy; font-weight: bold; }
.price { color: red; }
```

Il browser applica `color: red` (la regola successiva prevale sul colore) e mantiene `font-weight: bold`: il risultato è un testo rosso e in grassetto.

Allo stesso modo, un selettore di classe prevale su uno di tipo a prescindere dall'ordine:

```css
p { color: navy; }
.price { color: darkorange; }
```

Un elemento `p` con classe `price` risulta `darkorange`.

Considerando rilevanza, origine e importanza, specificità e ordine di apparizione, l'algoritmo rende il CSS prevedibile e permette di realizzare pagine più complesse e articolate.

## L'ereditarietà

L'**ereditarietà** (*inheritance*) determina come gli stili passano dagli elementi genitori ai loro figli. Come nel mondo reale i figli ereditano alcuni tratti dai genitori, così in CSS alcune proprietà vengono ereditate dagli elementi figli. Ciò consente di applicare uno stile coerente a un intero documento in modo più efficiente. Dipende dallo standard CSS: il browser, a valle, aggiunge poi i propri stili predefiniti.

### Proprietà ereditate e non ereditate

Non tutte le proprietà CSS sono ereditate per impostazione predefinita.

| Comportamento | Proprietà (esempi) |
|---|---|
| Ereditate | `color`, `font-family`, `line-height` |
| Non ereditate | `margin`, `padding`, `border`, `background` |

Se si imposta il colore del testo su un elemento genitore, tutti i figli lo ereditano, a meno che non venga specificato diversamente. Nell'esempio un `div` ha il colore impostato con uno stile inline e il `p` figlio lo eredita: entrambi hanno il testo blu.

```html
<div style="color: blue;">
  This is the parent element.
  <p>This is the child element inheriting the color.</p>
</div>
```

Lo stesso principio si applica, per esempio, a una regola sul `body`:

```css
body {
  color: #0d1d33;
  font-family: Arial, sans-serif;
}
```

Colore e carattere passano agli elementi contenuti nel `body`.

### La parola chiave `inherit`

Per le proprietà non ereditate, come `margin`, `padding`, `border` e `background`, un elemento figlio che debba averle uguali al genitore deve impostarle esplicitamente, direttamente sul figlio oppure con la parola chiave `inherit`. Questa forza l'ereditarietà di una proprietà dal genitore, anche se normalmente non verrebbe ereditata.

Per esempio, per dare a un figlio lo stesso `padding` del genitore si imposta `padding: inherit`:

```html
<div style="padding: 20px;">
  This is the parent element with padding.
  <p style="padding: inherit;">This is the child element inheriting the padding.</p>
</div>
```

Il `p` figlio eredita i `20px` di padding dal `div` genitore.

### Vantaggi e direzione dell'ereditarietà

L'ereditarietà è utile per mantenere la coerenza e ridurre le ripetizioni nei fogli di stile: invece di scrivere la stessa regola per più elementi, la si definisce una sola volta sul genitore e i figli la ereditano. Il CSS risulta così più conciso e più facile da gestire.

L'ereditarietà opera in **una sola direzione**, dal genitore al figlio. Se si sovrascrive uno stile su un elemento figlio, il genitore non ne è influenzato.
