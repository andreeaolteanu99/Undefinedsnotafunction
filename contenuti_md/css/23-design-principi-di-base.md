# Principi di base del design

Chi sviluppa interfacce lavora spesso a stretto contatto con i designer. Conoscere la terminologia di base del design permette di avere un vocabolario condiviso, di partecipare in modo più attivo al processo creativo e di rendere il lavoro più efficiente, con benefici diretti per l'esperienza d'uso. Questo modulo presenta i termini fondamentali e approfondisce contrasto, gerarchia visiva, scala, allineamento e spazio bianco.

Gli esempi mostrati nelle anteprime possono usare CSS più avanzato di quello trattato qui: ciò che conta è il concetto visivo che illustrano, non il codice che lo produce.

## Termini di design per collaborare con i designer

### Layout

Il *layout* è il modo in cui gli elementi visivi (testo, immagini, spazio bianco) sono disposti su una pagina o su uno schermo per comunicare un messaggio. È il "progetto architettonico" di un design: i designer ne definiscono posizione, dimensione e gerarchia per ciascun elemento.

```html
<link rel="stylesheet" href="styles.css" />

<header>
  <div class="container">
    <h1>ShopMate</h1>
    <nav>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Shop</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Cart (2)</a></li>
      </ul>
    </nav>
  </div>
</header>

<main>
  <section class="hero">
    <h2>Fall Collection 2025</h2>
    <p>Discover the latest trends</p>
    <a href="#" class="btn">Shop Now</a>
  </section>

  <section class="products container">
    <h3>Featured Products</h3>
    <div class="product-grid">
      <div class="product-card">
        <img src="https://placehold.co/300x200" alt="Product 1" />
        <h4>Product 1</h4>
        <p>$49.99</p>
        <button>Add to Cart</button>
      </div>
      <div class="product-card">
        <img src="https://placehold.co/300x200" alt="Product 2" />
        <h4>Product 2</h4>
        <p>$59.99</p>
        <button>Add to Cart</button>
      </div>
      <div class="product-card">
        <img src="https://placehold.co/300x200" alt="Product 3" />
        <h4>Product 3</h4>
        <p>$39.99</p>
        <button>Add to Cart</button>
      </div>
      <div class="product-card">
        <img src="https://placehold.co/300x200" alt="Product 4" />
        <h4>Product 4</h4>
        <p>$29.99</p>
        <button>Add to Cart</button>
      </div>
    </div>
  </section>
</main>

<footer>
  <div class="container">
    <p>&copy; 2025 ShopMate. All rights reserved.</p>
  </div>
</footer>
```

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  background: #f9f9f9;
  color: #333;
}

.container{
  width: 90%;
  max-width: 1200px;
  margin: auto;
}

header .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

header {
  background: #fff;
  border-bottom: 1px solid #ddd;
  padding: 1rem 0;
}

header h1 {
  color: #2c3e50;
}

nav ul {
  list-style: none;
  display: flex;
  gap: 1.5rem;
  justify-content: flex-end;
}

nav a {
  text-decoration: none;
  color: #2c3e50;
  font-weight: 500;
}

.hero {
  background-color: lightgrey;
  text-align: center;
  padding: 4rem 1rem;
  margin-bottom: 2rem;
}

.hero h2 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.hero .btn {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  background: #2c3e50;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

.products h3 {
  margin-bottom: 1rem;
  font-size: 1.8rem;
  color: #2c3e50;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 2rem;
}

.product-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
}

.product-card img {
  max-width: 100%;
  border-radius: 6px;
  margin-bottom: 1rem;
}

.product-card h4 {
  margin: 0.5rem 0;
}

.product-card button {
  background: #27ae60;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  cursor: pointer;
  border-radius: 4px;
}

.product-card button:hover {
  background: #219150;
}

footer {
  background: #2c3e50;
  color: white;
  text-align: center;
  padding: 1rem 0;
  margin-top: 2rem;
}
```

### Allineamento

Strettamente legato al layout è l'*allineamento*, cioè il modo in cui gli elementi sono posizionati l'uno rispetto all'altro. Un allineamento corretto rende il design pulito e ordinato: i designer creano ordine visivo allineando gli elementi lungo linee immaginarie, bordi o un punto centrale.

```html
<link rel="stylesheet" href="styles.css" />

<div class="container">
  <section class="alignment left">
    <h2>Left-Aligned</h2>
    <p>This content is aligned to the left. Left alignment is most common for body text because it follows natural reading flow in left-to-right languages.</p>
  </section>

  <section class="alignment center">
    <h2>Center-Aligned</h2>
    <p>This content is centered. Center alignment is useful for titles, headings, and content that needs to be the focal point.</p>
  </section>

  <section class="alignment right">
    <h2>Right-Aligned</h2>
    <p>This content is aligned to the right. Right alignment can be used for stylistic emphasis or when aligning content against the right edge of a container.</p>
  </section>
</div>
```

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  background: #f4f4f4;
  color: #333;
  padding: 2rem;
}

.container {
  max-width: 800px;
  margin: 0 auto;
}

.alignment {
  background: #fff;
  border-left: 4px solid #3498db;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.alignment:hover {
  transform: scale(1.02);
}

.alignment h2 {
  margin-bottom: 0.5rem;
  color: #3498db;
}

.left {
  text-align: left;
}

.center {
  text-align: center;
}

.right {
  text-align: right;
}
```

Le tre varianti hanno usi tipici:

- **allineamento a sinistra**: è il più comune per il testo corrente, perché segue il naturale flusso di lettura nelle lingue che si leggono da sinistra a destra;
- **allineamento al centro**: adatto a titoli, intestazioni e contenuti che devono costituire il punto focale;
- **allineamento a destra**: utile per un'enfasi stilistica o per allineare il contenuto al bordo destro di un contenitore.

### Composizione ed equilibrio

La *composizione* è l'arte di disporre gli elementi in modo da ottenere un design armonioso. Stabilisce come immagini, testo e forme si relazionano tra loro e contribuiscono all'effetto artistico complessivo. Il layout si concentra soprattutto sulla collocazione degli elementi; la composizione considera anche l'impatto artistico che tale collocazione ha sul design nel suo insieme.

La composizione è legata al concetto di *equilibrio* (*balance*), cioè la distribuzione del peso visivo all'interno del design. I designer cercano un bilanciamento attraverso disposizioni simmetriche o asimmetriche: un design equilibrato dà una sensazione di armonia.

```html
<link rel="stylesheet" href="styles.css">

<h1>Composition &amp; Balance</h1>

<div class="section symmetrical">
  <div class="box-container">
    <div class="box">A</div>
    <div class="box">B</div>
    <div class="box">A</div>
  </div>
  <div class="description">Symmetrical Balance – Equal weight on both sides.</div>
</div>

<div class="section asymmetrical">
  <div class="box-container">
    <div class="box">A</div>
    <div class="box">C</div>
    <div class="box">B</div>
  </div>
  <div class="description">Asymmetrical Balance – Unequal but still harmonious.</div>
</div>
```

```css
body {
  font-family: Arial, sans-serif;
  margin: 0;
  padding: 40px;
  background: #f4f4f4;
}

h1 {
  text-align: center;
  margin-bottom: 40px;
}

.section {
  margin-bottom: 60px;
}

.box-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 20px;
}

.box {
  width: 100px;
  height: 100px;
  background: #3498db;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  font-weight: bold;
  font-size: 18px;
  border-radius: 8px;
}

.asymmetrical .box:nth-child(2) {
  transform: scale(1.5);
  background: #e74c3c;
}

.description {
  text-align: center;
  margin-top: 50px;
  font-style: italic;
  color: #333;
}
```

### Gerarchia

La *gerarchia* stabilisce l'ordine di importanza degli elementi in un design e garantisce che le informazioni più importanti vengano notate per prime. Può essere realizzata con dimensioni, colore, contrasto, allineamento, spazio bianco e tipografia.

```html
<link rel="stylesheet" href="styles.css">

<div class="card">
  <div class="headline">Upgrade to Pro</div>
  <div class="subheadline">Get more features and storage</div>
  <div class="body-text">
    The Pro plan offers advanced tools, priority support, and 10x more storage. Perfect for professionals and teams looking to scale their productivity.
  </div>
  <a href="#" class="call-to-action">Start Free Trial</a>
</div>
```

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #fefefe;
  margin: 40px;
  line-height: 1.6;
  color: #333;
}

.card {
  max-width: 600px;
  margin: 0 auto;
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.headline {
  font-size: 32px;
  color: #2c3e50;
  font-weight: bold;
  margin-bottom: 10px;
}

.subheadline {
  font-size: 20px;
  color: #555;
  margin-bottom: 20px;
}

.body-text {
  font-size: 16px;
  color: #666;
  margin-bottom: 20px;
}

.call-to-action {
  display: inline-block;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  padding: 12px 24px;
  border-radius: 5px;
  font-weight: bold;
  transition: background 0.3s ease;
}

.call-to-action:hover {
  background-color: #2980b9;
}
```

### Contrasto

Il *contrasto* serve a creare distinzioni nette tra gli elementi e a guidare l'attenzione dell'utente su ciò che si vuole enfatizzare. Si può ottenere con variazioni di colore, dimensione, forma, texture o qualsiasi altra caratteristica visiva. Un contrasto forte migliora anche la leggibilità.

```html
<link rel="stylesheet" href="styles.css">

<div class="container">
  <h1>Contrast in Design</h1>
  <p>
    Contrast helps draw attention to important elements. It also makes content easier to read and visually engaging.
  </p>

  <div class="highlight-box">
    This box stands out because of strong color contrast.
  </div>

  <button class="high-contrast-button">Example button</button>

  <p class="low-contrast-text">
    This text is harder to read due to low contrast with the background.
  </p>
</div>
```

```css
body {
  font-family: Arial, sans-serif;
  background-color: #f6f6f6;
  margin: 40px;
  color: #333;
}

.container {
  max-width: 700px;
  margin: 0 auto;
  padding: 30px;
  background-color: #ffffff;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

h1 {
  font-size: 36px;
  margin-bottom: 10px;
  color: #111;
}

p {
  font-size: 18px;
  line-height: 1.6;
  margin-bottom: 25px;
}

.highlight-box {
  background-color: #222;
  color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  font-size: 20px;
  font-weight: bold;
  text-align: center;
}

.low-contrast-text {
  color: #999999;
  font-size: 16px;
  margin-top: 30px;
}

.high-contrast-button {
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 20px;
  transition: background 0.3s ease;
}

.high-contrast-button:hover {
  background-color: #c0392b;
}
```

### Spazio bianco

Lo *spazio bianco* (*white space*), detto anche "spazio negativo", è lo spazio vuoto di un design, cioè l'area che circonda gli elementi. Non è necessariamente bianco: può essere di qualsiasi colore o texture. La sua funzione è migliorare la leggibilità e rafforzare la gerarchia visiva.

```html
<link rel="stylesheet" href="styles.css">

<div class="container">
  <h1>The Power of White Space</h1>
  <p>
    White space (or negative space) is the empty space around elements. It’s not just “blank”—it gives your content room to breathe, improves focus, and adds elegance to the design.
  </p>
  <a href="#" class="button">Learn More</a>
</div>

<div class="no-whitespace">
  <strong>Without white space:</strong> This block has minimal padding, making the content feel cramped, harder to read, and less appealing.
</div>
```

```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
  padding: 0;
  background-color: #f0f0f0;
}

.container {
  max-width: 800px;
  margin: 60px auto;
  background-color: #ffffff;
  padding: 60px;
  border-radius: 10px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

h1 {
  font-size: 36px;
  margin-bottom: 20px;
  color: #2c3e50;
}

p {
  font-size: 18px;
  line-height: 1.8;
  color: #555;
  margin-bottom: 30px;
}

.button {
  display: inline-block;
  padding: 14px 28px;
  background-color: #27ae60;
  color: white;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 5px;
  text-decoration: none;
  transition: background 0.3s ease;
}

.button:hover {
  background-color: #219150;
}

.no-whitespace {
  background-color: #ffffff;
  padding: 10px;
  margin: 60px auto;
  width: 800px;
  box-shadow: 0 0 0 1px #ccc;
  font-size: 16px;
  color: #222;
}
```

### UI e UX

Oltre ai concetti generali di design, esistono termini più vicini allo sviluppo software.

- L'**interfaccia utente** (*user interface*, UI) è il modo in cui le persone interagiscono con i computer. Comprende gli elementi visivi e interattivi che compaiono sullo schermo, come icone, immagini, testo, menu, link e pulsanti.
- L'**esperienza utente** (*user experience*, UX) riguarda le sensazioni di chi usa un prodotto o un servizio. Un'applicazione con una buona UX è intuitiva, facile da usare, efficiente, accessibile e piacevole.

L'interfaccia ha un ruolo chiave nel rendere l'esperienza il più semplice e gradevole possibile, per cui i due concetti sono strettamente collegati. Con questi termini si può partecipare più attivamente al processo di design.

## Contrasto tra sfondo e primo piano

### Cos'è il contrasto

Il contrasto è la differenza tra due colori, ossia la facilità con cui si distinguono l'uno dall'altro. Colori con contrasto elevato sono visivamente molto distinti; colori con contrasto basso sono visivamente simili. Il nero e il bianco, per esempio, hanno un rapporto di contrasto molto alto, mentre un azzurro chiaro e un viola chiaro hanno un contrasto molto minore.

```html
<style>
  .example {
    padding: 20px;
    margin-bottom: 20px;
    font-size: 18px;
    font-family: sans-serif;
  }

  .high-contrast {
    background-color: black;
    color: white;
  }

  .low-contrast {
    background-color: #add8e6; 
    color: #dda0dd; 
  }

  .label {
    font-weight: bold;
    margin-bottom: 5px;
  }
</style>

<div class="example high-contrast">
  <div class="label">High Contrast</div>
  This text has high contrast (black background and white text).
</div>

<div class="example low-contrast">
  <div class="label">Low Contrast</div>
  This text has low contrast (light blue background and light purple text).
</div>
```

### Contrasto applicato al testo

La differenza diventa ancora più evidente applicando i colori al testo: testo nero su sfondo bianco offre un contrasto elevato, mentre testo viola su sfondo azzurro ha un contrasto basso e risulta difficile da leggere.

```html
<style>
  .text-example {
    padding: 10px;
    margin-bottom: 20px;
    font-size: 18px;
    font-family: sans-serif;
  }

  .text-high-contrast {
    background-color: white;
    color: black;
  }

  .text-low-contrast {
    background-color: #add8e6; 
    color: #dda0dd; 
  }

  .label {
    font-weight: bold;
    margin-bottom: 5px;
    display: block;
  }
</style>

<div class="text-example text-high-contrast">
  <span class="label">High Contrast Text</span>
  This is high contrast text: black text on a white background.
</div>

<div class="text-example text-low-contrast">
  <span class="label">Low Contrast Text</span>
  This is low contrast text: purple text on a light blue background.
</div>
```

### Standard di contrasto WCAG

Per stabilire se un contrasto è "abbastanza buono" non basta basarsi su come il testo appare a chi progetta, perché ogni utente ha un'esperienza diversa. Le *Web Content Accessibility Guidelines* (WCAG) forniscono uno standard di riferimento.

| Livello | Testo di dimensione normale | Testo grande |
|---------|-----------------------------|--------------|
| AA (minimo da rispettare per essere accessibili alla maggior parte degli utenti) | 4,5:1 | 3:1 |
| AAA (massimo livello di accessibilità) | 7:1 | 4,5:1 |

```html
<style>
  .contrast-example {
    padding: 15px;
    margin-bottom: 20px;
    font-size: 18px;
    font-family: sans-serif;
  }

  .aa-contrast {
    background-color: #ffffff; 
    color: #767676;
  }

  .aaa-contrast {
    background-color: #ffffff; 
    color: #595959;
  }

  .label {
    font-weight: bold;
    margin-bottom: 8px;
    display: block;
  }
</style>

<div class="contrast-example aa-contrast">
  <span class="label">AA Standard (Contrast Ratio ~4.5:1)</span>
  This text meets the minimum accessibility standard for contrast.
</div>

<div class="contrast-example aaa-contrast">
  <span class="label">AAA Standard (Contrast Ratio ~7:1)</span>
  This text meets the highest accessibility standard for contrast.
</div>
```

### Confronto tra rapporti di contrasto alti e bassi

Esistono vari siti che verificano il rapporto di contrasto tra due colori, ma la maggior parte dei browser consente di farlo direttamente negli strumenti per sviluppatori (*developer tools*).

Il testo nero su sfondo bianco ha un rapporto di contrasto di 21:1, che supera ampiamente lo standard AAA.

```html
<style>
  .contrast-21 {
    background-color: white;
    color: black;
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }

  .label {
    font-weight: bold;
    margin-bottom: 8px;
    display: block;
  }
</style>

<div class="contrast-21">
  <span class="label">Contrast Ratio 21:1</span>
  This is black text on a white background, which has the highest contrast ratio of 21:1.
</div>
```

Il testo viola (`#800080`) su sfondo blu (`#0000cc`) ha invece un rapporto di 1,19:1, che non raggiunge nemmeno lo standard AA.

```html
<style>
  .contrast-21 {
    background-color: white;
    color: black;
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }

  .label {
    font-weight: bold;
    margin-bottom: 8px;
    display: block;
  }

  .purple-on-blue {
    background-color: #0000cc;
    color: #800080; 
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }
</style>

<div class="contrast-21">
  <span class="label">Contrast Ratio 21:1</span>
  This example more than meets the AAA standard with black text on white background.
</div>

<div class="purple-on-blue">
  <span class="label">Purple on Blue (Lower Contrast)</span>
  This doesn't meet the AA standard.
</div>
```

### Regolare le proprietà del colore

Il rapporto di contrasto dipende da tre aspetti del colore: tonalità, saturazione e luminosità.

#### Tonalità (*hue*)

La tonalità rappresenta il tipo generale di colore (rosso, blu, arancione). Passando a una tonalità più lontana dal blu, come il rosso, il rapporto sale a 2,81:1, ma resta comunque sotto lo standard AA.

```html
<style>
  .contrast-21 {
    background-color: white;
    color: black;
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }

  .label {
    font-weight: bold;
    margin-bottom: 8px;
    display: block;
  }

  .red-on-blue {
    background-color: #0000cc; 
    color: #ff0000; 
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }
</style>

<div class="contrast-21">
  <span class="label">Contrast Ratio 21:1</span>
  This example more than meets the AAA standard with black text on white background.
</div>

<div class="red-on-blue">
  <span class="label">Red on Blue (Higher Contrast Hue Shift)</span>
  This doesn't meet accessibility standards.
</div>
```

#### Saturazione

La saturazione è l'intensità del colore. Un rosso desaturato come `#b23333` abbassa il rapporto a 1,82:1. Aumentando saturazione e luminosità fino a un rosso più brillante come `#ff4d4d`, il rapporto sale a 3,43:1: ci si avvicina all'obiettivo, ma senza raggiungerlo.

```html
<style>
  .contrast-21 {
    background-color: white;
    color: black;
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }

  .label {
    font-weight: bold;
    margin-bottom: 8px;
    display: block;
  }

  .low-sat-red-on-blue {
    background-color: #0000cc; 
    color: #b23333; 
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }

  .high-sat-red-on-blue {
    background-color: #0000cc; 
    color: #ff4d4d;
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }
</style>

<div class="contrast-21">
  <span class="label">Contrast Ratio 21:1</span>
  This example more than meets the AAA standard with black text on white background.
</div>

<div class="low-sat-red-on-blue">
  <span class="label">Low Saturation Red on Blue (Contrast ~1.82:1)</span>
  This red has low saturation, resulting in a poor contrast ratio.
</div>

<div class="high-sat-red-on-blue">
  <span class="label">Higher Saturation Red on Blue (Contrast ~3.43:1)</span>
  Increasing the saturation of red improves contrast but it’s still below AA standard.
</div>
```

#### Luminosità (*lightness*)

La luminosità indica quanto un colore è chiaro o scuro. Usando uno sfondo più chiaro (`#add8e6`) e un rosso più scuro (`#8b0000`) per il testo, ottenuto riducendo la luminosità, il rapporto sale a 6,55:1 e supera comodamente lo standard AA.

```html
<style>
  .contrast-21 {
    background-color: white;
    color: black;
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }

  .label {
    font-weight: bold;
    margin-bottom: 8px;
    display: block;
  }

  .blue-bg {
    background-color: #add8e6; 
    padding: 15px;
    font-family: sans-serif;
    font-size: 18px;
    margin-bottom: 20px;
  }

  .low-sat-red-on-blue {
    background-color: #0000cc; 
    color: #b23333;
    margin-bottom: 20px;
  }

  .high-sat-red-on-blue {
    background-color: #0000cc; 
    color: #ff4d4d; 
    margin-bottom: 20px;
  }
  
  .dark-red-on-light-blue {
    background-color: #add8e6; 
    color: #8b0000;
  }
</style>

<div class="contrast-21">
  <span class="label">Contrast Ratio 21:1</span>
  This example more than meets the AAA standard with black text on white background.
</div>

<div class="low-sat-red-on-blue blue-bg">
  <span class="label">Low Saturation Red on Medium Blue (Contrast ~1.82:1)</span>
  This red has low saturation, resulting in a poor contrast ratio.
</div>

<div class="high-sat-red-on-blue blue-bg">
  <span class="label">Higher Saturation Red on Medium Blue (Contrast ~3.43:1)</span>
  Increasing the saturation of red improves contrast but it’s still below AA standard.
</div>

<div class="dark-red-on-light-blue">
  <span class="label">Darker Red on Light Blue (Contrast ~6.55:1)</span>
  Pairing a darker red with a lighter blue background increases the contrast ratio to meet the AA standard.
</div>
```

Si possono continuare a ritoccare i colori per trovare il giusto equilibrio tra l'effetto visivo desiderato e un contrasto accessibile, tenendo però presente che l'accessibilità ha sempre la precedenza.

## Gerarchia visiva

La *gerarchia visiva* è il modo in cui si dispone e si presenta il contenuto di una pagina per guidare l'attenzione di chi guarda. Una gerarchia solida offre all'occhio un percorso chiaro e fa sì che le informazioni siano fruite nell'ordine voluto.

Una pagina può avere un HTML semanticamente corretto e tuttavia uno stile che non crea alcuna gerarchia: se la dimensione del carattere non è distinta, non c'è nessuna indicazione visiva del flusso del documento, anche se le sezioni sono separate da titoli.

```html
<style>
  body {
    font-family: sans-serif;
    color: #333;
    background-color: #fff;
  }

  header, nav, main, section, footer {
    padding: 10px;
    margin-bottom: 10px;
    border: 1px solid #ccc;
  }

  h1, h2, h3 {
    font-weight: normal;
    font-size: 16px;
    margin: 5px 0;
  }

  nav a {
    text-decoration: none;
    color: #333;
    margin-right: 10px;
    font-size: 14px;
  }

  p {
    font-size: 14px;
    margin: 5px 0;
  }
</style>

<header>
  <h1>My Website</h1>
</header>

<nav>
  <a href="#">Home</a>
  <a href="#">About</a>
  <a href="#">Services</a>
  <a href="#">Contact</a>
</nav>

<main>
  <section>
    <h2>Welcome</h2>
    <p>This is the welcome section of the homepage.</p>
  </section>

  <section>
    <h2>Our Services</h2>
    <p>Here we describe what we offer.</p>
  </section>

  <section>
    <h2>Get in Touch</h2>
    <p>Contact us for more information.</p>
  </section>
</main>

<footer>
  <p>&copy; 2025 My Website</p>
</footer>
```

Per creare una gerarchia visiva conviene applicare dimensioni diverse ai vari livelli di titolo e, per mettere in risalto una sezione specifica, usare un riquadro di evidenziazione (*callout box*).

```html
<style>
  body {
    font-family: sans-serif;
    line-height: 1.6;
    padding: 20px;
    background: #f9f9f9;
    color: #333;
  }

  h1 {
    font-size: 32px;
    margin-bottom: 10px;
  }

  h2 {
    font-size: 24px;
    margin-top: 20px;
    margin-bottom: 8px;
  }

  h3 {
    font-size: 18px;
    margin-top: 15px;
    margin-bottom: 6px;
  }

  p {
    font-size: 16px;
    margin-bottom: 12px;
  }

  .callout {
    background-color: #fff3cd;
    border-left: 5px solid #ffc107;
    padding: 15px;
    margin: 20px 0;
  }
</style>

<h1>Understanding Visual Hierarchy</h1>
<p>Visual hierarchy helps users navigate and understand content by guiding their attention.</p>

<h2>Heading Tiers</h2>
<p>Using different font sizes for headings creates structure and makes content scannable.</p>

<h3>Level 3 Heading</h3>
<p>This smaller heading further breaks down the section without overpowering it.</p>

<div class="callout">
  <strong>Tip:</strong> Use a callout box like this to highlight important notes or key takeaways.
</div>
```

La gerarchia visiva può anche aumentare le conversioni: il callout box può essere sfruttato per attirare ulteriormente l'attenzione su un pulsante di invito all'azione (*Call to Action*, CTA).

```html
<style>
  body {
    font-family: sans-serif;
    padding: 20px;
    background-color: #f4f4f4;
    color: #333;
  }

  h2 {
    font-size: 24px;
    margin-bottom: 10px;
  }

  p {
    font-size: 16px;
    margin-bottom: 15px;
  }

  .callout {
    background-color: #e0f7fa;
    border-left: 5px solid #00acc1;
    padding: 20px;
    margin-top: 20px;
    text-align: center;
  }

  .cta-button {
    display: inline-block;
    background-color: #00acc1;
    color: white;
    padding: 12px 20px;
    font-size: 16px;
    text-decoration: none;
    border-radius: 4px;
    margin-top: 10px;
  }

  .cta-button:hover {
    background-color: #008b9a;
  }
</style>

<h2>Ready to Boost Your Productivity?</h2>
<p>Join thousands of users who are getting more done with our simple and effective tools.</p>

<div class="callout">
  <strong>Don’t wait!</strong> Start your free trial today and see the difference.
  <br>
  <a href="#" class="cta-button">Start Free Trial</a>
</div>
```

Infine, la gerarchia visiva è importante anche per componenti come la barra di navigazione o il footer, perché rende più facile per gli utenti trovare le informazioni essenziali che cercano.


## Scala

La *scala* (*scale*) di un elemento è la sua dimensione. Nel web design indica sia i rapporti di grandezza tra i diversi elementi, sia il modo in cui questi si adattano a schermi di dimensioni diverse.

### Scala e gerarchia

Una scala adeguata è fondamentale per la gerarchia visiva: gli elementi più grandi attirano maggiore attenzione e possono guidare gli utenti attraverso il contenuto nel modo voluto. La separazione visiva tra un titolo e un paragrafo, per esempio, richiama l'attenzione del lettore, ma la scala deve essere appropriata per ottenere un testo in grado di attirare lo sguardo e di condurre il lettore verso quella sezione.

```html
<style>
  body {
    font-family: sans-serif;
    padding: 20px;
    background-color: #fdfdfd;
    color: #333;
  }

  .section {
    margin-bottom: 40px;
  }

  .big-heading {
    font-size: 40px;
    font-weight: bold;
    margin-bottom: 12px;
  }

  .paragraph {
    font-size: 16px;
    max-width: 600px;
    line-height: 1.6;
  }
</style>

<div class="section">
  <div class="big-heading">Discover the Power of Smart Design</div>
  <p class="paragraph">
    Great design isn’t just about colors or fonts — it’s also about scale. 
    A large heading like this one instantly grabs your attention, while the paragraph beneath it provides context and detail.
    Proper scaling creates a clear path for the reader’s eye to follow.
  </p>
</div>
```

### Scala delle immagini

La scala non riguarda solo il testo, ma anche le immagini. Un banner che funziona bene in un layout desktop può risultare troppo grande su mobile. Ridimensionandolo a una proporzione più adatta si mantiene l'impatto visivo e si garantisce che le informazioni del sito restino visibili.

```html
<style>
  body {
    font-family: sans-serif;
    padding: 20px;
    background-color: #fefefe;
    color: #333;
  }

  .banner {
    max-width: 100%;
    height: auto;
    display: block;
    margin: 0 auto 20px auto;
    border-radius: 8px;
  }

  .content {
    max-width: 600px;
    margin: 0 auto;
    font-size: 16px;
    line-height: 1.6;
  }

  @media (max-width: 600px) {
    .banner {
      max-width: 90%;
    }

    .content {
      font-size: 15px;
    }
  }
</style>

<img 
  src="https://placehold.co/1200x400/png?text=Large+Banner+Image"
  alt="Banner" 
  class="banner"
>

<div class="content">
  <p>
    This banner image looks great on a large screen, but on smaller devices, it scales down automatically.
    That way, it still delivers a strong visual impression without pushing the actual content off the screen.
    Scaling images properly helps maintain balance and accessibility across layouts.
  </p>
</div>
```

### Scala e interattività

La scala incide anche sull'interattività, cioè sulla reale usabilità del sito. Se il testo di una barra di navigazione non ha una dimensione adeguata, chi usa un telefono fa fatica a toccare i link. Con una scala appropriata i link sono non solo più leggibili, ma anche più facili da toccare.

```html
<style>
  body {
    font-family: sans-serif;
    padding: 20px;
    margin: 0;
    background-color: #fafafa;
  }

  .navbar {
    background-color: #004080;
    padding: 15px 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
  }

  .nav-link {
    color: white;
    text-decoration: none;
    font-size: 18px;
    padding: 10px 15px;
    display: inline-block;
    border-radius: 4px;
  }

  .nav-link:hover {
    background-color: #0059b3;
  }

  @media (max-width: 600px) {
    .nav-link {
      font-size: 20px;
      padding: 14px 18px;
    }
  }
</style>

<nav class="navbar">
  <a href="#" class="nav-link">Home</a>
  <a href="#" class="nav-link">About</a>
  <a href="#" class="nav-link">Services</a>
  <a href="#" class="nav-link">Contact</a>
</nav>
```

## Allineamento

Nel web design è importante creare pagine coese e gradevoli, e l'allineamento è uno dei modi per ottenerle. L'allineamento è il processo di disposizione di testo e immagini in modo da creare una connessione visiva tra gli elementi. Dà alla pagina un senso di ordine e organizzazione e aiuta gli utenti a orientarsi e a comprendere il contenuto.

I tipi principali sono cinque:

- allineamento a sinistra;
- allineamento al centro;
- allineamento a destra;
- allineamento giustificato;
- allineamento verticale.

Gli allineamenti a sinistra, a destra, al centro e giustificato sono sottotipi dell'allineamento orizzontale, mentre quello verticale dispone gli elementi lungo un asse verticale.

### Allineamento a sinistra

Si usa soprattutto per il testo: ogni elemento è allineato al margine sinistro. Allineare a sinistra tutti i titoli e i paragrafi di una pagina rende più facile seguire e leggere il contenuto.

```html
<style>
  body {
    font-family: Arial, sans-serif;
    padding: 20px;
    background-color: #fff;
    color: #222;
    max-width: 700px;
    margin: 0 auto;
  }

  h1, h2, h3, p {
    text-align: left;
    margin: 10px 0;
  }

  p {
    line-height: 1.5;
  }
</style>

<h1>Why Left Alignment Matters</h1>
<p>Left alignment is one of the most common and effective ways to present text on web pages.</p>

<h2>Consistency</h2>
<p>Aligning all headings and paragraphs to the left margin creates a clean and consistent reading flow.</p>

<h3>Easy to Follow</h3>
<p>Users can easily scan and follow content without confusion or misalignment.</p>
```

### Allineamento a destra

È l'opposto del precedente: ogni elemento è allineato al margine destro. Nei siti viene spesso usato per contenuti aggiuntivi, come banner promozionali o pubblicità. Un annuncio allineato a destra, per esempio, si distingue dal resto del contenuto senza distrarre dal contenuto principale.

```html
<style>
  body {
    font-family: Arial, sans-serif;
    padding: 20px;
    background-color: #fff;
    color: #222;
    max-width: 700px;
    margin: 0 auto;
  }

  h1, h2, h3, p {
    text-align: right;
    margin: 10px 0;
  }

  p {
    font-size: 16px;
    line-height: 1.5;
  }
</style>

<h1>Right Alignment in Web Design</h1>
<p>Right alignment is commonly used to display additional or promotional content on websites.</p>

<h2>Secondary Content</h2>
<p>Aligning text to the right margin can help separate it visually from the main content.</p>

<h3>Promotional Use</h3>
<p>This alignment is often chosen for banners, advertisements, or sidebar messages.</p>
```

### Allineamento al centro

Gli elementi sono centrati nella pagina. È usato spesso per titoli, loghi e altri elementi importanti su cui si vuole attirare l'attenzione.

```html
<style>
  body {
    font-family: Arial, sans-serif;
    padding: 20px;
    background-color: #fff;
    color: #222;
    max-width: 700px;
    margin: 0 auto;
  }

  h1, h2, h3, p {
    text-align: center;
    margin: 10px 0;
  }

  p {
    font-size: 16px;
    line-height: 1.5;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }
</style>

<h1>Center Alignment for Impact</h1>
<p>Center alignment is perfect for drawing attention to headings and important elements.</p>

<h2>Eye-Catching Layout</h2>
<p>By centering key content, you make it stand out and create a balanced visual appeal.</p>

<h3>Common Uses</h3>
<p>This technique is often used for logos, hero headings, and call-to-action messages.</p>
```

### Allineamento giustificato

Il testo è allineato sia al margine sinistro sia a quello destro. Si usa tipicamente per brani descrittivi e articoli e dà un aspetto pulito e professionale.

```html
<style>
  body {
    font-family: Georgia, serif;
    padding: 20px;
    background-color: #fff;
    color: #222;
    max-width: 700px;
    margin: 0 auto;
  }

  h1 {
    text-align: center;
    margin-bottom: 20px;
  }

  p {
    text-align: justify;
    line-height: 1.7;
    margin-bottom: 20px;
  }
</style>

<h1>Justified Alignment for Clean Text Blocks</h1>

<p>
  Justified alignment ensures that each line of text stretches evenly between the left and right margins. 
  This creates a smooth, block-like appearance that looks very polished and professional. 
  It’s commonly used in newspapers, magazines, and formal documents where a uniform look is desired.
</p>

<p>
  However, care should be taken with justified text to avoid uneven spacing or "rivers" of white space, 
  especially on narrow columns or screens. Proper hyphenation and responsive design can help maintain readability.
</p>
```

### Allineamento verticale

Dispone gli elementi lungo un asse verticale. Può servire, per esempio, in un modulo di contatto: allineare lungo lo stesso asse verticale tutti i campi (nome, email, messaggio) rende più semplice la compilazione.

```html
<style>
  body {
    font-family: Arial, sans-serif;
    padding: 20px;
    background-color: #fff;
    color: #222;
    max-width: 400px;
    margin: 0 auto;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }

  label {
    font-weight: bold;
    margin-bottom: 5px;
  }

  input, textarea {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    width: 100%;
    box-sizing: border-box;
  }

  button {
    padding: 10px;
    background-color: #007bff;
    border: none;
    border-radius: 4px;
    color: white;
    cursor: pointer;
  }

  button:hover {
    background-color: #0056b3;
  }
</style>

<form>
  <label for="name">Name</label>
  <input type="text" id="name" name="name" placeholder="e.g., Jane Doe">

  <label for="email">Email</label>
  <input type="email" id="email" name="email" placeholder="janedoe@example.com">

  <label for="message">Message</label>
  <textarea id="message" name="message" rows="4" placeholder="Write your message here"></textarea>

  <button type="submit">Submit</button>
</form>
```

Combinando i diversi tipi di allineamento si crea sulla pagina un senso di ordine e organizzazione che aiuta gli utenti a orientarsi e a capire i contenuti.

## Spazio bianco

### Cos'è lo spazio bianco

Lo spazio bianco è qualsiasi spazio attorno a elementi come immagini, testo e pulsanti. È importante perché contribuisce a bilanciare gli elementi della pagina.

### Valorizzare le CTA

Un pulsante di invito all'azione (CTA) serve a spingere gli utenti a compiere un'azione specifica, come iscriversi a una newsletter o effettuare un acquisto. Nella home page di un sito di formazione online, per esempio, il pulsante CTA è separato visivamente dagli altri elementi: è centrato su una riga propria, con ampio spazio bianco sopra e sotto. Usando bene lo spazio bianco, un pulsante CTA diventa più prominente e invoglia maggiormente al clic.

[GRAFICO / IMMAGINE: pulsante CTA giallo con testo nero "Get started (it's free)", centrato su una riga propria con ampio spazio bianco sopra e sotto]

### Tipi di spazio bianco

- **Spazio bianco macro**: lo spazio tra elementi di grandi dimensioni come immagini, blocchi di testo e pulsanti.
- **Spazio bianco attivo**: lo spazio creato intenzionalmente per guidare lo sguardo e attirare l'attenzione su certi elementi della pagina.
- **Spazio bianco passivo**: lo spazio che rimane dopo aver disposto tutti gli elementi della pagina.
- **Spazio bianco micro**: lo spazio tra i singoli caratteri di una riga di testo.

Lo spazio micro migliora leggibilità e chiarezza e rende più facile scorrere e comprendere il contenuto. Nella sezione delle domande frequenti (*Frequently Asked Questions*) della home page dello stesso sito, per esempio, la spaziatura tra le lettere permette di leggere con facilità ogni domanda e ogni risposta.

[GRAFICO / IMMAGINE: sezione "Frequently Asked Questions" con testo spaziato in modo da risultare leggibile]

### La legge di prossimità

Nella progettazione di pagine web occorre tenere presente la *legge di prossimità* (*law of proximity*): gli elementi vicini tra loro vengono percepiti come correlati, mentre quelli distanti vengono percepiti come non correlati. Lo spazio bianco permette quindi di raggruppare gli elementi che hanno una relazione tra loro e di guidare gli utenti nel contenuto della pagina.
