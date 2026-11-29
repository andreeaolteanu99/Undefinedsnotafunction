# Flussi di interazione e collaborazione con i designer

Questo modulo tratta due pattern di design che regolano il flusso dell'utente, la *progressive disclosure* e la registrazione differita (*lazy registration*), e il lavoro in team con i designer: il *design brief*, il ruolo degli sviluppatori e gli strumenti più diffusi.

## Progressive disclosure

La *progressive disclosure* (rivelazione progressiva) è un pattern di design che mostra all'utente solo il contenuto rilevante per l'attività in corso e nasconde il resto. Serve a ridurre il carico cognitivo e a rendere l'esperienza più intuitiva.

Un esempio minimo è un pulsante che mostra o nasconde dettagli aggiuntivi:

```html
<link rel="stylesheet" href="styles.css">

<div class="progressive-disclosure">
  <button id="show-details-btn" aria-expanded="false" aria-controls="extra-content">
    Show More Details
  </button>
  <div id="extra-content" class="hidden" tabindex="-1">
    <p>
      Here are additional details that are revealed only when you want to see them.
      This keeps the interface clean and reduces cognitive load.
    </p>
  </div>
</div>
<script src="index.js"></script>
```

```css
.progressive-disclosure {
  font-family: sans-serif;
  max-width: 400px;
  margin: 20px auto;
}

#show-details-btn {
  background-color: #007bff;
  border: none;
  color: white;
  padding: 10px 16px;
  font-size: 1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

#show-details-btn:hover,
#show-details-btn:focus {
  background-color: #0056b3;
  outline: none;
}

.hidden {
  display: none;
}

#extra-content {
  margin-top: 15px;
  padding: 10px;
  background-color: #f7f9fcff;
  border: 1px solid #ddd;
  border-radius: 5px;
}
```

```js
const btn = document.getElementById('show-details-btn');
const content = document.getElementById('extra-content');

btn.addEventListener('click', () => {
  const isHidden = content.classList.toggle('hidden');
  btn.setAttribute('aria-expanded', !isHidden);
  if (!isHidden) {
    content.focus();
  }
});
```

Il pulsante aggiorna `aria-expanded` e, quando il contenuto viene rivelato, gli sposta il focus: sono accorgimenti di accessibilità.

### Esempi

- **Ricerca di Google**: la maggior parte delle ricerche è semplice, quindi è ragionevole un'interfaccia essenziale con pochissime opzioni. Per le rare volte in cui serve una ricerca più avanzata, Google offre la ricerca avanzata, che rivela più opzioni. Vi si accede dal menu delle impostazioni nella home page oppure all'indirizzo google.com/advanced_search.
- **Dettagli dei prodotti nell'e-commerce**: su un sito come Amazon compare un elenco di immagini di prodotti suddivise per categorie, così si può fare acquisti senza essere sommersi dalle informazioni. Se un prodotto interessa, un clic sull'immagine rivela più dettagli. Mostrare subito tutte le informazioni potrebbe sopraffare l'utente: con la progressive disclosure è lui a scegliere di vederne altre quando è pronto.

Ecco un esempio con due prodotti, ciascuno con un pulsante che rivela i dettagli:

```html
<link rel="stylesheet" href="styles.css" />

<div class="product-list">
  <div class="product" tabindex="0" aria-expanded="false" aria-controls="details-1">
    <img src="https://placehold.co/150x150" alt="Example Product Image" />

    <button class="details-btn" aria-label="Show more details for Product 1">More details</button>
    <div id="details-1" class="product-details hidden" tabindex="-1">
      <p><strong>Product 1:</strong> This is a great product with awesome features that you'll love.</p>
      <ul>
        <li>Feature A</li>
        <li>Feature B</li>
        <li>Feature C</li>
      </ul>
    </div>
  </div>

  <div class="product" tabindex="0" aria-expanded="false" aria-controls="details-2">
    <img src="https://placehold.co/150x150" alt="Example Product Image" />

    <button class="details-btn" aria-label="Show more details for Product 2">More details</button>
    <div id="details-2" class="product-details hidden" tabindex="-1">
      <p><strong>Product 2:</strong> Another fantastic item with lots of benefits for your daily use.</p>
      <ul>
        <li>Benefit X</li>
        <li>Benefit Y</li>
        <li>Benefit Z</li>
      </ul>
    </div>
  </div>
</div>
<script src="index.js"></script>
```

```css
.product-list {
  font-family: sans-serif;
  display: flex;
  gap: 20px;
  max-width: 800px;
  margin: 20px auto;
  flex-wrap: wrap;
}

.product {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 10px;
  width: 180px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  position: relative;
}

.product img {
  width: 100%;
  border-radius: 6px;
  cursor: pointer;
  display: block;
  margin-bottom: 8px;
}

.details-btn {
  background-color: #007bff;
  border: none;
  color: white;
  padding: 6px 12px;
  font-size: 0.9rem;
  border-radius: 5px;
  cursor: pointer;
  width: 100%;
  transition: background-color 0.3s ease;
}

.details-btn:hover,
.details-btn:focus {
  background-color: #0056b3;
  outline: none;
}

.product-details {
  margin-top: 10px;
  background-color: #f7f9fc;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 8px;
  font-size: 0.9rem;
}

.hidden {
  display: none;
}
```

```js
document.querySelectorAll('.details-btn').forEach(button => {
  button.addEventListener('click', () => {
    const product = button.closest('.product');
    const details = product.querySelector('.product-details');
    const isHidden = details.classList.toggle('hidden');
    product.setAttribute('aria-expanded', !isHidden);
    if (!isHidden) {
      details.focus();
      button.textContent = 'Hide details';
    } else {
      button.textContent = 'More details';
    }
  });
});
```

### Buone pratiche

- **Informazioni importanti sempre visibili**: l'utente non deve fare fatica a trovare le informazioni chiave perché nascoste da funzioni avanzate.

Ecco un esempio di riepilogo ordine con opzioni avanzate nascoste:

```html
<link rel="stylesheet" href="styles.css" />

<div class="info-section">
  <h2>Order Summary</h2>
  <p><strong>Items in Cart:</strong> 3</p>
  <p><strong>Total Price:</strong> $75.00</p>
  <div class="advanced-options">
    <button id="toggle-advanced-btn" aria-expanded="false" aria-controls="advanced-details">
      Show Advanced Options
    </button>
    <div id="advanced-details" class="hidden" tabindex="-1">
      <p>Apply coupon codes, gift wrapping, or select shipping preferences here.</p>
      <form>
        <label for="coupon">Coupon Code:</label><br />
        <input type="text" id="coupon" name="coupon" /><br /><br />
        <label>
          <input type="checkbox" name="gift-wrap" /> Gift wrap this order
        </label><br /><br />
        <label for="shipping">Shipping method:</label><br />
        <select id="shipping" name="shipping">
          <option value="standard">Standard (Free)</option>
          <option value="express">Express ($10.00)</option>
        </select>
      </form>
    </div>
  </div>
</div>

<script src="index.js"></script>
```

```css
.info-section {
  font-family: sans-serif;
  max-width: 400px;
  margin: 30px auto;
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;
  background-color: #fff;
}

h2 {
  margin-top: 0;
}

.advanced-options {
  margin-top: 20px;
}

#toggle-advanced-btn {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 16px;
  font-size: 1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.25s ease;
}

#toggle-advanced-btn:hover,
#toggle-advanced-btn:focus {
  background-color: #0056b3;
  outline: none;
}

.hidden {
  display: none;
}

#advanced-details {
  margin-top: 15px;
  padding: 15px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background-color: #f7f9fc;
}
```

```js
const toggleBtn = document.getElementById('toggle-advanced-btn');
const advancedDetails = document.getElementById('advanced-details');

toggleBtn.addEventListener('click', () => {
  const isHidden = advancedDetails.classList.toggle('hidden');
  toggleBtn.setAttribute('aria-expanded', !isHidden);
  if (!isHidden) {
    advancedDetails.focus();
  }
});
```

- **Un solo punto di accesso**: per raggiungere funzioni o informazioni aggiuntive occorre un unico pulsante o link sempre visibile nella pagina. Più punti di accesso confondono e peggiorano l'esperienza.

Ecco un esempio di scheda prodotto con un unico pulsante di accesso:

```html
<link rel="stylesheet" href="styles.css" />
<script src="index.js" defer></script>

<div class="product-preview">
  <img src="https://placehold.co/150x150" alt="Example Product Image" />

  <h3>Sample Product</h3>
  <p class="price">$49.99</p>
  <button class="info-toggle" aria-expanded="false" aria-controls="product-info">
    More Info
  </button>
  <div id="product-info" class="product-info hidden" tabindex="-1">
    <p>This product is made from high-quality materials and comes with a 2-year warranty. Perfect for everyday use.</p>
    <ul>
      <li>Durable and lightweight</li>
      <li>Available in multiple colors</li>
      <li>Free shipping included</li>
    </ul>
  </div>
</div>
```

```css
body {
  font-family: sans-serif;
  padding: 30px;
  display: flex;
  justify-content: center;
}

.product-preview {
  max-width: 300px;
  border: 1px solid #ccc;
  padding: 16px;
  border-radius: 8px;
  background: #fff;
  text-align: center;
}

.product-preview img {
  width: 100%;
  border-radius: 4px;
  margin-bottom: 10px;
}

.price {
  font-weight: bold;
  color: #333;
  margin: 10px 0;
}

.info-toggle {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 10px 16px;
  font-size: 1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.info-toggle:hover,
.info-toggle:focus {
  background-color: #0056b3;
  outline: none;
}

.product-info {
  margin-top: 15px;
  text-align: left;
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  padding: 12px;
  border-radius: 6px;
}

.hidden {
  display: none;
}
```

```js
const toggleBtn = document.querySelector('.info-toggle');
const infoPanel = document.getElementById('product-info');

toggleBtn.addEventListener('click', () => {
  const isHidden = infoPanel.classList.toggle('hidden');
  toggleBtn.setAttribute('aria-expanded', !isHidden);
  toggleBtn.textContent = isHidden ? 'More Info' : 'Hide Info';

  if (!isHidden) {
    infoPanel.focus();
  }
});
```

Nel progettare applicazioni conviene ragionare sull'esperienza complessiva e su come la progressive disclosure possa agevolare l'accesso alle informazioni: usata bene, fa una grande differenza.

## Registrazione differita e lazy registration

La *lazy registration* (registrazione differita) è un pattern di interfaccia che permette agli utenti di navigare e interagire con l'applicazione senza doversi registrare. In un sito di e-commerce, per esempio, gli utenti dovrebbero poter sfogliare i prodotti e aggiungere alcuni articoli al carrello, e registrarsi solo se intendono procedere all'acquisto.

Il motivo è che gli utenti devono vedere il valore offerto dal sito prima di essere disposti a fornire i propri dati. Devono percepire il valore dell'applicazione e sentire che è sicuro lasciare le proprie informazioni; altrimenti non si registreranno e si perderanno potenziali clienti. Occorre inoltre comunicare che i dati sensibili saranno protetti e al sicuro.

Un altro esempio è YouTube, piattaforma con milioni di video su tecnologia, cultura pop, videogiochi e altro. Si possono guardare quanti video si vuole senza accedere né registrarsi; serve invece registrarsi per mettere "mi piace", commentare o iscriversi a un canale. Chi apprezza i contenuti o vuole partecipare alle conversazioni sarà più disposto a registrarsi.

La lazy registration permette quindi di far vedere il valore dell'applicazione prima di chiedere i dati personali, ed è utile per aumentare coinvolgimento e fidelizzazione.

## Design brief e lavoro degli sviluppatori

Quando si progettano nuove funzionalità o applicazioni, un buon primo passo è creare un *design brief*: un documento che descrive obiettivi, traguardi e requisiti di un progetto. È una mappa che guida il processo di design e assicura che il prodotto finale soddisfi le esigenze del cliente. Di solito lo scrive il cliente e costituisce una bozza di lavoro; talvolta lo scrive il designer, consultandosi con il cliente per verificare che risponda alle sue necessità.

### Elementi chiave

- **Panoramica del progetto e dell'azienda**: dettagli sull'azienda, missione, valori, punti di forza distintivi (*unique selling points*), prodotti o servizi.
- **Traguardi e obiettivi**: scopo del progetto ed esiti desiderati. Un esempio è aumentare il traffico del sito o il numero di visite mensili di una certa percentuale.
- **Pubblico di riferimento**: dati demografici, interessi e bisogni dell'audience.
- **Concorrenza**: informazioni sui concorrenti e su come il progetto intende differenziarsi.
- **Ambito del progetto** (*scope*): comprende i prodotti da consegnare (*deliverable*, come mockup e design finali), le tempistiche e il budget. Senza una definizione chiara dell'ambito le cose possono sfuggire di mano e il budget venire superato, quindi conviene essere il più dettagliati possibile su ciò che deve essere consegnato e su quando.

Tempi e budget sono tra gli aspetti più impegnativi di un progetto: occorre essere realistici su ciò che si può ottenere nei limiti dati, ed è per questo che il brief deve esplicitare tali vincoli.

Una volta discussi e documentati tutti i dettagli, il brief va rivisto e approvato da tutte le parti interessate (*stakeholder*) prima dell'avvio del progetto. Da quel momento i designer possono iniziare il loro lavoro.

### Il ruolo dello sviluppatore

Lo sviluppatore prende i design, comprende i requisiti del progetto e li trasforma in un prodotto funzionante. Ciò comporta scrivere codice, testare ed eseguire il debug dell'applicazione per garantire che soddisfi i requisiti del brief. Spesso gli sviluppatori lavorano in team, con il lavoro suddiviso tra più persone, e di solito c'è un *project manager* che coordina le attività e verifica che il progetto resti in linea con i tempi.

Anche se lo sviluppatore può non partecipare al design e alle decisioni iniziali, è importante che comprenda il brief e il modo in cui influirà sul suo lavoro.

## Strumenti comuni usati dai designer

Il design è il fondamento di ogni applicazione web di livello enterprise, ed è per questo che designer e sviluppatori collaborano strettamente per creare interfacce orientate all'utente, belle e funzionali. Gli sviluppatori dovrebbero quindi conoscere gli strumenti di design più diffusi, per sfruttare al meglio il lavoro dei designer. La maggior parte eccelle nel design vettoriale e nel prototipaggio.

- Il **design vettoriale** crea arte digitale usando formule matematiche per definire linee, forme e colori.
- Il **prototipaggio** (*prototyping*) è il processo di creazione di un modello interattivo di un prodotto o di un'interfaccia utente.

### Figma

È uno degli strumenti più diffusi e fondamentali. È basato sul cloud e specializzato nel design di interfacce e di esperienza utente (UI/UX). Permette ai team di design e sviluppo di collaborare da qualsiasi luogo e offre funzioni integrate come:

- design vettoriale;
- layout automatico (*auto layout*);
- sistema di commenti e feedback;
- cronologia delle versioni;
- collaborazione in tempo reale;
- design system, e altro.

Si può usare dall'interfaccia web o scaricando l'app desktop. Ha un piano gratuito molto generoso, che consente di fare molto senza pagare la versione professionale.

### Sketch

Come Figma, è vettoriale e usato soprattutto per il design UI/UX. È apprezzato per l'interfaccia intuitiva e la semplicità, adatte a chi vuole creare rapidamente dei prototipi, ed è molto usato dai designer per interfacce, icone e layout web. I limiti principali sono l'assenza di un'interfaccia basata sul cloud e la disponibilità solo su macOS.

### Adobe XD

È uno strumento vettoriale di design e prototipaggio per UI/UX, noto per la perfetta integrazione con altre app Adobe come Photoshop, Illustrator e After Effects. Questa integrazione rende più efficienti attività come prototipi interattivi e animazioni. È disponibile per Windows e macOS e include un'interfaccia cloud, ma per un'esperienza ottimale conviene usare direttamente l'app.

### Canva

Permette di creare un'ampia gamma di contenuti visivi: poster, foto di copertina, presentazioni, brevi video e altro. È semplice e facile da usare, quindi adatto ai principianti, e offre una ricca libreria di modelli, immagini ed elementi di design per realizzare facilmente progetti dall'aspetto professionale. Supporta inoltre il design di interfacce web e la collaborazione con i colleghi. È disponibile sul web, come app desktop e come app Android e iOS.

### Altri strumenti

Altri strumenti molto diffusi sono Framer, InVision, Adobe Photoshop, Adobe Illustrator e Miro.
