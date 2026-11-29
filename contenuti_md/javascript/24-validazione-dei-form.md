# Validazione dei form

## Validare i form con JavaScript

Con l'HTML si possono già restringere i valori che gli utenti possono inviare in un form. A volte però non basta: per andare oltre, per esempio mostrando **messaggi di errore personalizzati**, serve JavaScript.

Alcuni elementi HTML, come `textarea` e `input`, espongono la **Constraint Validation API**. Questa API permette di verificare che il valore inserito dall'utente rispetti la validazione scritta in HTML, come la lunghezza minima o la corrispondenza a un pattern.

### Impostare il form con la validazione HTML

Supponiamo che i dipendenti di un'azienda debbano inviare feedback tramite questo form:

```html
<link rel="stylesheet" href="styles.css" />
<form>
  <label>Enter your email: </label>
  <input required type="email" />

  <label>Enter your feedback: </label>
  <textarea required placeholder="Your feedback here..."></textarea>

  <button type="submit">Submit Feedback</button>
</form>
```

[GRAFICO / IMMAGINE: form con campo email, area di testo per il feedback e pulsante «Submit Feedback», stilizzato in CSS (larghezza massima 400px, layout a colonna, bordi arrotondati, pulsante blu `#0078d4`)]

Il CSS usato negli esempi serve solo all'aspetto grafico (form in colonna con `display: flex` e `gap`, campi con bordo grigio e `border-radius`, evidenziazione blu al focus, pulsante blu che scurisce con `:hover`) e non cambia nel corso della lezione.

L'input di tipo `email` ha una validazione incorporata che controlla requisiti di base, per esempio la presenza della chiocciola (`@`). Ma cosa succede se l'utente scrive un indirizzo come `example@email.com`? Supera la validazione di base, mentre noi vogliamo accettare solo indirizzi con il dominio aziendale.

### Restringere l'input con l'attributo `pattern`

L'attributo `pattern` permette di specificare che l'indirizzo email deve terminare con il dominio dell'azienda:

```html
<form>
  <label>Enter your email: </label>
  <input required placeholder="username@sampleCompany.com" type="email" pattern=".+@sampleCompany\.com" />

  <label>Enter your feedback: </label>
  <textarea required placeholder="Your feedback here..."></textarea>

  <button type="submit">Submit Feedback</button>
</form>
```

Se ora si prova a inviare il feedback con un indirizzo non valido, il browser mostra il messaggio «Please match the requested format.» (`pattern` accetta un'espressione regolare).

Anche se il segnaposto (`placeholder`) mostra già il formato desiderato, sarebbe meglio aggiungere un messaggio di errore personalizzato tramite JavaScript.

## Controllare la validità con `checkValidity()`

Il metodo `checkValidity()` restituisce `true` se l'elemento rispetta tutte le regole di validazione HTML (definite dai suoi attributi) e `false` in caso contrario.

```js
const input = document.querySelector("input");

input.addEventListener("input", (e) => {
  console.log(e.target.checkValidity())
})
```

In questo esempio selezioniamo l'input dal DOM e aggiungiamo un listener per l'evento `input`. Sappiamo che `e.target` si riferisce all'elemento che ha scatenato l'evento, cioè il nostro input. Con un valore non valido, nella console viene stampato `false`.

## Segnalare l'errore con `reportValidity()`

Una volta saputo che l'input non è valido, possiamo segnalarlo:

```js
const input = document.querySelector("input");

input.addEventListener("input", (e) => {
  if (!e.target.checkValidity()) {
    e.target.reportValidity();
  }
})
```

Il risultato è la comparsa del messaggio di errore predefinito del browser, «Please match the requested format.». L'errore viene segnalato subito, senza aspettare l'invio del form.

## Messaggio personalizzato con `setCustomValidity()`

Il metodo `reportValidity()` comunica al browser soltanto che l'input non è valido: è il browser a decidere **come** spiegare il motivo. Per scegliere il messaggio si usa `setCustomValidity()`, che accetta una stringa con il messaggio di errore da mostrare all'utente.

```js
const input = document.querySelector("input");

input.addEventListener("input", (e) => {
  if (!e.target.checkValidity()) {
    e.target.setCustomValidity(
      "You must use a company email address that ends in @sampleCompany.com"
    );
  }
});
```

Con questo codice l'utente vede il messaggio personalizzato «You must use a company email address that ends in @sampleCompany.com».

Nel sorgente l'esempio si ferma qui. Va però completato (*Integrazione editoriale.*): una volta impostato un messaggio personalizzato, il campo resta **non valido** finché il messaggio non viene azzerato con `setCustomValidity("")`. Per questo il controllo va fatto prima azzerando il messaggio:

```js
input.addEventListener("input", (e) => {
  e.target.setCustomValidity(""); // reset
  if (!e.target.checkValidity()) {
    e.target.setCustomValidity(
      "You must use a company email address that ends in @sampleCompany.com"
    );
  }
});
```

## La proprietà `validity`

Per capire meglio i diversi stati di validità e il motivo per cui una validazione è fallita, si può stampare la proprietà `validity`:

```js
const input = document.querySelector("input");

input.addEventListener("input", (e) => {
  console.log(e.target.validity);
})
```

`validity` è un'istanza dell'oggetto `ValidityState`. Nel browser può apparire così:

```js
ValidityState {
  badInput: false,
  customError: false,
  patternMismatch: true,
  rangeOverflow: false,
  rangeUnderflow: false,
  stepMismatch: false,
  tooLong: false,
  tooShort: false,
  typeMismatch: true,
  valueMissing: false,
  valid: false
}
```

Sono tutte proprietà booleane (`true` o `false`). Due delle più utili:

| Proprietà | Significato |
|---|---|
| `valueMissing` | È `true` quando un campo `required` è stato lasciato vuoto. |
| `patternMismatch` | È `true` quando il valore non corrisponde all'espressione regolare indicata in `pattern`. |

Le altre proprietà sono mostrate nell'esempio ma non spiegate nel sorgente (*Integrazione editoriale.*):

| Proprietà | È `true` quando… |
|---|---|
| `badInput` | il browser non riesce a interpretare il valore (es. lettere in un `type="number"`) |
| `customError` | è stato impostato un messaggio con `setCustomValidity()` |
| `rangeOverflow` / `rangeUnderflow` | il valore supera `max` / è inferiore a `min` |
| `stepMismatch` | il valore non rispetta l'incremento indicato da `step` |
| `tooLong` / `tooShort` | il testo supera `maxlength` / è più corto di `minlength` |
| `typeMismatch` | il valore non ha il formato richiesto dal `type` (es. `email`, `url`) |
| `valid` | **nessuno** degli errori precedenti è presente: il campo è valido | Il consiglio è di sperimentare con gli esempi e di esplorare le diverse proprietà di validità.

## Lo scopo del metodo `preventDefault()`

Ogni evento che si verifica nel DOM ha un **comportamento predefinito**. Per esempio, l'evento `click` su una checkbox ne cambia lo stato, e premere la barra spaziatrice su un pulsante con il focus lo attiva. Il metodo `preventDefault()` dell'oggetto evento **impedisce** che questo comportamento avvenga.

### Esempio: mostrare i caratteri in un altro elemento

Partiamo da un input di testo:

```html
<link rel="stylesheet" href="styles.css">
<label>Enter some characters:
  <input type="text">
</label>
```

Si può scrivere nel campo come ci si aspetta. Ma supponiamo di voler mostrare il carattere digitato in un elemento separato. Aggiungiamo un paragrafo:

```html
<label>Enter some characters:
  <input type="text">
</label>
<p id="output"></p>
```

Ci serve poi l'evento `keydown`, che scatta quando si preme un tasto della tastiera. Non vanno bene `change` e `input`, perché qui servono le informazioni sul tasto premuto.

```js
const input = document.querySelector("input");

input.addEventListener("keydown", (e) => {

})
```

Quando si preme un tasto, mostriamo il carattere nel paragrafo:

```js
const input = document.querySelector("input");
const output = document.getElementById("output");

input.addEventListener("keydown", (e) => {
  output.innerText = `You pressed the ${e.key} key`;
});
```

`e.key` restituisce il valore del tasto premuto, per esempio `a` per il tasto A o `Enter` per il tasto Invio. Con questo codice, digitando nell'input, il carattere compare nel paragrafo.

[GRAFICO / IMMAGINE: campo di testo con sotto il paragrafo «You pressed the a key»]

Però il carattere compare **anche** nell'input, e noi non lo vogliamo. Il comportamento predefinito di `keydown` è proprio quello di scrivere il carattere nel campo: lo evitiamo con `e.preventDefault()`.

```js
const input = document.querySelector("input");
const output = document.getElementById("output");

input.addEventListener("keydown", (e) => {
  e.preventDefault();
  output.innerText = `You pressed the ${e.key} key`;
});
```

Così abbiamo bloccato il comportamento predefinito per implementare una gestione personalizzata dell'evento.

### `preventDefault()` e l'invio dei form

Un altro uso molto comune riguarda l'invio dei form. Di default, inviare un form manda i dati al server e **ricarica la pagina**; `e.preventDefault()` impedisce entrambe le cose.

```js
const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  // rest of code goes here
});
```

> **Attenzione all'accessibilità.** Impedire il comportamento predefinito dà più controllo sull'interazione dell'utente con la pagina, ma il comportamento personalizzato deve offrire le **stesse funzionalità** di quello predefinito.

## Come funziona l'evento `submit`

### I tre modi per inviare un form

1. L'utente fa clic su un pulsante del form con l'attributo `type="submit"`.
2. L'utente preme il tasto Invio in un campo modificabile del form.
3. Con codice JavaScript, tramite i metodi `requestSubmit()` o `submit()` dell'elemento form.

Cosa succede all'invio dipende dagli attributi del form.

### L'attributo `action`

`action` contiene un URL oppure un percorso relativo al dominio corrente, e determina **dove** il form tenta di inviare i dati. Se manca, i dati vengono inviati all'URL della pagina corrente.

Form con `action` impostato su un URL specifico:

```html
<form action="https://freecodecamp.org">
  <input type="number" id="input" placeholder="Enter a number" name="number" />
  <button type="submit">Submit</button>
</form>
```

All'invio, i dati vanno alla home page di freeCodeCamp, dove con ogni probabilità non succederà nulla.

Form con percorso relativo:

```html
<form action="/data">
  <input type="number" id="input" placeholder="Enter a number" name="number" />
  <button type="submit">Submit</button>
</form>
```

Qui l'invio avviene verso il percorso `/data` del dominio corrente; nell'esempio del corso sarebbe `http://127.0.0.1:5500/data`.

### L'attributo `method`

`method` controlla come avviene l'invio e accetta un metodo HTTP standard, come `GET` o `POST`, usato per la richiesta verso l'URL di `action`.

**HTTP** (*Hypertext Transfer Protocol*) è il protocollo usato per trasferire dati sul web. I metodi HTTP definiscono le azioni possibili sulle risorse (`GET`, `POST`, `PUT`, `DELETE`, ecc.); saranno approfonditi in lezioni future.

Se `method` non è impostato, il form usa per default una richiesta **`GET`**. `GET` serve a recuperare dati da una risorsa senza modificarla, e di solito i parametri vengono aggiunti all'URL sotto forma di *query string*. I dati del form sono codificati nell'URL come coppie `nome=valore` e accodati all'URL di `action` come parametri di query. Per esempio, inviando il form precedente con il valore `3342` si fa una richiesta `GET` all'URL `http://127.0.0.1:5500/data?number=3342`.

### Inviare dati con `POST`

`GET` è ideale per qualcosa come un form di ricerca, in cui l'utente interroga dei dati. Per **inviare nuovi dati** (per esempio in un form di registrazione) il metodo idiomatico è `POST`, usato per inviare dati al server allo scopo di creare o aggiornare una risorsa.

```html
<form action="/data" method="POST">
  <input type="number" id="input" placeholder="Enter a number" name="number" />
  <button type="submit">Submit</button>
</form>
```

Con una richiesta `POST` si può includere un **corpo** (*body*) con i dati. A differenza di `GET`, i dati non vengono aggiunti all'URL: il form invia la richiesta a `http://127.0.0.1:5500/data` e i dati si trovano nel corpo della richiesta, sempre come dati di form codificati nell'URL.

I **dati di form codificati nell'URL** (*URL-encoded*) sono dati convertiti in una stringa di coppie chiave-valore, come `name=John+Doe&email=john%40example.com`, in cui i caratteri speciali sono sostituiti da versioni codificate per essere trasmessi in sicurezza sul web. Se ne parlerà in lezioni future.

### L'attributo `enctype`

Se non si vuole inviare il payload codificato nell'URL, l'elemento `form` accetta l'attributo `enctype`, che indica il **tipo di codifica** dei dati. I valori ammessi sono tre:

| Valore | Significato |
|---|---|
| `application/x-www-form-urlencoded` | Valore predefinito: i dati sono inviati come corpo codificato nell'URL. |
| `text/plain` | I dati sono inviati in testo semplice, come coppie `nome=valore` separate da a capo. |
| `multipart/form-data` | Pensato specificamente per i form che prevedono il caricamento di file. |

In questa lezione abbiamo visto le basi dell'invio dei form; in lezioni future si approfondirà il lavoro con i form e la loro interazione con il server.
