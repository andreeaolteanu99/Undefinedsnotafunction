# Immagini, progettazione centrata sull'utente e dark mode

Questo modulo raccoglie le buone pratiche per l'uso delle immagini nei design, il principio del *progressive enhancement*, l'approccio centrato sull'utente con le relative attività di ricerca e verifica, e le indicazioni per progettare una funzione di *dark mode*.

## Buone pratiche con le immagini

Le immagini rendono un sito più coinvolgente e più gradevole, ma il loro uso richiede alcune attenzioni.

### Immagini responsive

Le immagini *responsive* si adattano alla dimensione dello schermo su cui vengono visualizzate. Questo garantisce un buon risultato su ogni dispositivo, dai desktop ai telefoni. Ecco un esempio:

```html
<style>
  body {
    font-family: sans-serif;
    padding: 20px;
    background-color: #fefefe;
    color: #333;
    text-align: center;
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: 8px;
  }

  p {
    font-size: 16px;
    max-width: 600px;
    margin: 20px auto;
    line-height: 1.6;
  }
</style>

<h1>Responsive Cat Image</h1>

<img 
  src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/cats.jpg" 
  alt="Two cats peacefully sleeping together."
/>

<p>
  This image automatically scales based on the screen size. Whether you're viewing on a desktop or a mobile phone,
  it adjusts its size without losing proportions, making the design clean and user-friendly on all devices.
</p>
```

### Risoluzione

Immagini di qualità migliore hanno più pixel per pollice. I *pixel* sono i piccoli quadrati che compongono un'immagine, e i *pixel per pollice* (PPI) sono il numero di pixel contenuti in un pollice: più alto è il PPI, migliore è la qualità. Occorre quindi usare immagini ad alta risoluzione, ma ottimizzate per il web, in modo che abbiano un buon aspetto su ogni dispositivo.

### Dimensioni

Le immagini devono avere una dimensione adeguata allo spazio che occupano nel layout, né troppo grandi né troppo piccole. Usare immagini grandi in spazi ridotti rallenta il sito e ne rende più difficile il caricamento; vanno quindi ottimizzate per il web.

### Posizionamento

Per il posizionamento delle immagini contano equilibrio, gerarchia e allineamento.

- **Equilibrio**: è la distribuzione del peso visivo in un design. Tra testo e immagini deve esserci un buon bilanciamento, per ottenere un risultato armonioso.

  Ecco un esempio:

  ```html
  <style>
    body {
      font-family: sans-serif;
      margin: 0;
      padding: 40px 20px;
      background-color: #f9f9f9;
      color: #333;
    }

    .container {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 30px;
      max-width: 1000px;
      margin: 0 auto;
    }

    .text {
      flex: 1 1 400px;
    }

    .text h2 {
      font-size: 28px;
      margin-bottom: 10px;
    }

    .text p {
      font-size: 16px;
      line-height: 1.6;
    }

    .image {
      flex: 1 1 400px;
    }

    .image img {
      width: 100%;
      height: auto;
      border-radius: 8px;
    }
  </style>

  <div class="container">
    <div class="text">
      <h2>Balanced Layout</h2>
      <p>
        Balance is essential in web design. By evenly distributing visual weight—such as pairing this block of text
        with a complementary image—you create a layout that feels calm, structured, and easy to navigate.
      </p>
    </div>

    <div class="image">
      <img src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/cats.jpg" alt="Two cats peacefully sleeping together.">
    </div>
  </div>
  ```

- **Gerarchia**: è l'ordine in cui gli elementi vengono visti nella pagina. Le immagini legate ai contenuti importanti vanno collocate più in alto di quelle meno rilevanti.

  Ecco un esempio:

  ```html
  <style>
    body {
      font-family: sans-serif;
      padding: 30px 20px;
      background-color: #fff;
      color: #222;
      max-width: 800px;
      margin: 0 auto;
    }

    .section {
      margin-bottom: 40px;
    }

    .section img {
      width: 100%;
      height: auto;
      border-radius: 8px;
      margin-bottom: 15px;
    }

    .section h2 {
      font-size: 24px;
      margin-bottom: 10px;
    }

    .section p {
      font-size: 16px;
      line-height: 1.6;
    }
  </style>

  <div class="section">
    <img 
      src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/cats.jpg" 
      alt="Two cats peacefully sleeping together."
    >
    <h2>Our Feline Rescue Mission</h2>
    <p>
      This image supports one of our most important stories — the rescue of 12 stray cats from a storm drain. 
      Placing it at the top ensures visitors connect emotionally with our mission right away.
    </p>
  </div>

  <div class="section">
    <h2>Upcoming Fundraiser</h2>
    <p>
      Join us for a small fundraising event to support our shelter. It’ll be a fun, casual afternoon with 
      snacks, games, and of course — plenty of cats!
    </p>
    <img 
      src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/cats.jpg" 
      alt="Two cats peacefully sleeping together."
    >
  </div>
  ```

- **Allineamento**: è la disposizione degli elementi l'uno rispetto all'altro. Le immagini devono essere allineate con il testo e con gli altri elementi del sito, per un design coerente.

  Ecco un esempio:

  ```html
  <style>
    body {
      font-family: sans-serif;
      padding: 40px 20px;
      background-color: #ffffff;
      color: #222;
      max-width: 900px;
      margin: 0 auto;
    }

    .aligned-content {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 20px;
    }

    .aligned-content img {
      width: 300px;
      height: auto;
      border-radius: 8px;
      flex-shrink: 0;
    }

    .aligned-text {
      flex: 1;
      min-width: 250px;
    }

    .aligned-text h2 {
      font-size: 24px;
      margin-bottom: 10px;
    }

    .aligned-text p {
      font-size: 16px;
      line-height: 1.6;
    }
  </style>

  <div class="aligned-content">
    <img 
      src="https://cdn.freecodecamp.org/curriculum/cat-photo-app/cats.jpg" 
      alt="Two cats peacefully sleeping together."
    >

    <div class="aligned-text">
      <h2>Aligned Elements</h2>
      <p>
        In this example, the image is aligned horizontally next to the text block. This creates a visually cohesive layout, 
        where both elements feel like they belong together. Proper alignment like this improves readability and reinforces 
        structure in your design.
      </p>
    </div>
  </div>
  ```

### Accessibilità

Le immagini devono essere accessibili a tutti, comprese le persone con disabilità visive. Per questo si usa il testo alternativo (`alt`), che gli screen reader leggono a chi non può vedere l'immagine.

## Progressive enhancement

Il *progressive enhancement* (miglioramento progressivo) è un approccio di progettazione che garantisce a tutti gli utenti, indipendentemente da browser o dispositivo, l'accesso al contenuto essenziale e alle funzionalità di base di un'applicazione. Punta a offrire un'esperienza di base che funziona per tutti, aggiungendo funzionalità e miglioramenti extra per chi dispone di browser più avanzati o di connessioni migliori.

I principi fondamentali sono quattro:

- tutto il contenuto principale e le funzionalità di base devono essere accessibili su tutti i browser;
- i layout avanzati devono essere forniti tramite fogli di stile CSS esterni;
- le funzionalità avanzate devono essere fornite tramite file JavaScript esterni;
- le preferenze del browser dell'utente devono essere rispettate.

I vantaggi principali sono:

- **accessibilità**: contenuto e funzionalità essenziali non vengono bloccati negli ambienti che non supportano le tecnologie più recenti;
- **prestazioni**: chi ha una connessione lenta riesce comunque ad accedere ai contenuti, perché il browser scarica per prime le risorse necessarie;
- **SEO**: i motori di ricerca possono analizzare il contenuto dell'applicazione, perché quello essenziale è già presente nella risposta HTML iniziale.

Alcuni criticano l'approccio perché non sempre è realistico per applicazioni che dipendono in larga misura da JavaScript, ma resta una buona pratica da seguire.

## Design centrato sull'utente

Il *user-centered design* (progettazione centrata sull'utente) è un approccio allo sviluppo web che mette al primo posto l'utente finale, con le sue esigenze, preferenze e limiti. L'obiettivo è realizzare pagine intuitive, efficienti e piacevoli da usare. Gli aspetti principali sono i seguenti.

- **Pubblico di riferimento**: se l'utenza è giovane, si possono usare design più vistosi e accattivanti, in grado di catturare subito l'attenzione; per un pubblico più anziano è meglio puntare su design chiari e lineari, privi di elementi di distrazione.
- **Obiettivi dell'utente**: in una pagina di e-commerce per i propri prodotti, per esempio, non conviene pubblicizzare prodotti altrui; in un blog personale si possono invece inserire annunci pubblicitari per ricavare entrate dai lettori occasionali.
- **Comportamento dell'utente**: uno strumento di analisi come Google Analytics permette di misurare come gli utenti interagiscono con le pagine. Può rivelare i punti in cui si bloccano e abbandonano la pagina, oppure opportunità per migliorare il flusso di interazione.
- **Coinvolgimento diretto**: offrire un canale di feedback in cui gli utenti raccontano esperienze e difficoltà consente di raccogliere informazioni preziose e di migliorare in modo iterativo.

In definitiva, questo approccio richiede di mettere l'utente al centro di ogni decisione, attraverso la ricerca o il feedback diretto.

## Requisiti utente, ricerca e test

### Ricerca sugli utenti

La *user research* è lo studio sistematico delle persone che usano un prodotto. Il suo scopo è misurarne bisogni, comportamenti e punti critici (*pain points*). Può assumere molte forme.

- **Net Promoter Score (NPS)**: misura la probabilità che gli utenti consiglino il prodotto a un amico. Si rileva con un sondaggio proposto in momenti chiave del percorso dell'utente, per esempio dopo 7, 30 e 90 giorni. La scala va da 0 a 10, e i valori 9 e 10 indicano un promotore attivo del sito.
- **Intervista di uscita** (*exit interview*): sondaggio mostrato agli utenti quando annullano un abbonamento o eliminano un account. I dati aiutano a capire quali fattori causano l'abbandono (*churn*) per poterli affrontare.

### Test con gli utenti

Lo *user testing* consiste nel raccogliere dati dagli utenti mentre usano l'applicazione. Un videogioco in fase di beta test ne è un esempio. Nello sviluppo web si incontra spesso l'**A/B testing**: una nuova funzionalità viene distribuita a un sottoinsieme casuale degli utenti e i dati di analisi permettono di stabilire se è vantaggiosa.

### Requisiti utente

I *requisiti utente* (*user requirements*) sono le storie o i criteri che l'applicazione deve rispettare e orientano lo sviluppo. Possono derivare dalla ricerca sugli utenti, da standard di settore o dal contributo dei portatori di interesse (*stakeholder*).

Si distinguono in:

- **requisiti funzionali**: stabiliscono come deve funzionare l'applicazione;
- **requisiti non funzionali**: definiscono come deve comportarsi l'applicazione.

I requisiti non sono statici: le informazioni provenienti da test e ricerche possono modificarli, e cambiano al variare della base di utenti. Distinguere bene queste categorie è essenziale per raccogliere dati accurati e offrire la migliore esperienza possibile.

## Dark mode

La *dark mode* è una funzione delle applicazioni web che permette di passare dalla combinazione di colori chiara predefinita a una scura. Riduce l'affaticamento degli occhi e migliora la leggibilità in condizioni di scarsa luminosità. Conoscere le buone pratiche aiuta a realizzare una funzione efficace e facile da usare.

Un esempio minimo di commutazione usa una classe `dark` sul `body`, attivata e disattivata da un pulsante:

```html
<link rel="stylesheet" href="styles.css">

<button id="theme-toggle">Toggle Dark Mode</button>

<div class="content">
  <p>This is a simple dark mode example.</p>
</div>

<script src="index.js"></script>
```

```css
body {
  background: #f5f5f5;
  color: #222;
  font-family: sans-serif;
  transition: background 0.3s, color 0.3s;
}

button {
  margin: 1rem;
  padding: 0.5rem 1rem;
  cursor: pointer;
}

body.dark {
  background: #121212;
  color: #e0e0e0;
}
```

```js
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
```

### Evitare i colori saturi

I colori saturi sono brillanti e intensi. Un pulsante magenta acceso su uno sfondo grigio scuro, per esempio, può risultare troppo intenso e affaticare la vista. In dark mode conviene usare colori desaturati, meno intensi e più confortevoli da guardare. Nell'esempio, il pulsante saturato usa `#ff00ff`, mentre quello desaturato usa `#c472b5` in modalità chiara e `#925f88` in dark mode.

```html
<link rel="stylesheet" href="styles.css">

<button id="theme-toggle">Toggle Dark Mode</button>

<div class="content">
  <h1>Color Saturation in Dark Mode</h1>
  <p>Compare the two buttons below. The first uses a saturated color, the second is desaturated for better accessibility in dark mode.</p>

  <div class="buttons">
    <button class="saturated">Saturated Button</button>
    <button class="desaturated">Desaturated Button</button>
  </div>
</div>

<script src="index.js"></script>
```

```css
body {
  background-color: #f0f0f0;
  color: #111;
  font-family: sans-serif;
  transition: background 0.3s, color 0.3s;
  padding: 1rem;
}

button {
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 1rem;
  transition: background 0.3s, color 0.3s;
}

.buttons button {
  border: none;
}

.saturated {
  background-color: #ff00ff; 
  color: white;
}

.desaturated {
  background-color: #c472b5; 
  color: white;
}

body.dark {
  background-color: #121212;
  color: #e0e0e0;
}

body.dark .saturated {
  background-color: #ff00ff; 
  color: black;
}

body.dark .desaturated {
  background-color: #925f88; 
  color: white;
}
```

```js
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
```

### Evitare il nero puro con il bianco puro

Un fondo nero puro con testo bianco offre un contrasto molto alto, che può essere efficace ma anche troppo duro per gli occhi. Meglio un fondo grigio scuro con testo grigio chiaro, per un contrasto più morbido e una lettura più confortevole (nell'esempio, `#121212` per lo sfondo e `#e0e0e0` per il testo).

```html
<link rel="stylesheet" href="styles.css">

<button id="theme-toggle">Toggle Dark Mode</button>

<div class="content">
  <h1>Dark Mode Contrast Comparison</h1>
  <p>Compare the two sections below. One uses pure black and white, the other uses dark gray and light gray for better readability.</p>

  <div class="dark-mode-examples">
    <div class="box harsh-dark">
      <h2>High Contrast</h2>
      <p>Pure black background with white text. While readable, it can be harsh on the eyes.</p>
    </div>

    <div class="box soft-dark">
      <h2>Soft Contrast</h2>
      <p>Dark gray background with light gray text. Easier to read and more comfortable for long periods.</p>
    </div>
  </div>
</div>

<script src="index.js"></script>
```

```css
body {
  background-color: #f0f0f0;
  color: #111;
  font-family: sans-serif;
  padding: 1rem;
  transition: background 0.3s, color 0.3s;
}

button {
  padding: 0.5rem 1rem;
  margin-bottom: 1rem;
  cursor: pointer;
}

.dark-mode-examples {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.box {
  padding: 1rem;
  border-radius: 8px;
  width: 300px;
  transition: background 0.3s, color 0.3s;
}

.box {
  background-color: #ffffff;
  color: #111;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

body.dark .box.harsh-dark {
  background-color: #000000; 
  color: #ffffff;           
}

body.dark .box.soft-dark {
  background-color: #1e1e1e; 
  color: #cccccc;           
}

body.dark {
  background-color: #121212;
  color: #e0e0e0;
}
```

```js
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
```

### Coerenza con l'identità di marca

L'*identità di marca* (*brand identity*) è l'insieme di elementi visivi che rappresentano un marchio, come logo, colori e tipografia. Nella dark mode occorre verificare che la modalità scura sia coerente con colori e stile del marchio. È accettabile mantenere logo e pulsanti alla piena saturazione, desaturando invece gli elementi circostanti.

Come in ogni scelta di design, vanno tenuti presenti l'esperienza utente e i livelli di contrasto: la dark mode non fa eccezione.
