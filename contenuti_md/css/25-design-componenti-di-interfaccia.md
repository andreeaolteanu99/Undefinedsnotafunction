# Componenti di interfaccia: buone pratiche di design

Questo modulo presenta le buone pratiche di progettazione di alcuni componenti ricorrenti nelle interfacce web: breadcrumb, card, scroll infinito, finestre modali, indicatori di avanzamento in form, registrazioni e configurazioni, e carrello degli acquisti. Le anteprime visive possono usare CSS e JavaScript più avanzati di quelli qui mostrati: ciò che interessa è il principio di design che illustrano.

## Breadcrumb

Esistono molti ausili alla navigazione: barre di navigazione superiori, barre laterali, footer. Se il sito è più complesso e ha livelli di navigazione profondi, conviene valutare l'uso dei *breadcrumb* ("briciole di pane").

I breadcrumb sono un ausilio alla navigazione che mostra all'utente dove si trova nella gerarchia del sito. Ecco un esempio per un sito di elettronica fittizio:

```html
<link rel="stylesheet" href="styles.css">
<div class="breadcrumbs">
  Home / Electronics / Phones / Smartphone XYZ
</div>
```

```css
.breadcrumbs {
  font-size: 0.9rem;
  color: #555;
  margin: 1rem 0;
}
```

Nella maggior parte dei siti i breadcrumb compaiono in cima alla pagina e mostrano dove si colloca la pagina corrente nella struttura. Nell'esempio, il prodotto Smartphone XYZ si trova nella categoria Phones, che a sua volta è dentro la categoria Electronics, raggiungibile dalla Home. I breadcrumb mostrano lo stesso percorso indipendentemente da come l'utente è arrivato alla pagina: chi è partito dalla home page e chi è atterrato direttamente sul prodotto da un risultato di ricerca vedono entrambi `Home / Electronics / Phones / Smartphone XYZ`.

I breadcrumb aiutano a capire dove ci si trova nella gerarchia e come risalire alle pagine più generali che stanno sopra quella corrente. Sono particolarmente utili quando l'utente arriva da un risultato di ricerca o da un link esterno e ha bisogno di comprendere il contesto della pagina.

Alcuni siti usano un tipo diverso di breadcrumb, che traccia le pagine effettivamente visitate dall'utente, in modo simile alla cronologia del browser. Qui si considerano i breadcrumb basati sulla gerarchia, che sono i più comuni.

### Scelta del separatore

Il *separatore* è il carattere che divide i livelli della gerarchia. I più comuni sono il simbolo di maggiore (`>`), le virgolette angolari doppie (`»`) e la barra (`/`).

```html
<link rel="stylesheet" href="styles.css">
<div class="breadcrumbs">
  Home &gt; Electronics &gt; Phones &gt; Smartphone XYZ
</div>
```

```css
.breadcrumbs {
  font-size: 0.9rem;
  color: #555;
  margin: 1rem 0;
}
```

### Posizionamento

I breadcrumb vanno collocati di norma in cima alla pagina, sopra o sotto la barra di navigazione principale. Devono essere visibili e facili da trovare, senza che l'utente debba cercarli.

```html
<link rel="stylesheet" href="styles.css">
<nav class="main-nav">
  <a href="#">Home</a>
  <a href="#">Electronics</a>
  <a href="#">Phones</a>
</nav>
<div class="breadcrumbs">
  Home &gt; Electronics &gt; Phones &gt; Smartphone XYZ
</div>
```

```css
.main-nav {
  background-color: #333;
  padding: 1rem;
}

.main-nav a {
  color: white;
  margin-right: 1rem;
  text-decoration: none;
}

.breadcrumbs {
  font-size: 0.9rem;
  color: #555;
  margin: 1rem 0;
}
```

Nell'esempio la navigazione principale contiene un link a Phones, anche se Phones è una categoria interna a Electronics. È una scelta legittima, perché i link della navigazione principale sono spesso scorciatoie verso pagine molto visitate e non devono necessariamente essere categorie di primo livello. I breadcrumb mostrano comunque l'intera gerarchia, così si vede che Phones appartiene a Electronics.

### Dimensione

I breadcrumb devono essere abbastanza grandi da risultare leggibili, ma non così grandi da occupare troppo spazio. Non sono uno strumento di navigazione primario, ma un ausilio secondario: nei siti con molte informazioni nella pagina permettono di vedere facilmente la propria posizione nella gerarchia e di risalire alle pagine superiori.

```html
<link rel="stylesheet" href="styles.css">
<div class="breadcrumbs">
  Home &gt; Electronics &gt; Phones &gt; Smartphone XYZ
</div>
<p>
  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
</p>
```

```css
.breadcrumbs {
  font-size: 1rem;
  color: #555;
  margin: 1rem 0;
}   

p {
  font-size: 1.2rem;
  line-height: 1.6;
}
```

### Quando usarli

Se il sito è semplice e ha una gerarchia poco profonda, cioè pochi livelli di navigazione, i breadcrumb possono non essere necessari, perché aggiungerebbero poco valore. Si trovano tipicamente nei siti di e-commerce, nei siti di notizie e in altri siti con gerarchia profonda, come la documentazione tecnica.

## Card

Le *card* sono molto comuni nell'e-commerce, nei social media e nei siti di notizie. Servono a mostrare le informazioni in modo strutturato. Conoscerne le buone pratiche permette agli utenti di comprendere facilmente ciò che si vuole comunicare.

### Semplicità

La prima considerazione riguarda la semplicità: una card non deve essere visivamente affollata né mostrare troppe informazioni, altrimenti l'utente ha troppo da elaborare in una sola volta.

Un esempio di card affollata contiene immagine, nome del prodotto in grassetto corsivo, un lungo testo descrittivo, tre pulsanti ("Buy Now", "Learn More", "Add to Wishlist"), un avviso di scorte limitate e una valutazione.

```html
<link rel="stylesheet" href="styles.css">

<div class="card">
  <img src="https://placehold.co/150x150" alt="Example Product Image">
  <h2><strong><em>Product Name: Ultimate Edition</em></strong></h2>
  <p>
    This is a great product that you will love! It has many features and benefits that will make your life easier and more enjoyable. Whether you're at home or on the go, this product is perfect for all situations. Don’t miss out on this incredible offer, buy now and experience the difference!
  </p>
  <button>Buy Now</button>
  <button>Learn More</button>
  <button>Add to Wishlist</button>
  <p><strong>Only 3 left in stock!</strong></p>
  <p><em>Rated 4.8 stars by 2,391 customers</em></p>
</div>
```

```css
.card {
  border: 1px solid #ccc;
  padding: 16px;
  width: 300px;
}

.card img {
  max-width: 100%;
  height: auto;
}

.card h2 {
  font-size: 1.5em;
  margin: 8px 0;
}
.card p {
  font-size: 1em;
  margin: 8px 0;
}

.card button {
  background-color: #007BFF;
  color: white;
  padding: 10px 16px;
  border: none;
  cursor: pointer;
}
```

Una card semplice contiene invece solo ciò che serve:

```html
<link rel="stylesheet" href="styles.css">

<div class="card">
  <img src="https://placehold.co/150x150" alt="Example Product Image">
  <h2>Product Name</h2>
  <button>Buy Now</button>
</div>
```

```css
.card {
  border: 1px solid #ccc;
  padding: 16px;
  width: 200px;
  text-align: center;
}

.card img {
  max-width: 100%;
  height: auto;
}

.card h2 {
  font-size: 1.5em;
  margin: 8px 0;
}

.card button {
  background-color: #007BFF;
  color: white;
  padding: 10px 16px;
  border: none;
  cursor: pointer;
}
```

Meno informazioni e una buona spaziatura rendono più facile elaborare il contenuto e permettono di mostrare più card nella stessa pagina.

### Area cliccabile

Occorre considerare in quale punto l'utente può fare clic sulla card. Alcuni design hanno un unico pulsante, rendendo ovvio dove cliccare; in altri è cliccabile l'intera card. In questo caso, quando il cursore passa su una qualsiasi parte della card, questa cambia colore o mostra un'ombra, per indicare che è cliccabile. Qualunque sia la scelta, deve essere coerente in tutto il sito e facile da comprendere.

```html
<link rel="stylesheet" href="styles.css">

<div class="card">
  <a href="#">
    <img src="https://placehold.co/150x150" alt="Example Product Image">
    <h2>Product Name</h2>
    <button>Buy Now</button>
  </a>
</div>
```

```css
.card {
  border: 1px solid #ccc;
  padding: 16px;
  width: 300px;
  cursor: pointer;
}

.card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.card a {
  text-decoration: none;
  color: inherit;
}

.card img {
  max-width: 100%;
  height: auto;
}

.card h2 {
  font-size: 1.5em;
  margin: 8px 0;
}

.card button {
  background-color: #007BFF;
  color: white;
  padding: 10px 16px;
  border: none;
  cursor: pointer;
}
```

### Qualità dei contenuti multimediali

L'uso di immagini o video di alta qualità migliora in modo sensibile l'esperienza: in una card prodotto, più la qualità è alta più l'utente sarà interessato al prodotto. Contenuti di scarsa qualità possono invece far dubitare della qualità di prodotti e servizi.

### Gerarchia dei colori

Le informazioni più importanti devono essere le più prominenti. Si possono usare colori vivaci per gli elementi principali, come il pulsante di invito all'azione, e colori più tenui per gli elementi meno importanti.

```html
<link rel="stylesheet" href="styles.css">

<div class="card">
  <img src="https://placehold.co/150x150" alt="Example Product Image">
  <h2>Product Name</h2>
  <button>Buy Now</button>
</div>
```

```css
.card {
  border: 1px solid #ccc;
  padding: 16px;
  width: 300px;
  text-align: center;
}

.card img {
  max-width: 100%;
  height: auto;
}

.card h2 {
  font-size: 1.5em;
  margin: 8px 0;
}

.card button {
  background-color: #28a745; 
  color: white;
  padding: 10px 16px;
  border: none;
  cursor: pointer;
}
```

Tenere presenti queste pratiche aiuta a creare esperienze migliori per gli utenti.

## Scroll infinito

Lo *scroll infinito* (*infinite scrolling*) è un pattern di design che carica altro contenuto man mano che l'utente scorre la pagina verso il basso. È usato spesso nei social media: su Twitter, per esempio, scorrendo verso il basso vengono caricati altri tweet.

Lo scroll infinito è anche un'alternativa alla *paginazione* (*pagination*), il pattern che divide il contenuto in pagine, usato quando c'è molto contenuto da mostrare. Un esempio di paginazione sono i risultati di una ricerca su Google distribuiti su più pagine: per passare alla successiva bisogna fare clic su un pulsante. Con lo scroll infinito basta continuare a scorrere e altro contenuto viene caricato.

Ecco un esempio di paginazione:

```html
<link rel="stylesheet" href="styles.css">

<div class="pagination">
  <div class="post">Post 1</div>
  <div class="post">Post 2</div>
  <div class="post">Post 3</div>
  <!-- More posts will be on the next pages -->
</div>
<div class="pagination-controls">
  <button class="prev" disabled>Previous</button>
  <button class="next">Next</button>
</div>
<script src="index.js"></script>
```

```css
.pagination {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.post {
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.pagination-controls {
  margin-top: 12px;
}

.pagination-controls button {
  padding: 8px 16px;
  margin-right: 8px;
}
```

```js
let currentPage = 1;
const postsPerPage = 3;
const totalPosts = 9; 
const totalPages = Math.ceil(totalPosts / postsPerPage);
const container = document.querySelector('.pagination');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next'); 

function renderPosts() {
  container.innerHTML = '';
  const start = (currentPage - 1) * postsPerPage;
  const end = start + postsPerPage;
  for (let i = start; i < end && i < totalPosts; i++) {
    const post = document.createElement('div');
    post.className = 'post';
    post.textContent = `Post ${i + 1}`;
    container.appendChild(post);
  }
  prevButton.disabled = currentPage === 1;
  nextButton.disabled = currentPage === totalPages;
}

prevButton.addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    renderPosts();
  }
});

nextButton.addEventListener('click', () => {
  if (currentPage < totalPages) {
    currentPage++;
    renderPosts();
  }
});

renderPosts();
```

Un'implementazione minimale, a scopo dimostrativo, aggiunge nuovi elementi quando la finestra raggiunge il fondo del documento:

```html
<link rel="stylesheet" href="styles.css">

<div class="infinite-scroll">
  <div class="post">Post 1</div>
  <div class="post">Post 2</div>
  <div class="post">Post 3</div>
  <div class="post">Post 4</div>
  <div class="post">Post 5</div>
  <div class="post">Post 6</div>
  <div class="post">Post 7</div>
  <div class="post">Post 8</div>
  <div class="post">Post 9</div>
  <div class="post">Post 10</div>
  <!-- More posts will load here as the user scrolls down -->
</div>

<script src="index.js"></script>
```

```css
.infinite-scroll {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.post {
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
```

```js
// Simulate loading more content as the user scrolls
window.addEventListener('scroll', () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
    loadMorePosts();
  }
});

function loadMorePosts() {
  const container = document.querySelector('.infinite-scroll');
  for (let i = 0; i < 3; i++) {
    const post = document.createElement('div');
    post.className = 'post';
    post.textContent = `Post ${container.children.length + 1}`;
    container.appendChild(post);
  }
}
```

Nell'esempio completo `loadMorePosts()` mostra un indicatore di caricamento, attende un secondo e aggiunge tre nuovi post alla lista.

Nell'introdurre lo scroll infinito in un design conviene tenere presenti alcune buone pratiche.

- **Pulsante "Load More"**: carica il gruppo successivo di risultati quando l'utente ci fa clic e gli lascia il controllo su quando vedere altro contenuto.

  ```html
  <link rel="stylesheet" href="styles.css">

  <div class="infinite-scroll">
    <div class="post">Post 1</div>
    <div class="post">Post 2</div>
    <div class="post">Post 3</div>
    <!-- More posts will load when the user clicks "Load More" -->
  </div>
  <button class="load-more">Load More</button>
  <script src="index.js"></script>
  ```

  ```css
  .infinite-scroll {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .post {
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  .load-more {
    margin-top: 12px;
    padding: 8px 16px;
  }
  ```

  ```js
  const loadMoreButton = document.querySelector('.load-more');
  const container = document.querySelector('.infinite-scroll');   
  loadMoreButton.addEventListener('click', () => {
    loadMorePosts();
  });

  function loadMorePosts() {
    for (let i = 0; i < 3; i++) {
      const post = document.createElement('div');
      post.className = 'post';
      post.textContent = `Post ${container.children.length + 1}`;
      container.appendChild(post);
    }
  }
  ```

- **Pulsante "Back"**: permette di tornare alla pagina precedente senza dover risalire scorrendo.
- **Pulsante "Back to the top"**: riporta in cima alla pagina dei risultati. Nell'esempio compare in basso a destra quando lo scorrimento supera i 400 px e, al clic, riporta in alto con uno scorrimento fluido (`behavior: 'smooth'`).

  ```html
  <link rel="stylesheet" href="styles.css">

  <div class="infinite-scroll">
    <div class="post">Post 1</div>
    <div class="post">Post 2</div>
    <div class="post">Post 3</div>
    <div class="post">Post 4</div>
    <div class="post">Post 5</div>
    <div class="post">Post 6</div>
    <div class="post">Post 7</div>
    <div class="post">Post 8</div>
    <div class="post">Post 9</div>
    <div class="post">Post 10</div>
    <!-- More posts will load here as the user scrolls down -->
  </div>

  <div class="loading-indicator" style="display: none;">Loading...</div>

  <button id="back-to-top" class="back-to-top">↑ Back to Top</button>

  <script src="index.js"></script>
  ```

  ```css
  .infinite-scroll {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .post {
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  .loading-indicator {
    margin-top: 12px;
    font-weight: bold;
  }

  .back-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    display: none;
    padding: 10px 15px;
    background-color: #007BFF;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  }

  .back-to-top:hover {
    background-color: #0056b3;
  }
  ```

  ```js
  const container = document.querySelector('.infinite-scroll');
  const loadingIndicator = document.querySelector('.loading-indicator');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.style.display = 'block';
    } else {
      backToTopBtn.style.display = 'none';
    }

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
      loadMorePosts();
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function loadMorePosts() {
    loadingIndicator.style.display = 'block';
    setTimeout(() => {
      for (let i = 0; i < 3; i++) {
        const post = document.createElement('div');
        post.className = 'post';
        post.textContent = `Post ${container.children.length + 1}`;
        container.appendChild(post);
      }
      loadingIndicator.style.display = 'none';
    }, 1000);
  }
  ```

- **Indicatore di caricamento**: l'utente deve avere un'indicazione chiara che sta arrivando altro contenuto, altrimenti potrebbe credere che la pagina sia rotta.
- **Footer accessibile**: se contiene informazioni importanti, il footer deve restare raggiungibile in ogni momento.

Lo scroll infinito è un ottimo modo per mostrare contenuti, a patto di seguire queste pratiche per offrire la migliore esperienza possibile.

## Finestre modali

Una *finestra modale* (*modal dialog*) è un tipo di pop-up che un sito mostra sopra il proprio contenuto. In HTML l'elemento `dialog` consente di crearle. Il contenuto dietro la modale viene di solito oscurato, per aiutare l'utente a concentrarsi sull'area con cui si vuole che interagisca. È buona norma permettere di chiudere la modale facendo clic al suo esterno.

```html
<link rel="stylesheet" href="styles.css">
<button id="open-modal">Open Modal</button>
<dialog>
  <h2>Subscribe to our Newsletter!</h2>
  <p>Get the latest updates and offers.</p>
  <button>Subscribe</button>
  <button>Close</button>
</dialog>

<script src="index.js"></script>
```

```css
dialog {
  border: none;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

dialog::backdrop {
  background: rgba(0, 0, 0, 0.5);
}
```

```js
const dialog = document.querySelector('dialog');
const closeButton = dialog.querySelector('button:last-of-type');
const openModalButton = document.getElementById('open-modal');

closeButton.addEventListener('click', () => {
  dialog.close();
});

openModalButton.addEventListener('click', () => {
  dialog.showModal();
});

// Close the modal when clicking outside of it
dialog.addEventListener('click', (event) => {
  const rect = dialog.getBoundingClientRect();
  const isInDialog = (
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  );
  if (!isInDialog) {
    dialog.close();
  }
}); 
```

Ecco lo stesso esempio con i pulsanti `.cta` e `.close` distinti:

```html
<link rel="stylesheet" href="styles.css">
<button id="open-modal">Open Modal</button>
<dialog>
  <h2>Subscribe to our Newsletter!</h2>
  <p>Get the latest updates and offers.</p>
  <button class="cta">Subscribe</button>
  <button class="close">Close</button>
</dialog>
<script src="index.js"></script>
```

```css
.cta {
  background-color: #007BFF;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
}

.close {
  background-color: transparent;
  color: #007BFF;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
}
```

```js
const dialog = document.querySelector('dialog');
const closeButton = dialog.querySelector('.close');
const openModalButton = document.getElementById('open-modal');

closeButton.addEventListener('click', () => {
  dialog.close();
});

openModalButton.addEventListener('click', () => {
  dialog.showModal();
});

// Close the modal when clicking outside of it
dialog.addEventListener('click', (event) => {
  const rect = dialog.getBoundingClientRect();
  const isInDialog = (
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom
  );
  if (!isInDialog) {
    dialog.close();
  }
});
```

Il pulsante `.cta` ha sfondo blu `#007BFF` e testo bianco; il pulsante `.close` è trasparente con testo blu.

Altre buone pratiche:

- **CTA ben riconoscibili**: nelle modali compaiono spesso pulsanti molto evidenziati, cioè inviti all'azione (*call to action*). Devono essere facilmente identificabili, perché lo scopo di interrompere il flusso dell'utente con una modale è spingerlo a compiere un'azione specifica.
- **Pulsante di chiusura**: per quanto si desideri che l'utente faccia clic sulle CTA, deve poter uscire dalla modale e riprendere ciò che stava facendo.

Esistono anche questioni di accessibilità, come la corretta gestione del focus sugli elementi, ma queste pratiche generali costituiscono una solida base di partenza.

## Indicatori di avanzamento in form, registrazione e configurazione

Un *indicatore di avanzamento* (*progress indication*) mostra agli utenti a che punto si trovano in un processo. Si usa in form, registrazioni e procedure di configurazione, con l'obiettivo di far capire dove ci si trova e quanto resta da fare.

Una barra di avanzamento, per esempio, indica che cosa resta da compilare in un form. Va evitata la situazione in cui l'utente deve compilare un modulo lungo senza sapere quanti passaggi mancano. La trasparenza è fondamentale: l'utente deve capire se ha tempo sufficiente per completare il modulo subito o se conviene tornare più tardi.

### Esempio con testo sulla barra

L'esempio è un form a più passaggi in tre `fieldset`: informazioni personali (nome ed email), indirizzo (via e città) e riepilogo con invio. In cima c'è una barra di avanzamento con la scritta "Step 1 of 3".

```html
<link rel="stylesheet" href="styles.css">

<form id="multiStepForm">
  <div class="form-progress">
    <label class="progress-label">Form progress</label>
    <div class="progress-container">
      <div class="progress-bar"></div>
      <div class="progress-text">Step 1 of 3</div>
    </div>
  </div>

  <!-- Step 1 -->
  <fieldset class="form-step active">
    <legend>Personal Information</legend>
    <label for="name">Full Name:</label>
    <input type="text" id="name" name="name" required>

    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>

    <button type="button" class="next-btn">Next</button>
  </fieldset>

  <!-- Step 2 -->
  <fieldset class="form-step">
    <legend>Address</legend>
    <label for="address">Street Address:</label>
    <input type="text" id="address" name="address" required>

    <label for="city">City:</label>
    <input type="text" id="city" name="city" required>

    <button type="button" class="prev-btn">Previous</button>
    <button type="button" class="next-btn">Next</button>
  </fieldset>

  <!-- Step 3 -->
  <fieldset class="form-step">
    <legend>Review & Submit</legend>
    <p>Please review your information before submitting.</p>

    <button type="button" class="prev-btn">Previous</button>
    <button type="submit">Submit</button>
  </fieldset>
</form>
<script src="index.js"></script>
```

```css
.form-progress {
  max-width: 500px;
  margin: 20px auto 30px;
  font-family: Arial, sans-serif;
}

.progress-label {
  display: block;
  margin-bottom: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.progress-container {
  position: relative;
  background-color: #555; 
  border-radius: 8px;
  height: 30px;
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0,0,0,0.3);
}

.progress-bar {
  background-color: #4caf50;
  height: 100%;
  width: 0; 
  border-radius: 8px 0 0 8px;
  transition: width 0.3s ease;
}

.progress-text {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 30px;
  line-height: 30px;
  text-align: center;
  font-weight: bold;
  color: #fff;
  pointer-events: none;
  user-select: none;
}

form {
  max-width: 500px;
  margin: 0 auto;
  font-family: Arial, sans-serif;
}

fieldset {
  border: none;
  padding: 0;
  margin: 0 0 20px;
}

legend {
  font-size: 1.2em;
  font-weight: 700;
  margin-bottom: 10px;
  color: #222;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  color: #333;
}

input[type="text"],
input[type="email"] {
  width: 100%;
  padding: 8px 10px;
  font-size: 1em;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-bottom: 15px;
  box-sizing: border-box;
  transition: border-color 0.2s ease;
}

input[type="text"]:focus,
input[type="email"]:focus {
  outline: none;
  border-color: #4caf50;
  box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
}

.form-step {
  display: none;
}

.form-step.active {
  display: block;
}

button {
  background-color: #4caf50;
  border: none;
  color: white;
  padding: 10px 18px;
  font-size: 1em;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 10px;
  transition: background-color 0.2s ease;
}

button:hover:not(:disabled) {
  background-color: #45a049;
}

button:disabled {
  background-color: #9e9e9e;
  cursor: not-allowed;
}

@media (max-width: 600px) {
  .form-progress, form {
    max-width: 90%;
    margin: 20px auto;
  }
}
```

```js
const form = document.getElementById('multiStepForm');
const steps = form.querySelectorAll('.form-step');
const progressBar = form.querySelector('.progress-bar');
const progressText = form.querySelector('.progress-text');
const totalSteps = steps.length;

let currentStep = 0;

function updateProgress() {
  const percent = ((currentStep + 1) / totalSteps) * 100;
  progressBar.style.width = percent + '%';
  progressText.textContent = `Step ${currentStep + 1} of ${totalSteps}`;
}

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle('active', i === index);
  });
  updateProgress();
}

form.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep < totalSteps - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

form.querySelectorAll('.prev-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });
});

showStep(currentStep);

form.addEventListener('submit', e => {
  e.preventDefault();
  alert('Form submitted!');
});
```

Il contenitore della barra (`.progress-container`) ha sfondo grigio scuro e `overflow: hidden`; la barra verde (`.progress-bar`) parte da `width: 0` e viene allargata con una `transition`, mentre il testo è posizionato in modo assoluto al centro.

### Esempio con passaggio e percentuale

Una seconda variante mostra nell'etichetta il passaggio corrente, il totale e la percentuale (per esempio "Step 1 of 4 (25%)"), e usa gli attributi ARIA per l'accessibilità:

```html
<link rel="stylesheet" href="styles.css">

<form id="progressForm">
  <div class="form-progress" aria-label="Form progress">
    <label class="progress-label">Step <span id="currentStep">1</span> of <span id="totalSteps">4</span> (<span id="percentage">25%</span>)</label>
    <div class="progress-container" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="25">
      <div class="progress-bar"></div>
    </div>
  </div>

  <!-- Step 1 -->
  <fieldset class="form-step active">
    <legend>Basic Information</legend>
    <p>Please enter your basic information.</p>
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>

    <button type="button" class="next-btn">Next</button>
  </fieldset>

  <!-- Step 2 -->
  <fieldset class="form-step">
    <legend>Contact Details</legend>
    <p>How can we reach you?</p>
    <label for="email">Email:</label>
    <input type="email" id="email" name="email" required>

    <button type="button" class="prev-btn">Previous</button>
    <button type="button" class="next-btn">Next</button>
  </fieldset>

  <!-- Step 3 -->
  <fieldset class="form-step">
    <legend>Address</legend>
    <p>Where do you live?</p>
    <label for="address">Street:</label>
    <input type="text" id="address" name="address" required>

    <button type="button" class="prev-btn">Previous</button>
    <button type="button" class="next-btn">Next</button>
  </fieldset>

  <!-- Step 4 -->
  <fieldset class="form-step">
    <legend>Review</legend>
    <p>Review your answers before submitting.</p>

    <button type="button" class="prev-btn">Previous</button>
    <button type="submit">Submit</button>
  </fieldset>
</form>
<script src="index.js"></script>
```

```css
.form-progress {
  max-width: 500px;
  margin: 20px auto 30px;
  font-family: Arial, sans-serif;
}

.progress-label {
  display: block;
  margin-bottom: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.progress-container {
  position: relative;
  background-color: #555;
  border-radius: 8px;
  height: 30px;
  overflow: hidden;
  box-shadow: inset 0 1px 3px rgba(0,0,0,0.3);
}

.progress-bar {
  background-color: #4caf50;
  height: 100%;
  width: 0;
  border-radius: 8px 0 0 8px;
  transition: width 0.3s ease;
}

.progress-text {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 30px;
  line-height: 30px;
  text-align: center;
  font-weight: bold;
  color: #fff;
  pointer-events: none;
  user-select: none;
}

form {
  max-width: 500px;
  margin: 0 auto;
  font-family: Arial, sans-serif;
}

fieldset {
  border: none;
  padding: 0;
  margin: 0 0 20px;
}

legend {
  font-size: 1.2em;
  font-weight: 700;
  margin-bottom: 10px;
  color: #222;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  color: #333;
}

input[type="text"],
input[type="email"] {
  width: 100%;
  padding: 8px 10px;
  font-size: 1em;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-bottom: 15px;
  box-sizing: border-box;
  transition: border-color 0.2s ease;
}

input[type="text"]:focus,
input[type="email"]:focus {
  outline: none;
  border-color: #4caf50;
  box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
}

.form-step {
  display: none;
}

.form-step.active {
  display: block;
}

button {
  background-color: #4caf50;
  border: none;
  color: white;
  padding: 10px 18px;
  font-size: 1em;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 10px;
  transition: background-color 0.2s ease;
}

button:hover:not(:disabled) {
  background-color: #45a049;
}

button:disabled {
  background-color: #9e9e9e;
  cursor: not-allowed;
}

@media (max-width: 600px) {
  .form-progress, form {
    max-width: 90%;
    margin: 20px auto;
  }
}
```

```js
const form = document.getElementById('progressForm');
const steps = form.querySelectorAll('.form-step');
const progressBar = form.querySelector('.progress-bar');
const currentStepSpan = document.getElementById('currentStep');
const totalStepsSpan = document.getElementById('totalSteps');
const percentageSpan = document.getElementById('percentage');

const totalSteps = steps.length;
let currentStep = 0;

totalStepsSpan.textContent = totalSteps;

function updateProgress() {
  const percent = Math.round(((currentStep + 1) / totalSteps) * 100);
  progressBar.style.width = percent + '%';
  currentStepSpan.textContent = currentStep + 1;
  percentageSpan.textContent = percent + '%';

  // Update ARIA attribute
  form.querySelector('.progress-container').setAttribute('aria-valuenow', percent);
}

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle('active', i === index);
  });
  updateProgress();
}

form.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep < totalSteps - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

form.querySelectorAll('.prev-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });
});

form.addEventListener('submit', e => {
  e.preventDefault();
  alert('Form submitted! Thanks!');
});

showStep(currentStep);
```

### Buone pratiche

- **Semplicità**: non sovraccaricare l'utente di informazioni, per non frustrarlo e non indurlo ad abbandonare il sito.
- **Possibilità di tornare indietro**: gli utenti possono voler rivedere le risposte precedenti o modificarle.
- **Facilità di individuazione**: se non trova l'indicatore, l'utente non sa a che punto del processo si trova.
- **Titoli di sezione, percentuali o passaggi chiari**: una barra di avanzamento senza contesto non dice nulla.

Conviene studiare come i grandi siti implementano l'indicazione di avanzamento e poi verificare il proprio design con utenti reali, per valutarne l'efficacia.

## Carrello degli acquisti

Esistono migliaia di siti di e-commerce e il carrello è una parte cruciale dell'esperienza d'acquisto. Un buon design può rendere l'esperienza più piacevole e aumentare le vendite; uno scadente può portare ad abbandoni del carrello e a vendite perse.

### Carrello sempre visibile

Il carrello deve essere sempre visibile. Nella maggior parte dei design compare nell'angolo in alto a destra. Accanto all'icona va mostrato il numero di articoli contenuti, e un clic sul carrello deve consentire di vedere i dettagli degli articoli che si stanno acquistando.

```html
<link rel="stylesheet" href="styles.css" />

<div class="shopping-cart">
  <button id="cart-btn" aria-label="Shopping cart">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="feather feather-shopping-cart"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
    <span id="item-count">2</span>
  </button>
</div>
```

```css
.shopping-cart {
  position: fixed;
  top: 20px;
  right: 20px;
  font-family: sans-serif;
}

#cart-btn {
  background: none;
  border: none;
  cursor: default;
  position: relative;
  display: flex;
  align-items: center;
  padding: 4px;
  color: #333;
  font-size: 24px;
}

#item-count {
  background: red;
  color: white;
  border-radius: 50%;
  padding: 2px 6px;
  font-size: 13px;
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 18px;
  height: 18px;
  line-height: 14px;
  text-align: center;
  font-weight: 700;
  user-select: none;
  box-sizing: border-box;
}

#cart-details {
  background: white;
  border: 1px solid #ccc;
  max-height: 300px;
  overflow-y: auto;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  margin-top: 10px;
  padding: 10px;
  position: relative;
  z-index: 1000;
}

#cart-items {
  list-style: none;
  padding: 0;
  margin: 0;
}

#cart-items li {
  padding: 5px 0;
  border-bottom: 1px solid #eee;
}
```

### Gestione di quantità e rimozione

Occorre offrire un modo chiaro per modificare la quantità degli articoli, per esempio con un campo numerico accanto a ciascuno. Accanto a ogni articolo va inoltre previsto un pulsante "Remove" per eliminarlo dal carrello: renderne difficile la rimozione genera frustrazione e carrelli abbandonati.

```html
<link rel="stylesheet" href="styles.css" />

<div class="shopping-cart">
  <h2>Your Cart</h2>
  <ul class="cart-items">
    <li class="cart-item">
      <span class="item-name">T-Shirt</span>
      <input type="number" min="1" value="2" class="quantity-input" aria-label="Quantity for T-Shirt" />
      <button class="remove-btn">Remove</button>
    </li>
    <li class="cart-item">
      <span class="item-name">Hat</span>
      <input type="number" min="1" value="1" class="quantity-input" aria-label="Quantity for Hat" />
      <button class="remove-btn">Remove</button>
    </li>
  </ul>
</div>
```

```css
.shopping-cart {
  max-width: 400px;
  margin: 20px auto;
  font-family: sans-serif;
  border: 1px solid #ccc;
  padding: 15px;
  background: white;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 6px;
}

.shopping-cart h2 {
  margin-top: 0;
  font-weight: 600;
  font-size: 1.4rem;
  border-bottom: 1px solid #ddd;
  padding-bottom: 8px;
}

.cart-items {
  list-style: none;
  padding: 0;
  margin: 0;
}

.cart-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}

.item-name {
  flex: 1;
  font-size: 1rem;
}

.quantity-input {
  width: 50px;
  padding: 4px 6px;
  font-size: 1rem;
  margin: 0 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  text-align: center;
}

.remove-btn {
  background: #e74c3c;
  border: none;
  color: white;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.remove-btn:hover,
.remove-btn:focus {
  background: #c0392b;
  outline: none;
}
```

### Icona del carrello riconoscibile

L'icona deve essere riconoscibile da tutti. La più comune è un carrello con manico e ruote; altre possibilità sono una borsa della spesa o un cestino. Vanno evitate icone troppo astratte o difficili da capire.

### Totale del carrello

Il costo totale degli articoli deve essere facile da trovare e mostrato in modo prominente, senza costringere l'utente a cercarlo.

```html
<link rel="stylesheet" href="styles.css" />

<div class="shopping-cart">
  <button id="cart-btn" aria-label="Shopping cart">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="feather feather-shopping-cart"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
    <span id="item-count">3</span>
  </button>
  <div id="cart-details">
    <ul id="cart-items">
      <li>T-Shirt x2 - $40.00</li>
      <li>Hat x1 - $15.00</li>
    </ul>
    <div id="cart-total">
      Total: <strong>$55.00</strong>
    </div>
  </div>
</div>
```

```css
.shopping-cart {
  position: fixed;
  top: 20px;
  right: 20px;
  font-family: sans-serif;
  width: 280px;
  background: white;
  border: 1px solid #ccc;
  padding: 10px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 6px;
}

#cart-btn {
  background: none;
  border: none;
  cursor: default;
  position: relative;
  display: flex;
  align-items: center;
  padding: 4px;
  color: #333;
  font-size: 28px;
}

#item-count {
  background: red;
  color: white;
  border-radius: 50%;
  padding: 2px 7px;
  font-size: 14px;
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 18px;
  height: 18px;
  line-height: 14px;
  text-align: center;
  font-weight: 700;
  user-select: none;
  box-sizing: border-box;
}

#cart-details {
  margin-top: 10px;
}

#cart-items {
  list-style: none;
  padding: 0;
  margin: 0 0 10px 0;
  font-size: 1rem;
}

#cart-items li {
  padding: 5px 0;
  border-bottom: 1px solid #eee;
}

#cart-total {
  font-size: 1.2rem;
  font-weight: 700;
  text-align: right;
  color: #111;
}
```

### Invito all'azione per il checkout

Deve esserci un pulsante chiaro per procedere al pagamento (*checkout*), ben visibile. Non bisogna affollare la pagina con troppi pulsanti, che creano confusione: il pulsante CTA deve essere il più prominente della pagina, così che l'utente sappia esattamente cosa fare dopo. Per farlo risaltare si usa il colore primario del marchio.

```html
<link rel="stylesheet" href="styles.css" />

<div class="shopping-cart">
  <button id="cart-btn" aria-label="Shopping cart">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class="feather feather-shopping-cart"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="9" cy="21" r="1"></circle>
      <circle cx="20" cy="21" r="1"></circle>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
    <span id="item-count">3</span>
  </button>
  <div id="cart-details">
    <ul id="cart-items">
      <li>T-Shirt x2 - $40.00</li>
      <li>Hat x1 - $15.00</li>
    </ul>
    <div id="cart-total">
      Total: <strong>$55.00</strong>
    </div>
    <button id="checkout-btn">Proceed to Checkout</button>
  </div>
</div>
```

```css
:root {
  --primary-color: #007bff; 
}

.shopping-cart {
  position: fixed;
  top: 20px;
  right: 20px;
  font-family: sans-serif;
  width: 280px;
  background: white;
  border: 1px solid #ccc;
  padding: 10px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  border-radius: 6px;
}

#cart-btn {
  background: none;
  border: none;
  cursor: default;
  position: relative;
  display: flex;
  align-items: center;
  padding: 4px;
  color: #333;
  font-size: 28px;
}

#item-count {
  background: red;
  color: white;
  border-radius: 50%;
  padding: 2px 7px;
  font-size: 14px;
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 18px;
  height: 18px;
  line-height: 14px;
  text-align: center;
  font-weight: 700;
  user-select: none;
  box-sizing: border-box;
}

#cart-details {
  margin-top: 10px;
}

#cart-items {
  list-style: none;
  padding: 0;
  margin: 0 0 10px 0;
  font-size: 1rem;
}

#cart-items li {
  padding: 5px 0;
  border-bottom: 1px solid #eee;
}

#cart-total {
  font-size: 1.2rem;
  font-weight: 700;
  text-align: right;
  color: #111;
  margin-bottom: 15px;
}

#checkout-btn {
  width: 100%;
  background-color: var(--primary-color);
  color: white;
  border: none;
  padding: 12px 0;
  font-size: 1.1rem;
  font-weight: 700;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

#checkout-btn:hover,
#checkout-btn:focus {
  background-color: #0056b3;
  outline: none;
}
```

Seguendo queste indicazioni si crea un carrello facile da usare e utile ad aumentare le vendite del sito di e-commerce.
