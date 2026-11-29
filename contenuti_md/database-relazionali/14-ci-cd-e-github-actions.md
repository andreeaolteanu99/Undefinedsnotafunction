# CI/CD e GitHub Actions

## Cos'è CI/CD

**CI** sta per *Continuous Integration* (integrazione continua) e **CD** per *Continuous Delivery* (consegna continua) o *Continuous Deployment* (rilascio continuo). Insieme, questi processi permettono di rilasciare automaticamente le modifiche di un'applicazione dopo aver verificato che siano funzionanti.

- In una **pipeline CI** si possono eseguire per esempio il linter e i test sul codice. Le pipeline CI girano di norma sulle pull request, per assicurare che le modifiche non rompano l'app, e anche sul branch `main`, per garantire che sia pronto per il rilascio.
- Una **pipeline CD** può girare anche sulle pull request, se si configura un ambiente di anteprima per vedere le modifiche dal vivo, ma si esegue anche sul branch `main` per rilasciare in modo continuo le modifiche man mano che vengono accettate e unite.

## Cosa sono le GitHub Actions

**GitHub Actions** fornisce **runner effimeri** (come un computer temporaneo) su cui eseguire comandi specifici. Le azioni si configurano con un file **YAML**. Si possono avere più file per specificare azioni diverse: per esempio uno per la CI e uno per la CD.

## Esempio di file di configurazione

Un semplice esempio di CI:

```yml
name: Node.js CI
on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main

jobs:
  lint:
    name: Lint and Test
    runs-on: ubuntu-latest

    steps:
      - name: Checkout Source Files
        uses: actions/checkout@v4

      - name: Use Node.js v22
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 10

      - name: Install Dependencies
        run: pnpm install

      - name: Lint Source Files
        run: pnpm run lint

      - name: Verify Build
        run: pnpm run build

      - name: Run Tests
        run: pnpm run test
```

## Le parti del file di configurazione

La prima sezione:

```yml
name: Node.js CI
on:
  push:
    branches:
      - main
  pull_request:
    branches:
      - main
```

- `name` definisce il nome dell'azione, che compare in punti come la sezione dei controlli di stato di una PR.
- `on` definisce i **workflow trigger**, cioè gli eventi che attivano l'esecuzione dell'azione. Qui l'azione parte quando si fa il push di commit su `main` e quando una pull request ha `main` come destinazione: la CI gira quando qualcuno apre una pull request e di nuovo quando ne viene fatto il merge.

La sezione `jobs` definisce ciò che l'azione fa davvero:

- la chiave `lint:` è arbitraria e definisce il nome interno del job;
- la proprietà `name` definisce il nome esterno di quel job;
- `runs-on` definisce il tipo di ambiente in cui eseguire l'azione: qui l'ultima versione supportata di Ubuntu.

La proprietà `steps` definisce i passaggi effettivi dell'azione. Il primo blocco:

```yml
      - name: Checkout Source Files
        uses: actions/checkout@v4
```

Il passaggio ha due proprietà: il `name` e `uses`. Quest'ultima è speciale: dice al runner di scaricare da GitHub un'azione pubblica ed eseguirla, invece di eseguire un comando. L'azione `actions/checkout` si occupa di clonare e configurare il repository nel runner.

```yml
      - name: Use Node.js v22
        uses: actions/setup-node@v4
        with:
          node-version: 22

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 10
```

I due blocchi successivi usano anch'essi azioni di terze parti per configurare Node e il gestore di pacchetti pnpm. Entrambi hanno una chiave `with`, con cui si passano argomenti a quelle azioni, come si fa con gli argomenti di una funzione.

Gli ultimi quattro blocchi eseguono il lavoro vero e proprio:

```yml
      - name: Install Dependencies
        run: pnpm install

      - name: Lint Source Files
        run: pnpm run lint

      - name: Verify Build
        run: pnpm run build

      - name: Run Tests
        run: pnpm run test
```

- `Install Dependencies` installa i pacchetti npm;
- `Lint Source Files` esegue il linter;
- `Verify Build` verifica che il codice TypeScript compili;
- `Run Tests` esegue i test unitari.

## Comportamento predefinito

Per impostazione predefinita, se uno di questi passaggi fallisce i restanti vengono saltati e l'intera esecuzione viene segnata come fallita.

## Posizione del file di configurazione

I file YAML vanno inseriti nella directory `.github/workflows` del repository, perché GitHub li trovi e li esegua.

## Per approfondire

Le azioni possono fare molte altre cose: conviene leggere la documentazione ed esplorare le azioni esistenti in progetti come il repository di freeCodeCamp. Queste basi sono comunque sufficienti per capire il funzionamento essenziale di GitHub Actions e della CI/CD.
