# Collaborare: fork, branch, pull request e code review

## Contribuire ai progetti altrui

Creare commit e farne il push sul proprio repository, che si controlla, è semplice. Si può fare lo stesso anche per progetti che non si mantengono, ma servono alcuni passaggi in più.

### Fare il fork di un repository

In genere non si ha **accesso in scrittura** al progetto di qualcun altro, quindi non si possono fare push di commit direttamente. Occorre creare una copia del repository su cui lavorare: questo processo si chiama **fork**.

1. Su GitHub si apre il repository a cui si vuole contribuire e si clicca sul pulsante «Fork» in alto.
2. Si apre un'interfaccia simile a quella di creazione di un repository, con meno opzioni: si può scegliere il proprietario (l'account personale o un'organizzazione a cui si ha accesso), un nuovo nome per il fork e una nuova descrizione.
3. È disponibile anche l'opzione di copiare solo il branch `main` (o quello predefinito del repository): è in genere una buona idea, a meno che non si debba contribuire a un branch di funzionalità specifico. Conviene lasciare la casella selezionata.
4. Si clicca su «Create fork»: il nuovo repository viene creato e si viene portati automaticamente al suo interno.

### Clonare il fork

Si clona poi il fork sul computer locale come per un repository proprio, con SSH o con la GitHub CLI. Per vedere i remote configurati nel clone locale si apre un terminale nella directory del repository locale e si esegue `git remote -v`. L'output è simile a questo:

```sh
origin git@github.com:your-username/your-repo-name.git (fetch)
origin git@github.com:your-username/your-repo-name.git (push)
```

> *Integrazione editoriale:* nel sorgente la seconda voce di ciascun remote è indicata come `(pull)`; qui è corretta in `(push)`, come nell'output reale di `git remote -v`, che per ogni remote mostra l'URL usato per il *fetch* (scaricare) e quello usato per il *push* (inviare).

### Aggiungere il repository originale

Clonando da GitHub, Git configura automaticamente il fork come remote `origin`. Lavorando da un fork serve però spesso aggiornare la propria copia con le modifiche del repository originale. Per questo si aggiunge il repository originale come ulteriore remote: si torna alla pagina da cui si è fatto il fork, si clicca su «Code» e si copia l'URL SSH. Poi si crea un nuovo remote `upstream`:

```sh
git remote add upstream git@github.com:original-repo-username/repo-name.git
```

`upstream` è il nome del remote: se ne può scegliere un altro, ma per convenzione si usa `upstream`. Controllando di nuovo i remote si vede quello nuovo:

```sh
origin git@github.com:your-username/your-repo-name.git (fetch)
origin git@github.com:your-username/your-repo-name.git (push)
upstream git@github.com:original-repo-username/repo-name.git (fetch)
upstream git@github.com:original-repo-username/repo-name.git (push)
```

### Vantaggi del remote `upstream`

Con `upstream` si possono eseguire `git fetch upstream` e `git merge upstream/main` per portare nel fork locale le ultime modifiche del progetto originale.

Un fork è comunque un repository, quindi i commit e i push si fanno allo stesso modo. Tuttavia, quando si modifica il progetto di qualcun altro, esistono strategie specifiche da seguire.

### Cos'è l'open source

I progetti che rendono pubblico il proprio codice sorgente, ne permettono la modifica e accettano contributi di codice si chiamano **open source**. I vantaggi sono molti: la comunità può aiutare a individuare e correggere bug, si impara dai contributi altrui e si favorisce una comunità di sviluppatori che può diventare una rete di contatti.

Chi modifica il progetto di qualcun altro è un **contributore open source**. Contribuire a progetti open source è un'ottima anteprima di come si lavora in un team di sviluppo professionale, e le strategie descritte qui si trasferiscono al primo lavoro retribuito.

In caso di dubbi su come contribuire, la maggior parte dei progetti open source ha **linee guida per i contributi** (*contributing guidelines*) con tutto ciò che occorre sapere. Se non basta, si può aprire una issue sul repository per fare domande oppure, se il progetto ha uno spazio comunitario su una piattaforma come Discord, entrare e chiedere lì.

## Creare un nuovo branch

### Perché i branch sono importanti

Finora commit e push sono stati fatti sul branch predefinito `main`. Può andare bene per un piccolo progetto, ma contribuendo ad altri progetti open source, o quando il proprio progetto cresce, i branch diventano essenziali.

Se per esempio si fa il fork di un repository e si fanno commit sul branch `main` del fork, si possono avere nel fork modifiche che il repository originale non ha accettato: diventa molto difficile aggiornare il proprio branch con le modifiche accettate. Anche nel proprio progetto, passare da un'attività all'altra senza branch è molto più difficile: bisogna tenere traccia a mano di quali modifiche riguardano quale funzionalità o correzione.

### Cos'è un branch

Si può immaginare il branch `main` come un'autostrada in cui ogni commit è un'auto che entra. Per esplorare qualcosa, come creare una nuova funzionalità, si esce un momento dall'autostrada.

Un **branch** è sostanzialmente una deviazione dalla cronologia principale, in cui si può sperimentare liberamente con modifiche per una nuova funzionalità o una correzione. Se le modifiche vanno bene, si torna in autostrada facendo il **merge** del branch in `main`; altrimenti si elimina il branch e si torna a `main` senza accettare le modifiche.

### Creare un branch

Prima di creare un branch si vedono i branch esistenti con `git branch`. L'output può essere:

```sh
* main
```

C'è solo il branch predefinito `main`. L'asterisco (`*`) indica il branch su cui si è attualmente in *checkout*. Si crea un nuovo branch con `git branch` seguito dal nome:

```sh
git branch feature
```

Questo crea un branch chiamato `feature`. Con `git branch` si vedono ora:

```sh
  feature
* main
```

### Passare a un nuovo branch

Il nuovo branch esiste, ma si è ancora su `main`. Per passare al nuovo branch si fa il **checkout**: si dice a Git di caricare i file esattamente nello stato in cui erano in quel punto.

```sh
git checkout feature
```

oppure

```sh
git switch feature
```

Rieseguendo `git branch` si vede:

```sh
* feature
  main
```

L'asterisco si è spostato sul branch in checkout.

### Creare un branch e passarvi in un solo comando

Spesso, dopo aver creato un branch, si vuole passare subito a esso. Invece di due comandi si può usare:

```sh
git checkout -b feature
```

oppure

```sh
git switch -c feature
```

### Lavorare sul branch

Il nuovo branch è un clone di `main`: contiene lo stesso codice che aveva `main` al momento della creazione, e si può aggiungere codice senza influire su `main`. Si è, in sostanza, usciti dall'autostrada per creare una funzionalità. `git status` mostra:

```sh
On branch feature
nothing to commit, working tree clean
```

Si crea un nuovo file `feature.md`:

```sh
echo "This is our new feature" > feature.md
```

Lo stato diventa:

```sh
On branch feature
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	feature.md

nothing added to commit but untracked files present (use "git add" to track)
```

Si mette il file in staging:

```sh
git add feature.md
```

Si fa il commit:

```sh
git commit -m "my new feature"
```

E infine si fa il push del branch `feature` sul proprio repository:

```sh
git push -u origin feature
```

Il flag `-u` collega il branch `feature` locale a quello remoto, così i push successivi si fanno con il solo `git push`.

## Pull request

Dopo aver creato un branch di funzionalità, aver fatto il commit di un nuovo file e il push sul repository remoto, il passo successivo è creare una **pull request** su GitHub.

### Cos'è una pull request

Una **pull request** (PR) è, di fatto, una richiesta di portare (*pull*) le modifiche del proprio branch nel branch di destinazione. È il flusso da usare per contribuire con modifiche al codice di un progetto open source: i maintainer del progetto possono rivedere le modifiche, lasciare commenti, fare domande, suggerire ritocchi e (si spera) approvarle e fare il merge.

### Creare una pull request

Su GitHub, dopo il push di un nuovo branch compare di solito un banner che segnala il push e un pulsante per creare una pull request. Questo pulsante salta alcuni passaggi e snellisce il processo, ma conviene conoscere anche la procedura completa, per i casi in cui il banner non compare:

1. Si clicca sulla scheda «Pull requests» in alto nella pagina del repository.
2. Si clicca «New Pull Request»: si apre l'interfaccia per preparare la richiesta.

### Termini delle pull request

- **base**: la destinazione del merge. Se si vuole fare il merge in `main`, si lascia invariato.
- **compare**: ciò che si vuole unire; qui il branch `feature`. È detto anche **head branch** (branch di testa), termine da ricordare.

Dopo la selezione l'interfaccia si aggiorna e mostra i commit di `feature` che non sono su `main`, cioè ciò di cui si richiede il merge. Si vede anche un **diff**, una rappresentazione visiva delle modifiche effettive. Se si è solo aggiunto un file il diff è molto pulito; per modifiche più complesse GitHub evidenzia modifiche di riga, aggiunte, eliminazioni e altro. Leggere un diff può essere difficile, ma con un po' di pratica si diventa abili.

### Preparare la PR

In alto c'è un piccolo link «compare across forks». Lavorando da un fork di un repository (per esempio quello di freeCodeCamp), permette di cambiare la PR in modo che punti al repository originale invece che solo al branch `main` del fork. Quando non si lavora con un fork si può ignorare.

È importante ricordare che questo esempio serve solo per imparare ed esplorare: non si deve aprire una PR sul progetto di qualcuno con sole modifiche di prova, perché crea rumore inutile per i maintainer.

Quando le modifiche vanno bene e tutto è configurato, si clicca «Create Pull Request», che porta a una nuova interfaccia.

### Dettagli della pull request

In basso ci sono di nuovo l'elenco dei commit e la vista del diff: controllare un'ultima volta prima di creare la PR non fa mai male. Compaiono poi alcuni campi:

- **Titolo**: GitHub lo genera automaticamente in base al commit di cui si fa il merge, se la PR ne contiene uno solo, oppure in base al nome del branch, se i commit sono più di uno.
- **Descrizione**: di solito non è vuota; i maintainer di un progetto possono definire un **template** che viene precompilato. Se esiste, va rispettato il loro flusso di lavoro compilando il template.

In entrambi i casi bisogna leggere la documentazione del progetto sui contributi per capire e seguire le linee guida su come intitolare e compilare la PR.

Essendo il proprietario del repository, a destra si possono impostare revisori (*reviewers*), assegnatari (*assignees*), etichette (*labels*), progetti (*projects*) e traguardi (*milestones*). Nel caso di un progetto altrui non si possono modificare, se non per richiedere una revisione. Terminata la compilazione si clicca su «Create pull request».

### Code review

Quando si fa una pull request sul progetto di qualcun altro, essa deve passare una **code review**: i maintainer valutano la PR, richiedono modifiche, fanno domande e così via. Quando l'hanno approvata, possono fare il merge.

Se il progetto è proprio non occorre attendere una revisione: si controlla la cronologia dei commit nella scheda Commits e le modifiche in Files changed e, se tutto va bene, si fa il merge.

### Aggiornare il repository locale

Dopo il merge si scaricano le modifiche nel repository locale. Dal terminale, restando nella cartella del repository, si passa al branch `main` con `git checkout main`, poi si scaricano le ultime modifiche con `git pull`.

### Strategie di merge di una pull request

Guardando la cronologia con `git log` compare il commit, ma anche un messaggio `Merge pull request #1`. Quando si fa il merge di una PR su GitHub ci sono tre strategie:

- **Merge** (predefinita): porta tutti i commit del branch di testa e poi crea un ulteriore commit per elaborare e registrare il merge.
- **Squash and Merge**: prende TUTTI i commit del branch di testa, li comprime in un unico commit e fa il merge di quel nuovo commit direttamente nel branch di base, senza creare un commit di merge.
- **Rebase and Merge**: prende tutti i commit, li reimposta in modo che «seguano» l'ultimo commit del branch di base e poi fa il merge del branch di testa senza commit di merge. Il rebase è un argomento complesso.

Ogni progetto open source sceglie la strategia più adatta. Proprio per queste differenze di comportamento si deve SEMPRE creare un nuovo branch su cui fare i commit dei propri contributi: non si fanno mai commit direttamente sul branch predefinito `main`, altrimenti le cose si complicano al momento di scaricare le modifiche dal repository originale.

## Il processo di code review

Quando si fa una PR sul proprio repository se ne può fare il merge, perché si ha accesso da maintainer. Contribuendo a un progetto open source altrui, invece, di solito non si hanno questi permessi: occorre attendere che i maintainer eseguano la code review e accettino il contributo, per poi occuparsi del merge.

### I tre passaggi di una code review

Il processo varia da persona a persona e possono esserci approcci specifici del progetto, ma in generale una code review ha tre passaggi.

1. **Verificare che la CI (*continuous integration*) passi.** Si può pensare alla CI come a controlli che verificano che il codice rispetti le linee guida di stile e superi una suite di test. Se la CI fallisce, i maintainer di solito chiedono di aggiornare la PR per risolvere i problemi; gli errori dovrebbero includere un report per capire cosa è andato storto, ma i maintainer possono anche fornire indicazioni più specifiche.
2. **Esaminare le modifiche al codice.** Una volta superati i controlli, i maintainer guardano le modifiche effettive: dalla vista diff vedono cosa è stato modificato, aggiunto o eliminato. Possono chiedere perché si sono scelti certi approcci, quindi è bene essere ponderati e attenti quando si preparano le discussioni. Possono anche richiedere ulteriori modifiche.
3. **Scaricare le modifiche in locale.** I maintainer possono eseguire l'applicazione con le modifiche, testare le funzionalità e verificare che nulla si rompa o si comporti in modo inatteso.

### Approvazione e merge

Se tutto va bene, un maintainer approva la PR, a volte con un commento «LGTM» (*looks good to me*). Dopo l'approvazione, la PR viene unita quando i maintainer sono pronti. Alcuni progetti richiedono più di un'approvazione: freeCodeCamp, per esempio, ne richiede due.

### Quando vengono richieste modifiche

I maintainer possono eseguire una revisione in cui richiedono modifiche, in due forme:

- un semplice **commento** con la richiesta, che indica qualcosa da cambiare o aggiornare lasciando più libertà su come implementarlo;
- un commento ufficiale di **«request changes»**, che in genere blocca il merge della PR: occorre fare le modifiche richieste e lo stesso maintainer deve poi rivedere la PR e chiedere altre modifiche o approvarla.

### Applicare le modifiche richieste

Quando i maintainer hanno in mente modifiche specifiche, possono proporle tramite l'interfaccia di GitHub. Con un suggerimento diretto GitHub offre un pulsante per fare il commit del suggerimento direttamente sul proprio branch. Se i suggerimenti sono più d'uno, conviene passare alla vista dei file (*Files changed*): da lì si possono aggiungere i suggerimenti uno a uno in un **batch** e fare il commit di tutti insieme. È molto utile con molti suggerimenti, perché applicarli singolarmente produrrebbe molti commit e tutti i controlli della CI dovrebbero essere eseguiti per ciascuno, rallentando l'accettazione della PR.

Se le modifiche richieste sono significative, conviene farle in locale, fare il commit sullo stesso branch usato per la PR e fare il push: GitHub aggiorna automaticamente la pull request con i nuovi commit.

### Consigli per una code review senza intoppi

- I maintainer sono persone: i progetti open source raramente generano abbastanza ricavi per lavorarci a tempo pieno, quindi devono avere un altro lavoro. Bisogna avere pazienza nel processo di revisione: non sollecitare ripetutamente i maintainer per una nuova revisione e non cercare di metter loro fretta.
- Contribuire è entusiasmante, ma non va fatto di fretta. Si testano le modifiche in locale: si eseguono le suite di test del progetto, si avvia il server di sviluppo e si verifica manualmente che le modifiche funzionino.
- Si seguono sempre le linee guida per i contributi del progetto specifico.

Tenendo presente tutto questo e impegnandosi al massimo, i contributi dovrebbero procedere senza problemi e la code review dovrebbe concludersi con un'approvazione.
