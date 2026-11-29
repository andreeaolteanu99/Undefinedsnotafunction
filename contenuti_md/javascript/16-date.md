# Date

## L'oggetto `Date`

Lavorare con date e orari in JavaScript non è sempre stato semplice. In un progetto professionale si usa spesso una libreria che risolve molti di questi problemi, ma ci saranno occasioni in cui servirà l'oggetto `Date` predefinito del linguaggio.

`Date` è un oggetto predefinito che permette di lavorare con date e orari. Questa è la sintassi di base per crearne uno:

```js
const now = new Date();
```

La parola chiave `new` crea una nuova **istanza** dell'oggetto `Date`, assegnata alla variabile `now`. Stampando `now` nella console si vedono data e ora correnti, in base all'orologio di sistema del computer su cui gira il codice.

```js
const now = new Date();
console.log(now); // es.: Sun Sep 29 2024 14:30:00 GMT-0700 (Pacific Daylight Time)
```

Per l'ora viene usato il formato a 24 ore (il cosiddetto "orario militare"): `14:30` significa le 2:30 del pomeriggio. `GMT-0700` è lo scostamento (*offset*) del fuso orario, mentre *Pacific Daylight Time* è il nome del fuso orario.

> *Integrazione editoriale.* L'output d'esempio non era conservato nel sorgente: quello riportato è ricostruito dalla descrizione (ora `14:30`, offset `GMT-0700`, fuso *Pacific Daylight Time*). L'output reale dipende dalla data e dal fuso orario del proprio computer.

## Creare una data con un valore specifico

Si può creare un oggetto `Date` a partire da una stringa che rappresenta la data:

```js
const dateFromString = new Date("July 4, 1776 12:00:00");

console.log(dateFromString);
```

Oppure si possono passare **anno, mese, giorno, ora, minuti, secondi e millisecondi** come argomenti, in quest'ordine:

```js
const dateFromArguments = new Date(1776, 6, 4, 12, 0, 0, 0);

console.log(dateFromArguments);
```

È utile quando serve lavorare con una data e un'ora precise invece che con quelle correnti. Attenzione: il mese è a base zero (vedi `getMonth()` più sotto), per cui `6` indica luglio.

## Ottenere l'istante corrente con `Date.now()`

Il metodo `Date.now()` restituisce il numero di **millisecondi trascorsi dal 1° gennaio 1970, 00:00:00 UTC**. Questo istante è noto come **Unix epoch time**.

L'epoch time è un modo comune di rappresentare date e orari nei sistemi informatici perché è un intero, facile da memorizzare e manipolare. **UTC** sta per *Universal Time Coordinated* ed è lo standard di riferimento con cui il mondo regola gli orologi.

## Ottenere le parti di una data

### `getDate()`

Restituisce il **giorno del mese**:

```js
const now = new Date();
const date = now.getDate();
console.log(date);
```

Si crea un'istanza di `Date` assegnata a `now`, si chiama `getDate` e si assegna il risultato a `date`, che viene stampato: l'output è il giorno del mese corrente. `getDate` restituisce un intero tra 1 e 31; se la data non è valida restituisce `NaN` (*Not a Number*).

### `getMonth()`

Restituisce il mese:

```js
const now = new Date();
const month = now.getMonth();
console.log(month);
```

Il mese è **a base zero**: gennaio è `0`, febbraio è `1` e così via. Se il mese non è valido restituisce `NaN`.

### `getFullYear()`

Restituisce l'anno completo:

```js
const now = new Date();
const year = now.getFullYear();
console.log(year);
```

Se l'anno non è valido restituisce `NaN`.

### Altri metodi

`Date` offre molti altri metodi, tra cui `getHours`, `getMinutes`, `getSeconds` e così via. Il sorgente invita a esplorarli nella documentazione di Mozilla (MDN) o in altre risorse.

| Metodo | Restituisce | Intervallo |
|---|---|---|
| `getDate()` | giorno del mese | 1-31 |
| `getMonth()` | mese | 0-11 (gennaio = 0) |
| `getFullYear()` | anno completo | — |

## Formattare le date

Esistono diversi modi di formattare una data. Qui si vedono `toString()`, `toISOString()` e `toLocaleDateString()`.

Ripartiamo da come appare un oggetto `Date`:

```js
const date = new Date();
console.log(date);
```

La console mostra data e ora correnti in base alle impostazioni di sistema dell'utente. Un esempio di output:

```
Sun Sep 29 2024 19:45:37 GMT-0700 (Pacific Daylight Time)
```

Usando il metodo `toString()` sull'oggetto `date` si ottiene lo stesso output.

### `toISOString()`

Formatta la data nel formato ISO esteso (**ISO 8601**), uno standard internazionale per rappresentare date e orari. Il formato è `YYYY-MM-DDTHH:mm:ss.sssZ`.

```js
const date = new Date();
console.log(date.toISOString());
```

Esempio di output:

```
2024-09-30T02:47:20.292Z
```

### `toLocaleDateString()`

Formatta la data in base alla **lingua/località (locale)** dell'utente:

```js
const date = new Date();
console.log(date.toLocaleDateString());
```

Esempio di output:

```
9/29/2024
```

Il metodo accetta due parametri opzionali: `locales` e `options`.

**`locales`** è una stringa che indica la località da usare: per esempio `en-US` per l'inglese (Stati Uniti) o `fr-FR` per il francese (Francia). Se non lo si passa, si usa la località predefinita.

```js
const date = new Date();
console.log(date.toLocaleDateString("fr-FR"));
```

**`options`** è un oggetto che permette di specificare il formato della stringa della data:

```js
const date = new Date();
const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
};
console.log(date.toLocaleDateString("en-GB", options));
```

Qui si indicano come località l'inglese (Gran Bretagna) e si chiede di includere giorno della settimana, anno, mese e giorno in forma estesa. Esempio di output:

```
Sunday, 29 September 2024
```

Questi sono solo alcuni dei modi di formattare le date: esistono molti altri metodi e librerie, ma `toISOString()` e `toLocaleDateString()` sono un buon punto di partenza.

### Riepilogo dei formati

| Metodo | Risultato (esempio) |
|---|---|
| `toString()` | `Sun Sep 29 2024 19:45:37 GMT-0700 (Pacific Daylight Time)` |
| `toISOString()` | `2024-09-30T02:47:20.292Z` |
| `toLocaleDateString()` | `9/29/2024` |
| `toLocaleDateString("en-GB", options)` | `Sunday, 29 September 2024` |
