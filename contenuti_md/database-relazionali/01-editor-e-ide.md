# Editor di codice e IDE

## Editor di codice e IDE: qual è la differenza

Un **editor di codice** è un'applicazione che consente di modificare file di codice. Un **IDE** (*integrated development environment*, ambiente di sviluppo integrato) è un'applicazione completa che permette, mentre si scrive il codice, anche di compilarlo, eseguirlo ed effettuarne il debug.

In pratica gli editor si concentrano soprattutto sul contenuto testuale del file, mentre gli IDE mettono a disposizione numerosi strumenti per gestire il codice.

### IDE più diffusi

- **Visual Studio**: ambiente di sviluppo di Microsoft che offre una suite completa di strumenti per creare, eseguire il debug e distribuire applicazioni su diverse piattaforme.
- **Xcode**: ambiente di sviluppo di Apple pensato per creare, scrivere e fare il debug di applicazioni per macOS, iOS, watchOS e tvOS.
- **Android Studio**: sviluppato da Google, è progettato specificamente per creare, eseguire il debug e testare applicazioni Android.

### Editor di codice più diffusi

- **Visual Studio Code** (VS Code): editor leggero e open source di Microsoft, che supporta moltissimi linguaggi di programmazione e offre, tramite estensioni, funzioni come debug, evidenziazione della sintassi e controllo di versione.
- **Sublime Text**: editor veloce e versatile, con un'interfaccia essenziale e supporto a molti linguaggi grazie a evidenziazione della sintassi personalizzabile e plugin.
- **Notepad++**: editor di testo e di codice gratuito e open source per Windows, con evidenziazione della sintassi, riduzione (*folding*) del codice e numerosi plugin.

### Editor basati sul cloud

Gli esempi precedenti sono programmi locali, da eseguire sul proprio computer. Esistono però anche **editor cloud**: strumenti online che permettono di scrivere, modificare e gestire codice o testo direttamente dal browser, senza installare nulla in locale.

- **Replit**: piattaforma online che offre un ambiente collaborativo in cui scrivere, eseguire e condividere codice in vari linguaggi direttamente dal browser.
- **GitHub Codespaces**: ambiente di sviluppo nel cloud che dà accesso immediato, direttamente da GitHub, a un editor già configurato e agli strumenti di sviluppo, facilitando programmazione e collaborazione.
- **StackBlitz**: gira direttamente nel browser e permette di creare, testare e condividere progetti web senza alcuna configurazione locale.

### Scegliere lo strumento giusto

Le opzioni sono molte. Alcune, come VS Code, sono altamente estensibili e funzionano con molti tipi di progetto e linguaggi; altre sono pensate per un sottoinsieme ristretto di linguaggi o progetti. L'applicazione più adatta può cambiare da un progetto all'altro, ed è utile esplorare le alternative per trovare quella che risponde meglio alle proprie esigenze.

## Installare Visual Studio Code

Per installare VS Code si scarica dal sito ufficiale di VS Code l'installer adatto al proprio sistema operativo. Occorre fare attenzione a usare il sito di **VS Code** e non quello di Visual Studio, che è un altro prodotto.

- **Windows**: si scarica un installer `.exe`; una volta avviato, una procedura guidata accompagna nell'installazione.
- **Mac**: si scarica un archivio `.zip` che contiene un file `.app` da eseguire. In alternativa si può installare VS Code con Homebrew, aprendo l'app Terminale ed eseguendo:

```sh
brew install --cask visual-studio-code
```

- **Linux**: si scarica direttamente un file `.deb` o `.rpm`. Dopo l'installazione si può avviare l'applicazione con il relativo eseguibile o con il comando da terminale (di solito `code`).

Terminata l'installazione, l'editor è pronto all'uso.

## Creare un progetto ed eseguire il codice in locale

### Terminologia

VS Code considera i progetti come **workspace** (spazi di lavoro): il workspace è la directory aperta in VS Code. *Directory* è un altro nome per «cartella».

Per creare la directory del nuovo progetto si usa un'interfaccia a riga di comando (**CLI**, *command-line interface*), cioè uno strumento che permette di interagire con il sistema operativo tramite comandi testuali. Su Windows si può usare il Prompt dei comandi o PowerShell; su Mac l'app Terminale.

### Aprire una cartella in VS Code

Dalla riga di comando ci si sposta nella propria home directory:

- nel Prompt dei comandi: `cd /d %USERPROFILE%` e <kbd>Invio</kbd>;
- in PowerShell o nel Terminale di macOS: `cd ~` e <kbd>Invio</kbd>.

Poi si digita `mkdir my-project` e si preme <kbd>Invio</kbd>. `mkdir` (*make directory*) è il comando che crea una nuova directory. A questo punto si apre la nuova directory con VS Code.

Esistono diversi modi per aprire una directory in VS Code:

- tramite il menu contestuale (clic destro) del file manager, se disponibile per il proprio sistema operativo;
- con un doppio clic sull'applicazione VS Code;
- dalla riga di comando, con `code /path/to/folder`.

Su macOS il comando `code` non è disponibile nel Terminale finché non viene abilitato: in VS Code si preme <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> per aprire la Command Palette, si cerca e si esegue `Shell Command: Install 'code' command in PATH`. Da quel momento il comando `code` funziona dal Terminale.

Una volta aperta la cartella, appare un workspace vuoto.

### Creare un nuovo file

Dal menu `File` in alto a sinistra si sceglie `New File...`, si assegna il nome `index.html` e si clicca su `Save`. Il file compare nella scheda Explorer e vi si può aggiungere del codice HTML.

### Installare e usare l'estensione Live Server

Aprire direttamente il file HTML nel browser può funzionare, ma può causare vari problemi, per esempio il mancato caricamento dei CSS. È meglio servire il file HTML tramite un vero web server, cosa che si può fare direttamente da VS Code.

1. Si apre la scheda **Extensions** nella barra laterale sinistra e si cerca `Live Server` (l'estensione è gratuita sul marketplace).
2. Dopo l'installazione compare il pulsante `Go Live` nella barra di stato.
3. Con il file HTML aperto, si clicca su `Go Live`.

La pagina si apre automaticamente in una nuova scheda del browser. Se non succede, si può andare direttamente a `http://localhost:5500/`. Da questo momento le modifiche al file sono visibili subito nel browser.

## Scorciatoie da tastiera utili in VS Code

### Scorciatoie ereditate dal sistema operativo

Le scorciatoie di base del sistema operativo funzionano anche in VS Code: <kbd>Ctrl</kbd> + <kbd>S</kbd> (Windows/Linux) o <kbd>Cmd</kbd> + <kbd>S</kbd> (macOS) per salvare, <kbd>Ctrl</kbd> + <kbd>C</kbd> / <kbd>Cmd</kbd> + <kbd>C</kbd> per copiare, <kbd>Ctrl</kbd> + <kbd>V</kbd> / <kbd>Cmd</kbd> + <kbd>V</kbd> per incollare.

### Scorciatoie specifiche dell'applicazione

Alcune scorciatoie sono specifiche di VS Code e possono aumentare la produttività; possono variare a seconda del sistema operativo.

- <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>F</kbd> esegue il formatter configurato (per esempio Prettier in un progetto JavaScript) sul file aperto.
- <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> (Windows/Linux) o <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> (macOS) cerca il testo in tutti i file del workspace; <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> o <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> esegue invece un trova-e-sostituisci.
- <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>K</kbd> (Windows/Linux) o <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>K</kbd> (macOS) elimina una riga.
- <kbd>Ctrl</kbd> + <kbd>B</kbd> (Windows/Linux) o <kbd>Cmd</kbd> + <kbd>B</kbd> (macOS) nasconde la barra laterale, che contiene l'elenco dei file e il menu delle estensioni, lasciando più spazio al codice.
- <kbd>Ctrl</kbd> + <kbd>Plus</kbd> (Windows/Linux) o <kbd>Cmd</kbd> + <kbd>Plus</kbd> (macOS) aumenta lo zoom dell'editor; <kbd>Ctrl</kbd> + <kbd>Minus</kbd> o <kbd>Cmd</kbd> + <kbd>Minus</kbd> lo riduce.

### Modifica su più righe

La **modifica multi-riga** consente di intervenire su più righe contemporaneamente. Si possono inserire più cursori con <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Down</kbd> / <kbd>Up</kbd> (Windows), <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>Down</kbd> / <kbd>Up</kbd> (Linux) oppure <kbd>Option</kbd> + <kbd>Cmd</kbd> + <kbd>Down</kbd> / <kbd>Up</kbd> (macOS), estendendo il cursore alle righe consecutive. In alternativa si tiene premuto <kbd>Alt</kbd> (Windows/Linux) o <kbd>Option</kbd> (macOS) e si clicca nei punti desiderati per aggiungere cursori su righe separate. Tutto ciò che si digita o si cancella viene applicato a tutte le posizioni insieme: un grande risparmio di tempo con codice ripetitivo.

### Command Palette

Per ritrovare una scorciatoia dimenticata si usa <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> (Windows/Linux) o <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> (macOS), che apre la **Command Palette** da cui selezionare qualsiasi comando.

### Tabella riepilogativa

| Azione | Windows | Linux | macOS |
|---|---|---|---|
| Salvare | <kbd>Ctrl</kbd> + <kbd>S</kbd> | <kbd>Ctrl</kbd> + <kbd>S</kbd> | <kbd>Cmd</kbd> + <kbd>S</kbd> |
| Copiare | <kbd>Ctrl</kbd> + <kbd>C</kbd> | <kbd>Ctrl</kbd> + <kbd>C</kbd> | <kbd>Cmd</kbd> + <kbd>C</kbd> |
| Incollare | <kbd>Ctrl</kbd> + <kbd>V</kbd> | <kbd>Ctrl</kbd> + <kbd>V</kbd> | <kbd>Cmd</kbd> + <kbd>V</kbd> |
| Formattare il file | <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>F</kbd> | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>I</kbd> | <kbd>Shift</kbd> + <kbd>Option</kbd> + <kbd>F</kbd> |
| Cercare in tutti i file | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> | <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>F</kbd> |
| Trova e sostituisci | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> | <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>H</kbd> |
| Eliminare la riga | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>K</kbd> | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>K</kbd> | <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>K</kbd> |
| Nascondere la barra laterale | <kbd>Ctrl</kbd> + <kbd>B</kbd> | <kbd>Ctrl</kbd> + <kbd>B</kbd> | <kbd>Cmd</kbd> + <kbd>B</kbd> |
| Aumentare lo zoom | <kbd>Ctrl</kbd> + <kbd>Plus</kbd> | <kbd>Ctrl</kbd> + <kbd>Plus</kbd> | <kbd>Cmd</kbd> + <kbd>Plus</kbd> |
| Ridurre lo zoom | <kbd>Ctrl</kbd> + <kbd>Minus</kbd> | <kbd>Ctrl</kbd> + <kbd>Minus</kbd> | <kbd>Cmd</kbd> + <kbd>Minus</kbd> |
| Aggiungere un cursore sopra/sotto | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Down</kbd> / <kbd>Up</kbd> | <kbd>Shift</kbd> + <kbd>Alt</kbd> + <kbd>Down</kbd> / <kbd>Up</kbd> | <kbd>Option</kbd> + <kbd>Cmd</kbd> + <kbd>Down</kbd> / <kbd>Up</kbd> |
| Aggiungere un cursore con il clic | <kbd>Alt</kbd> + clic | <kbd>Alt</kbd> + clic | <kbd>Option</kbd> + clic |
| Aprire la Command Palette | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> | <kbd>Cmd</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd> |

Con queste conoscenze e un po' di pratica si diventa rapidamente utenti esperti di VS Code.

## Estensioni utili di VS Code

### Leggibilità e controllo del codice

- **Better Comments**: evidenzia in modo speciale determinati commenti, per esempio quelli «TODO», oltre alla sintassi che indica domande o avvisi.
- **Code Spell Checker**: segnala le parole scritte in modo errato nel codice; essendo pensato per i file di codice, tiene conto di aspetti come il camel case.
- **Error Lens**: rende più evidenti gli errori. Invece della sola sottolineatura mostrata di default da VS Code, evidenzia l'intera riga e visualizza il messaggio di errore.
- **Indent Rainbow**: colora i diversi livelli di indentazione. Insieme alla colorazione nativa delle coppie di parentesi di VS Code, aiuta molto a capire in quale scope ci si trova.

### Produttività

- **Assistenti AI**, come GitHub Copilot o Tabnine, che propongono suggerimenti direttamente mentre si scrive.
- **Pacchetti di icone**, come VS Code Great Icons, che rendono l'albero dei file più pulito e leggibile a colpo d'occhio.
- **Colorize**: aiuta a interpretare i valori delle proprietà CSS.

### Estensioni specifiche per linguaggio

Per ogni progetto sono utili le estensioni dedicate al linguaggio usato. Con JavaScript si usano di solito **ESLint** e **Prettier** per il linting e la formattazione del codice; con TypeScript può servire **Pretty TypeScript Errors** per avere messaggi di errore più leggibili.

### Estensioni per divertirsi

- **VS Code Pets**: animaletti virtuali configurabili che fanno compagnia mentre si eliminano i bug.
- **Power Mode**: crea effetti vistosi quando si raggiunge un «combo» abbastanza alto scrivendo codice.
- **Discord Presence**: permette di mostrare agli amici su cosa si sta lavorando.

Esistono moltissime altre estensioni: conviene esplorare il marketplace per trovare quelle più adatte al proprio modo di lavorare.
