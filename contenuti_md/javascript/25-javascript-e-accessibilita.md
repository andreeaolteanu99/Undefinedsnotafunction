# JavaScript e accessibilità

## Rendere accessibili i contenuti dinamici e interattivi

Semantica HTML e attributi ARIA rendono accessibili i contenuti. Nelle applicazioni reali, però, i contenuti raramente sono statici: le pagine si aggiornano dinamicamente tramite JavaScript. Quando succede, bisogna fare in modo che i cambiamenti si riflettano anche nell'HTML, così che gli **screen reader** (lettori di schermo) possano comunicare correttamente il nuovo stato. Altrimenti chi usa tecnologie assistive potrebbe non accorgersi che qualcosa è cambiato, oppure ricevere informazioni obsolete o fuorvianti.

Esempio tipico: un pulsante che apre e chiude un menu a discesa.

```html
<button id="menuButton" aria-expanded="false" aria-controls="menuList">
  Menu
</button>

<ul id="menuList" hidden>
  <li>List item 1</li>
  <li>List item 2</li>
</ul>
<script src="index.js"></script>
```

```js
const button = document.getElementById("menuButton");
const menu = document.getElementById("menuList");

button.addEventListener("click", () => {
  const expanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!expanded));
  menu.hidden = expanded;
});
```

L'HTML definisce un pulsante che controlla un menu: `aria-expanded` indica se il menu è aperto e `aria-controls` lo collega al menu tramite il suo `id`. Il JavaScript, a ogni clic, inverte il valore di `aria-expanded` e aggiorna la proprietà `hidden` del menu. In questo modo visibilità e informazioni di accessibilità restano sincronizzate, e sia chi vede la pagina sia chi usa uno screen reader sa se il menu è aperto o chiuso.

**Regola pratica:** quando il JavaScript cambia lo stato di un elemento, bisogna aggiornare anche gli attributi ARIA pertinenti, perché le tecnologie assistive riflettano ciò che c'è davvero sullo schermo.

## L'attributo `aria-expanded`

`aria-expanded` indica se un controllo è **espanso** o **compresso**. Si usa con widget richiudibili come menu, accordion e altri *disclosure widget* che controllano la visibilità di un contenuto. Vale `true` se il controllo è espanso, `false` se è compresso. Permette agli utenti di screen reader di capire lo stato corrente del controllo.

L'attributo va applicato all'**elemento interattivo che attiva/disattiva** il widget: se un pulsante apre un menu, `aria-expanded` va sul pulsante.

```html
<button aria-expanded="true">Menu</button>   <!-- menu espanso -->
<button aria-expanded="false">Menu</button>  <!-- menu compresso -->
```

- Sull'elemento di controllo `aria-expanded` deve avere **sempre** il valore `true` o `false`.
- Il valore iniziale dipende dalla visibilità predefinita del menu: espanso di default → `true`; compresso di default → `false`.
- Il valore va aggiornato dinamicamente con JavaScript mentre l'utente interagisce con l'elemento.

### Collegare il controllo al suo contenuto

Insieme ad `aria-expanded` si possono usare `aria-controls` e `aria-owns` per stabilire una connessione programmatica tra l'elemento di controllo e quello controllato.

#### `aria-controls`

Indica l'elemento controllato: il suo valore è l'`id` di quell'elemento (nell'esempio, la lista del menu).

```html
<button aria-expanded="false" aria-controls="menu1">Menu</button>
<ul id="menu1" hidden>
  <li>...</li>
  <li>...</li>
</ul>
```

```js
const button = document.querySelector('button');
const menu = document.getElementById(button.getAttribute('aria-controls'));

button.addEventListener('click', () => {
  const expanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!expanded));
  menu.hidden = expanded;
});
```

[GRAFICO / IMMAGINE: pulsante «Menu» blu con sotto la lista a discesa a bordo grigio, mostrata/nascosta al clic]

Nell'esempio la lista **segue immediatamente** il pulsante che la controlla. Per i controlli espandibili è la soluzione migliore: il contenuto espanso dovrebbe seguire subito, nel DOM, l'elemento che lo controlla. Così gli utenti di screen reader non devono cercarlo, e gli utenti da tastiera navigano più facilmente tra i controlli interattivi al suo interno.

#### `aria-owns`

Se non è possibile mettere il contenuto espanso subito dopo l'elemento di controllo, `aria-owns` permette di spostarlo *virtualmente* dopo il controllo nell'**albero di accessibilità**: le tecnologie assistive si comportano come se il contenuto fosse subito dopo il controllo nel DOM.

```html
<button aria-owns="menu1" aria-expanded="true">Menu</button>
<main>
  <!-- an entire page worth of content --->
</main>
<ul id="menu1">
  <li>...</li>
  <li>...</li>
</ul>
```

```js
const button = document.querySelector('button');
const menu = document.getElementById(button.getAttribute('aria-owns'));

button.addEventListener('click', () => {
  const expanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!expanded));
  menu.hidden = expanded;
});

// Close the menu if user clicks outside
document.addEventListener('click', (e) => {
  if (!button.contains(e.target) && !menu.contains(e.target)) {
    button.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
  }
});
```

`aria-owns` ha però degli svantaggi:

- crea **verbosità inutile** per gli utenti di screen reader, perché la maggior parte legge ad alta voce tutto il contenuto espanso non appena si apre;
- **non cambia l'ordine di tabulazione**: gli utenti da tastiera potrebbero dover scorrere con Tab tutti gli altri controlli della pagina prima di arrivare al contenuto espanso, a meno di gestire l'ordine con JavaScript.

L'ideale è mettere il contenuto espandibile subito dopo il controllo e usare `aria-owns` solo nel caso peggiore. Se proprio serve, va testato con attenzione con un'ampia gamma di screen reader e browser.

#### Tenere `aria-expanded` sincronizzato

Sia con `aria-controls` sia con `aria-owns`, il valore di `aria-expanded` deve continuare a essere aggiornato a ogni espansione/compressione.

### Riepilogo

`aria-expanded` indica se un controllo è espanso o compresso, un'informazione essenziale per gli utenti di screen reader su menu, accordion e widget simili. Usato correttamente, rende l'esperienza intuitiva per tutti.

## L'attributo `aria-live`

`aria-live` crea una **live region** (regione "viva") nella pagina, usata per notificare agli utenti di screen reader i cambiamenti dinamici di contenuto non appena avvengono. Usi tipici:

- messaggi mostrati dopo un'azione (errori, conferme);
- contenuti che si aggiornano periodicamente (ticker, marquee, timer a conto alla rovescia);
- messaggi generali di stato (aggiornamenti su un processo).

Il punto di lettura di uno screen reader può essere in un solo posto alla volta: se il focus è altrove, l'utente non nota il cambiamento. Chi vede la pagina può invece scorrerla tutta con lo sguardo. Le live region notificano automaticamente i cambiamenti, evitando che si perdano aggiornamenti importanti.

I valori possibili sono tre, in base alla priorità dell'informazione.

| Valore | Priorità | Comportamento |
|---|---|---|
| `assertive` | Più alta | L'aggiornamento è molto importante: lo screen reader **interrompe** l'annuncio in corso per leggerlo subito. |
| `polite` | Media | L'aggiornamento non è urgente: lo screen reader attende la fine dell'annuncio corrente (o che l'utente smetta di digitare). |
| `off` | Più bassa | L'aggiornamento non viene annunciato, a meno che il contenuto sia in un elemento con il focus da tastiera. |

### Il valore `assertive`

Le interruzioni possono essere molto fastidiose: va usato solo per notifiche **critiche o urgenti**.

```html
<div class="session-warning" aria-live="assertive">
  <p>Your session will expire in 30 seconds.</p>
</div>
```

```js
document.addEventListener("DOMContentLoaded", () => {
  const warning = document.querySelector(".session-warning");

  setTimeout(() => {
    warning.classList.add("visible");
  }, 100);

  setTimeout(() => {
    warning.classList.add("fade-out");
  }, 8000);

  warning.addEventListener("transitionend", () => {
    if (warning.classList.contains("fade-out")) {
      warning.remove();
    }
  });
});
```

Il CSS dell'esempio (riquadro giallo `#ffcc00` con `opacity: 0` e `transition`; le classi `.visible` e `.fade-out` lo fanno comparire e scomparire con dissolvenza) è puramente grafico. Il codice mostra l'avviso dopo 100 ms, lo fa sparire dopo 8 secondi e, a transizione finita (`transitionend`), rimuove l'elemento dal DOM.

[GRAFICO / IMMAGINE: riquadro giallo con il messaggio «Your session will expire in 30 seconds.»]

### Il valore `polite`

È il valore più usato: l'aggiornamento non è urgente e può attendere.

```html
<div class="upload-success" aria-live="polite">
  <p>File successfully uploaded</p>
</div>
```

Lo script dell'esempio è identico a quello precedente (con la variabile `success` al posto di `warning`, sul riquadro verde `#4caf50` con la classe `.upload-success`).

[GRAFICO / IMMAGINE: riquadro verde con il messaggio «File successfully uploaded»]

### Il valore `off`

Priorità minima: l'aggiornamento non viene annunciato a meno che il contenuto sia in un elemento con il focus da tastiera. In pratica non si usa quasi mai: il caso d'uso è molto ristretto e non è implementato in modo coerente (se lo è) dagli screen reader. Se servono live region, conviene usare `polite` per tutto tranne i messaggi critici, che richiedono `assertive`.

### Live region predefinite dai ruoli ARIA

`aria-live` **non è necessario** se l'informazione aggiornata è in un elemento con ruolo ARIA `alert`, `log`, `marquee`, `status` o `timer`: questi ruoli hanno già valori predefiniti di `aria-live`. Il valore predefinito si può comunque cambiare impostando `aria-live` esplicitamente sull'elemento.

### Scegliere il valore giusto

- Aggiornamenti urgenti → `assertive`, ma solo se lo sono davvero, perché le interruzioni improvvise possono disorientare e peggiorare l'esperienza.
- Aggiornamenti che possono attendere la fine dell'attività corrente → `polite`.

Con `aria-live` le tecnologie assistive sanno quando il contenuto cambia dinamicamente, e gli utenti con disabilità restano informati in base alla priorità degli annunci.

## Stati ARIA comuni nei controlli personalizzati

Gli elementi semantici dei form (`input`, `select`, `textarea`, `button`, `fieldset`) hanno stati incorporati comunicati alle tecnologie assistive: per esempio `disabled` per disabilitare un pulsante o `checked` per indicare una checkbox selezionata. Per i **controlli personalizzati** servono invece gli attributi ARIA per comunicarne lo stato.

### `aria-selected`

Indica che un elemento è selezionato. Si usa su controlli personalizzati come interfacce a schede (tab), *listbox* e griglie.

```html
<div role="tablist">
  <button role="tab" aria-selected="true">Tab 1</button>
  <button role="tab" aria-selected="false">Tab 2</button>
  <button role="tab" aria-selected="false">Tab 3</button>
</div>
```

```js
document.addEventListener("click", (event) => {
  const clickedTab = event.target.closest('[role="tab"]');
  if (!clickedTab) return;

  const tablist = clickedTab.closest('[role="tablist"]');
  const tabs = tablist.querySelectorAll('[role="tab"]');

  tabs.forEach((tab) => {
    const isSelected = tab === clickedTab;
    tab.setAttribute("aria-selected", isSelected);
    tab.tabIndex = isSelected ? 0 : -1;
  });
});

document.addEventListener("keydown", (event) => {
  const activeTab = document.activeElement;
  if (activeTab.getAttribute("role") !== "tab") return;

  const tablist = activeTab.closest('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const index = tabs.indexOf(activeTab);

  let newIndex = index;
  if (event.key === "ArrowRight") newIndex = (index + 1) % tabs.length;
  if (event.key === "ArrowLeft") newIndex = (index - 1 + tabs.length) % tabs.length;

  if (newIndex !== index) {
    tabs[newIndex].focus();
    tabs[newIndex].click();
  }
});
```

[GRAFICO / IMMAGINE: barra di tre schede, con «Tab 1» selezionata (bordo e testo blu `#0078d4`)]

Le schede mostrano più pannelli di contenuto in uno spazio limitato. Quando l'utente seleziona una scheda, il suo `aria-selected` diventa `true` e quello delle altre diventa `false`. Il codice gestisce anche la navigazione da tastiera con le frecce destra e sinistra (con ritorno circolare tramite l'operatore `%`).

### `aria-disabled`

Indica che un elemento è disabilitato **solo per chi usa tecnologie assistive**. Attenzione: `aria-disabled` **non disabilita realmente** l'elemento. Spetta allo sviluppatore farlo apparire e comportare come disabilitato, con CSS e JavaScript. Si usa spesso anche su elementi HTML nativi al posto dell'attributo `disabled`: la scelta dipende dal contesto.

```html
<div role="button" tabindex="-1" aria-disabled="true">Edit</div>
```

Nel CSS dell'esempio, `[role="button"][aria-disabled="true"]` applica `opacity: 0.5`, `pointer-events: none`, `cursor: not-allowed` e colori grigi, mentre gli stati `:hover`, `:focus` e `:active` sono applicati solo a `:not([aria-disabled="true"])`.

Nella maggior parte dei casi si userà l'elemento nativo `button`, ma a volte serve un controllo personalizzato: è quindi essenziale sapere come comunicarne lo stato alle tecnologie assistive.

### `aria-haspopup`

Indica che un elemento interattivo, quando attivato, mostra un **popup**. Si può usare solo se il popup ha uno di questi ruoli: `menu`, `listbox`, `tree`, `grid`, `dialog`. Il valore deve essere uno di questi ruoli oppure `true` (che equivale al ruolo `menu`).

Esempio: il menu «File» di un editor.

```html
<button id="menubutton" aria-haspopup="menu" aria-controls="filemenu" aria-expanded="false">File</button>
<ul id="filemenu" role="menu" aria-labelledby="menubutton" hidden>
  <li role="menuitem" tabindex="-1">Open</li>
  <li role="menuitem" tabindex="-1">New</li>
  <li role="menuitem" tabindex="-1">Save</li>
  <li role="menuitem" tabindex="-1">Delete</li>
</ul>
```

`aria-haspopup` segnala che il pulsante «File» apre un menu popup: gli utenti di screen reader possono sentire questa informazione aggiuntiva quando raggiungono il pulsante. Mostrare e nascondere il menu e implementare un corretto supporto da tastiera resta compito del JavaScript.

Il ruolo ARIA `menu` indica un tipo molto specifico di menu: un elenco di azioni che l'utente può invocare, come in un'applicazione desktop. **Non** comprende gli usi più comuni del termine "menu", come i menu di navigazione. In pratica, la maggior parte dei "menu" sul web non sono menu ARIA e non useranno `aria-haspopup`.

### `aria-required`

Indica che un campo deve essere compilato prima dell'invio del form. Esempio con un controllo personalizzato:

```html
<div id="name-label">Full Name*</div>
<div role="textbox" contenteditable aria-labelledby="name-label" aria-required="true" id="name"></div>
```

- `contenteditable` permette all'utente di digitare nel `div`;
- `aria-required="true"` indica che il campo è obbligatorio;
- per farlo sembrare un normale campo servono CSS (e, per impedire l'invio senza contenuto, anche JavaScript);
- se l'etichetta contiene già la parola "required", l'attributo `aria-required` va omesso, così gli screen reader annunciano "required" una volta sola.

Di solito si useranno gli elementi nativi `label` e form con l'attributo `required`. `aria-required` si può usare anche sugli input nativi (`input`, `textarea`, `select`) ed è spesso preferito all'attributo nativo `required`, che può avere problemi di usabilità e accessibilità, in particolare con la gestione degli errori predefinita del browser. In ultima analisi serve testare per decidere quale attributo sia il migliore nel proprio caso.

### `aria-checked`

Indica se un elemento è nello stato "selezionato" (*checked*). Si usa soprattutto per checkbox personalizzate, radio button, *switch* e listbox.

```html
<div role="checkbox" aria-checked="true" tabindex="0">Checkbox</div>
```

Le checkbox native hanno uno stato `checked` incorporato; in una checkbox personalizzata serve `aria-checked`. Quando l'utente interagisce con il controllo, `aria-checked` va aggiornato: `true` se selezionata, `false` altrimenti.

Nel sorgente l'esempio mostra solo HTML e CSS (il segno di spunta è disegnato con `[aria-checked="true"]::before` e un'immagine SVG). Il JavaScript che alterna lo stato può essere questo (*Integrazione editoriale.*):

```js
const checkbox = document.querySelector('[role="checkbox"]');

function toggle() {
  const checked = checkbox.getAttribute("aria-checked") === "true";
  checkbox.setAttribute("aria-checked", String(!checked));
}

checkbox.addEventListener("click", toggle);
checkbox.addEventListener("keydown", (e) => {
  if (e.key === " ") {
    e.preventDefault(); // evita lo scorrimento della pagina
    toggle();
  }
});
```

Il gestore da tastiera serve perché una checkbox nativa si attiva con la barra spaziatrice: il controllo personalizzato deve fare lo stesso.

### Riepilogo

Gli elementi nativi hanno di solito un supporto migliore e funzionalità di accessibilità incorporate. Se però bisogna creare controlli personalizzati, usare gli attributi ARIA è essenziale per comunicarne lo stato alle tecnologie assistive. Come sempre, bisogna **testare** il lavoro per verificare che gli attributi ARIA siano applicati correttamente e che il controllo sia accessibile e facile da usare.

## L'attributo `aria-controls`

`aria-controls` crea una **relazione programmatica** tra un elemento che controlla la presenza di un altro elemento nella pagina e l'elemento controllato. Aiuta gli utenti di screen reader a capire come funziona il controllo. Usi comuni: una serie di schede che controllano la visibilità di sezioni diverse, o un pulsante che attiva/disattiva un menu.

### Esempio: interfaccia a schede

Un `div` con tre pulsanti:

```html
<div role="tablist">
  <button role="tab" id="tab1" aria-controls="section1" aria-selected="true">
    Tab 1
  </button>
  <button role="tab" id="tab2" aria-controls="section2" aria-selected="false">
    Tab 2
  </button>
  <button role="tab" id="tab3" aria-controls="section3" aria-selected="false">
    Tab 3
  </button>
</div>
```

- Il `div` con `role="tablist"` è il contenitore di un gruppo di schede.
- Ogni pulsante rappresenta una scheda e ha `role="tab"`.
- Di solito il primo pannello è visibile di default, quindi la prima scheda ha `aria-selected="true"`.
- `aria-controls` associa ogni pulsante alla sezione di contenuto che controlla.

Le tre sezioni corrispondenti:

```html
<div id="section1" role="tabpanel" aria-labelledby="tab1">
  Section 1 content
</div>
<div id="section2" role="tabpanel" aria-labelledby="tab2" hidden>
  Section 2 content
</div>
<div id="section3" role="tabpanel" aria-labelledby="tab3" hidden>
  Section 3 content
</div>
<script src="index.js"></script>
```

Ogni sezione ha `role="tabpanel"` e un `aria-labelledby` che punta alla scheda corrispondente, per darle un nome accessibile. L'attributo `hidden` nasconde le sezioni non selezionate. L'`id` di ogni sezione corrisponde al valore di `aria-controls` del pulsante relativo (`section1` ↔ primo pulsante, `section2` ↔ secondo, `section3` ↔ terzo): così si stabilisce l'associazione tra schede e contenuti.

Per passare da una sezione all'altra serve JavaScript, che aggiorna l'attributo `hidden` della sezione e `aria-selected` del pulsante. Può essere visibile **una sola sezione** alla volta: quella visibile non ha `hidden` e il suo pulsante ha `aria-selected="true"`; tutte le altre hanno `hidden` e i loro pulsanti `aria-selected="false"`.

```js
const tabs = document.querySelectorAll('[role="tab"]');
const tabList = document.querySelector('[role="tablist"]');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    activateTab(tab);
  });

  tab.addEventListener('keydown', (e) => {
    const key = e.key;
    const currentIndex = Array.from(tabs).indexOf(tab);
    let newIndex = null;

    if (key === 'ArrowRight') {
      newIndex = (currentIndex + 1) % tabs.length;
    } else if (key === 'ArrowLeft') {
      newIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (key === 'Home') {
      newIndex = 0;
    } else if (key === 'End') {
      newIndex = tabs.length - 1;
    }

    if (newIndex !== null) {
      tabs[newIndex].focus();
      activateTab(tabs[newIndex]);
    }
  });
});

function activateTab(tab) {
  const tabPanels = document.querySelectorAll('[role="tabpanel"]');

  tabs.forEach(t => {
    t.setAttribute('aria-selected', 'false');
    t.setAttribute('tabindex', '-1');
  });

  tabPanels.forEach(panel => panel.hidden = true);

  tab.setAttribute('aria-selected', 'true');
  tab.removeAttribute('tabindex');

  const panelId = tab.getAttribute('aria-controls');
  const panel = document.getElementById(panelId);
  panel.hidden = false;

  tab.focus();
}
```

[GRAFICO / IMMAGINE: tre schede con il pannello «Section 1 content» visibile sotto la scheda selezionata]

Il codice supporta il clic e la navigazione da tastiera (frecce sinistra/destra, `Home`, `End`). La funzione `activateTab()` deseleziona tutte le schede, nasconde tutti i pannelli, poi seleziona la scheda attiva e mostra il pannello il cui `id` è indicato dal suo `aria-controls`.

### Altri usi

Le schede sono il caso d'uso più tipico, ma `aria-controls` si può usare ogni volta che un elemento ne controlla la visibilità o il comportamento di un altro: per esempio accordion, menu a discesa e modali. Quando si progetta un'interfaccia in cui un elemento controlla la visibilità di un altro, conviene usare `aria-controls` per stabilire la relazione tra i due.
