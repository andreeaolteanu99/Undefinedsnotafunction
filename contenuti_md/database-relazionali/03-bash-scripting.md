# Bash scripting

Bash non è soltanto una shell con cui eseguire comandi: supporta un vero linguaggio di scripting, utilizzabile per automatizzare attività anche complesse. Lo **scripting Bash** consiste nello scrivere in un file una sequenza di comandi Bash, che poi si esegue con Bash per lanciarne tutto il contenuto.

## Esempio di script Bash

```bash
#!/bin/bash

servers=("prod" "dev")

for server in "${servers[@]}"
do
  echo "Pulling $server"
  rsync --archive --verbose $server:/etc/nginx/conf.d/server.conf configs/$server.conf
done
```

Lo script scarica i file di configurazione di NGINX da un elenco di server remoti, operazione utile per fare il backup di quelle configurazioni in un repository locale. NGINX è un web server molto diffuso.

### Lo shebang

La prima riga è detta **shebang** (`#!`) e indica al sistema quale interprete usare per eseguire lo script. Valori comuni sono `/usr/bin/bash`, `/bin/bash` o `/bin/sh`.

### L'elenco `servers`

La riga `servers=("prod" "dev")` crea un elenco di stringhe con i nomi dei server. `"prod"` indica di solito il sito di produzione, mentre `"dev"` indica il sito di sviluppo, usato in genere per provare nuove funzioni e modifiche prima di rilasciarle nell'ambiente di produzione reale.

### Il ciclo `for`

L'elenco viene poi percorso con un ciclo `for`: la sintassi `servers[@]` espande l'elenco nei suoi singoli elementi, e a ogni iterazione l'elemento corrente viene assegnato a `server`.

### Il blocco logico del ciclo

L'istruzione `do` segna l'inizio del blocco logico del ciclo, cioè il codice da eseguire a ogni iterazione.

- `echo "Pulling $server"` interpola il valore corrente della variabile `server` (qui `prod` o `dev`) e lo stampa nel terminale.
- `rsync` scarica poi il file vero e proprio dal server e lo salva in locale, usando ancora l'interpolazione per costruire il comando.
- `done` segna la fine del blocco logico del ciclo.

## Vantaggi dello scripting Bash

### Ampia disponibilità

Quasi ogni ambiente Unix include Bash, quindi lo script può essere eseguito così com'è, senza configurare runtime come Node.js o Python.

### Accesso alle applicazioni binarie

Si ha accesso con il minimo sforzo a tutte le applicazioni binarie disponibili sul sistema: se per esempio è installato `doctl`, lo script può eseguire quel binario. Un **binario** è un programma compilato che il computer esegue; richiamarlo da uno script ne avvia il programma.

### Test direttamente nel terminale

La sintassi usata nello script è eseguibile anche direttamente nel terminale. Provare una piccola parte dello script diventa quindi molto più semplice: basta copiarla e incollarla nel terminale per vederne il risultato.

Conoscere Bash migliora le capacità di scripting e rende molto più padroni della riga di comando.
