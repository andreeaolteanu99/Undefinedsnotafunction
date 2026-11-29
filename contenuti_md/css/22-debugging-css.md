# Debugging del CSS

Gli strumenti per sviluppatori del browser, lo strumento di ispezione e i validatori CSS sono risorse essenziali per individuare i problemi dei fogli di stile e verificare che siano privi di errori e ottimizzati. Mostrano come il CSS viene applicato davvero e aiutano a scoprire le cause dei malfunzionamenti.

## DevTools

I *DevTools* (strumenti per sviluppatori) sono integrati nei browser moderni, tra cui Chrome, Firefox e Safari. Per aprirli si può fare clic con il tasto destro su un elemento della pagina e scegliere "Inspect" ("Ispeziona"), oppure usare scorciatoie da tastiera come <kbd>F12</kbd> o <kbd>Cmd</kbd> + <kbd>Option</kbd> + <kbd>I</kbd> (su macOS).

### Il pannello Styles

I DevTools consentono di ispezionare e modificare il CSS in tempo reale. Il pannello *Styles* mostra tutte le regole CSS applicate all'elemento selezionato, compresi gli stili ereditati. Direttamente nel browser si può:

- attivare e disattivare le singole proprietà;
- modificare i valori;
- aggiungere nuove regole.

Questo riscontro immediato è molto utile per sperimentare con stili diversi senza toccare il codice sorgente.

### Lo strumento di ispezione

Lo strumento di ispezione, parte dei DevTools, permette di passare il cursore sugli elementi della pagina e vedere il relativo *box model*: margini, bordi, padding e area del contenuto. È utile per diagnosticare problemi di layout o capire perché un elemento si trovi in una certa posizione.

### Emulazione dei dispositivi

Per il debugging dei design responsivi è prezioso lo strumento di emulazione dei dispositivi dei DevTools, che simula l'aspetto del sito su schermi e dispositivi diversi. Aiuta a individuare problemi di *breakpoint* o stili che non si adattano bene a viewport di dimensioni diverse.

## I validatori CSS

I validatori CSS sono un altro strumento importante. Uno dei più diffusi è il W3C CSS Validator, che controlla il CSS rispetto alle specifiche ufficiali e segnala errori e avvisi. Si può caricare un file CSS, incollare direttamente il codice oppure indicare un URL da validare.

Si consideri questo CSS:

```css
.container {
  width: 100%;
  height: 200px
  background-color: #F0F0F0;
}
```

Il validatore segnala che manca un punto e virgola dopo la proprietà `height`. Un errore del genere è facile da non notare, ma può causare problemi seri nel foglio di stile.

## Un flusso di lavoro combinato

Un debugging efficace del CSS combina di solito più strumenti:

1. si parte da un validatore per individuare gli errori di sintassi;
2. si usano i DevTools per ispezionare elementi specifici e provare modifiche;
3. si ricorre all'emulazione dei dispositivi per verificare che gli stili funzionino con schermi di dimensioni diverse.

Padroneggiare questi strumenti accelera molto il debugging e porta a fogli di stile più robusti e privi di errori. Il loro uso regolare aiuta a risolvere i problemi immediati e migliora anche la comprensione generale del CSS e del suo rapporto con l'HTML.
