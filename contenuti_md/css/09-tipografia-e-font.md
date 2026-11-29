# Tipografia e font

La tipografia è l'arte di scegliere i font e la formattazione giusti per rendere il testo gradevole e facile da leggere. Questo modulo presenta i fondamenti della tipografia e le buone pratiche di progettazione, poi la gestione dei font in CSS: famiglie di font, web safe font, regola `@font-face`, font esterni (Google Fonts e Font Squirrel), ombre del testo, allineamento e decorazione del testo.

## Fondamenti di tipografia

La tipografia riguarda il modo in cui i singoli caratteri sono disegnati e disposti. Scegliendo i font giusti si possono evocare emozioni, stabilire una gerarchia e rafforzare l'identità di un marchio.

### Typeface e font

Un **typeface** (carattere tipografico) è il disegno complessivo e lo stile di un insieme di caratteri, numeri e simboli: è come un progetto di base per una famiglia di font. Un **font** è una variante specifica di un typeface, con caratteristiche precise come dimensione, peso, stile e larghezza.

Due esempi molto importanti sono:

- **Serif** (con grazie): ha uno stile classico, con piccole linee alle estremità dei caratteri. È usato soprattutto per i materiali stampati, come i libri. Esempi: Times New Roman, Georgia, Garamond.
- **Sans Serif** (senza grazie): ha un aspetto più moderno, privo di quelle piccole linee. È molto usato nel design digitale perché si legge bene sullo schermo. Esempi: Helvetica, Arial, Roboto.

[GRAFICO / IMMAGINE: il testo "Hello, World!" in un font serif, con le piccole linee decorative alle estremità dei caratteri — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-1.png]

[GRAFICO / IMMAGINE: il testo "Hello, World!" in un font sans serif, con caratteri privi di linee decorative alle estremità — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-2.png]

Esistono altre classificazioni: Script, Blackletter, Monospaced e Decorative.

I font con un disegno simile si raggruppano in famiglie, combinando pesi e stili diversi. Times New Roman, per esempio, comprende Times New Roman Bold, Italic e Bold Italic. Le variazioni all'interno di una stessa famiglia riguardano in genere:

- **peso** (*weight*): lo spessore dei caratteri, come light, regular, bold e black;
- **stile** (*style*): l'inclinazione e l'orientamento dei caratteri, come italic e oblique;
- **larghezza** (*width*): lo spazio orizzontale occupato dai caratteri, come condensed ed expanded.

### Elementi della tipografia

- La **linea di base** (*baseline*) è la linea immaginaria su cui poggia la maggior parte dei caratteri.
- L'**altezza delle maiuscole** (*cap height*) è l'altezza delle lettere maiuscole, misurata dalla linea di base alla cima.
- L'**altezza della x** (*x-height*) è l'altezza media delle lettere minuscole, esclusi ascendenti e discendenti.
- Gli **ascendenti** (*ascenders*) sono le parti delle minuscole che si estendono sopra la x-height, come le aste di `h`, `b`, `d` ed `f`.
- I **discendenti** (*descenders*) sono le parti delle minuscole che si estendono sotto la linea di base, come le code di `y`, `g`, `p` e `q`.

[GRAFICO / IMMAGINE: la parola "happy" in grassetto con una linea orizzontale rossa etichettata "Baseline", che mostra la linea immaginaria su cui poggiano i caratteri — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-3.png]

[GRAFICO / IMMAGINE: la parola "Happy" con due linee orizzontali rosse e una freccia a doppia punta etichettata "Cap Height", che misura la distanza dalla linea di base alla cima delle maiuscole — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-4.png]

[GRAFICO / IMMAGINE: la parola "happy" con due linee orizzontali rosse e una freccia a doppia punta etichettata "X-Height", che misura l'altezza delle minuscole esclusi ascendenti e discendenti — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-5.png]

[GRAFICO / IMMAGINE: la parola "happy" con una linea rossa etichettata "Ascenders", che indica l'area sopra la x-height in cui si estende la cima della lettera "h" — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-6.png]

[GRAFICO / IMMAGINE: la parola "happy" con due linee rosse etichettate "Descenders", che indicano l'area sotto la linea di base in cui si estendono le code di "p" e "y" — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-7.png]

### Kerning, tracking e leading

- Il **kerning** è la regolazione dello spazio tra coppie specifiche di caratteri, per migliorarne leggibilità ed estetica; per esempio si riduce lo spazio tra `A` e `V`.
- Il **tracking** è la regolazione dello spazio tra tutti i caratteri di un blocco di testo, cioè la distanza tra le lettere: determina quanto il testo appare denso o arioso.
- Il **leading** è lo spazio verticale tra le righe di testo, misurato dalla linea di base di una riga a quella della successiva.

[GRAFICO / IMMAGINE: la parola "Available" con un triangolo giallo che evidenzia lo spazio tra le lettere "A" e "v", cioè lo spazio che il kerning può regolare — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-8.png]

[GRAFICO / IMMAGINE: la parola "Available" con la spaziatura normale tra i caratteri, che mostra la distanza predefinita tra le lettere — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-9.png]

[GRAFICO / IMMAGINE: la parola "Available" con spaziatura aumentata tra tutti i caratteri, che illustra come il tracking incide sulla densità complessiva del testo — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-10.png]

[GRAFICO / IMMAGINE: il testo "Let's learn typography" su due righe, con una freccia rossa a doppia punta etichettata "Leading", che misura lo spazio verticale tra le due linee di base — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-the-fundamentals-of-typography-11.png]

Conoscere questi concetti è essenziale per scegliere il font adatto a un progetto.

### Leggibilità e gerarchia visiva

La **lunghezza della riga** incide molto sulla leggibilità: se il testo è troppo stretto, il lettore deve rifocalizzare lo sguardo troppo spesso; se è troppo largo, si affatica. Occorre individuare la lunghezza ottimale per una lettura comoda.

La tipografia permette anche di creare una **gerarchia visiva**, che aiuta i lettori a capire quali parti del testo o dell'interfaccia sono più importanti:

- caratteri più grandi segnalano in genere maggiore importanza;
- il grassetto è utile per dare enfasi;
- sottolineatura e corsivo servono a evidenziare i punti chiave;
- una spaziatura accurata attorno al testo ne sottolinea l'importanza;
- il contrasto cromatico richiama l'attenzione su parti specifiche.

## Buone pratiche tipografiche

La tipografia è l'arte e la tecnica di disporre i caratteri per comunicare in modo efficace. Le buone pratiche seguenti riguardano leggibilità, gerarchia e accessibilità.

- **Leggibilità.** Scegliere font chiari e semplici, soprattutto per il testo principale: se il font è facile da leggere, gli utenti sono più propensi a interagire con i contenuti. Font molto usati nello sviluppo web sono Roboto, Open Sans, Poppins, Lato e Barlow, ma la scelta è ampia.
- **Dimensione e lunghezza delle righe.** Il testo deve essere abbastanza grande da essere letto da tutti. Conviene mantenere le righe relativamente brevi: il numero esatto di caratteri per riga dipende dal progetto, ma righe corte rendono il contenuto più facile da leggere.
- **Gerarchia.** La dimensione del font serve a creare una gerarchia per titoli, sottotitoli, paragrafi e altri elementi. Il titolo principale di una pagina ha il corpo più grande, seguito dai sottotitoli con dimensioni minori: ogni elemento della gerarchia ha così una dimensione specifica che aiuta a orientarsi nella struttura.
- **Numero di font.** Usarne al massimo due o tre, per garantire coerenza visiva. Troppi font rendono il testo più difficile da leggere, indeboliscono l'identità del marchio e peggiorano l'esperienza d'uso, perché aumentano il tempo di caricamento del sito. Una volta scelti, vanno usati in modo coerente tra pagine ed elementi e in accordo con il design complessivo dell'applicazione, del prodotto o del servizio.
- **Spazio bianco.** Usare lo spazio bianco (*whitespace*) per creare equilibrio visivo e migliorare la leggibilità.
- **Accessibilità.** Seguire le Web Content Accessibility Guidelines, che indicano il rapporto di contrasto consigliato per il testo: un contrasto più alto rende il testo più leggibile, soprattutto per chi ha disabilità visive. Conviene inoltre offrire opzioni per regolare la dimensione del font ed evitare, per quanto possibile, i font complessi. Come regola generale, si usano font semplici ogni volta che si può.
- **Dispositivi.** Verificare che i font siano visualizzati correttamente su schermi e dispositivi di dimensioni diverse.

[GRAFICO / IMMAGINE: tre livelli di gerarchia del testo: "Heading" in serif grande e grassetto, "Subheading" in serif medio e grassetto, "Text" in corpo piccolo e peso normale — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-some-best-practices-for-working-with-typography-in-your-designs-1.png]

[GRAFICO / IMMAGINE: la pagina iniziale di freeCodeCamp con "Learn to code — for free.", "Build projects." ed "Earn certifications." in dimensioni via via più piccole, e sotto il pulsante "Get started (it's free)" — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-some-best-practices-for-working-with-typography-in-your-designs-2.png]

[GRAFICO / IMMAGINE: la sezione Typography della guida di stile di freeCodeCamp su sfondo scuro, che indica Hack-ZeroSlash come font monospace principale, Lato come font proporzionale principale e SaxMono come font del logo — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-some-best-practices-for-working-with-typography-in-your-designs-3.png]

[GRAFICO / IMMAGINE: due versioni dello stesso testo affiancate: quella in alto, con un segno di spunta verde, ha un buon spazio bianco tra le righe; quella in basso, con una X rossa, ha un testo compresso e mal spaziato — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-some-best-practices-for-working-with-typography-in-your-designs-4.png]

[GRAFICO / IMMAGINE: la pagina WCAG 2.1 Understanding Docs con "Understanding SC 1.4.3: Contrast (Minimum) (Level AA)" e le spiegazioni sui rapporti di contrasto richiesti per testo grande e piccolo — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-some-best-practices-for-working-with-typography-in-your-designs-5.png]

[GRAFICO / IMMAGINE: gli strumenti di sviluppo del browser aperti accanto alla pagina iniziale di freeCodeCamp in modalità responsive, con gli stili CSS applicati ai titoli della pagina — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-some-best-practices-for-working-with-typography-in-your-designs-6.png]

## Famiglie di font

Una **famiglia di font** (*font family*) è un gruppo di font che condividono un disegno comune. Tutti i font di una famiglia derivano dallo stesso typeface di base, ma differiscono per stile, peso e larghezza, un po' come fratelli con caratteristiche simili ma non identiche. Arial, per esempio, è una famiglia che comprende varianti come Arial Bold e Arial Italic.

[GRAFICO / IMMAGINE: schema con "Arial" in alto e due frecce blu rivolte verso il basso, verso "Arial Bold" a sinistra e "Arial Italic" a destra, a illustrare le varianti di una famiglia di font — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-font-families-and-how-do-they-work-1.png]

### La proprietà `font-family`

In CSS la famiglia di font si imposta con la proprietà `font-family`. Esempio con un paragrafo in `Arial`:

```html
<link rel="stylesheet" href="styles.css">
<p id="arial-font">Example paragraph using Arial font.</p>
<p>Paragraph not using Arial font.</p>
```

```css
#arial-font {
  font-family: Arial;
}
```

### Font di riserva (*fallback*)

Se la famiglia indicata non viene trovata si possono specificare più famiglie, in ordine di priorità decrescente e separate da virgole. I font successivi fungono da alternativa (*fallback*). Qui `Arial` è il font principale e `Lato` l'alternativa:

```html
<link rel="stylesheet" href="styles.css">
<p id="specified-font">Example paragraph using specified fonts.</p>
<p>Paragraph not using specified fonts.</p>
```

```css
#specified-font {
  font-family: Arial, Lato;
}
```

Il browser usa il primo font (Arial) se è presente sul dispositivo; altrimenti usa il secondo (Lato).

Il processo ha un dettaglio importante: la scelta non si ferma al primo font disponibile. La famiglia viene scelta **un carattere alla volta**, quindi se un font non contiene un determinato carattere il browser lo cerca nei font a priorità più bassa.

### Famiglie generiche

Le **famiglie di font generiche** sono font predefiniti che il browser usa quando quelli a priorità più alta non sono disponibili. Per mantenere il testo leggibile, il browser sostituisce il font originale con il più adatto tra quelli trovati, in base alla famiglia generica indicata. Le più comuni sono:

- `serif`
- `sans-serif`
- `monospace`
- `cursive`
- `fantasy`

Ne esistono anche altre. Nell'esempio seguente compaiono tre alternative:

```css
#specified-font {
  font-family: Arial, Lato, sans-serif;
}
```

`Arial` ha la priorità più alta; se non è disponibile il browser prova `Lato`; se mancano entrambi usa la famiglia generica `sans-serif`, scegliendo tra i font installati sul sistema dell'utente uno con tali caratteristiche.

Conviene sempre inserire una famiglia generica in fondo all'elenco di `font-family`. Il font generico può avere un aspetto diverso da quello previsto nel design, quindi è utile controllare come appaiono i font di riserva su browser diversi.

## Web safe font

I **web safe font** sono un sottoinsieme di font con un'alta probabilità di essere installati su un computer o dispositivo. Sono ampiamente supportati dai diversi sistemi operativi e browser, quindi vengono molto probabilmente mostrati in modo uniforme.

Il browser si occupa di interpretare e visualizzare i font di un sito. Per visualizzare un font cerca il relativo file nel sistema dell'utente; se non lo trova, di solito ripiega su un font di sistema predefinito, così il contenuto resta leggibile. Il font di riserva scelto dal browser, però, può essere molto diverso da quello previsto, con effetti pesanti sul design e sull'esperienza d'uso. Per evitarlo si usano i web safe font ogni volta che è possibile, in due modi: come font principali, oppure come font di riserva dopo un font personalizzato (*custom font*). In questo modo si controlla l'aspetto del sito anche se il font personalizzato non viene trovato.

Esempi di web safe font:

- **sans-serif**, comuni nello sviluppo web perché privi di "piedini" e facili da leggere sullo schermo: Arial, Verdana, Trebuchet MS;
- **serif**, tradizionalmente usati per la stampa e adottati sul web solo se necessario: Times New Roman, Georgia.

[GRAFICO / IMMAGINE: il testo "Hello, World!" in Arial, un font sans serif pulito e geometrico, con spessore del tratto uniforme — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-web-safe-fonts-1.png]

[GRAFICO / IMMAGINE: il testo "Hello, World!" in Verdana, un font sans serif largo, con forme delle lettere ampie e aperte e una x-height alta — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-web-safe-fonts-2.png]

[GRAFICO / IMMAGINE: il testo "Hello, World!" in Trebuchet MS, un font sans serif umanista con forme leggermente arrotondate — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-web-safe-fonts-3.png]

[GRAFICO / IMMAGINE: il testo "Hello, World!" in Times New Roman, un classico font serif con forte contrasto tra tratti spessi e sottili — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-web-safe-fonts-4.png]

[GRAFICO / IMMAGINE: il testo "Hello, World!" in Georgia, un font serif con forme più larghe e un contrasto dei tratti ottimizzato per la leggibilità a schermo — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/what-are-web-safe-fonts-5.png]

Vantaggi dei web safe font:

- design coerente tra dispositivi e piattaforme;
- maggiore accessibilità per chi ha disabilità visive, perché sono semplici e leggibili;
- minor tempo di caricamento della pagina, perché non occorre scaricarli se sono già installati.

## La regola `@font-face`

Un'**at-rule** è un'istruzione rivolta al browser, con cui si definiscono diversi aspetti del foglio di stile: *media query*, *keyframe*, font e altro. La regola `@font-face` permette di definire un font personalizzato specificando il file, il formato e altre proprietà importanti come peso e stile.

### Sintassi di base

`@font-face` è seguita da un blocco tra parentesi graffe che contiene i *descrittori*:

```css
@font-face {
  /* Descriptors */
}
```

### Il descrittore `font-family`

Specifica il nome con cui il font sarà richiamato nel foglio di stile. Qui il nome è `MyCustomFont`:

```css
@font-face {
  font-family: "MyCustomFont";
}
```

Per assegnare quel font a tutti gli elementi individuati da un selettore, si usa lo stesso nome come valore della proprietà `font-family`:

```css
body { 
  font-family: "MyCustomFont"; 
}
```

### Il descrittore `src`

Perché la regola `@font-face` sia valida occorre indicare anche `src`, che contiene i riferimenti alle risorse del font: un elenco, separato da virgole, di riferimenti esterni o di nomi di font installati localmente. Può includere anche indicazioni sul formato e sulla tecnologia delle risorse. Nell'esempio il valore è un elenco di URL, su righe separate per migliorare la leggibilità:

```css
@font-face {
  font-family: "MyCustomFont"; 
  src: url("path/to/font.woff2"),
    url("path/to/font.woff"),
    url("path/to/font.otf");
}
```

La funzione `url()` include un file nel foglio di stile: il percorso va scritto tra parentesi e virgolette, compresa l'estensione del file. L'ultima risorsa termina con il punto e virgola.

### Formati dei font

Per ogni risorsa si può indicare il formato. È facoltativo ed è un suggerimento per il browser: se il formato è omesso, la risorsa viene scaricata e il formato rilevato dopo il download; se è non valido, la risorsa non viene scaricata.

I formati possibili sono `collection`, `embedded-opentype`, `opentype`, `svg`, `truetype`, `woff` e `woff2`.

```css
@font-face {
  font-family: "MyCustomFont"; 
  src: url("path/to/font.woff2") format("woff2"),
    url("path/to/font.otf") format("opentype"),
    url("path/to/font.woff") format("woff");
}
```

Il formato si scrive tra parentesi e virgolette. WOFF sta per *Web Open Font Format*; WOFF e WOFF2 si distinguono per l'algoritmo di compressione dei dati. OpenType è un formato per font scalabili sviluppato da Microsoft e Adobe, che dà accesso a funzionalità aggiuntive del font ed è molto diffuso nei principali sistemi operativi.

### Tecnologia del font

Oltre al formato si può indicare, sempre in modo facoltativo, la tecnologia della risorsa. Qui è specificata per la seconda risorsa:

```css
@font-face {
  font-family: "MyCustomFont"; 
  src: url("path/to/font.woff2") format("woff2"),
    url("path/to/font.otf") format("opentype") tech(color-COLRv1),
    url("path/to/font.woff") format("woff");
}
```

## Font esterni: Google Fonts e Font Squirrel

Un **font esterno** è un file di font non incluso direttamente nei file del progetto, in genere ospitato su un server separato (un computer che fornisce dati o servizi ad altri computer in rete). I font esterni offrono più flessibilità, perché permettono di usare font personalizzati che potrebbero non essere installati sul dispositivo dell'utente. Google Fonts e Font Squirrel sono due risorse molto diffuse per trovare e usare font gratuiti nello sviluppo web.

### Google Fonts

Google Fonts è un servizio di Google che offre una raccolta di font, molti dei quali pensati per il web. Nella barra laterale sinistra dell'interfaccia si trovano:

- una sezione per vedere, cercare e filtrare i font;
- una sezione dedicata a Noto, una raccolta di font di alta qualità con vari pesi, larghezze e stili, adatta a comunicare in più di 1.000 lingue e oltre 150 sistemi di scrittura;
- una sezione per trovare e scaricare icone per i progetti web;
- una sezione per approfondire i font e le relative buone pratiche, con le domande frequenti.

#### Anteprima dei font

Per aggiungere un font a un sito si parte dalla prima sezione (Fonts). Il testo di anteprima si personalizza nel campo "Preview" della barra laterale: il testo scritto compare subito, il che permette di vedere il font con il testo previsto per il sito. Si può anche regolare la dimensione del carattere, con il cursore blu accanto al campo, e filtrare i font in base alle loro caratteristiche.

Facendo clic su un font si vedono informazioni importanti: chi lo ha disegnato, un testo di anteprima e i diversi stili (light, regular, medium, bold, black). Le opzioni in alto portano al *type tester*, ai singoli glifi e a informazioni sul font e sulla sua licenza.

[GRAFICO / IMMAGINE: la sezione Fonts di Google Fonts: la barra laterale sinistra con il testo di anteprima impostato su "freeCodeCamp" a 40px e i filtri Language, Technology e Decorative stroke; nel pannello principale l'elenco delle famiglie di font, tra cui Roboto, SUSE e Sevillana, ciascuna con l'anteprima di "freeCodeCamp" — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-1.png]

[GRAFICO / IMMAGINE: la pagina degli stili di Roboto su Google Fonts, con le schede Specimen, Type tester, Glyphs e About & license, il pulsante blu Get font, il campo del testo di anteprima ("freeCodeCamp") con il cursore della dimensione a 48px e l'elenco degli stili (Thin 100, Thin 100 Italic, Light 300, Light 300 Italic) — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-2.png]

#### Uso di Google Fonts

Quando si è pronti ad aggiungere il font al progetto si fa clic sul pulsante blu "Get font" in alto. Si arriva a una pagina riepilogativa con i font selezionati; se ne possono selezionare più di uno contemporaneamente.

[GRAFICO / IMMAGINE: pagina di Google Fonts con "1 font family selected" e Roboto Static nell'elenco, i pulsanti Get embed code e Download all a destra e una sezione How to use con le schede All, Design, Develop e Google products — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-3.png]

Si deve poi scegliere se scaricare i file dei font per aggiungerli al progetto come file locali oppure usarli come font esterni, scaricandoli dai server di Google quando l'utente entra nel sito. Con "Download all" si scaricano i file; con "Get embed code" si usano come font esterni e compaiono le istruzioni da seguire.

Per i progetti web ci sono due opzioni: l'elemento `link` oppure `@import`.

#### Collegamento con `link`

Si copiano lo snippet HTML e le regole CSS da aggiungere al progetto. Il codice si inserisce nell'elemento `head` del file HTML, insieme alle regole CSS adatte alle proprie esigenze. Esempio con tutti gli stili di Roboto:

[GRAFICO / IMMAGINE: pagina Embed code di Google Fonts con l'opzione dell'elemento link selezionata: tre tag link (due preconnect e il foglio di stile del font), una sezione CSS classes con le regole .roboto-thin, .roboto-light, .roboto-regular e .roboto-medium, e nella barra laterale sinistra gli interruttori degli stili del font — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-4.png]

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">

<p class="roboto-thin">roboto-thin</p>
<p class="roboto-light">roboto-light</p>
<p class="roboto-regular">roboto-regular</p>
<p class="roboto-medium">roboto-medium</p>
<p class="roboto-bold">roboto-bold</p>
<p class="roboto-black">roboto-black</p>

<p class="roboto-thin-italic">roboto-thin-italic</p>
<p class="roboto-light-italic">roboto-light-italic</p>
<p class="roboto-regular-italic">roboto-regular-italic</p>
<p class="roboto-medium-italic">roboto-medium-italic</p>
<p class="roboto-bold-italic">roboto-bold-italic</p>
<p class="roboto-black-italic">roboto-black-italic</p>
```

Esiste una regola CSS per ciascuno stile; qui sono riportate le prime due, le altre differiscono solo per classe, `font-weight` (`300`, `400`, `500`, `700`, `900`) e `font-style` (`normal` o `italic`):

```css
.roboto-thin {
  font-family: "Roboto", sans-serif;
  font-weight: 100;
  font-style: normal;
}

.roboto-light {
  font-family: "Roboto", sans-serif;
  font-weight: 300;
  font-style: normal;
}

/* ... same pattern for regular (400), medium (500), bold (700) and black (900) */

.roboto-thin-italic {
  font-family: "Roboto", sans-serif;
  font-weight: 100;
  font-style: italic;
}
```

Ogni regola assegna il font personalizzato con font di riserva, per il caso in cui non venga caricato correttamente.

#### Importazione con `@import`

Con l'opzione `@import` la regola va aggiunta al file CSS:

[GRAFICO / IMMAGINE: pagina Embed code di Google Fonts con l'opzione @import selezionata: un blocco style con la regola @import e, sotto, la sezione CSS classes; a sinistra la barra laterale con gli interruttori degli stili — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-5.png]

```css
@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap');
```

Le regole CSS sono identiche. Se servono solo alcuni stili, si possono togliere dagli snippet: il codice HTML e CSS si aggiorna automaticamente.

[GRAFICO / IMMAGINE: pagina Embed code di Google Fonts con l'opzione dell'elemento link selezionata, con lo snippet HTML e le classi CSS; nella barra laterale sinistra tutti gli stili di Roboto, da Thin 100 a Bold 700, ciascuno con l'interruttore blu attivo — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-6.png]

### Font Squirrel

Font Squirrel è un'altra risorsa da cui trovare e scaricare i font personalizzati per un progetto.

[GRAFICO / IMMAGINE: la pagina "Free Font Utopia" di Font Squirrel con un elenco di font gratuiti in evidenza (Acherus Grotesque, Intro Rust, Source Sans Pro, Open Sans e Questa), ciascuno con un campione dell'alfabeto e un pulsante Download — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-7.png]

Cercando un font e aprendo un risultato si vedono più dettagli: specimen, *test drive*, glifi e *Webfont kit*, oltre a esempi dei diversi stili (thin, light, medium, bold, black).

[GRAFICO / IMMAGINE: risultati di ricerca di Font Squirrel per "Roboto", con tre corrispondenze (Roboto, Roboto 2014 e Roboto Slab), ciascuna con un campione dell'alfabeto e un pulsante Download TTF — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-8.png]

[GRAFICO / IMMAGINE: la pagina di Roboto su Font Squirrel con le schede Sample, Specimens, Test Drive, Glyphs, License e Webfont Kit, un banner scuro con "Roboto" in grande testo bianco e sotto la sezione Fonts con Roboto Thin e Roboto Thin Italic e i relativi campioni dell'alfabeto — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-9.png]

[GRAFICO / IMMAGINE: la sezione Specimens di Roboto su Font Squirrel con tutti gli stili e i campioni dell'alfabeto: Thin, Thin Italic, Light, Light Italic, Regular, Italic, Medium, Medium Italic, Bold, Bold Italic e Black, ciascuno nel proprio peso — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-10.png]

Una volta scelto il font, si apre la scheda "Webfont Kit", dove si può verificare che la licenza ne consenta l'uso negli incorporamenti CSS con `@font-face`, e scegliere il sottoinsieme (*subset*) e il formato.

[GRAFICO / IMMAGINE: la scheda Webfont Kit di Roboto su Font Squirrel, con un avviso di licenza che conferma che l'incorporamento con @font-face è consentito, il selettore del subset impostato su Western Latin, le caselle dei formati con WOFF selezionato e il pulsante Download @font-face Kit — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-11.png]

Il pulsante "Download @font-face Kit" scarica un file compresso (zip). Una volta decompresso contiene:

- una cartella "web fonts" con tutti i file dei font necessari, raggruppati in cartelle per i diversi stili;
- la licenza, come file di testo;
- un file HTML con le istruzioni per usare i web font.

[GRAFICO / IMMAGINE: tre icone di file che mostrano il contenuto del kit scaricato: una cartella blu "web fonts", un documento di testo "Apache License.txt" e un file HTML "How_to_use_webfonts.html" — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-12.png]

[GRAFICO / IMMAGINE: il Finder di macOS con la cartella web fonts, che contiene 19 sottocartelle, una per ogni variante di Roboto, con nomi del tipo roboto_peso_macroman, come roboto_black_macroman, roboto_bold_macroman e roboto_thin_macroman — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-13.png]

Aprendo il file HTML nel browser si trovano le istruzioni per aggiungere i font al progetto, includerli nel foglio di stile con la dichiarazione `@font-face` e usarli nelle regole CSS.

[GRAFICO / IMMAGINE: la pagina "Installing Webfonts" di FontSpring con tre passaggi (caricare i file dei webfont, includere il foglio di stile dei webfont con le dichiarazioni @font-face, modificare il proprio foglio di stile) e a destra una sezione Troubleshooting — fonte: https://cdn.freecodecamp.org/curriculum/lecture-transcripts/how-do-you-work-with-external-fonts-like-font-squirrel-and-google-fonts-14.png]

In alternativa i font si possono ospitare su un server separato e usarli come font esterni.

I font esterni sono molto utili per personalizzare l'aspetto di un sito e renderlo unico. Usarne molti, però, può aumentare il tempo di caricamento e quindi peggiorare le prestazioni: conviene cercare un equilibrio tra stile ed efficienza.

## La proprietà `text-shadow`

Per impostazione predefinita CSS non applica ombre al testo. Per aggiungerle si usa la proprietà `text-shadow`.

Un'ombra si descrive con la combinazione di **scostamento X**, **scostamento Y**, **raggio di sfocatura** (*blur radius*) e **colore**.

### Scostamenti X e Y

I valori `X` e `Y` indicano la distanza orizzontale e verticale dell'ombra rispetto al testo. Sono obbligatori. Qui lo scostamento è `3px` in orizzontale e `2px` in verticale:

```html
<link rel="stylesheet" href="styles.css">
<p>Hello, World!</p>
```

```css
p {
  text-shadow: 3px 2px;
}
```

Nel browser testo e ombra risultano simili.

### Colore dell'ombra

Il colore si specifica prima o dopo gli scostamenti, in qualsiasi formato valido (qui esadecimale). Le due forme sono equivalenti:

```css
p {
  text-shadow: 3px 2px #00ffc3;
}
```

```css
p {
  text-shadow: #00ffc3 3px 2px;
}
```

Ora l'ombra ha un colore specifico ed è facile distinguerla dal testo.

### Scostamenti positivi e negativi

Valori positivi di `X` e `Y` spostano l'ombra rispettivamente a destra e in basso; valori negativi la spostano a sinistra e in alto.

```css
p {
  text-shadow: -3px -2px #00ffc3;
}
```

### Raggio di sfocatura

Senza sfocatura l'ombra sembra una copia del testo posta dietro. Il terzo valore, il raggio di sfocatura, è facoltativo e rende l'ombra più morbida e discreta. Il valore predefinito è zero: più è alto, maggiore è la sfocatura e più chiara diventa l'ombra.

```css
p {
  text-shadow: 3px 2px 3px #00ffc3;
}
```

L'ombra è più sfumata e sottile: l'attenzione resta sul testo principale mentre l'ombra aggiunge stile sullo sfondo. Si possono poi ritoccare i valori finché la combinazione di scostamenti, colore e sfocatura soddisfa le esigenze.

### Ombre multiple

Il testo può avere più di un'ombra: basta scriverle nella stessa proprietà `text-shadow`, separate da virgole. Vengono applicate a livelli, dal davanti al dietro, con la prima ombra in primo piano.

```css
p {
  text-shadow: 
    3px 2px 3px #00ffc3, 
    -3px -2px 3px #0077ff, 
    5px 4px 3px #dee7e5;
}
```

`text-shadow` permette di far risaltare il testo e di arricchire il design; scegliendo scostamento, sfocatura e colore si ottengono molti effetti diversi.

## Allineamento e decorazione del testo

Alcune proprietà di base controllano l'allineamento e l'aspetto del testo:

| Proprietà | Funzione |
| --- | --- |
| `text-align` | Allinea il contenuto in orizzontale |
| `line-height` | Gestisce lo spazio tra le righe |
| `letter-spacing` | Gestisce lo spazio tra i caratteri |
| `text-transform` | Modifica le maiuscole e minuscole del testo |
| `text-decoration` | Aggiunge decorazioni al testo |

`text-transform` e `text-decoration` arricchiscono lo stile del testo; per gli elenchi completi dei valori disponibili conviene consultare la documentazione di riferimento.

```css
h2 {
  text-align: center; /* testo al centro */
  letter-spacing: 20px; /* 20px tra ogni lettera */
}

p {
  text-align: left; /* testo a sinistra */
  line-height: 2.6rem; /* 2.6rem tra ogni riga */
  text-transform: uppercase; /* MAIUSCOLO */
  text-decoration: line-through; /* testo barrato */
}
```

### Allineamento orizzontale e verticale con flexbox

Un `div` è normalmente largo quanto il suo contenitore. Per centrare un elemento in orizzontale e in verticale si rende il contenitore flessibile con *flexbox* (`display: flex`): il `div` interno diventa un *flex item* e il contenitore (*parent*) gestisce l'allineamento dei suoi figli (*child*).

```html
<div class="contenitore">
  <div class="box">Contenuto centrato</div>
</div>
```

```css
.contenitore {
  height: 500px;
  display: flex;
  justify-content: center; /* allinea X */
  align-items: center; /* allinea Y */
}
```

`justify-content` allinea il contenuto sull'asse orizzontale, `align-items` su quello verticale.
