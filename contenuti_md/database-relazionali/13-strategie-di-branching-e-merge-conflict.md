# Strategie di branching e merge conflict

## Strategie di branching

### Perché creare un branch

Non conviene fare push di molti commit direttamente su `main`. Il branch predefinito deve essere **sempre stabile**: in qualsiasi momento dovrebbe essere possibile scaricare il branch `main` corrente, compilarlo, eseguirlo e testarlo. Se si fa il push di funzionalità parziali o commit *WIP* (*work in progress*), questo può non essere vero.

È inoltre molto comune lavorare a più funzionalità in parallelo. Se si fa il push di lavoro parziale su `main` per più funzionalità contemporaneamente, il debug di un eventuale problema diventa molto più difficile perché le modifiche non sono isolate; inoltre il cambio di contesto (cioè il passaggio da un'attività all'altra) è molto meno pulito.

### Quando creare un branch

Una regola generale è creare un branch per ogni **unità di lavoro isolata**. Se si lavora a una nuova funzionalità OAuth, il lavoro va in un branch dedicato; se poi serve correggere un bug nell'autenticazione con password, quel lavoro va in un altro branch dedicato; per ridisegnare la pagina del profilo utente, ancora un altro branch.

I branch vanno sempre creati a partire da `main`. Se si lavora su un branch per la funzionalità OAuth, prima di creare il branch per la correzione dell'autenticazione si fa il checkout di `main`. Altrimenti, creando il branch della correzione direttamente da quello OAuth, vi si ritrovano i commit del lavoro OAuth e la cronologia si confonde.

### Come dare i nomi ai branch

La scelta spetta a chi lavora (o al progetto a cui si contribuisce). Alcune convenzioni comuni:

| Convenzione | Descrizione | Esempio |
|---|---|---|
| `scope/description` | `scope` è per esempio `feat` o `fix`; `description` è una brevissima spiegazione delle modifiche del branch | `feat/oauth-support` |
| `scope/issue/description` | come la precedente, ma include il numero della issue correlata | `fix/25/password-auth` |
| `username/scope/description` | per progetti in cui tutti lavorano su branch del repository originale invece di fare il fork (comune nei repository interni privati): può essere utile includere il proprio nome utente all'inizio | `naomi-lgbt/feat/profile-redesign` |

### Altre indicazioni sulle strategie di branching

- **Lavori di lunga durata**, come una funzionalità beta che richiede molte ore di sviluppo: può convenire usare un **feature flag** per abilitare selettivamente la logica, invece di un branch. Più un branch resta senza merge, più è probabile incorrere in conflitti.
- **Branch dedicati ad ambienti di rilascio o release.** Il repository di freeCodeCamp, per esempio, usa `prod-staging` e `prod-current` per attivare i rilasci rispettivamente sui server di staging e di produzione. Il team può così iterare più velocemente, facendo il merge quando le modifiche sono pronte e approvate, senza avviare un rilascio a ogni merge: i rilasci si creano facendo il merge dell'ultimo `main` in quei branch di produzione.
- **Release branch**: branch che rappresentano una versione maggiore del prodotto. Permettono di avere uno stato pulito per ogni release principale, quindi se serve fare il *backport* di una patch di sicurezza critica su una versione precedente lo si può fare senza includere alcuna modifica della nuova versione.
- **Non fare il merge in `main` dalla CLI locale.** Si crea invece una pull request con le modifiche e si fa il merge attraverso quel flusso, così si può verificare che i test passino nella CI e controllare nella vista diff che siano incluse solo le modifiche volute.

## Cosa sono i merge conflict

Chi ha frequentato sviluppatori esperti, online o di persona, ha probabilmente sentito parlare dei temutissimi **merge conflict** (conflitti di merge).

Con una buona strategia di branching si può lavorare contemporaneamente a due funzionalità su due branch diversi, oppure lavorare su un branch mentre un collega lavora su un altro: in entrambi i casi ci sono due modifiche indipendenti in corso. A volte entrambi i branch modificano lo stesso file; se l'altro branch viene unito per primo in `main`, le modifiche del proprio branch restano indietro.

Di solito si risolve facendo il merge di `main` nel proprio branch di funzionalità. Ma quando le modifiche dell'altro branch **sono in conflitto** con il proprio, Git non sa quali modifiche si vogliano mantenere durante il merge: questo si chiama merge conflict.

### Risolvere i conflitti su GitHub

Per conflitti più piccoli e semplici GitHub offre un'interfaccia web. Se ci sono conflitti, in fondo alla PR compare un pulsante «Resolve conflicts». Cliccandolo si vede il file con i conflitti, che include il proprio codice e quello in conflitto. Git aggiunge dei **marcatori di conflitto** (*merge conflict markers*) attorno al proprio codice e a quello in conflitto, per identificare il problema:

```sh
1 <<<<<<< feat/conflict
2 Here's some code from my first PR :)
3 =======
4 Here's some code that was merged to main that conflicts with the code on my PR
5 >>>>>>> main
```

- `<<<<<<< feat/conflict` è il **marcatore di apertura**: indica l'inizio delle modifiche del branch corrente. Segue il codice del proprio branch: `Here's some code from my first PR :)`.
- `=======` indica la fine delle proprie modifiche e l'inizio di quelle del branch `main`; qui la riga `Here's some code that was merged to main that conflicts with the code on my PR`.
- `>>>>>>> main` è il **marcatore di chiusura**: indica la fine del conflitto.

Per risolvere occorre decidere quali modifiche mantenere:

- per mantenere **entrambe** le modifiche si rimuovono solo i marcatori di conflitto, lasciando invariato il resto;
- per mantenere le modifiche di **un solo** branch si eliminano i marcatori e le modifiche dell'altro branch;
- se non va bene nessuna modifica, si rimuove tutto dal marcatore di apertura a quello di chiusura, inclusi.

Si tolgono per esempio le modifiche del branch `main` mantenendo le proprie. Il risultato è:

```sh
1 Here's some code from my first PR :)
```

Si clicca «Mark as resolved», che dice a GitHub che la risoluzione è soddisfacente. Se ci fossero altri file, GitHub passerebbe al successivo; essendo quello l'unico file in conflitto, compare il pulsante «Commit merge»: cliccandolo GitHub crea un commit di merge e si torna alla pull request, dove si vedono il nuovo commit di merge e i conflitti risolti.

### Risolvere i conflitti in locale con un merge

Se i conflitti sono troppo complessi per modificarli direttamente su GitHub, e il branch ha pochi commit (o solo un paio modificano quel file), si può fare il merge di `main` nel proprio branch:

```sh
git checkout feat/conflict
git fetch origin
git merge origin/main
```

Durante il merge Git segnala i conflitti da risolvere manualmente e indica quali file vanno sistemati. Aprendo nell'editor i file in conflitto compaiono gli stessi marcatori, con alcune utili aggiunte grafiche in VS Code. Si risolvono i conflitti allo stesso modo, ma questa volta il commit va creato manualmente, come qualsiasi altro commit:

```sh
git add .
git commit -m "chore: resolve conflicts"
```

Dopo questi comandi Git accetta la risoluzione.

### Rebase invece di merge

Con molti commit o molti conflitti può essere utile un **rebase**. Invece di unire le modifiche, il rebase prende tutti i commit del proprio branch e li riapplica in modo che vengano **dopo** le ultime modifiche di `main`. In termini Git, «reimposta» la base del branch sul commit più recente di `main`.

Per sperimentare serve un nuovo branch:

```sh
git checkout main
git pull
git checkout -b feat/rebase
```

### Fare pratica con un rebase

Si generano diversi commit sul branch:

```sh
echo "change one" > README.md
git add .
git commit -m "change one"
echo "change two" > README.md
git add .
git commit -m "change two"
echo "change three" > README.md
git add .
git commit -m "change three"
```

Si fa poi un'altra modifica su `main` per creare un conflitto:

```sh
git checkout main
echo "change four" > README.md
git add .
git commit -m "change four"
```

E si torna al branch di rebase:

```sh
git checkout feat/rebase
```

Si esegue `git rebase -i main`, che esegue il rebase del branch sullo stato corrente di `main`. Il flag `-i` indica la modalità **interattiva**. Compaiono i commit, ciascuno con la parola `pick`, che dice a Git di usare il commit così com'è nel rebase. Salvando e chiudendo il file compare un messaggio di errore che segnala conflitti.

Il commit `change one` è in conflitto con il commit `change four`, quindi va risolto: si apre il file nell'editor, dove compare la stessa interfaccia vista per i conflitti precedenti, e si mantengono per esempio le modifiche di `change one`. Poi si esegue `git add .` per aggiungere le modifiche e `git rebase --continue` per dire a Git che si è pronti a proseguire. Risolto il conflitto nel primo commit, Git gestisce automaticamente il rebase degli altri commit.

### Squash dei commit

Per ripulire la cronologia si possono comprimere (*squash*) i tre commit in uno solo. Si esegue di nuovo `git rebase -i main` per aprire l'editor, si lascia `pick` sul primo comando e si cambiano i due successivi in `squash`. Può ripresentarsi lo stesso conflitto: si risolve allo stesso modo. Dopo aver risolto e proseguito il rebase (o subito, se non ci sono conflitti) si apre l'editor del messaggio del nuovo commit, che conterrà le modifiche dei tre commit compressi. Per esempio lo si chiama `change three complete`. Salvando e chiudendo l'editor Git completa il rebase.

Controllando la cronologia dei commit si vede il singolo commit `change three complete`, correttamente basato sul commit `change four`: il rebase con squash dei commit è riuscito.
