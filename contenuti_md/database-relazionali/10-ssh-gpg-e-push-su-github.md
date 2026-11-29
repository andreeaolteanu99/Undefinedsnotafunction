# Chiavi SSH e GPG, e push su GitHub

## Chiavi SSH e GPG

Prima di poter fare il push di un repository su GitHub occorre essere autenticati. Le chiavi SSH e GPG usano entrambe una **coppia di chiavi pubblica e privata**: la chiave privata resta sul computer locale e serve per autenticarsi, mentre la chiave pubblica si condivide con le persone o i servizi che devono convalidare l'autenticazione. In altre parole, la chiave privata serve per eseguire un'azione e la chiave pubblica per verificarla.

- **GPG** (*GNU Privacy Guard*): le chiavi servono in genere per firmare file o commit. Chiunque può usare la chiave GPG pubblica per verificare che la firma del file provenga da quella chiave e che il contenuto non sia stato modificato o manomesso.
- **SSH** (*Secure SHell*): le chiavi servono in genere per autenticare una connessione remota a un server tramite l'utility `ssh`. Una chiave SSH può però essere usata anche per firmare i commit.

### Generare le chiavi

Chiave GPG:

```sh
gpg --full-generate-key
```

Chiave SSH (occorre indicare la propria e-mail reale):

```sh
ssh-keygen -t ed25519 -C "your_email@example.com"
```

Entrambi i comandi chiedono una passphrase per proteggere la chiave: è facoltativa ma fortemente consigliata.

### Trovare le chiavi pubbliche

Per le chiavi SSH si ottengono due file, uno per la chiave privata e uno per la pubblica. I nomi delle chiavi pubbliche terminano con `.pub`, per evitare di condividere per errore la chiave privata. I file si trovano in `~/.ssh`.

Le chiavi GPG si trovano invece in una directory nascosta e cifrata. Per elencare le chiavi si esegue:

```sh
gpg --list-secret-keys --keyid-format=long
```

Per ottenere la chiave pubblica:

```sh
gpg --armor --export "<key id>"
```

### Firmare i commit con una chiave GPG

Per firmare i commit con la chiave GPG occorre caricare sul proprio account GitHub la chiave **pubblica** (non quella privata). Poi si prende l'ID breve ottenuto dall'elenco delle chiavi e lo si imposta come chiave di firma di Git:

```sh
git config --global user.signingkey <your_gpg_key_id>
```

Si passa quindi il flag `-S` a `git commit` per firmare un commit specifico (viene richiesta la passphrase). Per firmare automaticamente ogni commit si imposta a `true` la configurazione di firma automatica:

```sh
git config --global commit.gpgsign true
```

### Firmare i commit con una chiave SSH

La firma con chiave SSH è una funzione relativamente recente di GitHub. Occorre prima caricare la chiave sull'account GitHub, poi impostare Git in modo che usi SSH come formato di firma:

```sh
git config --global gpg.format ssh
```

Come chiave di firma si indica il percorso del file anziché un ID:

```sh
git config --global user.signingkey <path_to_your_ssh_keys>
```

Infine si può abilitare la firma automatica come per una chiave GPG.

Con uno dei due metodi si ottengono **commit verificati**, che ricevono un badge speciale su GitHub.

## Fare il push di un repository locale su GitHub

Per un progetto esistente in locale che si vuole aggiungere a GitHub si procede così.

### Creare un repository vuoto su GitHub

Si crea un nuovo repository su GitHub senza alcun file. Se l'operazione è corretta, si viene reindirizzati a una pagina che include l'URL necessario per clonare il repository.

### Inizializzare un repository Git locale

Dal terminale ci si posiziona in un progetto esistente. Nell'esempio il progetto locale è `super-awesome-game`, con questi file:

```sh
jessicawilkins super-awesome-game >> ls
README.md  index.html script.js  styles.css
```

Per attivare il controllo di versione con Git si esegue `git init` nella directory del progetto: inizializza un repository Git vuoto, in modo che Git possa cominciare a tracciare le modifiche. Se corretto, si vede un output simile a questo:

```sh
jessicawilkins super-awesome-game >> git init
Initialized empty Git repository in /Users/jessicawilkins/workspace/freeCodeCamp/super-awesome-game/.git/
```

L'inizializzazione aggiunge una directory nascosta `.git`, visibile con `ls -a`, che elenca tutti i file e le directory, anche quelli nascosti:

```sh
jessicawilkins super-awesome-game >> ls -a
.          ..         .git       README.md  index.html script.js  styles.css
```

Non bisogna eliminare la directory `.git`, altrimenti si perde tutta la cronologia di Git.

### Controllare lo stato del repository

`git status` mostra lo stato corrente della directory di lavoro ed è un comando molto usato nel flusso di lavoro:

```sh
jessicawilkins super-awesome-game >> git status
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	README.md
	index.html
	script.js
	styles.css

nothing added to commit but untracked files present (use "git add" to track)
```

- `On branch main` significa che ci si trova nel branch `main`. Un **branch** in Git è uno spazio di lavoro separato in cui fare modifiche. Il branch `main` rappresenta spesso il branch principale o di produzione in un'applicazione reale; i team creano più branch per nuove funzionalità e correzioni di bug e poi ne fanno il merge in `main`.
- `Untracked files` indica che Git ha rilevato file che al momento non sta tracciando.

Un file può trovarsi in cinque stati:

1. **Untracked** (non tracciato): il file è nuovo per il repository e Git non l'ha mai «visto».
2. **Modified** (modificato): il file esisteva nel commit precedente e ha modifiche non ancora committate.
3. **Ignored** (ignorato): di norma non si vedono in Git, ma l'IDE può avere un indicatore. I file ignorati sono esclusi dalle operazioni di Git, in genere perché inclusi nel file `.gitignore`.
4. **Deleted** (eliminato): il contrario di un file non tracciato, cioè un file che esisteva ed è stato rimosso.
5. **Renamed** (rinominato): file il cui contenuto è invariato ma il cui nome o posizione sono stati modificati. In alcuni casi un file è considerato rinominato anche con un piccolo numero di modifiche.

### Preparare le modifiche (staging)

Per le modifiche non ancora committate occorre prima metterle in **staging**. L'*area di staging* è un file speciale nella directory `.git` che contiene le informazioni che entreranno nel commit successivo. Un **commit** è di fatto un'istantanea dello stato corrente del repository.

Per mettere in staging un file alla volta:

```sh
git add name-of-file
```

Per mettere in staging tutte le modifiche non ancora in staging si usa `git add .`, dove il punto (`.`) è un alias per la directory corrente. Alcuni sviluppatori sconsigliano `git add .` perché si rischia di aggiungere file non voluti; in tal caso si può togliere un file dallo staging con:

```sh
git reset name-of-file
```

In generale, se si controlla con `git status` quali file vengono aggiunti prima di metterli in staging, non ci sono problemi.

### Fare il commit

Dopo lo staging si esegue il commit con `git commit`: si apre l'editor preferito impostato nella configurazione di Git, nel quale scrivere un messaggio dettagliato delle modifiche. In alternativa si può fornire un messaggio più breve con `git commit -m`:

```sh
git commit -m "short message goes here"
```

Anche con `-m` conviene scrivere un messaggio descrittivo, che dia contesto alle modifiche. Alcuni esempi di buoni messaggi:

```sh
git commit -m "feat(api): implement JWT-based authentication"
git commit -m "fix(auth): correct token expiration time"
git commit -m "refactor: simplify login flow logic"
```

`feat(api)` e `fix(auth)` seguono lo stile **Conventional Commits**, che fornisce contesto sul tipo di modifiche di un commit.

Dopo il commit, eseguendo di nuovo `git status` si vede:

```sh
On branch main
nothing to commit, working tree clean
```

Per vedere tutti i commit precedenti del progetto si usa `git log`, che elenca i commit con informazioni utili come autore, data, messaggio e **hash** del commit, una lunga stringa che lo identifica in modo univoco.

### Fare il push su GitHub

Terminato il lavoro di commit si può fare il push su GitHub. Prima si imposta la connessione remota con il repository remoto, qui con SSH:

```sh
git remote add origin git@github.com:your-github-username/name-of-repo.git
```

Poi si esegue il push:

```sh
git push -u origin main
```

Il flag `-u` è l'abbreviazione di `--set-upstream`: collega il branch `main` locale al branch `main` remoto su `origin`. Serve una sola volta per ogni nuovo branch; dopo basta eseguire `git push` senza indicare il nome del branch.

Se tutto è corretto, nel terminale compare un risultato simile a questo:

```sh
Enumerating objects: 3, done.
Counting objects: 100% (3/3), done.
Delta compression using up to 8 threads
Compressing objects: 100% (2/2), done.
Writing objects: 100% (3/3), 253 bytes | 253.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To https://github.com/jdwilkin4/super-awesome-game.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

Aggiornando la pagina del repository su GitHub si vedono le nuove modifiche.

### Scaricare le modifiche da un repository remoto

Quando si collabora con altri a un progetto e occorre scaricare nuove modifiche dal repository, si usa il comando `git pull`.
