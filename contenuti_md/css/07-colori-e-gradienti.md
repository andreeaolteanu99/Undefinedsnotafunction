# Colori e gradienti in CSS

Il colore è uno dei principali strumenti di un progetto grafico: definisce l'identità visiva, guida l'attenzione e influisce sulla leggibilità. Questo modulo introduce i fondamenti della teoria del colore e passa poi ai modi in cui CSS permette di esprimere i colori (nomi, `rgb()`, `hsl()`, codici esadecimali) e di creare transizioni fra colori con i gradienti.

## Teoria del colore nel design

La teoria del colore studia come i colori interagiscono tra loro e come influenzano la percezione. Riguarda le relazioni e le armonie cromatiche e l'impatto psicologico del colore.

### Colori primari, secondari e terziari

- I **colori primari** (giallo, blu e rosso) sono le tinte fondamentali da cui derivano tutte le altre.

[GRAFICO / IMMAGINE: diagramma dei colori primari — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/lecture-what-is-color-theory-in-design-2.png]

- I **colori secondari** nascono dalla miscela, in parti uguali, di due colori primari: verde, arancione e viola.

[GRAFICO / IMMAGINE: diagramma dei colori secondari — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/lecture-what-is-color-theory-in-design-3.png]

Il verde, per esempio, si ottiene da giallo e blu.

[GRAFICO / IMMAGINE: esempio di miscelazione del colore verde — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/lecture-what-is-color-theory-in-design-4.png]

- I **colori terziari** si ottengono combinando un colore primario con il secondario adiacente. Esempi sono giallo-verde, blu-verde e blu-violetto.

[GRAFICO / IMMAGINE: diagramma di classificazione dei colori — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/lecture-what-is-color-theory-in-design-1.png]

### Colori caldi e colori freddi

I colori si possono classificare anche in base alla temperatura percepita:

- i **colori caldi** (rossi, arancioni, gialli) evocano comfort, calore e familiarità;
- i **colori freddi** (blu, verdi, viola) evocano calma, serenità e professionalità.

[GRAFICO / IMMAGINE: diagramma dei colori caldi e freddi — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/lecture-what-is-color-theory-in-design-5.png]

[GRAFICO / IMMAGINE: esempi di colori caldi — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/lecture-what-is-color-theory-in-design-6.png]

### Modelli di colore

I **modelli di colore** permettono di descrivere e riprodurre i colori in modo standard, basandosi su proprietà diverse. I più usati sono il modello RGB, il modello HSV e il modello HSL. In CSS si usano soprattutto RGB e HSL, trattati più avanti in questo modulo.

### La ruota dei colori

La **ruota dei colori** (*color wheel*) è un diagramma circolare che mostra le relazioni tra i colori. È uno strumento essenziale per chi progetta, perché aiuta a scegliere le combinazioni cromatiche e a costruire palette e schemi di colore.

[GRAFICO / IMMAGINE: diagramma della ruota dei colori — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/lecture-what-is-color-theory-in-design-7.png]

### Schemi di colore

Uno **schema di colore** (*color scheme*) è l'insieme dei colori scelti per un progetto, di solito basato sui principi della teoria del colore. Conoscendo le relazioni tra i colori sulla ruota si possono costruire schemi di tipo diverso.

| Schema | Caratteristiche |
| --- | --- |
| Analogo | Usa colori adiacenti sulla ruota; crea un'esperienza coesa e rilassante. |
| Complementare | Usa colori posti agli estremi opposti della ruota; produce alto contrasto e forte impatto visivo. |
| Triadico | Usa colori circa equidistanti sulla ruota (collegandoli si forma un triangolo equilatero); risulta vivace. |
| Monocromatico | Deriva tutti i colori da un'unica tinta di base, variandone luminosità, scurezza e saturazione; dà senso di unità e armonia, pur mantenendo contrasto. |

Nella ruota RGB i colori complementari sono opposti: per esempio il magenta è complementare al verde e il blu al giallo.

Il contrasto cromatico è essenziale per l'accessibilità del web: garantisce che testo e altri elementi importanti siano ben distinguibili dallo sfondo, un aspetto cruciale per chi ha disabilità visive.

[GRAFICO / IMMAGINE: esempio di schema di colori monocromatico — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/lecture-what-is-color-theory-in-design-11.png]

### Consigli per usare bene il colore

- Definire uno schema di colori che rappresenti l'identità del sito.
- Scegliere colori che evochino le emozioni e le percezioni in linea con gli obiettivi.
- Usare un contrasto sufficiente a rendere il sito accessibile a tutti.
- Usare il colore per mettere in evidenza gli elementi importanti, come i pulsanti.
- Usare il colore in modo coerente e per creare una gerarchia visiva.

## Colori con nome

I **colori con nome** (*named colors*) sono nomi predefiniti riconosciuti dai browser, il modo più semplice di indicare un colore in CSS. Sono circa 140 nomi standard, come `red`, `blue`, `yellow`, `aqua`, `fuchsia`, `black`, `navy` e `lightgray`. Sono autoesplicativi e rendono il codice più leggibile.

```html
<link rel="stylesheet" href="styles.css" />
<p>This is a paragraph.</p>
```

```css
p {
  color: red;
}
```

Un secondo esempio applicato a un titolo:

```css
h1 {
  color: navy;
  background-color: lightgray;
}
```

Il testo del titolo è blu scuro su sfondo grigio chiaro; i nomi permettono di capire a colpo d'occhio l'effetto voluto.

I colori con nome sono utili per prototipi rapidi, progetti semplici e per la leggibilità del codice. Hanno però un limite: essendo solo 140, non sempre offrono la sfumatura esatta richiesta da progetti più curati. In quei casi sono preferibili modelli più dettagliati come RGB o HSL.

## Il modello RGB e la funzione `rgb()`

RGB sta per *Red, Green, Blue*, i colori primari della luce. Si tratta di un modello **additivo**: i colori si ottengono combinando luce di intensità diversa. L'intensità di ciascun canale va da `0` (nessuna luce) a `255` (luce piena). Alcuni esempi:

- nero: `rgb(0, 0, 0)`, nessuna luce per nessuno dei tre canali;
- bianco: `rgb(255, 255, 255)`, intensità massima per tutti i canali;
- rosso: `rgb(255, 0, 0)`, intensità massima per il rosso e nulla per verde e blu.

In CSS la funzione `rgb()` accetta tre valori, rispettivamente per rosso, verde e blu:

```css
element {
  color: rgb(red, green, blue);
}
```

```css
p {
  color: rgb(255, 0, 0);
}
```

Il testo del paragrafo è rosso, perché il canale rosso è a `255` mentre verde e blu sono a `0`.

### Trasparenza con `rgba()`

La funzione `rgba()` aggiunge un quarto valore, il canale **alpha**, che controlla la trasparenza: va da `0` (completamente trasparente) a `1` (completamente opaco).

```css
div {
  background-color: rgba(0, 0, 255, 0.5);
}
```

Lo sfondo del `div` è un blu semitrasparente: rosso e verde sono a `0`, il blu a `255` e l'alpha a `0.5` (trasparenza del 50%).

### Perché usare RGB

Il modello RGB è adatto ai media digitali perché corrisponde al modo in cui gli schermi mostrano i colori: monitor e display usano minuscoli pixel rossi, verdi e blu, e controllandone l'intensità si ottiene un'ampia gamma di colori. È inoltre indicato per i design dinamici, come animazioni o effetti di colore che cambiano in tempo reale, perché i valori si possono modificare per via programmatica.

## Il modello HSL e la funzione `hsl()`

HSL sta per *Hue, Saturation, Lightness* (tonalità, saturazione, luminosità). Rappresenta i colori in modo più vicino a come li percepiscono le persone.

- **Hue (tonalità)**: il tipo di colore, espresso come angolo sulla ruota dei colori da `0` a `360` gradi. Per esempio `0` è il rosso, `120` il verde, `240` il blu.
- **Saturation (saturazione)**: intensità o purezza del colore, da `0%` (colore completamente desaturato, una tonalità di grigio) a `100%` (la forma più vivida di quel colore).
- **Lightness (luminosità)**: quanto il colore è chiaro o scuro, in percentuale. `0%` dà il nero, `50%` il tono normale della tinta, `100%` il bianco.

### La sintassi di `hsl()`

La sintassi moderna usa valori separati da spazi:

```css
element {
  color: hsl(hue saturation lightness);
}
```

Nel codice esistente si trova ancora la sintassi più vecchia, con le virgole, comunque supportata dai browser:

```css
element {
  color: hsl(hue, saturation, lightness);
}
```

Esempio:

```html
<link rel="stylesheet" href="styles.css" />
<p>This is a paragraph.</p>
```

```css
body {
  background-color: hsl(0 0% 1% / 1);
}

p {
  color: hsl(120 100% 50%);
}
```

La tonalità è `120` (verde), la saturazione `100%` (verde pienamente vivido) e la luminosità `50%` (tono normale, né scuro né chiaro): il testo del paragrafo è di un verde brillante.

### Sfumature e tinte

Un grande vantaggio di HSL è la sua intuitività: basta modificare saturazione e luminosità per cambiare vivacità o chiarezza senza toccare la tinta di base. Per ottenere versioni più chiare o più scure dello stesso colore è sufficiente variare la luminosità.

```html
<link rel="stylesheet" href="styles.css" />
<div class="light">This is a light blue div.</div>
<div class="dark">This is a dark blue div.</div>
```

```css
div.light {
  background-color: hsl(240 100% 80%);
}

div.dark {
  background-color: hsl(240 100% 20%);
  color: hsl(0 0% 100%);
}
```

Entrambi i `div` usano la stessa tonalità (`240`, il blu), ma uno ha luminosità `80%` (blu chiaro) e l'altro `20%` (blu scuro).

### Trasparenza in HSL

Come in RGB, anche `hsl()` supporta un valore alpha opzionale, da scrivere come quarto parametro dopo una barra `/`:

```css
element {
  background-color: hsl(hue saturation lightness / alpha);
}
```

```css
div {
  background-color: hsl(0 100% 50% / 0.5);
}
```

Lo sfondo è un rosso semitrasparente (tonalità `0`, saturazione `100%`, luminosità `50%`, alpha `0.5`). L'alpha si può indicare anche in percentuale: `hsl(0 100% 50% / 50%)` equivale a `hsl(0 100% 50% / 0.5)`.

### La funzione `hsla()`

Nel CSS esistente è frequente anche `hsla()`, il modo originario di aggiungere la trasparenza a un colore HSL, con valori separati da virgole:

```css
element {
  background-color: hsla(hue, saturation, lightness, alpha);
}
```

Per esempio `hsla(0, 100%, 50%, 0.5)` è l'equivalente "legacy" di `hsl(0 100% 50% / 0.5)`. Entrambe le forme sono supportate, ma oggi è preferita la sintassi moderna di `hsl()` con la barra.

### Vantaggi di HSL

HSL è particolarmente utile per costruire schemi di colore e regolare con facilità sfumature e tinte. Poiché la tonalità è separata da saturazione e luminosità, si può mantenere un tema cromatico coerente variando solo la luminosità per ombre o luci. I valori, inoltre, risultano più leggibili rispetto a codici esadecimali o RGB: l'intento del colore è più chiaro e più facile da modificare durante la sperimentazione.

## Codici esadecimali

I **codici esadecimali** (*hex codes*) sono un modo conciso di rappresentare i colori del modello RGB, molto diffuso in CSS. "Esadecimale" indica il sistema numerico in base 16, che usa le cifre da `0` a `9` e le lettere da `A` a `F`.

Un codice esadecimale inizia con il cancelletto (`#`) seguito da sei caratteri, che definiscono nell'ordine l'intensità di rosso, verde e blu: i primi due caratteri indicano il rosso, i due successivi il verde, gli ultimi due il blu. Il nero è `#000000`, il bianco `#FFFFFF`.

```css
element {
  color: #RRGGBB;
}
```

Ogni coppia va da `00` (intensità minima) a `FF` (intensità massima): più alto è il valore, più quel colore è presente nella miscela finale.

```css
h1 {
  color: #FF5733; /* A reddish-orange color */
}
p {
  background-color: #4CAF50; /* A shade of green */
}
```

- `#FF5733` è un arancio rossastro: `FF` è il valore massimo di rosso, `57` una quantità moderata di verde, `33` una piccola quantità di blu.
- `#4CAF50` è una tonalità di verde: `4C` è un valore basso di rosso, `AF` un valore alto di verde, `50` un valore moderato di blu.

### Uso dei codici esadecimali

Sono popolari perché precisi e semplici da usare: permettono di regolare con finezza i colori e sono ideali quando serve coerenza. Programmi di progettazione come Adobe Photoshop o Figma forniscono i codici esadecimali dei colori scelti, che si possono copiare direttamente nei file CSS. Si usano per colore del testo, sfondi, bordi e altri elementi visivi:

```css
body {
  background-color: #F0F0F0; /* Light gray background */
}

button {
  background-color: #007BFF; /* A shade of blue */
  color: #FFFFFF; /* White text */
}
```

Così i colori restano uniformi in tutto il sito o l'applicazione.

### Forma abbreviata

Quando i due caratteri di ogni coppia sono uguali, il codice si può scrivere con soli tre caratteri. `#FF5733` non è abbreviabile, ma `#FFFFFF` (bianco) diventa `#FFF`, e `#000` equivale a `#000000` (nero).

```css
body {
  background-color: #000;
}

h2 {
  color: #FFF; /* White in shorthand */
}
```

I codici esadecimali, compatibili con tutti i browser, consentono più di 16 milioni di colori. Sono la scelta giusta per i colori di brand, per controllare tonalità esatte che i nomi o HSL non esprimono facilmente e quando si copiano colori da software di design.

## Gradienti

I **gradienti** sono transizioni graduali tra due o più colori. Aggiungono profondità, texture e interesse visivo senza bisogno di file immagine. Si possono usare ovunque sia ammessa un'immagine: sfondi, pulsanti e, combinati con altre proprietà, anche effetti sul testo. CSS prevede due tipi principali: i gradienti lineari e quelli radiali. Poiché sono applicati di norma allo sfondo di un elemento, si scrivono con la proprietà `background`.

### Gradienti lineari

Un **gradiente lineare** (`linear-gradient()`) fa transitare i colori lungo una linea retta, di cui si possono controllare direzione e colori. Sintassi di base:

```css
background: linear-gradient(direction, color-stop1, color-stop2, ...);
```

- `direction` indica la direzione del gradiente: un angolo (per esempio `45deg`), una parola chiave (`to right`, `to left`, `to top`, `to bottom`) oppure un lato o un angolo dell'elemento.
- Ogni `color-stop` indica un colore e, facoltativamente, la posizione in cui avviene la transizione.

```html
<link rel="stylesheet" href="styles.css" />
<div class="linear-gradient"></div>
```

```css
.linear-gradient {
  background: linear-gradient(to right, red, blue);
  height: 40vh;
}
```

Il gradiente passa dal rosso a sinistra al blu a destra: `to right` indica che la linea corre in orizzontale da sinistra a destra. L'elemento ha un'altezza pari al 40% dell'altezza del *viewport* (`40vh`).

[GRAFICO / IMMAGINE: gradiente lineare dal rosso al blu, da sinistra a destra]

Si possono usare più colori, distribuiti in modo uniforme sull'elemento:

```css
.multi-color-gradient {
  background: linear-gradient(to right, red, yellow, blue);
  height: 40vh;
}
```

Il gradiente passa da rosso a giallo a blu.

Con due soli colori, come in `linear-gradient(to right, red, yellow)`, la transizione va dal rosso a sinistra al giallo a destra.

### Gradienti radiali

Un **gradiente radiale** (`radial-gradient()`) fa irradiare i colori da un'origine (di solito il centro) verso l'esterno, con forma circolare o ellittica. Sintassi di base:

```css
background: radial-gradient(shape size at position, color-stop1, color-stop2, ...)
```

- `shape` è la forma: `circle` oppure `ellipse`.
- `size` determina la dimensione della forma finale: `closest-side`, `closest-corner`, `farthest-side` o `farthest-corner`.
- `position` è la posizione del centro, indicata con parole chiave (`center`, `top left`, `bottom right`) oppure con valori precisi (`50% 50%`, `10px 20px`).
- I *color stop* sono l'elenco dei colori attraversati; ciascuno può includere una posizione (percentuale o lunghezza) che indica dove collocare il colore.

```css
.radial-gradient {
  background: radial-gradient(circle, red, blue);
  height: 40vh;
}
```

Il gradiente circolare parte dal rosso al centro e sfuma nel blu ai bordi. Forma e posizione si possono specificare:

```css
.custom-radial-gradient {
  background: radial-gradient(ellipse at top left, red, blue);
  height: 40vh;
}
```

Qui il gradiente è ellittico e parte dall'angolo in alto a sinistra dell'elemento.

Un esempio con dimensione e color stop intermedio:

```css
.radial-gradient {
  background: radial-gradient(circle closest-side at center, red, yellow 50%, green);
  height: 60vh;
}
```

Il gradiente circolare è centrato nell'elemento (che è alto `60vh`): parte dal rosso al centro, passa al giallo al `50%` del raggio e termina con il verde. La parola chiave `closest-side` fa sì che la forma finale si adatti al lato più vicino dell'elemento.

### Posizione precisa dei color stop

Sia nei gradienti lineari sia in quelli radiali si può indicare la posizione esatta di ciascun colore:

```css
.precise-gradient {
  background: linear-gradient(to right, red 20%, yellow 40%, blue 80%);
  height: 40vh;
}
```

Il rosso occupa il primo `20%`, poi il gradiente passa al giallo al `40%` e infine al blu all'`80%`.

### Accessibilità

I gradienti migliorano l'aspetto di un sito, ma quando si trovano dietro al testo occorre verificare che il contrasto resti sufficiente.

### Riepilogo dei formati di colore

| Formato | Esempio | Quando conviene |
| --- | --- | --- |
| Colore con nome | `red` | Prototipi rapidi, progetti semplici, codice leggibile |
| `rgb()` / `rgba()` | `rgb(255, 0, 0)`, `rgba(0, 0, 255, 0.5)` | Allineamento al funzionamento degli schermi, colori manipolati da programma |
| `hsl()` / `hsla()` | `hsl(120 100% 50%)` | Schemi di colore, varianti di luminosità e saturazione |
| Esadecimale | `#FF5733`, `#FFF` | Colori di brand, valori copiati da software di design |
