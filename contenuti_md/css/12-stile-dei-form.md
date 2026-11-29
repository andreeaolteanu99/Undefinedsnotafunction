# Stile dei form

Lo stile dei campi di un form richiede attenzione particolare all'accessibilità e alla leggibilità. Questo modulo raccoglie le buone pratiche per gli input di testo, i casi in cui conviene usare `appearance: none` (input di ricerca, checkbox e radio button) e i problemi più comuni con gli input speciali, come quelli di data e di colore.

## Buone pratiche per gli input di testo

Come per ogni elemento testuale, gli stili applicati a un input di testo devono essere accessibili: il carattere deve avere una dimensione adeguata e il colore deve avere un contrasto sufficiente con lo sfondo.

```html
<form class="accessible-form">
  <label for="username">Username</label>
  <input type="text" id="username" name="username" placeholder="Enter your username">
  <button type="submit">Submit</button>
</form>
```

```css
body {
  background-color: #f9fafb;
  color: #222;
  padding: 2rem;
}

.accessible-form {
  max-width: 320px;
  margin: 0 auto;
}

label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

input[type="text"] {
  width: 100%;
  padding: 0.6rem 0.8rem;
  font-size: 1rem;
  border: 2px solid #555;
  border-radius: 4px;
  background-color: #fff;
  color: #111;
}

input[type="text"]:focus {
  outline: 3px solid #1e90ff;
  border-color: #1e90ff;
}

button {
  margin-top: 1rem;
  padding: 0.6rem 1rem;
  font-size: 1rem;
  background-color: #1e90ff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover,
button:focus {
  background-color: #187bcd;
}
```

[GRAFICO / IMMAGINE: form con etichetta, campo di testo con bordo scuro e pulsante blu]

Negli esempi successivi le regole per `body`, `.accessible-form`, `label` e `button` restano sostanzialmente invariate e vengono omesse, salvo dove sono rilevanti.

### Il placeholder

Il *placeholder* è spesso dimenticato, ma è anch'esso testo: di solito va ristilato per garantirne la leggibilità. Si usa il pseudo-elemento `::placeholder`, impostando un colore con contrasto sufficiente e `opacity: 1`, perché alcuni browser applicano al placeholder un'opacità ridotta.

```html
<form class="accessible-form">
  <label for="email">Email address</label>
  <input type="email" id="email" name="email" placeholder="you@example.com">
  <button type="submit">Submit</button>
</form>
```

```css
input[type="email"] {
  width: 100%;
  padding: 0.6rem 0.8rem;
  font-size: 1rem;
  border: 2px solid #555;
  border-radius: 4px;
  background-color: #fff;
  color: #111;
}

input[type="email"]::placeholder {
  color: #555;
  opacity: 1;
  font-style: italic;
}

input[type="email"]:focus {
  outline: 3px solid #1e90ff;
  border-color: #1e90ff;
}
```

### Modificabilità e ridimensionamento

L'utente deve poter modificare l'input. Per una `textarea`, per esempio, non va rimossa la possibilità di ridimensionarla. Il campo deve inoltre adattarsi correttamente quando l'utente ingrandisce la pagina con lo zoom.

```html
<form class="accessible-form">
  <label for="message">Your message</label>
  <textarea id="message" name="message" placeholder="Type your message here..."></textarea>
  <button type="submit">Send</button>
</form>
```

```css
body {
  background-color: #f9fafb;
  color: #222;
  padding: 2rem;
  line-height: 1.5;
}

.accessible-form {
  max-width: 480px;
  margin: 0 auto;
}

textarea {
  width: 100%;
  min-height: 120px;
  padding: 0.8rem;
  font-size: 1rem;
  border: 2px solid #555;
  border-radius: 4px;
  background-color: #fff;
  color: #111;
  resize: both;
  box-sizing: border-box;
}

textarea::placeholder {
  color: #555;
  opacity: 1;
}

textarea:focus {
  outline: 3px solid #1e90ff;
  border-color: #1e90ff;
}
```

### Indicatore di focus

Gli input sono elementi che possono ricevere il focus. Quando si modificano gli stili, va mantenuto un indicatore ben visibile dello stato di focus, come un bordo marcato. Nell'esempio l'`outline` predefinito è sostituito da un colore del bordo e da un `box-shadow`, che restano comunque evidenti.

```html
<form class="accessible-form">
  <label for="name">Full name</label>
  <input type="text" id="name" name="name" placeholder="Enter your full name">

  <label for="email">Email address</label>
  <input type="email" id="email" name="email" placeholder="you@example.com">

  <button type="submit">Submit</button>
</form>
```

```css
.accessible-form {
  max-width: 360px;
  margin: 0 auto;
}

label {
  display: block;
  font-weight: 600;
  margin-top: 1rem;
  margin-bottom: 0.5rem;
}

input[type="text"],
input[type="email"] {
  width: 100%;
  padding: 0.6rem 0.8rem;
  font-size: 1rem;
  border: 2px solid #666;
  border-radius: 4px;
  background-color: #fff;
  color: #111;
  transition: border-color 0.2s, box-shadow 0.2s;
}

input::placeholder {
  color: #555;
  opacity: 1;
}

input:focus {
  border-color: #1e90ff;
  box-shadow: 0 0 0 3px rgba(30, 144, 255, 0.4);
  outline: none;
}

button {
  margin-top: 1.5rem;
  padding: 0.6rem 1rem;
  font-size: 1rem;
  background-color: #1e90ff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
```

### Stato di errore

Va considerato anche lo stato di errore: quando il testo inserito non supera la validazione, un indicatore visivo deve segnalare che qualcosa non va. L'aggiornamento dinamico del messaggio di errore richiede JavaScript; qui si mostra solo la parte HTML e CSS. L'attributo `aria-describedby` collega il campo al messaggio di errore, così che le tecnologie assistive lo associno all'input.

```html
<form class="accessible-form">
  <label for="email">Email address</label>
  <input
    type="email"
    id="email"
    name="email"
    placeholder="you@example.com"
    aria-describedby="email-error"
  >
  <p id="email-error" class="error-message">
    Please enter a valid email address.
  </p>
  <button type="submit">Submit</button>
</form>
<script src="index.js"></script>
```

```css
body {
  background-color: #f9fafb;
  color: #222;
  padding: 2rem;
  font-family: system-ui, sans-serif;
}

input[type="email"] {
  width: 100%;
  padding: 0.6rem 0.8rem;
  font-size: 1rem;
  border: 2px solid #666;
  border-radius: 4px;
  background-color: #fff;
  color: #111;
  transition: border-color 0.2s, box-shadow 0.2s;
}

input::placeholder {
  color: #555;
  opacity: 1;
}

input:focus {
  border-color: #1e90ff;
  box-shadow: 0 0 0 3px rgba(30, 144, 255, 0.4);
  outline: none;
}

input.error {
  border-color: #d93025;
  background-color: #fff5f5;
}

input.error:focus {
  border-color: #d93025;
  box-shadow: 0 0 0 3px rgba(217, 48, 37, 0.4);
}

.error-message {
  color: #d93025;
  font-size: 0.95rem;
  margin-top: 0.4rem;
}
```

[GRAFICO / IMMAGINE: campo email con placeholder "you@example.com" e, sotto di esso, il messaggio "Please enter a valid email address." in rosso; il bordo e lo sfondo rosati compaiono solo se al campo viene aggiunta la classe `error`, che nell'HTML non è presente]

Quando si personalizza l'aspetto degli elementi, lo stato di errore deve restare ben riconoscibile e non deve somigliare all'indicatore di focus. Rispettando questi accorgimenti si ottengono form curati e accessibili.

### Riepilogo

- Dimensione del carattere adeguata e contrasto sufficiente con lo sfondo.
- Placeholder ristilato (`::placeholder`, `opacity: 1`) per garantirne la leggibilità.
- Possibilità di modificare e ridimensionare l'input (per esempio `resize` sulle `textarea`) e adattamento allo zoom.
- Indicatore di focus sempre ben visibile.
- Stato di errore evidente e diverso dall'indicatore di focus.

## Quando usare `appearance: none`

I browser applicano uno stile predefinito a molti elementi e, nel caso degli input, la possibilità di intervenire con il CSS può risultare limitata. La proprietà `appearance: none` permette di nascondere gli aspetti dell'elemento predefinito per costruirne uno personalizzato.

Alcuni esempi:

- per una checkbox, nasconde il controllo predefinito e consente di usare indicatori propri, come un segno di spunta verde e una X rossa per mostrare lo stato;
- per un input di ricerca, i browser basati su WebKit mostrano per impostazione predefinita un'icona di ricerca e un pulsante di cancellazione; nasconderli consente di creare indicatori propri, identici in tutti i browser.

*WebKit* è un motore software che aiuta i browser a visualizzare i siti web; browser come Safari lo usano per mostrare e far funzionare correttamente le pagine.

Esempio di checkbox personalizzata. Il codice usa proprietà come `position`, `transition` e `transform`, che qui servono solo a mostrare come si costruisce una checkbox personalizzata.

```html
<form>
  <label>
    <input class="checkbox" type="checkbox" /> Agree
  </label>
</form>
```

```css
.checkbox {
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid #ccc;
  border-radius: 4px;
  display: inline-block;
  position: relative;
  cursor: pointer;
  transition: all 0.25s ease;
  vertical-align: middle;
}

.checkbox:hover {
  border-color: #888;
}

.checkbox:checked {
  background-color: #4caf50;
  border-color: #4caf50;
}

.checkbox:checked::after {
  content: "";
  position: absolute;
  left: 4px;
  top: 0px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.checkbox:focus {
  outline: 2px solid #90caf9;
  outline-offset: 2px;
}
```

[GRAFICO / IMMAGINE: checkbox personalizzata vuota e selezionata, con sfondo verde e segno di spunta bianco]

`appearance: none` offre il controllo completo sullo stile, ma ha un costo: i componenti interattivi predefiniti degli input includono funzioni come gli indicatori di focus e di errore, che vanno ricreati per non perderli.

Tra i motivi validi per usarla ci sono:

- ottenere uno stile coerente tra piattaforme diverse;
- garantire aree di tocco (*tap target*) sufficientemente grandi sui dispositivi mobili;
- assicurare che i colori di una checkbox abbiano un contrasto adeguato.

## Problemi comuni con gli input speciali

Gli input speciali, come `datetime-local`, `date` e `color`, si basano su pseudo-elementi complessi per costruire elementi come i selettori di data e di colore. Questo rende il loro stile particolarmente difficile, per due ragioni principali.

**Dipendenza dal browser.** L'aspetto predefinito dipende interamente dal browser, quindi un CSS che rende bene il selettore in un browser può produrre un risultato molto diverso in un altro.

Esempio con un input di colore:

```html
<form>
  <label for="favorite-color">Pick your favorite color:</label>
  <input type="color" id="favorite-color" name="favorite-color">
</form>
```

```css
input {
  padding: 8px 12px;
  margin: 8px 0;
  border-radius: 6px;
  border: 1px solid #ccc;
}

input[type="color"] {
  width: 60px;
  height: 40px;
  padding: 0;
  border: 2px solid #555;
  border-radius: 4px;
  cursor: pointer;
}
```

**Complessità della struttura.** Un selettore di data ha molte parti, e la struttura complessa dei suoi pseudo-elementi rende difficile applicare lo stile alle aree giuste.

Esempio con un input di data:

```html
<form>
  <label for="birthdate">Select your birthdate:</label>
  <input type="date" id="birthdate" name="birthdate">
</form>
```

```css
input {
  padding: 8px 12px;
  margin: 8px 0;
  border-radius: 6px;
  border: 1px solid #ccc;
}

input[type="date"] {
  padding: 6px 10px;
  border: 2px solid #555;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
}

input[type="date"]::-webkit-calendar-picker-indicator {
  background-color: #4CAF50;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}
```

**Rischio di perdere funzionalità.** Con questi elementi complessi, intervenendo a mano sullo stile si rischia di perdere funzioni importanti: indicatori come lo stato di focus o l'elemento selezionato, ma anche, nei casi peggiori, il funzionamento stesso del selettore.

Per questi motivi molti sviluppatori preferiscono affidarsi a librerie JavaScript o a componenti del tutto personalizzati, invece di usare i componenti integrati nel browser.
