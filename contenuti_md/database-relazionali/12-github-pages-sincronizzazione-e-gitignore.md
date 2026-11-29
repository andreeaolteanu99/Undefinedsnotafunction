# GitHub Pages, sincronizzazione con il remote e .gitignore

## Pubblicare un progetto con GitHub Pages

### Cos'è GitHub Pages

**GitHub Pages** è un'ottima opzione per pubblicare (*deploy*) siti statici, cioè applicazioni che non richiedono un server back-end per gestire la logica: le applicazioni che girano interamente lato client, nel browser dell'utente, possono essere pubblicate completamente su questa piattaforma. Inoltre GitHub Pages è completamente gratuito per i progetti open source: un ulteriore buon motivo per rendere open source un progetto.

Come si pubblica dipende da come funziona l'applicazione.

### Creare una semplice pagina HTML

Si parte da una semplice pagina HTML, da aggiungere se si vuole a un repository esistente:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>freeCodeCamp</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <h1>Welcome to freeCodeCamp's Lessons!</h1>
    <p>Let's have some fun learning about Git and GitHub!</p>
  </body>
</html>
```

### Aprire le impostazioni di Pages

Nel repository si clicca sulla scheda «Settings» per aprire le impostazioni, poi si seleziona «Pages» nella barra laterale. All'inizio le opzioni sono poche, ma aumentano man mano che si configura. Per prima cosa si indica a GitHub da dove pubblicare.

### Pubblicare da un branch

Si lascia l'opzione «Deploy from a branch», perché non si usa alcun framework e non sono state configurate GitHub Actions. Si imposta poi il branch di pubblicazione su `main`, per pubblicare ciò che contiene.

Si può scegliere di pubblicare dalla cartella radice del progetto oppure da una cartella `docs`. Questa funzione è usata da progetti come freeCodeCamp, che in passato includevano la documentazione nell'app, in modo da pubblicare solo la documentazione su GitHub Pages tramite la cartella `docs`. In questo caso si lascia la cartella `/` (radice) e si clicca su «Save» accanto al menu a tendina.

### Domini personalizzati e predefiniti

Dopo il salvataggio compare un nuovo campo per configurare un **dominio personalizzato**: chi ne ha già uno e vuole usarlo può seguire il link alla documentazione; in questo caso il campo si lascia vuoto.

Si vede anche il dominio su cui è stato pubblicato il nuovo sito GitHub Pages. Senza dominio personalizzato, quello predefinito è `<username>.github.io`, dove `<username>` è il nome dell'account (o dell'organizzazione, se il repository appartiene a un'organizzazione). Il repository viene servito su un percorso che corrisponde al suo nome, per esempio `<username>.github.io/<repo-name>`. Visitando l'URL si vede il sito.

### Aggiornare il sito pubblicato

Quando si fa il push di nuove modifiche sul branch `main`, GitHub Pages aggiorna automaticamente il sito pubblicato con le ultime modifiche. Il processo può richiedere qualche minuto, a seconda del carico del server, e può servire un hard refresh per svuotare la cache.

Con questo si è pubblicata una semplice applicazione web. Si possono includere anche file CSS e JavaScript per creare siti belli e interattivi, e con un framework come React o Angular si possono pubblicare anche applicazioni basate su di essi.

## Restare sincronizzati con il repository remoto

### Perché i branch sono importanti

I branch si usano per lavorare a modifiche isolate ed evitare di «sporcare» il branch `main`. Se si fanno commit direttamente su `main` e il repository upstream accetta altre modifiche che non sono proprie, si ottiene una **cronologia divergente** (*divergent history*): i commit del proprio `main` non sono più allineati ai commit del `main` upstream, e sincronizzare le modifiche upstream diventa un incubo.

Con buone pratiche di branching il problema non si pone. Si parte da un fork clonato in locale con un remote `upstream` che punta al repository originale. Se non c'è, si fa il fork, si clona il proprio fork in locale e si esegue:

```sh
git remote add upstream <url>
```

Al posto di `<url>` va l'URL SSH del repository originale, NON del fork.

### Scaricare le ultime modifiche upstream

Con `upstream` configurato si portano le ultime modifiche con questa serie di comandi:

```sh
git checkout main
git fetch upstream
git merge upstream/main
```

- `git checkout main` assicura di essere sul proprio branch `main` locale.
- `git fetch upstream` indica a Git di recuperare le ultime modifiche dal remote upstream (il repository originale). A differenza di un `pull`, Git non aggiorna automaticamente il branch. Questo è importante perché il `main` locale è collegato al `main` del proprio fork, non a quello del repository originale: un `git pull` potrebbe avere effetti inattesi.
- `git merge upstream/main` indica a Git di unire le ultime modifiche del branch `main` del remote upstream nel branch corrente, che è il `main` locale perché è quello in checkout.

### Reimpostare lo stato di un branch

Se il merge fallisce, per esempio perché si è fatto per errore un commit su `main` e Git non riesce a unire le cronologie divergenti, e non si sono fatte pull request dal proprio `main`, si può eseguire un hard reset per forzare l'aggiornamento del branch:

```sh
git reset --hard upstream/main
```

`git reset` reimposta lo stato corrente di un branch. Il flag `--hard` forza i file locali a coincidere con lo stato del branch, garantendo un punto di partenza pulito. `upstream/main` indica che il branch corrente (`main`) deve coincidere con il `main` del remote upstream. Questo comando va usato con cautela: ogni volta che si aggiorna forzatamente una cronologia Git possono succedere cose strane e spiacevoli.

### Aggiornare il fork remoto

Dopo aver aggiornato correttamente il `main` locale è importante fare il push di quello stato sul fork remoto (cioè `origin`):

```sh
git push
```

Se però si è dovuto fare un hard reset per ripulire la cronologia, può darsi che anche il fork remoto abbia una cronologia divergente e che il push fallisca. In tal caso si può forzare il push:

```sh
git push --force
```

**Questo comando richiede molta cautela.** Un force push riscrive di fatto la cronologia remota, e se si è sbagliato qualcosa, un push forzato diventa un incubo da districare.

Fare il push delle modifiche sincronizzate sul fork remoto è importante perché permette di clonare in sicurezza il fork con le ultime modifiche se si perde il repository locale. Una volta sincronizzato `main`, si può creare un nuovo branch da quello stato per iniziare un altro contributo, partendo dall'ultima versione del codice originale.

## Il file `.gitignore`

Il file `.gitignore` è un file speciale legato alle operazioni di Git. Il nome suggerisce che serva a dire a Git di ignorare qualcosa, ed è l'uso più comune. In realtà dice a Git di **smettere di tracciare** un file: la distinzione è importante e viene chiarita più avanti.

Nel file si elencano le cose che non si vogliono sottoporre a commit.

### Ignorare i segreti

Prima di tutto i file dei segreti: per esempio un file `.env` con le chiavi API consumate dall'applicazione, o un file di chiave GPG privata necessaria per l'autenticazione. Qualsiasi file che contenga informazioni sensibili da non rendere pubbliche va ignorato con `.gitignore`. Anche se il repository è privato, bisogna comportarsi come se fosse pubblico, facendo attenzione a non committare segreti.

```sh
# Secrets
.env
github.key
```

Si è detto a Git di ignorare il file `.env`, dove si tengono i segreti, e il file `github.key`, che contiene una chiave GPG privata.

### Ignorare le dipendenze

Poi i pacchetti, o dipendenze, usati dal progetto. In un progetto Node.js, per esempio, si installano probabilmente pacchetti da npm; finiscono in una cartella `node_modules` del progetto, in modo che il codice possa importarli e usarli. La cartella `node_modules` diventa però enorme, e non si vuole certo fare il commit di tutti quei pacchetti e tracciarne le modifiche a ogni aggiornamento. Si fa invece il commit del file `package.json` e del relativo lockfile (per esempio `package-lock.json`, `pnpm-lock.yaml`): indicano a npm quali pacchetti e versioni installare, così chi contribuisce può installare le stesse dipendenze senza che siano nel repository.

```sh
# Secrets
.env
github.key

# Packages
node_modules
```

Una nota sulla sintassi: con una voce come `node_modules`, Git ignora tutto ciò che corrisponde a quel pattern, quindi ignora la directory `node_modules` nella radice del progetto ma anche quella nella directory `client`. Per ignorare solo quella nella radice si antepone una barra: `/node_modules` ignora la `node_modules` della radice ma non `client/node_modules`. Qui non è ciò che si vuole, quindi la voce resta `node_modules`.

### Ignorare gli output di build

Poi gli output di build. Per esempio, compilare un progetto TypeScript può produrre una cartella `dist` con l'output JavaScript. Non se ne fa il commit perché gonfia la cronologia di Git: si ignora, e chi contribuisce può riprodurla eseguendo lo stesso comando di build.

```sh
# Secrets
.env
github.key

# Packages
node_modules

# Outputs
dist
```

A volte un file fuori posto può far fallire il compilatore TypeScript, e l'output JavaScript finisce sparso ovunque. Se si scrive esclusivamente TypeScript, si può usare la sintassi *glob* per ignorare tutti i file JavaScript:

```sh
# Secrets
.env
github.key

# Packages
node_modules

# Outputs
dist
*.js
```

Altri output comuni da ignorare: la directory `coverage` (risultati della copertura dei test unitari), una directory `.angular` con Angular, una directory `.next` con NextJS e così via. Con un framework che genera file va controllata nella documentazione la voce da aggiungere a `.gitignore`.

### Ignorare i file dell'IDE

Poi i file dell'IDE. I prodotti JetBrains, per esempio, possono usare una cartella `.idea` per le configurazioni specifiche; Visual Studio Code usa una cartella `.vscode`. Sono in genere da ignorare, perché contengono file specifici dell'ambiente locale, di cui gli altri contributori non hanno bisogno (usano le proprie configurazioni).

```sh
# Secrets
.env
github.key

# Packages
node_modules

# Outputs
dist
*.js

# IDE
.vscode
```

### Sintassi di negazione

La cartella `.vscode` contiene però un file `settings.json` con impostazioni di workspace che potrebbero essere utili ai contributori, perché permette loro di configurare estensioni e ambiente in modo più simile al proprio. Si usa quindi la **sintassi di negazione** (`!`) per «non ignorare» quel file:

```sh
# Secrets
.env
github.key

# Packages
node_modules

# Outputs
dist
*.js

# IDE
.vscode
!.vscode/settings.json
```

### Ignorare i file di sistema

Su macOS esiste il file `.DS_STORE`, che contiene metadati usati dal Finder per decidere come mostrare la directory (con miniature o come elenco). Analogamente, su Windows può comparire un file nascosto `Thumbs.db`, che memorizza in cache le miniature della directory. In genere conviene ignorarli, perché sono impostazioni personali che non hanno effetto sul progetto:

```sh
# Secrets
.env
github.key

# Packages
node_modules

# Outputs
dist
*.js

# IDE
.vscode
!.vscode/settings.json

# System Files
.DS_STORE
Thumbs.db
```

### Ignorare file già sottoposti a commit

Si supponga di aver sottoposto a commit per errore la directory `dist` e di volerla ora rimuovere e ignorare. Non basta aggiungerla a `.gitignore`: questo non fa sparire il contenuto già committato, ma dice a Git di smettere di tracciare il file. Quindi, ignorando un file già committato, Git non traccia più le modifiche, ma non traccia nemmeno l'eliminazione del file.

Occorre invece prima eliminare il file e creare un commit con l'eliminazione; poi si aggiunge la voce a `.gitignore` e si crea un secondo commit con quell'aggiornamento. Da quel momento, quando il file viene ricreato, Git lo ignora e non compare nei commit.

### Template di `.gitignore`

Per progetti in altri linguaggi, come Python, gli elementi da ignorare sono diversi. GitHub mantiene un utilissimo repository di template `.gitignore` per vari linguaggi e framework: <a href="https://github.com/github/gitignore" target="_blank">https://github.com/github/gitignore</a>.
