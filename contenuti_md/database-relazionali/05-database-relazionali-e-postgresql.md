# Database relazionali e PostgreSQL

## Cos'è un database relazionale

Un **database relazionale** è un insieme di dati organizzati in **tabelle**, a loro volta composte da **righe** e **colonne**.

- Le **righe** rappresentano i singoli record. Se si archiviano i dati degli utenti, per esempio, ogni riga può rappresentare un utente specifico.
- Le **colonne** rappresentano gli attributi (o campi) che descrivono ogni record. Una tabella di utenti potrebbe avere colonne per attributi comuni come il nome e il codice identificativo nazionale.

Una caratteristica fondamentale dei database relazionali è la possibilità di collegare informazioni diverse mettendo in relazione le tabelle tramite attributi comuni, rendendo più semplice capire come i dati siano legati tra loro.

I database relazionali richiedono uno **schema**, che definisce la struttura complessiva del database: tabelle, colonne, tipi di dato, relazioni e vincoli (*constraint*).

Ogni tabella ha una **chiave primaria** (*primary key*), un identificatore univoco per ciascuna riga. Le chiavi primarie rendono possibili le relazioni tra tabelle tramite le **chiavi esterne** (*foreign key*); per ora è sufficiente sapere che sono fondamentali per collegare i record tra tabelle diverse.

### Un esempio

Si consideri il database di un'organizzazione che gestisce un centro di conservazione della fauna selvatica per animali gravemente minacciati di estinzione.

- Una tabella `animals` può contenere le informazioni generali sugli animali: ogni riga rappresenta un animale e ogni colonna un suo attributo, come specie, dimensioni, peso, età e altre caratteristiche particolari.
- Per identificare in modo univoco ogni animale si aggiunge in genere una colonna `id`, che diventa la chiave primaria della tabella. L'ID di ogni animale può essere usato per collegare il suo record ai record correlati in altre tabelle.
- Una tabella `species` può contenere informazioni su ogni specie, come l'habitat e lo stato di conservazione. Ogni animale della tabella `animals` può fare riferimento a una specie di questa tabella tramite un ID di specie.
- Una tabella può contenere le cartelle cliniche veterinarie degli animali, permettendo al centro di tracciarne salute, cure e farmaci.

Definito questo schema generale, le altre tabelle si collegano alla tabella `animals`, che funge da punto centrale per i dati relativi agli animali. In questo modo non serve conservare tutte le informazioni su un animale in un'unica tabella: i dati correlati stanno in tabelle separate e sono collegati tramite relazioni, e con una singola interrogazione si ottengono i dati specifici di cui si ha bisogno.

### Cos'è una query

Una **query** (interrogazione) è una richiesta di dati specifici al database. Nell'esempio precedente, alcune query possibili sono: trovare tutti gli animali che necessitano di una visita veterinaria, individuare la specie più a rischio presente nel centro, contare gli animali nati in cattività e così via. Le query si possono personalizzare in base alle esigenze.

### Ambiti di applicazione e vantaggi

L'esempio riguarda la conservazione della fauna, ma i database relazionali hanno applicazioni in moltissimi settori: sanità, edilizia, business, videogiochi, istruzione, pubblica amministrazione, e-commerce, social media e altri ancora, oltre allo sviluppo web e ai sistemi di gestione dell'inventario.

Offrono diversi vantaggi:

- **scalabilità**: gestiscono grandi quantità di dati, quindi sono adatti ad applicazioni complesse del mondo reale;
- **integrità dei dati**: la impongono attraverso chiavi primarie, chiavi esterne e tipi di dato, garantendo dati coerenti e accurati.

### Database relazionali e non relazionali

Accanto ai database relazionali esistono quelli **non relazionali**, detti anche **NoSQL**. La differenza principale sta nel modo in cui i dati vengono archiviati: i database non relazionali sono più flessibili, archiviano i dati in file singoli non collegati tra loro e hanno anche un modello di dati più flessibile. Alcuni possono avere uno schema o un modello di dati di base, ma spesso è meno rigido di quello dei database relazionali: i campi dati si possono aggiungere, modificare o rimuovere quando serve.

La scelta tra database relazionale e non relazionale dipende da vari fattori, tra cui la natura dei dati e i requisiti specifici dell'applicazione. Conviene valutare i compromessi tra i due approcci per scegliere quello migliore.

## Database relazionali più diffusi

I database relazionali più comuni sono MySQL, PostgreSQL, SQLite e Microsoft SQL Server.

- **MySQL**: sistema di gestione di database relazionali open source. È molto diffuso nello sviluppo web perché è facile da usare, affidabile ed efficiente per realizzare applicazioni reali, e ha una comunità di sviluppatori attiva che lo supporta e lo mantiene.
- **PostgreSQL**: descritto ufficialmente come «The World's Most Advanced Open Source Relational Database». È un sistema di database a oggetti e relazionale, gratuito e open source, noto per affidabilità, integrità dei dati ed estensibilità. Per esempio si possono definire propri tipi di dato e funzioni personalizzate, e scrivere codice in diversi linguaggi di programmazione senza ricompilare il database.
- **SQLite**: motore di database SQL gratuito, open source e leggero, basato su file. È uno dei motori di database più usati al mondo. È autonomo (*self-contained*) e senza server (*serverless*), e non richiede configurazione: non c'è alcuna procedura di setup iniziale, ideale per partire rapidamente.
- **Microsoft SQL Server**: popolare sistema di gestione di database relazionali sviluppato da Microsoft e usato in varie applicazioni (proprietario).
- **Oracle Database**: sistema di gestione di database relazionali scalabile, spesso usato in applicazioni aziendali che richiedono prestazioni elevate (proprietario).

I primi tre sono gratuiti e open source; gli altri due sono opzioni proprietarie.

## Installare PostgreSQL

### Windows

1. Si va al sito ufficiale <a href="https://www.postgresql.org/" target="_blank">https://www.postgresql.org/</a> e si clicca su «Download».
2. Si seleziona il proprio sistema operativo, ottenendo le istruzioni per quel sistema. Qui si descrive Windows, ma il procedimento è simile negli altri sistemi.
3. Si clicca sul link «Download the installer» e, nella pagina successiva, si sceglie la versione di PostgreSQL da installare: cliccando sull'icona corrispondente parte il download.
4. L'installer compare nella cartella Download (o nella cartella predefinita per i download). Con un doppio clic si avvia il setup e si clicca su Next.
5. Si sceglie la directory di installazione (ne viene proposta una predefinita, personalizzabile).
6. Si selezionano i componenti da installare. Sono quattro:
   - **PostgreSQL Server**, il motore del database;
   - **pgAdmin 4**, strumento di gestione dei database facile da usare;
   - **Stack Builder**, strumento per scaricare e installare software ed estensioni aggiuntive per PostgreSQL;
   - **Command Line Tools**, per interagire con il server PostgreSQL direttamente dal terminale; includono `psql`, un terminale interattivo per eseguire query SQL.
7. Si sceglie la directory in cui archiviare i dati (anche qui c'è un percorso predefinito personalizzabile).
8. Si inserisce una password per il **superuser** del database, l'utente con accesso illimitato a tutti i database e gli oggetti. La password va digitata due volte.
9. Si seleziona la porta su cui il server deve restare in ascolto; di default è `5432`.
10. Si sceglie la **locale** per il nuovo cluster di database: è importante perché il database interpreti correttamente i tipi di dato dipendenti dalla lingua.
11. Si controlla il riepilogo di pre-installazione e si clicca su Next, poi si conferma l'avvio dell'installazione, che richiede solo pochi minuti.
12. Al termine, in base ai componenti installati, può essere proposto di avviare Stack Builder per scaricare strumenti, driver e applicazioni aggiuntivi. Si può avviarlo oppure cliccare su Cancel e farlo in seguito.

Con questo PostgreSQL è installato e pronto all'uso. Il procedimento è simile per gli altri sistemi operativi.

### macOS con Homebrew

Su macOS si può usare Homebrew, un gestore di pacchetti. Dopo aver installato Homebrew si esegue il comando seguente, indicando la versione desiderata dopo il simbolo `@`:

```bash
brew install postgresql@<version>
```

### Usare pgAdmin e psql

- **pgAdmin**: piattaforma open source di amministrazione e sviluppo per PostgreSQL, installata se è stata selezionata tra i componenti. Si cerca tra le applicazioni e si apre pgAdmin 4. Dopo una schermata di caricamento iniziale compare una dashboard da cui avviare un nuovo server, controllare i database, configurare pgAdmin e altro, con link utili alla documentazione. Cliccando su «Servers» in alto a sinistra viene richiesta la password scelta durante l'installazione; dopo averla inserita si accede ai database e alle relative tabelle.
- **psql**: terminale interattivo per le query SQL. Si cerca `psql` tra le applicazioni e lo si apre: si apre la **SQL Shell**, dove si possono eseguire i comandi.

## Cos'è SQL

**SQL** sta per *Structured Query Language*. Fu sviluppato negli anni Settanta e inizialmente era noto come *structured English query language* (SEQUEL), poi abbreviato in SQL. È un linguaggio di programmazione usato per archiviare e gestire dati nei database relazionali, che organizzano i dati in tabelle con righe e colonne: ogni riga è un record e ogni colonna un attributo (o campo) specifico del record.

### Che cosa permette di fare

Con SQL si possono aggiungere, modificare, eliminare, cercare e recuperare dati da un database relazionale. Offre un insieme completo di comandi per interrogare, filtrare, ordinare e aggregare i dati.

- Può ottimizzare le prestazioni del database, perché permette di recuperare solo i dati necessari.
- Si integra facilmente con molti linguaggi di programmazione, quindi consente di interagire con i database direttamente dalle applicazioni.
- È uno standard di settore, garantisce l'integrità dei dati e comprende molte funzioni di sicurezza, come l'autenticazione degli utenti e la cifratura dei dati.
- È scalabile, portabile e compatibile con un'ampia gamma di sistemi di gestione di database.

SQL si basa su comandi, comunemente chiamati **istruzioni SQL** (*SQL statements*) o **query SQL**. Si scrivono usando specifici elementi del linguaggio, o parole chiave, che permettono di eseguire le operazioni necessarie sul database. Con SQL si possono interrogare, manipolare e analizzare i dati per prendere decisioni informate e risolvere problemi reali.

### Eseguire comandi SQL

Prima di inserire comandi SQL occorre aprire la shell `psql`, per interagire direttamente con il database PostgreSQL. Dal prompt dei comandi o dal terminale si digita:

```bash
psql -U <username> -d <database_name>
```

Si sostituisce `username` con il proprio nome utente e `database_name` con il database a cui connettersi. Se non si è ancora creato un database, PostgreSQL ne include automaticamente uno predefinito chiamato `postgres`, che si può usare per fare pratica.

Una volta connessi, il prompt cambia in:

```bash
postgres=#
```

Il prompt mostra il nome del database a cui si è connessi ed è in attesa di comandi SQL. Per convenzione, i comandi SQL terminano con un punto e virgola (`;`).

### Creare un database e connettersi

Il comando seguente crea un database chiamato `my_database`:

```sql
CREATE DATABASE my_database;
```

Si scrive `CREATE`, poi `DATABASE` e il nome del database da creare. Le parole chiave SQL del comando sono scritte in maiuscolo, per convenzione.

Come ci si connette a un database dipende dall'ambiente e dallo strumento in uso. Dal prompt dei comandi o dal terminale si può usare il metodo mostrato sopra; nella shell interattiva `psql` si può cambiare database con il comando abbreviato `\c` seguito dal nome del database:

```bash
\c my_database
```

`\c` e gli altri comandi abbreviati (quelli preceduti da una barra rovesciata) fanno parte della shell `psql`, non del linguaggio SQL, quindi non richiedono il punto e virgola finale.

Dopo la connessione il prompt cambia:

```bash
my_database=#
```

### Creare una tabella

Dopo aver creato un database e averlo selezionato si crea una tabella con `CREATE TABLE`:

```sql
CREATE TABLE products (
  id SERIAL,
  name VARCHAR(255)
);
```

Si scrive `CREATE TABLE` seguito dal nome della tabella da creare (qui `products`). Tra parentesi si indicano poi i nomi delle colonne e, per ciascuna, il tipo di dato dei valori che vi saranno archiviati. In questo esempio la tabella ha due colonne: una per l'ID del prodotto e una per il suo nome.

La convenzione standard per i nomi di tabelle e colonne è lo **snake case**: parole in minuscolo separate da un underscore (`_`), per esempio `delivery_orders`.

## Sintassi generale e tipi di dato

Per definire una tabella occorre specificare il tipo di dato di ogni colonna. La sintassi di base è:

```sql
CREATE TABLE table_name(
  column1 data_type column_constraint,
  column2 data_type column_constraint,
  column3 data_type column_constraint,
  ... etc
);
```

L'obiettivo è scegliere i tipi di dato nel modo più accurato possibile. Le categorie principali in SQL sono sei:

- **Numerici**, come `INTEGER`, `FLOAT`, `SERIAL` e `DECIMAL`.
- **Data e ora**, come `TIMESTAMP`, `DATE` e `TIME`.
- **Carattere e stringa**: `CHAR`, `VARCHAR` e `TEXT`.
- **Unicode**, tra cui `NTEXT` e `NVARCHAR`, usati per garantire che il testo sia archiviato e recuperato correttamente a prescindere dall'origine dei caratteri.
- **Binari**, per dati non testuali come immagini, audio e video.
- **Varie**, come `XML` e `TABLE`.

I tipi di dato variano tra i diversi sistemi di gestione di database, pur essendo in genere molto simili: per l'elenco completo conviene consultare la documentazione. Di seguito i più usati in PostgreSQL.

### Valori numerici

`INTEGER`, assegnato qui a una colonna `units_sold`:

```sql
units_sold INTEGER
```

Occupa 4 byte e può avere valori da -2.147.483.648 a 2.147.483.647. La documentazione ufficiale di PostgreSQL lo descrive come la «scelta tipica per gli interi». `SMALLINT` e `BIGINT` sono praticamente uguali, ma con un intervallo di valori rispettivamente più piccolo e più grande, in base allo spazio che occupano nel database.

PostgreSQL permette inoltre di creare una colonna con la parola chiave `SERIAL`; qui una colonna `id`:

```sql
id SERIAL
```

Non è un vero tipo di dato, ma è molto utile per creare colonne identificative univoche: la colonna ha tipo `INTEGER`, non ammette valori `NULL` e si incrementa automaticamente a ogni nuova riga. La prima riga avrà `id` uguale a `1`, la seconda `2`, e così via, creando un ID univoco per ogni record.

In MySQL l'equivalente di `SERIAL` è l'attributo `AUTO_INCREMENT`, che genera automaticamente interi sequenziali:

```sql
id INT AUTO_INCREMENT
```

Sistemi diversi possono quindi ottenere la stessa funzionalità in modi diversi.

### Stringhe

`VARCHAR` è usato per stringhe di lunghezza variabile; la lunghezza massima si indica tra parentesi. Qui una colonna `name` con valori fino a 50 caratteri:

```sql
name VARCHAR(50)
```

Per archiviare stringhe di qualsiasi lunghezza si usa invece `TEXT`:

```sql
name TEXT
```

### Date e orari

`DATE` archivia la data (per esempio di un evento), `TIME` l'ora (per esempio l'inizio di un evento):

```sql
event_date DATE
```

```sql
start_time TIME
```

`TIMESTAMP` li combina: include sia la data sia l'ora. Può includere anche il fuso orario, scrivendo `TIMESTAMP WITH TIME ZONE`:

```sql
event_timestamp TIMESTAMP
```

```sql
event_timestamp TIMESTAMP WITH TIME ZONE
```

### Il tipo `BOOLEAN`

Per un valore booleano, `TRUE` o `FALSE`, si usa `BOOLEAN`:

```sql
is_active BOOLEAN
```

I tipi disponibili sono molti di più: per approfondire si consulta la documentazione del proprio sistema di gestione di database.

## Inserire e visualizzare dati in una tabella

Gli esempi si basano su una tabella di cani:

```sql
CREATE TABLE dogs(
  id SERIAL,
  name VARCHAR(100),
  age INTEGER
);
```

La tabella archivia nomi ed età di vari cani. In PostgreSQL si può usare `SERIAL` per `id`: poiché il suo valore è un `INTEGER` che parte da `1` e si incrementa automaticamente a ogni nuovo record, non serve passare un valore per `id` durante l'inserimento.

### Inserire dati con `INSERT INTO`

Per visualizzare i dati occorre prima inserirli. Il primo modo è inserire una riga indicando le colonne dei valori da inserire: si scrive `INSERT INTO`, il nome della tabella (`dogs`), le colonne tra parentesi, `VALUES` e i valori corrispondenti tra parentesi. Qui si inserisce un cane con `name` `'Gino'` e `age` `3` (l'`id` è assegnato automaticamente):

```sql
INSERT INTO dogs (name, age)
VALUES ('Gino', 3);
```

È in genere l'opzione più sicura, perché le colonne sono indicate esplicitamente e i valori vengono assegnati a quelle colonne nell'ordine indicato. `'Gino'` va tra apici singoli perché è di tipo `VARCHAR`.

Un'alternativa è inserire il record senza indicare le colonne:

```sql
INSERT INTO dogs
VALUES ('Gino', 3);
```

Questa sintassi è valida ma soggetta a errori: i valori sono assegnati in base all'ordine delle colonne, quindi PostgreSQL tenta di inserire `'Gino'` nella colonna `id`, che si aspetta un intero, e si ottiene un errore come `invalid input syntax for type integer`. Per questo è più sicuro indicare sempre esplicitamente i nomi delle colonne.

Si possono inserire più record con un solo comando, separandoli con una virgola. Qui sono inseriti due cani, `'Gino'` e `'Nora'`:

```sql
INSERT INTO dogs (name, age)
VALUES
  ('Gino', 3),
  ('Nora', 2);
```

### Visualizzare dati con `SELECT`

In ambito database una *query* è una richiesta di dati. In SQL l'istruzione `SELECT` serve a interrogare i dati di una o più tabelle, e si può personalizzare per ottenere esattamente le informazioni volute.

Per ottenere tutte le informazioni della tabella `dogs` si scrive `SELECT`, un asterisco (`*`), `FROM` e il nome della tabella. L'asterisco è un carattere jolly che rappresenta «tutte le colonne»:

```sql
SELECT *
FROM dogs;
```

Il risultato mostra tutti i dati di tutti i record:

```sql
 id | name | age 
----+------+-----
  1 | Gino |   3
  2 | Nora |   2
```

Per interrogare colonne specifiche si scrivono i loro nomi subito dopo `SELECT`, separati da virgola. Qui le colonne `name` e `age`:

```sql
SELECT name, age
FROM dogs;
```

```sql
 name | age 
------+-----
 Gino |   3
 Nora |   2
```

Per filtrare i dati in base a una condizione si usa `WHERE`. Per esempio, per ottenere i cani con meno di 3 anni si usa l'operatore di confronto «minore di» (`<`):

```sql
SELECT *
FROM dogs
WHERE age < 3;
```

```sql
 id | name | age 
----+------+-----
  2 | Nora |   2
```

Per trovare soltanto l'età di `'Gino'` si usa l'operatore di uguaglianza (`=`):

```sql
SELECT age
FROM dogs
WHERE name = 'Gino';
```

```sql
 age 
-----
  3
```

Sono modi semplici e comuni per inserire e visualizzare dati in SQL; esistono molte altre opzioni, alcune più avanzate.
