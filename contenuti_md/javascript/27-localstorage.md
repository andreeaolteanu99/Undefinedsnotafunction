# localStorage e archiviazione lato client

## CRUD: le quattro operazioni dell'archiviazione persistente

**CRUD** è l'acronimo di *Create, Read, Update, Delete* (creare, leggere, aggiornare, eliminare): sono le quattro operazioni dell'**archiviazione persistente**, cioè il salvataggio dei dati in modo che restino disponibili anche dopo lo spegnimento o il riavvio del dispositivo. Capire come funzionano è fondamentale nello sviluppo web, perché è la base per lavorare con i database e costruire applicazioni in cui gli utenti aggiungono, visualizzano, modificano ed eliminano dati.

| Operazione | Significato | Esempio |
|---|---|---|
| **Create** | Creare nuovi dati. | Un utente aggiunge un nuovo post a un blog. |
| **Read** | Recuperare dati da un database. | Aprire un post o visualizzare il proprio profilo. |
| **Update** | Modificare dati esistenti. | Modificare un post o le informazioni del profilo. |
| **Delete** | Rimuovere dati. | Eliminare un post o un account. |

CRUD si usa con i database, con l'interfaccia utente e con le **API RESTful**: un insieme di convenzioni per costruire servizi web che permettono al client di interagire con un database o un sistema back-end eseguendo operazioni CRUD tramite metodi HTTP standard.

**HTTP** (*Hypertext Transfer Protocol*) è il fondamento della comunicazione dei dati sul web; i suoi metodi definiscono le azioni possibili sulle risorse. Corrispondenza con CRUD (API RESTful e HTTP saranno approfondite in lezioni future):

| Metodo HTTP | Uso |
|---|---|
| `POST` | Creare una nuova risorsa. |
| `GET` | Recuperare/leggere dati. |
| `PUT` | Aggiornare una risorsa sostituendola per intero. |
| `PATCH` | Aggiornare una risorsa in parte. |
| `DELETE` | Rimuovere una risorsa. |

Esempio di operazioni CRUD con un semplice array:

```js
let items = [];

// Create
function createItem(item) {
  items.push(item);
}

// Read
function readItems() {
  return items;
}

// Update
function updateItem(index, newItem) {
  items[index] = newItem;
}

// Delete
function deleteItem(index) {
  items.splice(index, 1);
}

// Example Usage
createItem('Book');
console.log(readItems()); // ['Book']

updateItem(0, 'Magazine');
console.log(readItems()); // ['Magazine']

deleteItem(0);
console.log(readItems()); // []
```

Si crea un elemento con `push`, si leggono gli elementi restituendo l'array, si aggiorna modificando l'elemento a un dato indice, si elimina con `splice()`. È una rappresentazione di base di come funzionano le operazioni CRUD a livello concettuale.

## `localStorage` e i metodi principali

La **Web Storage API** offre ai browser un meccanismo per memorizzare **coppie chiave-valore** direttamente nel browser, così le informazioni restano utilizzabili tra ricaricamenti di pagina e sessioni diverse. I due componenti principali sono `localStorage` e `sessionStorage`.

- **`localStorage`**: i dati persistono anche dopo la chiusura della finestra del browser o l'aggiornamento della pagina, e restano disponibili finché non vengono rimossi esplicitamente dall'applicazione o dall'utente.
- **`sessionStorage`**: vedi la sezione dedicata più avanti.

Usi comuni di `localStorage`: salvare impostazioni dell'utente (tema, lingua), ricordare i dati di un form tra sessioni del browser, e fare **caching** di piccole informazioni per migliorare le prestazioni delle app. Il *caching* consiste nel memorizzare dati usati di frequente in un'area temporanea (la *cache*), in modo che le richieste successive siano servite più rapidamente, senza ricalcolare o recuperare i dati da una fonte più lenta come un database o un server esterno.

### Metodi principali

| Metodo | Funzione |
|---|---|
| `setItem(chiave, valore)` | Salva una coppia chiave-valore. |
| `getItem(chiave)` | Recupera il valore di una chiave. |
| `removeItem(chiave)` | Rimuove un elemento tramite la sua chiave. |
| `clear()` | Cancella tutti i dati. |

```js
localStorage.setItem('username', 'JaneDoe');

let username = localStorage.getItem('username');
console.log(username); // JaneDoe

localStorage.removeItem('username');

localStorage.clear();
```

Esempio: salvare il tema preferito dall'utente.

```js
// Store the user's theme preference
localStorage.setItem('theme', 'dark');

// Retrieve the stored theme preference
const userTheme = localStorage.getItem('theme');
console.log(userTheme); // 'dark'

// Remove the theme preference
localStorage.removeItem('theme');

// Clear all localStorage data
localStorage.clear();
```

Si salva la scelta del tema (`dark`), la si recupera e la si stampa, infine si mostra come rimuovere un elemento specifico o cancellare tutti i dati.

`localStorage` è molto utile per piccole quantità di dati che devono persistere tra una sessione e l'altra, ma **non va usato per informazioni sensibili**, come le password, perché può comportare rischi di sicurezza.

`localStorage` memorizza solo **stringhe**: per salvare oggetti o array bisogna convertirli con `JSON.stringify()` e, in lettura, riconvertirli con `JSON.parse()` (*Integrazione editoriale.*):

```js
const settings = { theme: "dark", fontSize: 16 };

localStorage.setItem("settings", JSON.stringify(settings));

const saved = JSON.parse(localStorage.getItem("settings"));
console.log(saved.theme); // "dark"
```

## `sessionStorage` e i metodi principali

`sessionStorage` memorizza i dati per la durata della **sessione della pagina**: i dati restano disponibili finché la scheda o la finestra del browser è aperta e vengono cancellati non appena l'utente la chiude. È ideale quando i dati servono solo per una singola sessione, come mantenere i dati di un form durante la navigazione o memorizzare uno stato temporaneo durante un processo di checkout.

Come `localStorage`, usa coppie chiave-valore e **gli stessi metodi**: l'unica vera differenza è per quanto tempo i dati vengono conservati.

```js
sessionStorage.setItem('cart', '3 items');

let cart = sessionStorage.getItem('cart');
console.log(cart); // Outputs: '3 items'

sessionStorage.removeItem('cart');

sessionStorage.clear();
```

Esempio completo:

```js
// Store data in sessionStorage
sessionStorage.setItem('currentUser', 'JohnDoe');

// Retrieve the stored data
const user = sessionStorage.getItem('currentUser');
console.log(user); // 'JohnDoe'

// Remove a specific key from sessionStorage
sessionStorage.removeItem('currentUser');

// Clear all sessionStorage data
sessionStorage.clear();
```

Si salva il nome dell'utente corrente (`JohnDoe`), lo si recupera e lo si mostra, si rimuove l'elemento associato alla chiave `currentUser` e infine si cancellano tutti i dati di `sessionStorage`. La differenza chiave da `localStorage`: quando l'utente chiude la scheda, tutti i dati di sessione vanno persi.

Scenari utili:

- dati temporanei come le voci di un form in un processo a più pagine;
- selezioni o preferenze temporanee che non devono persistere tra le sessioni;
- stato in una *single-page application* che non serve ricordare dopo la chiusura della scheda.

## Cookie

I **cookie** (*web cookie* o *browser cookie*) sono piccoli dati che un server invia al browser dell'utente. Vengono memorizzati sul dispositivo e rimandati al server a ogni richiesta successiva. Sono essenziali perché le applicazioni web mantengano lo stato e ricordino le informazioni dell'utente, soprattutto perché HTTP è un protocollo **senza stato** (*stateless*). Possono contenere preferenze, dati di sessione o informazioni di tracciamento.

I cookie sono sempre coppie **nome-valore**. Per esempio un cookie con l'ID di sessione: `sessionId=abc123` (chiave `sessionId`, valore `abc123`). A ogni comunicazione con il server, il browser invia questi cookie come coppie nome-valore.

### Come vengono impostati e inviati

Quando un utente visita un sito, il server può inviare uno o più cookie al browser includendo l'intestazione (*header*) `Set-Cookie` nella risposta HTTP. Un *header* è una coppia chiave-valore che fornisce informazioni aggiuntive su una richiesta o risposta HTTP. Una volta impostati, il browser li memorizza e li include automaticamente nell'header `Cookie` di ogni richiesta successiva allo stesso dominio: il server può così leggerli per mantenere le sessioni o ricordare le preferenze.

```
Set-Cookie: sessionId=abc123; Expires=Wed, 21 Oct 2021 07:28:00 GMT; Secure; HttpOnly
```

Nelle richieste successive allo stesso server il browser include:

```
Cookie: sessionId=abc123
```

Il server può leggere il cookie e usare l'ID di sessione per recuperare informazioni sull'utente, per esempio se ha effettuato l'accesso.

### Tipi di cookie

| Tipo | Descrizione |
|---|---|
| **Cookie di sessione** | Durano solo quanto la sessione dell'utente sul sito: alla chiusura del browser o della scheda vengono eliminati. Tipici per mantenere l'utente connesso durante la visita. |
| **Cookie persistenti** | Hanno una data di scadenza e restano sul dispositivo fino a quella data. Spesso usati per ricordare preferenze o dati di accesso tra sessioni. |
| **Cookie Secure** | Vengono inviati solo tramite HTTPS, così un malintenzionato non può intercettarli in transito. |
| **Cookie HttpOnly** | Non sono accessibili né modificabili da JavaScript nel browser, quindi più sicuri contro gli attacchi XSS. |

Gli attacchi **XSS** (*cross-site scripting*) avvengono quando un malintenzionato inietta script dannosi in una pagina vista da altri utenti: gli script vengono eseguiti nel browser della vittima e possono rubare cookie e dati di sessione o compiere azioni dannose a sua insaputa. Con `HttpOnly` i cookie sono protetti dall'accesso via JavaScript, riducendo questo rischio.

### Creare ed eliminare cookie con JavaScript

I cookie si creano tramite le risposte del server con l'header `Set-Cookie`, oppure con JavaScript tramite `document.cookie`:

```js
document.cookie = "username=JohnDoe; expires=Fri, 31 Dec 2021 23:59:59 GMT; path=/";
```

Il comando imposta un cookie `username` con valore `"JohnDoe"` che scade a fine 2021. Per aggiornare un cookie esistente basta impostarlo di nuovo con un nuovo valore. Per **eliminarlo** si imposta la data di scadenza nel passato:

```js
document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
```

### Memorizzare dati arbitrari nei cookie

Nei cookie si possono salvare anche strutture dati più complesse, per esempio con JSON:

```js
const userData = {
  name: "John Doe",
  age: 30,
  role: "admin"
};

document.cookie = "userInfo=" + JSON.stringify(userData) + "; path=/";
```

Si crea un oggetto, lo si converte in stringa JSON e lo si salva in un cookie. Per recuperarlo si trasforma la stringa in oggetto con `JSON.parse()`.

Di norma i cookie sono impostati dal server tramite header HTTP, per esempio:

```
Set-Cookie: username=John Doe; expires=Thu, 31 Dec 2024 6:00:00 IST; path=/
```

Si possono però impostare direttamente nel browser con JavaScript, utile per dati che non devono essere subito inviati al server.

**Limiti:** i cookie hanno una dimensione massima di circa **4 KB**, e salvarne troppi può rallentare l'app. Inoltre, i cookie vengono inviati a ogni richiesta HTTP, quindi grandi quantità di dati aumentano il traffico di rete.

## Schemi negativi dell'archiviazione lato client

L'archiviazione lato client permette ai siti di salvare dati sul dispositivo dell'utente, ma può essere usata in modo scorretto.

- **Tracciamento eccessivo con i cookie.** I siti usano i cookie per tracciare le interazioni dell'utente e costruire una cronologia delle sue attività digitali, per la pubblicità mirata; ciò solleva importanti questioni di privacy. Esempio:

  ```js
  document.cookie = "userID=123; path=/; expires=Thu, 18 Dec 2024 6:00:00 UTC";
  ```

  Il cookie `userID` con valore `123` viene inviato a ogni richiesta al sito, permettendo di seguire le azioni dell'utente. Sembra innocuo, ma se centinaia di siti condividessero queste informazioni si otterrebbe un quadro molto dettagliato della vita online e delle scelte di una persona.

- **Browser fingerprinting.** Usa informazioni lato client per creare un'"impronta" unica del browser: versione del browser, plugin installati, risoluzione dello schermo e altri dati permettono di identificare univocamente l'utente.

  ```js
  let fingerprintExample = navigator.userAgent + screen.width + screen.height;
  console.log(fingerprintExample);
  ```

  Il codice combina lo *user agent* del browser con le dimensioni dello schermo. È un esempio elementare: i metodi reali sono molto più complessi e possono essere molto accurati.

- **Dati sensibili in `localStorage`.** Alcuni siti lo usano per salvare informazioni sensibili in modo insicuro:

  ```js
  localStorage.setItem('userPassword', 'someonesPasswordHere');
  ```

  Salvare una password in `localStorage` è un serio rischio di sicurezza: i dati non sono cifrati e sono facilmente accessibili.

L'archiviazione lato client offre molti vantaggi, ma va usata con responsabilità, tenendo sempre presenti privacy e sicurezza dei dati degli utenti.

## IndexedDB

**IndexedDB** è uno strumento per memorizzare dati strutturati nel browser, integrato nei browser moderni, che permette alle app web di salvare e recuperare in modo efficiente oggetti JavaScript. A differenza di `localStorage`, limitato alle stringhe, IndexedDB può memorizzare oggetti JavaScript, file e praticamente ogni altro tipo di dato: è adatto alle applicazioni che lavorano con strutture dati grandi e complesse.

### Aprire un database

```js
let request = indexedDB.open("Sample DB", 1);

request.onerror = function(event) {
  console.log("Error opening database");
};

request.onsuccess = function(event) {
  let db = event.target.result;
  console.log("Database opened successfully");
};
```

Si apre un database di nome `"Sample DB"` con versione 1, con due callback: una per gli errori e una per l'apertura riuscita. L'oggetto `db` ottenuto nella callback di successo serve per interagire con il database. Negli strumenti per sviluppatori del browser (sezione *Application*) si vede il database "Sample DB" nella sezione IndexedDB.

### Object store

Gli **object store** sono simili alle tabelle dei database tradizionali e contengono i dati veri e propri.

```js
let request = indexedDB.open("Sample DB", 1);

request.onupgradeneeded = function(event) {
  let db = event.target.result;
  let objectStore = db.createObjectStore("customers", { keyPath: "id" });
};
```

Si crea un object store `"customers"` con `"id"` come *key path*, che funziona come la chiave primaria di un database tradizionale: identifica in modo univoco ogni record.

### Aggiungere dati

`db` rappresenta l'istanza del database IndexedDB.

```js
let transaction = db.transaction(["customers"], "readwrite");
let objectStore = transaction.objectStore("customers");
let request = objectStore.add({ id: 1, name: "John Doe", email: "john@example.com" });

request.onerror = function(event) {
  console.log("Error adding data");
};

request.onsuccess = function(event) {
  console.log("Data added successfully");
};
```

Si avvia una **transazione** (il modo per raggruppare le operazioni sul database), si ottiene un riferimento all'object store e si aggiungono i dati.

### Recuperare dati

```js
let transaction = db.transaction(["customers"]);
let objectStore = transaction.objectStore("customers");
let request = objectStore.get(1);

request.onerror = function(event) {
  console.log("Error retrieving data");
};

request.onsuccess = function(event) {
  console.log("Customer:", request.result);
};
```

Si recupera il cliente con `id` uguale a 1 dall'object store `"customers"`.

### Asincronia e curva di apprendimento

Una caratteristica chiave di IndexedDB è che è **asincrono**: le operazioni non bloccano il thread principale dell'applicazione, che resta reattiva anche con grandi quantità di dati. Ha però una curva di apprendimento più ripida rispetto alle API di archiviazione più semplici, il che può essere difficile per i principianti; per applicazioni che gestiscono grandi quantità di dati strutturati lato client offre capacità ineguagliate.

## Cache API

La **Cache API** serve a memorizzare richieste e risposte di rete, rendendo le applicazioni web più efficienti e capaci di funzionare anche offline. Fa parte della più ampia **Service Worker API** ed è fondamentale per creare **Progressive Web App (PWA)** che funzionano con connessioni inaffidabili o lente.

Concetti di base:

- **Richiesta di rete**: richiesta fatta da un browser o da un'applicazione a un server per recuperare dati o risorse via Internet. Visitando un sito, il browser invia una richiesta al server web per ottenere i file (HTML, immagini, video…) necessari a mostrare la pagina.
- **Service worker**: speciale file JavaScript eseguito in background, separato dal thread principale del browser. Fa da intermediario tra la pagina e la rete: può intercettare le richieste di rete, mettere in cache le risorse e gestire notifiche push e sincronizzazione in background.
- **PWA**: applicazione web che usa tecnologie moderne per offrire un'esperienza simile a un'app nativa. È progettata per funzionare in modo affidabile su qualsiasi dispositivo, a prescindere dalla rete, e può essere usata da browser o installata sul dispositivo come un'app tradizionale.

La Cache API è un meccanismo di archiviazione di oggetti `Request` e `Response`. Quando si fa una richiesta al server, l'applicazione può salvare la risposta e recuperarla in seguito dalla cache invece di fare una nuova richiesta: si riducono i tempi di caricamento, si risparmia banda e si migliora l'esperienza utente. Il browser fornisce un'area chiamata **CacheStorage** in cui salvare coppie chiave-valore di richieste e relative risposte. Con l'header `Cache-Control` si può specificare per quanto tempo una risorsa resta in cache e se debba essere riconvalidata o servita direttamente dalla cache. Si possono così costruire applicazioni *offline-first*: una PWA, per esempio, può servire risorse dalla cache quando l'utente è offline.

### Cache e service worker insieme

Il *caching* consiste nel memorizzare copie di file in un'area temporanea per accedervi più rapidamente. Visitando un sito, il browser può salvare in locale alcuni file (immagini, CSS, JavaScript): alla visita successiva li carica dal dispositivo invece di richiederli al server, e il sito si carica più velocemente.

Le PWA sono app web che offrono un'esperienza simile a quella di un'app: possono funzionare offline, inviare notifiche push ed essere installate sulla schermata iniziale di un dispositivo mobile o su un computer. Alla prima visita, il service worker può mettere in cache i file importanti. L'utente può continuare a usare l'app offline e, quando torna online, le modifiche in sospeso possono essere sincronizzate con il server. La combinazione di cache e service worker permette alle app web di offrire un'esperienza veloce e affidabile anche con una rete scadente.
