# Introduzione a JavaScript

## Un po' di storia

- JavaScript è stato sviluppato inizialmente da Netscape Communications (1995) con il nome di **LiveScript** ed è stato incluso in Netscape Navigator.
- Il nome è stato poi cambiato in JavaScript per assonanza con il linguaggio Java, con cui in realtà condivide ben poco.
- In seguito Microsoft ha iniziato a supportare una propria versione, chiamata **JScript**, in Internet Explorer.
- I due linguaggi hanno avuto una vita parallela per qualche anno, finché non si è arrivati allo standard **ECMAScript**.
- Il risultato finale è che esiste un linguaggio standard, ma alcune differenze tra le implementazioni dei vari browser non sono ancora state eliminate.

## Cos'è JavaScript

JavaScript è un linguaggio di programmazione di tipo *script*, orientato agli oggetti e agli eventi:

- non è compilato;
- è ad alto livello;
- se incorporato o allegato a un documento HTML, viene interpretato dal browser;
- rende dinamiche le pagine web;
- è un linguaggio **lato client**, il che porta numerosi vantaggi: maggiore reattività e minore carico di lavoro per il server.

È un linguaggio di programmazione potente che porta interattività e comportamento dinamico ai siti web. Mentre HTML e CSS servono a strutturare i contenuti e a definirne lo stile, JavaScript permette funzionalità più complesse, come gestire l'input dell'utente, animare gli elementi e persino costruire vere e proprie applicazioni web. Quando si fa clic su un pulsante, si invia un modulo o si passa il mouse su un menu, è JavaScript a determinare come reagisce la pagina.

## Rendere interattive le pagine web

Con JavaScript è possibile:

- **accedere ai contenuti** della pagina;
- **modificare i contenuti**: aggiungere o rimuovere contenuti di una pagina HTML, oppure modificare i valori dell'attributo `class` per attivare nuove regole CSS;
- **programmare regole**: implementare procedure e controlli;
- **reagire agli eventi**: a volte uno script deve essere eseguito quando si verifica un determinato evento.

## HTML, CSS e JavaScript: tre livelli

Le tre tecnologie lavorano insieme, ciascuna con un compito preciso:

| Tecnologia | Livello | Ruolo |
|---|---|---|
| HTML | contenuti | definisce la struttura (titoli, paragrafi, pulsanti…) |
| CSS | presentazione | applica gli stili agli elementi |
| JavaScript | comportamenti | definisce come la pagina reagisce alle azioni dell'utente |

[GRAFICO / IMMAGINE: schema dei tre livelli HTML (contenuti) – CSS (presentazione) – JavaScript (comportamenti)]

### Terminologia HTML e CSS

In HTML un elemento può avere **attributi**, composti da un nome e da un valore:

```html
<p class="frutto">pesca</p>
```

Qui `class` è il *nome dell'attributo* e `"frutto"` il suo *valore*.

In CSS le regole dichiarano **proprietà**, anch'esse composte da nome e valore:

```css
.frutto { color: pink; }
```

Qui `color` è il *nome della proprietà* e `pink` il suo *valore*.

### Un esempio completo

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    h1 {
      color: green;
    }
  </style>
</head>
<body>
  <h1>Hello, World!</h1>
  <button onclick="alert('Button clicked!')">Click me</button>
</body>
</html>
```

In questo esempio:

- l'**HTML** definisce il contenuto: un titolo (elemento `h1`) e un pulsante (elemento `button`);
- il **CSS** applica uno stile al titolo, rendendo il testo verde;
- **JavaScript** mostra un messaggio di avviso quando si fa clic sul pulsante.

In sintesi: l'HTML fornisce la struttura, il CSS aggiunge lo stile e JavaScript abilita il comportamento, creando un'esperienza web completa e interattiva.

## Collegare un file JavaScript a una pagina HTML

Per chiedere al browser di caricare uno script si usa l'elemento `<script>`. Di solito lo si posiziona subito prima del tag di chiusura `</body>`.

Script esterno:

```html
<script type="text/javascript" src="js/mioJs.js"></script>
```

Script scritto direttamente nella pagina:

```html
<script>
  document.write('<h3>Benvenuto!</h3>');
</script>
```
