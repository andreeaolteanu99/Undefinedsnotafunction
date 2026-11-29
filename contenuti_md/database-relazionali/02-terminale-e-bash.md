# Terminale, riga di comando e Bash

## Riga di comando, terminale e shell

La **riga di comando** (*command line*) è un'interfaccia testuale di base in cui l'utente inserisce «comandi», di solito sotto forma di una sequenza di caratteri, e li esegue, di norma premendo il tasto <kbd>Invio</kbd>. Le interfacce a riga di comando si incontrano più spesso all'interno di un terminale.

Il **terminale** è un'applicazione speciale che offre un'interfaccia a riga di comando per eseguire comandi a livello di sistema, ben oltre le semplici operazioni di lettura e scrittura. Si sente parlare anche di **emulatori di terminale**: sono applicazioni che avvolgono un'interfaccia di terminale di base per aggiungere funzioni extra. Per la maggior parte degli scopi si possono chiamare «terminali» anche questi.

La **shell** è il software che racchiude la riga di comando, interpreta gli input come comandi e restituisce l'output.

I termini «terminale», «shell» e «riga di comando» possono sembrare pedanti e, nell'uso comune, vengono spesso scambiati. Hanno però significati specifici, ed è importante conoscerli.

## Accedere al terminale

### Windows

Le versioni moderne di Windows offrono due shell, entrambe già incluse: **PowerShell** e **Prompt dei comandi** (*Command Prompt*). Ciascuna ha una propria applicazione terminale con lo stesso nome, avviabile dal menu delle applicazioni.

Esiste anche un emulatore di terminale moderno, **Windows Terminal**, installabile dal Windows Store e avviabile come le altre applicazioni. Il suo vantaggio è consentire l'accesso, da un'unica applicazione, sia a PowerShell sia al Prompt dei comandi, oltre alla shell Linux se è stato configurato il Windows Subsystem for Linux.

### macOS

Su macOS è presente un terminale chiamato **Terminal**, raggiungibile da Spotlight o dal launcher delle applicazioni. Sono supportati anche emulatori di terminale di terze parti, come iTerm o Ghostty, installabili dai rispettivi siti.

### Linux

Su Linux il terminale predefinito, e il modo di avviarlo, dipendono molto dalla distribuzione e dall'ambiente desktop. Sono molto diffusi anche gli emulatori di terze parti: per esempio si può configurare kitty in Arch Linux e avviarlo con un gestore di applicazioni come wofi. Linux è probabilmente l'ambiente con la maggiore varietà di terminali, in genere installabili con il gestore di pacchetti della distribuzione.

## Scorciatoie da riga di comando

Le scorciatoie del terminale semplificano il lavoro e aumentano la produttività. Linux e macOS hanno entrambi radici in Unix, quindi molte scorciatoie coincidono; su Windows ci sono alcune differenze.

### Frecce su e giù

Il tasto <kbd>Freccia su</kbd> scorre all'indietro la cronologia dei comandi, un comando alla volta; <kbd>Freccia giù</kbd> scorre in avanti. Permettono di ritrovare rapidamente un comando già eseguito e di rilanciarlo.

### Completamento automatico con Tab

Molte shell offrono il completamento automatico, proponendo comandi in base a ciò che si è iniziato a digitare. Il tasto <kbd>Tab</kbd> completa il resto del suggerimento, scrivendo subito la sintassi completa. Ciò che viene suggerito dipende dalla shell, dal comando che si sta scrivendo e dalla configurazione. Per esempio, mentre si scrive il nome di un comando Bash e zsh suggeriscono i comandi corrispondenti, mentre per un argomento di solito suggeriscono nomi di file e directory; PowerShell può completare comandi, nomi di parametri, variabili e percorsi di file.

### Ctrl + L

Un comando può produrre molto output, che diventa fastidioso. Nei terminali di tipo *nix (Linux e macOS) <kbd>Control</kbd> + <kbd>L</kbd> cancella l'intero schermo e riparte da un prompt pulito. In PowerShell <kbd>Control</kbd> + <kbd>L</kbd> pulisce lo schermo per impostazione predefinita, e lo stesso risultato si ottiene con il comando `cls`.

### Ctrl + C

Per interrompere un comando si preme <kbd>Control</kbd> + <kbd>C</kbd>: viene inviata una richiesta di interruzione al comando in primo piano, che di solito si ferma e restituisce un nuovo prompt. Alcuni programmi gestiscono da sé questa richiesta, quindi possono chiedere conferma o continuare a girare. In PowerShell <kbd>Control</kbd> + <kbd>C</kbd> serve anche per copiare il testo e interrompe un comando solo quando il contesto non è ambiguo (per esempio quando non c'è testo selezionato da copiare).

### Scorciatoie dei terminali *nix

Le due scorciatoie seguenti sono disponibili solo nei terminali di tipo *nix e non hanno equivalente in PowerShell.

- <kbd>Control</kbd> + <kbd>Z</kbd> sospende il comando in primo piano e riporta alla riga di comando, per fare altro nel frattempo. Un comando sospeso è in pausa, non in esecuzione. Per farlo continuare in background si usa `bg`; per riportarlo in primo piano si usa `fg`.
- `!!` (due punti esclamativi) seguito da <kbd>Invio</kbd> riesegue automaticamente l'ultimo comando eseguito. Un'alternativa è la <kbd>Freccia su</kbd>.

### Tabella riepilogativa

| Azione | Input | Disponibilità o contesto |
|---|---|---|
| Spostarsi indietro nella cronologia | <kbd>Freccia su</kbd> | Linux, macOS e PowerShell |
| Spostarsi avanti nella cronologia | <kbd>Freccia giù</kbd> | Linux, macOS e PowerShell |
| Completare un suggerimento | <kbd>Tab</kbd> | Linux, macOS e PowerShell (i suggerimenti dipendono da shell, comando e configurazione) |
| Pulire il terminale | <kbd>Control</kbd> + <kbd>L</kbd> | Linux, macOS e PowerShell (il comando `cls` di PowerShell pulisce lo schermo allo stesso modo) |
| Interrompere un processo in esecuzione | <kbd>Control</kbd> + <kbd>C</kbd> | Linux, macOS e PowerShell (in PowerShell copia anche il testo e interrompe il comando solo se non c'è nulla di selezionato) |
| Sospendere il processo in primo piano | <kbd>Control</kbd> + <kbd>Z</kbd> | Solo Linux e macOS, nessuna alternativa in PowerShell (`bg` lo riprende in background, `fg` in primo piano) |
| Rieseguire il comando precedente | `!!` | Solo Linux e macOS, nessuna alternativa in PowerShell |

Molti terminali offrono ulteriori scorciatoie, ed è consigliabile consultare la documentazione del proprio ambiente. Queste scorciatoie universali sono comunque un ottimo punto di partenza.

## Cos'è Bash

**Bash** sta per *Bourne Again SHell* ed è probabilmente la shell più comune negli ambienti Unix-like. Saper navigare in questa shell e usarne i comandi più comuni è molto utile.

### Comandi per navigare nel filesystem

- `pwd` stampa nel terminale la directory di lavoro corrente. La «directory di lavoro» (*working directory*) è quella a cui punta in quel momento il terminale, informazione importante per molti altri comandi.
- `cd` cambia directory, nel caso il terminale punti a quella sbagliata. Si può indicare un percorso **assoluto**, che inizia con una barra (`/`), un percorso **relativo**, senza prefisso, e usare `..` per salire alla directory padre.
- `ls` elenca il contenuto della directory di lavoro, utile per verificare se un file o una cartella esiste. Accetta flag per mostrare i file nascosti (`-a`), i permessi dei file (`-l`) e altro.
- `less` e `cat` permettono di visualizzare il contenuto di un file.

### Comandi per gestire i file

- `mkdir` crea una nuova directory (cartella); `touch` crea un nuovo file. Entrambi accettano il nome da creare: per esempio `touch readme.md` crea un file Markdown chiamato `readme.md`.
- `mv` sposta o rinomina un file; richiede il vecchio e il nuovo nome (per esempio per trasformare `readme.md` in `readthis.md`).
- `rm` rimuove (elimina) un file e, con il flag `-r`, una directory. A volte viene chiesta conferma per eliminare un file protetto da scrittura; il flag `-f` sopprime la richiesta.
- `cp` copia un file o una directory in una nuova posizione. A differenza di `mv`, non rimuove l'originale; per copiare una directory serve il flag `-r`.

### Stampare testo nella console

`echo` è l'equivalente Bash di `console.log()` o `print()`: prende come argomento una stringa tra virgolette e la stampa nel terminale. Diventa utile combinato con simboli di controllo: `>` indica un file da creare o sovrascrivere con la stringa, come in `echo "Naomi was here." > readme.md`, mentre `>>` aggiunge il testo in coda al file.

### Altri comandi

Esistono molti altri comandi Bash, come `head`, `tail`, `chown` e `chmod`. Per consultare il manuale o la pagina di aiuto di quasi ogni comando si usa `man`. I comandi più usati si ricordano facilmente; per tutti gli altri si può sempre consultare la pagina del manuale.

## Opzioni e flag dei comandi

Oltre agli argomenti, come in `touch readme.md`, un comando può ricevere **opzioni** (o **flag**): argomenti speciali che ne modificano il comportamento. I due termini sono usati come sinonimi, anche se «flag» si usa più spesso per le opzioni che funzionano come interruttori on/off.

Le opzioni sono in genere precedute da uno o due trattini (`-`), il che le distingue visivamente dagli argomenti.

### Forma lunga (due trattini)

Molte applicazioni, come `ls`, accettano `--version`, che stampa la versione dell'applicazione invece di eseguirne i comandi, e `--help`, che stampa le istruzioni d'uso.

### Forma breve (un trattino)

La forma breve usa in genere opzioni di una sola lettera. Per esempio `-a` con `ls` elenca tutti i file, compresi quelli nascosti che iniziano con un punto (`.`), come `.env`.

Il vantaggio delle opzioni brevi è che si possono concatenare: al posto di `ls --all --human-readable --size` si può scrivere `ls -ahs`.

### Passare valori alle opzioni

Alcune opzioni richiedono un valore; il modo di passarlo dipende dal fatto che sia obbligatorio o facoltativo.

Un'opzione breve che richiede un valore lo separa di solito con uno spazio. Per impostare la larghezza (`width`) dell'output di `ls`:

```bash
ls -w 50
```

Un'opzione lunga che richiede un valore, nei programmi GNU come `ls`, accetta il valore dopo un segno di uguale (`=`) oppure separato da uno spazio. I due comandi seguenti sono equivalenti:

```bash
ls --width=50
```

```bash
ls --width 50
```

Alcune opzioni lunghe accettano il valore solo in modo facoltativo: in questo caso il valore va collegato all'opzione con `=`. Per esempio `--color` di `ls` può essere usata da sola o con un valore che abilita o esclude i colori:

```bash
ls --color=never
```

Scrivendo invece `ls --color never`, `ls` tratterebbe `never` come argomento posizionale, cioè come nome di un file da elencare, e non come valore di `--color`. Conoscere questa differenza evita di passare per errore il valore di un'opzione come argomento posizionale. In caso di dubbio si può in genere usare `--help` per vedere la sintassi prevista.

## Impostare la lingua di sistema e il layout della tastiera per Bash e PostgreSQL

Molti strumenti di programmazione si aspettano comandi scritti con i caratteri standard della tastiera inglese. Questo è particolarmente importante per simboli come punto e virgola (`;`), virgolette, barre e altri caratteri speciali. Se il sistema operativo o il layout della tastiera usa una configurazione non inglese, alcuni caratteri possono comportarsi in modo diverso dal previsto, causando errori confusi nell'inserimento di comandi SQL o di terminale.

### Passare al layout US

Per lavorare con Bash e PostgreSQL è consigliabile passare temporaneamente al layout inglese (US), soprattutto se i comandi producono caratteri inattesi o errori di sintassi con simboli come `;` o `\`. GitHub Codespaces usa il layout della tastiera locale, quindi cambiarlo sul proprio computer influisce anche sulla digitazione dentro Codespaces.

**Windows**

1. Aprire **Impostazioni** > **Ora e lingua** > **Lingua e area geografica**.
2. Aggiungere **Inglese (Stati Uniti)** se non è già installato.
3. Tra i layout di tastiera selezionare quello **US**.
4. Se necessario, spostare il layout US in cima all'elenco.

**macOS**

1. Aprire **Impostazioni di Sistema** > **Tastiera** > **Fonti di input**.
2. Aggiungere il layout **Inglese (US)**.
3. Verificare che il layout US sia quello attivo.

**Linux** (Ubuntu, Debian, Mint e simili)

1. Aprire le impostazioni di tastiera del sistema.
2. Aggiungere il layout **Inglese (US)**.
3. Se possibile, spostarlo in cima all'elenco dei layout.

Alcuni sistemi Linux consentono di controllare e cambiare il layout anche dal terminale. Prima si controlla il layout corrente:

```bash
setxkbmap -query
```

Poi si passa al layout US:

```bash
setxkbmap us
```

### Verificare il layout

Dopo il cambio si provano questi caratteri in una casella di testo o nel terminale:

```md
; : / \ | ' " $ { } [ ] ( )
```

Se i simboli compaiono correttamente, il layout è probabilmente configurato bene. Alcuni layout non inglesi trattano `'` e `"` come *dead keys* (tasti morti), cioè restano in attesa di un tasto successivo invece di scrivere subito. Con il layout US dovrebbero comparire immediatamente; se un carattere non appare subito, il layout non è stato cambiato del tutto.

### Tastiere fisiche non US

Con una tastiera fisica non US (per esempio AZERTY, QWERTZ o varianti regionali di QWERTY) i tasti dei simboli si trovano in posizioni diverse. In tal caso, dopo il passaggio al layout US, si usa la tastiera su schermo o il visualizzatore di tastiera del sistema operativo per individuare tasti come <kbd>;</kbd>, <kbd>/</kbd>, <kbd>\\</kbd>, <kbd>|</kbd>, <kbd>'</kbd> e <kbd>"</kbd>.

Il layout inglese (US) garantisce che i comandi Bash e PostgreSQL si comportino esattamente come previsto durante i workshop; terminati questi, si può tornare al layout originale.
