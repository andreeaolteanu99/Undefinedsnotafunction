# Version control e Git

## Cos'è il controllo di versione

Chi ha lavorato a un documento, come una tesi, salvando copie dopo ogni modifica importante e chiamando i file `Thesis-Draft`, `Thesis-Final`, `Thesis-Final-For-Real` e `Thesis-Absolute-Final-DO-NOT-CHANGE`, ha usato un approccio molto rudimentale al **controllo di versione** (*version control*). Esiste un modo migliore.

Git, SVN e Mercurial sono **sistemi di controllo di versione** (*version control systems*): componenti chiave del flusso di lavoro di ogni sviluppatore, che permettono di tracciare e gestire le modifiche di un progetto. Qui ci si concentra su Git.

Git offre strumenti potenti per gestire la cronologia delle modifiche di un progetto:

- i **commit** sono istantanee (*snapshot*) di uno stato specifico del codice. I commit si possono confrontare per vedere quali modifiche sono state fatte, si può annullare un commit con modifiche errate e altro ancora.
- i **branch** (rami) si possono pensare come percorsi diversi nel codice: se il branch è la strada che si percorre, i commit sono i punti di riferimento lungo il cammino. I branch permettono per esempio di lavorare a una nuova funzionalità in isolamento: se il lavoro prende una brutta piega, si elimina il branch senza influire sul codice principale.

Queste funzioni rendono il controllo di versione essenziale per collaborare con altri sviluppatori: quando più persone lavorano allo stesso progetto, i branch consentono a ciascuna di lavorare sul proprio codice senza sovrascrivere le modifiche altrui.

Un sistema come Git si abbina spesso a un **provider** di controllo di versione come GitHub o GitLab, che offre strumenti di collaborazione aggiuntivi e la possibilità di fare il backup dei progetti nel cloud. Ma anche senza archiviazione cloud i sistemi di controllo di versione migliorano molto il modo di lavorare: niente più file `THIS-IS-THE-FINAL-COPY-FOREVER`.

## A cosa servono GitHub e GitLab

GitHub e GitLab sono provider di controllo di versione: soluzioni basate su cloud che archiviano i progetti sotto controllo di versione in **repository** e offrono funzioni di collaborazione da usare con quei progetti.

### Progetti open source e closed source

Molti progetti sono **open source**: chiunque può vedere il codice pubblicato, proporre modifiche, segnalare problemi ed eseguire una versione modificata. Se invece si vuole che solo i colleghi vedano il codice e ci lavorino, si pubblica il progetto come **closed source**: possono vederlo e interagirvi solo le persone esplicitamente autorizzate. In entrambi i casi, siti come GitHub e GitLab migliorano enormemente la collaborazione del team.

### Collaborare con GitHub e GitLab

- Un collega che lavora a una funzionalità e si blocca, invece di copiare e incollare il codice su Discord o di fare una videochiamata con condivisione dello schermo, può caricare le modifiche direttamente su GitHub. Da lì le modifiche si possono vedere nel browser o scaricare per eseguirle ed effettuarne il debug in locale.
- Quando una funzionalità è completa, il collega propone le modifiche tramite il sito. Chi revisiona può lasciare commenti su file o righe specifiche e persino proporre modifiche suggerite, che l'autore può applicare direttamente nel browser.
- Se le modifiche vanno bene, si accettano e si fa il **merge** nel branch principale. In questo modo l'intero team può scaricare in locale le ultime modifiche, avendo il codice più aggiornato per iniziare il compito successivo.
- Questi siti offrono anche potenti **issue tracker**, utili per tracciare e assegnare ticket ai membri del team, accettare segnalazioni di bug dal pubblico e pianificare interi sprint tramite strumenti come le *project board*.

## Installare e configurare Git

### Verificare se Git è installato

Per controllare se Git è già presente sul computer si esegue nel terminale:

```sh
git --version
```

Se compare un numero di versione, Git è installato; altrimenti va installato.

### Installare Git

- **Linux**: Git è spesso preinstallato nella maggior parte delle distribuzioni. Altrimenti si installa con il gestore di pacchetti, per esempio `sudo apt-get install git` o `sudo pacman -S git`.
- **Mac**: con Homebrew, `brew install git`, oppure scaricando l'installer dal sito di Git.
- **Windows**: si scarica l'installer eseguibile dal sito di Git oppure, se è configurato Chocolatey, si esegue in PowerShell `choco install git.install`. Su Windows può essere utile scaricare anche Git Bash, per avere a disposizione un ambiente shell simile a Unix.

Per verificare la riuscita dell'installazione si esegue di nuovo `git --version`.

### Configurare Git

Dopo l'installazione servono alcune modifiche di configurazione, da fare una sola volta sul computer e non da ripetere a ogni aggiornamento.

`git config` imposta le variabili di configurazione che regolano il funzionamento di Git sulla macchina. Per vedere le impostazioni correnti e dove sono memorizzate:

```sh
git config --list --show-origin
```

Subito dopo una prima installazione si vedono solo le impostazioni a livello di sistema; se Git era già installato, possono comparire anche le configurazioni utente per nome ed e-mail.

Per impostare il **nome utente**:

```sh
git config --global user.name "Jane Doe"
```

Il flag `--global` imposta il nome per tutti i progetti del sistema che usano Git. Per sovrascriverlo in un progetto specifico si esegue il comando nella directory di quel progetto, senza `--global`.

Per impostare l'**indirizzo e-mail**:

```sh
git config --global user.email janedoe@example.com
```

Configurare nome ed e-mail è importante perché Git usa queste informazioni per ogni commit effettuato in un progetto.

Si può impostare anche l'**editor preferito**. Per esempio, per Emacs:

```sh
git config --global core.editor emacs
```

Altre opzioni sono Vim, Nano, VS Code e altri. Per VS Code:

```sh
git config --global core.editor "code --wait"
```

Se non si imposta un editor, Git usa quello predefinito del sistema. Su Windows, per cambiare editor occorre indicare il percorso completo dell'eseguibile:

```sh
git config --global core.editor "'C:/Program Files/Notepad++/notepad++.exe' -multiInst -notabbar -nosession -noPlugin"
```

Per vedere l'elenco delle configurazioni:

```sh
git config --list
```

A questo punto Git è installato e configurato, pronto per aggiungere il controllo di versione ai progetti.

## Cos'è un repository e come crearlo

Un **repository** è un contenitore per un progetto: se si lavora a un'app, i suoi file si tengono insieme in un repository. I repository possono essere **locali**, sul proprio computer, oppure **remoti**, su un servizio come GitHub. Per crearne uno si può partire da quello locale o da quello remoto: il risultato è lo stesso, quindi si sceglie l'approccio più adatto al proprio flusso di lavoro.

### Creare un repository su GitHub

Si visita il <a href="https://github.com" target="_blank">sito di GitHub</a>, ci si assicura di aver effettuato l'accesso e si clicca l'icona «+» in alto a destra nella barra di navigazione. Tra le varie opzioni si sceglie «New Repository», che apre l'interfaccia di creazione.

### Impostazioni del repository

- **Template**: un template è un tipo speciale di repository da usare come trampolino di lancio per nuovi repository. È utile per includere documentazione o template di issue in tutti i progetti.
- **Owner** (proprietario): l'account utente oppure un'organizzazione che si possiede o a cui si ha accesso.
- **Nome**: in genere un nome che descriva in modo conciso il progetto. Buona pratica: evitare gli spazi nel nome del repository; GitHub li sostituisce automaticamente con trattini.
- **Descrizione** (facoltativa): compare nella home page del repository.
- **Visibilità**: un repository **pubblico** può essere visto e scaricato da chiunque; uno **privato** è accessibile solo al proprietario e a chi ha ricevuto esplicito accesso.
- **File generati automaticamente** (se non si seleziona un template):
  - un file **README**, che compare nella home page del repository ed è ottimo per documentare e descrivere il progetto;
  - un file **`.gitignore`**, che specifica i file che Git deve «ignorare» (dipendenze dei pacchetti, file di ambiente e altro che non si vuole salvare); GitHub offre template che escludono gli elementi comuni del linguaggio o runtime indicato;
  - una **licenza**, documento legale che stabilisce chi può usare il software e che cosa può farne.

Con le impostazioni a posto si clicca su «Create Repository»: si viene reindirizzati alla pagina iniziale del nuovo repository.

### Clonare un repository

Dalla pagina del repository si clicca su «Code» per ottenere le opzioni di clonazione. Nella scheda «Local» le prime due opzioni, **HTTPS** e **SSH**, si usano allo stesso modo: si esegue `git clone` con l'URL indicato nella casella per clonare il repository remoto sul proprio computer. La differenza sta nel metodo di connessione e autenticazione.

Per clonare un repository pubblico non serve autenticarsi; per clonarne uno privato, o per fare push su repository pubblici o privati, occorre essere autenticati. Un URL remoto HTTPS un tempo autenticava con nome utente e password di GitHub; per motivi di sicurezza non è più supportato e occorre usare nome utente e **token di accesso**. Anche così è un metodo molto meno sicuro di SSH, che usa chiavi private e pubbliche e ha il vantaggio di autenticare automaticamente, senza dover fornire un token ogni volta.

Per clonare il repository si esegue nel terminale:

```sh
git clone git@github.com:your-username/your-repository-name
```

Viene creata sul computer una cartella con il nome del repository, che contiene tutti i suoi file. Ci si sposta nel repository clonato con `cd` (*change directory*):

```sh
cd name-of-cloned-repo
```

La copia locale ha inoltre un **remote** che punta alla copia su GitHub. Per controllare i remote si usa:

```sh
git remote -v
```

### Usare la GitHub CLI

La **GitHub CLI** permette di svolgere attività specifiche di GitHub senza uscire dalla riga di comando. Se non è installata, le istruzioni sono nella documentazione di GitHub, ma di solito è disponibile nel gestore di pacchetti del sistema.

Per clonare un repository:

```sh
gh repo clone your-username/your-repository-name
```

Il risultato è lo stesso dei comandi precedenti: una copia locale del repository.

Con la CLI si può anche creare un repository:

```sh
gh repo create
```

Senza argomenti la CLI avvia una procedura guidata interattiva con le stesse opzioni dell'interfaccia web, e offre anche la possibilità di clonare subito il nuovo repository, senza passare dai passaggi manuali descritti sopra.
