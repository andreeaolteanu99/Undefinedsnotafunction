# Backup e ripristino

*Fonte: MySQL 8.4 Reference Manual, https://dev.mysql.com/doc/refman/8.4/en/ — pagine `backup-and-recovery.html`, `backup-methods.html`, `backup-policy.html`, `reloading-sql-format-dumps.html`, `mysqldump.html`.*

## Perché fare i backup

I backup servono a recuperare i dati e rimettere in funzione il sistema in caso di problemi come arresti anomali, guasti hardware o cancellazioni accidentali. Sono inoltre indispensabili come salvaguardia prima di aggiornare un'installazione MySQL e possono servire a trasferire un'installazione su un altro sistema o a configurare server replica. MySQL offre diverse strategie, tra cui scegliere in base alle esigenze:

- tipi di backup (logico o fisico, completo o incrementale, ecc.);
- metodi per creare i backup;
- metodi di ripristino, compreso il ripristino a un istante preciso (*point-in-time recovery*);
- pianificazione, compressione e cifratura dei backup;
- manutenzione delle tabelle, per recuperare tabelle corrotte.

Altre risorse per la disponibilità dei dati:

- chi usa MySQL Enterprise Edition dispone del prodotto MySQL Enterprise Backup;
- la **replica** mantiene dati identici su più server: distribuisce il carico delle query, rende i dati disponibili anche se un server va offline o si guasta e consente di fare backup senza impatto sul server sorgente, usando una replica;
- **MySQL InnoDB Cluster** è un insieme di prodotti per la alta disponibilità: un gruppo di server MySQL configurato con MySQL Shell ha un'unica sorgente (il *primary*, in lettura e scrittura) e più server *secondary* che sono repliche. Servono almeno tre server. L'applicazione client si collega al primary tramite MySQL Router; se il primary si guasta, un secondary viene promosso automaticamente e MySQL Router instrada le richieste al nuovo primary;
- **NDB Cluster** è una versione di MySQL ad alta disponibilità e ridondanza pensata per l'elaborazione distribuita.

## Metodi di backup

### Hot backup con MySQL Enterprise Backup

I clienti di MySQL Enterprise Edition possono usare MySQL Enterprise Backup per eseguire **backup fisici** di intere istanze o di database e tabelle selezionati, con funzioni per backup incrementali e compressi. Copiare i file fisici del database rende il ripristino molto più veloce rispetto alle tecniche logiche come `mysqldump`. Le tabelle InnoDB sono copiate con un meccanismo di *hot backup*; quelle di altri storage engine con un meccanismo di *warm backup*.

### Backup con mysqldump

Il programma `mysqldump` produce backup **logici** e funziona con tutti i tipi di tabelle. Per le tabelle InnoDB è possibile un backup online che non pone lock sulle tabelle, con l'opzione `--single-transaction`.

### Copia dei file delle tabelle

Le tabelle MyISAM si possono salvare copiando i file delle tabelle (`*.MYD`, `*.MYI` e i file `*.sdi` associati). Per ottenere un backup coerente si ferma il server oppure si bloccano e si svuotano (*flush*) le tabelle interessate:

```sql
FLUSH TABLES tbl_list WITH READ LOCK;
```

Serve solo un lock in lettura, che permette agli altri client di continuare a interrogare le tabelle durante la copia dei file nella directory del database. Il flush garantisce che tutte le pagine di indice attive siano scritte su disco prima dell'inizio del backup. Si può creare un backup binario anche semplicemente copiando i file, purché il server non stia modificando nulla. Questi metodi **non funzionano** se il database contiene tabelle InnoDB, perché anche se il server non aggiorna attivamente i dati, InnoDB può avere in memoria dati modificati non ancora scritti su disco.

### Backup in file di testo delimitato

Per creare un file di testo con i dati di una tabella si può usare:

```sql
SELECT * INTO OUTFILE 'file_name' FROM tbl_name;
```

Il file viene creato sul server MySQL, non sul client, e non deve già esistere (sovrascrivere file sarebbe un rischio di sicurezza). Il metodo funziona con qualsiasi tipo di dati ma salva solo i dati, non la struttura della tabella. Un altro modo è usare `mysqldump` con l'opzione `--tab`, che crea anche i file con gli statement `CREATE TABLE`. Per ricaricare un file di testo delimitato si usano `LOAD DATA` o `mysqlimport`.

### Backup incrementali con il binary log

MySQL supporta i backup incrementali tramite il **binary log**, che contiene le informazioni per riprodurre le modifiche apportate al database dopo un backup. Per poter ripristinare un server a un istante preciso, il binary logging deve essere abilitato (in MySQL 8.4 lo è per impostazione predefinita).

Nel momento in cui si vuole fare un backup incrementale (con tutte le modifiche dall'ultimo backup completo o incrementale) si ruota il binary log con `FLUSH LOGS`; poi si copiano nel luogo di backup tutti i binary log dal momento dell'ultimo backup (completo o incrementale) fino al penultimo. Questi file sono il backup incrementale: al ripristino si applicano. Al successivo backup completo si ruota di nuovo il binary log con `FLUSH LOGS` o con `mysqldump --flush-logs`.

### Backup tramite repliche

Se l'esecuzione dei backup causa problemi di prestazioni al server, si può configurare la replica ed eseguire i backup sulla replica anziché sulla sorgente. Quando si salva una replica, indipendentemente dal metodo, occorre includere anche il *connection metadata repository* e l'*applier metadata repository*, sempre necessari per riprendere la replica dopo il ripristino. Se la replica replica statement `LOAD DATA`, vanno salvati anche i file `SQL_LOAD-*` presenti nella directory indicata dalla variabile `replica_load_tmpdir` (o, se non impostata, da `tmpdir`): servono per riprendere le operazioni `LOAD DATA` interrotte.

### Recupero di tabelle corrotte

Per ripristinare tabelle MyISAM corrotte si prova prima con `REPAIR TABLE` o con `myisamchk -r`, che funziona nel 99,9% dei casi; se `myisamchk` fallisce occorre ricorrere alle procedure di manutenzione e recupero dopo un crash delle tabelle MyISAM.

### Backup con snapshot del file system

Con un file system Veritas si può procedere così:

1. da un programma client, eseguire `FLUSH TABLES WITH READ LOCK`;
2. da un'altra shell, eseguire `mount vxfs snapshot`;
3. dal primo client, eseguire `UNLOCK TABLES`;
4. copiare i file dallo snapshot;
5. smontare lo snapshot.

Funzionalità simili possono essere disponibili in altri file system, come LVM o ZFS.

## Definire una politica di backup

Per essere utili, i backup vanno eseguiti regolarmente. Un **backup completo** (un'istantanea dei dati a un certo momento) si può fare in MySQL con diversi strumenti: MySQL Enterprise Backup esegue un backup fisico dell'intera istanza ottimizzato per non disturbare i file di dati InnoDB; `mysqldump` offre un backup logico online. Di seguito si usa `mysqldump`.

Si supponga di fare, domenica alle 13:00 (quando il carico è basso), un backup completo di tutte le tabelle InnoDB di tutti i database:

```bash
mysqldump --all-databases --source-data --single-transaction > backup_sunday_1_PM.sql
```

Il file `.sql` prodotto contiene un insieme di statement `INSERT` che permettono di ricaricare in seguito le tabelle. All'inizio del dump l'operazione acquisisce un lock globale in lettura su tutte le tabelle (con `FLUSH TABLES WITH READ LOCK`); appena acquisito, si leggono le coordinate del binary log e il lock viene rilasciato. Se all'emissione del `FLUSH` sono in esecuzione statement di aggiornamento lunghi, il backup può fermarsi finché terminano. Dopo, il dump non usa lock e non disturba letture e scritture.

Poiché si presume che le tabelle siano InnoDB, `--single-transaction` usa una lettura coerente e garantisce che i dati visti da `mysqldump` non cambino (le modifiche fatte da altri client alle tabelle InnoDB non sono visibili al processo). Se il backup comprende tabelle non transazionali, per la coerenza non devono cambiare durante il backup; per esempio, per le tabelle MyISAM del database `mysql` non devono esserci modifiche amministrative agli account MySQL.

I backup completi sono necessari, ma non sempre comodi: producono file grandi, richiedono tempo e non sono ottimali perché ogni backup completo include tutti i dati, anche quelli non cambiati dal precedente. È più efficiente fare un backup completo iniziale e poi backup incrementali, più piccoli e veloci. Il compromesso è che al ripristino non basta ricaricare il backup completo: occorre elaborare anche i backup incrementali.

Per i backup incrementali servono le modifiche incrementali, rappresentate dal binary log: il server MySQL deve sempre essere avviato con l'opzione `--log-bin`. Con il binary logging abilitato, il server scrive ogni modifica ai dati in un file. Nella directory dei dati di un server attivo da alcuni giorni si trovano file come questi:

```
-rw-rw---- 1 guilhem  guilhem   1277324 Nov 10 23:59 gbichot2-bin.000001
-rw-rw---- 1 guilhem  guilhem         4 Nov 10 23:59 gbichot2-bin.000002
-rw-rw---- 1 guilhem  guilhem        79 Nov 11 11:06 gbichot2-bin.000003
-rw-rw---- 1 guilhem  guilhem       508 Nov 11 11:08 gbichot2-bin.000004
-rw-rw---- 1 guilhem  guilhem 220047446 Nov 12 16:47 gbichot2-bin.000005
-rw-rw---- 1 guilhem  guilhem    998412 Nov 14 10:08 gbichot2-bin.000006
-rw-rw---- 1 guilhem  guilhem       361 Nov 14 10:07 gbichot2-bin.index
```

A ogni riavvio il server crea un nuovo file di binary log con il numero successivo. A server attivo si può chiudere il file corrente e iniziarne uno nuovo con lo statement `FLUSH LOGS` o con il comando `mysqladmin flush-logs`; anche `mysqldump` ha un'opzione per questo. Il file `.index` contiene l'elenco di tutti i binary log della directory.

I binary log sono importanti per il ripristino perché costituiscono l'insieme dei backup incrementali. Se si ruotano i log al momento del backup completo, i file creati dopo contengono tutte le modifiche successive. Il comando precedente, modificato per ruotare i binary log e riportare nel dump il nome del nuovo binary log corrente:

```bash
mysqldump --single-transaction --flush-logs --source-data=2 \
         --all-databases > backup_sunday_1_PM.sql
```

Dopo l'esecuzione la directory dei dati contiene un nuovo file, `gbichot2-bin.000007`, perché `--flush-logs` ruota i log. L'opzione `--source-data` fa scrivere a `mysqldump` le informazioni sul binary log, quindi il dump contiene queste righe:

```
-- Position to start replication or point-in-time recovery from
-- CHANGE REPLICATION SOURCE TO SOURCE_LOG_FILE='gbichot2-bin.000007',SOURCE_LOG_POS=4;
```

Poiché `mysqldump` ha fatto un backup completo, le righe significano due cose: il dump contiene tutte le modifiche precedenti a quelle scritte in `gbichot2-bin.000007` o successivi; le modifiche registrate dopo il backup non sono nel dump ma si trovano in `gbichot2-bin.000007` o nei file successivi.

Lunedì alle 13:00 si può creare un backup incrementale ruotando i log (per esempio con `mysqladmin flush-logs`, che crea `gbichot2-bin.000008`): tutte le modifiche tra il backup completo di domenica e lunedì alle 13:00 sono in `gbichot2-bin.000007`. Questo backup incrementale è importante e conviene copiarlo in un luogo sicuro (nastro, DVD o un'altra macchina). Martedì alle 13:00 si esegue un altro `mysqladmin flush-logs`: le modifiche tra lunedì e martedì sono in `gbichot2-bin.000008`, anch'esso da copiare in un luogo sicuro.

I binary log occupano spazio su disco e vanno eliminati periodicamente. Un modo è eliminare i log non più necessari quando si fa un backup completo:

```bash
mysqldump --single-transaction --flush-logs --source-data=2 \
         --all-databases --delete-source-logs > backup_sunday_1_PM.sql
```

**Attenzione:** eliminare i binary log con `mysqldump --delete-source-logs` può essere pericoloso se il server è una sorgente di replica, perché le repliche potrebbero non aver ancora elaborato completamente il contenuto del binary log. Lo statement `PURGE BINARY LOGS` descrive le verifiche da fare prima di eliminarli.

## mysqldump

`mysqldump` è un'utility client che esegue **backup logici**, producendo un insieme di statement SQL eseguibili per riprodurre le definizioni degli oggetti e i dati originali del database. Scarica uno o più database per backup o trasferimento verso un altro server SQL e può produrre anche output in CSV, altri formati delimitati o XML. Per grandi quantità di dati sono disponibili le utility di dump di MySQL Shell (dump parallelo con più thread, compressione dei file, indicazione dell'avanzamento, integrazione con il cloud).

### Sintassi

Si può esportare un insieme di tabelle, uno o più database interi o un intero server:

```bash
mysqldump [options] db_name [tbl_name ...]
mysqldump [options] --databases db_name ...
mysqldump [options] --all-databases
```

Per scaricare database interi non si indica alcuna tabella dopo `db_name`, oppure si usa `--databases` o `--all-databases`. Le opzioni supportate si vedono con `mysqldump --help`.

### Privilegi necessari

`mysqldump` richiede almeno `SELECT` per le tabelle scaricate, `SHOW VIEW` per le viste, `TRIGGER` per i trigger, `LOCK TABLES` se non si usa `--single-transaction`, `PROCESS` se non si usa `--no-tablespaces`, e `RELOAD` o `FLUSH_TABLES` con `--single-transaction` se `gtid_mode=ON` e `gtid_purged=ON|AUTO`. Per ricaricare un dump servono i privilegi necessari per eseguire gli statement che contiene (per esempio i privilegi `CREATE` per gli oggetti creati). L'output può includere statement `ALTER DATABASE` per preservare le codifiche dei programmi memorizzati; per ricaricarli serve il privilegio `ALTER` sul database interessato.

Un dump fatto con PowerShell su Windows con la redirezione dell'output crea un file in codifica UTF-16, che non è ammessa come character set di connessione e quindi il file non si può caricare correttamente. Si usa invece l'opzione `--result-file`, che crea l'output in ASCII:

```bash
mysqldump [options] --result-file=dump.sql
```

Non è consigliato caricare un dump che include tabelle di sistema quando sul server sono abilitati i GTID (`gtid_mode=ON`): `mysqldump` emette istruzioni DML per tabelle di sistema MyISAM non transazionali, combinazione non ammessa con i GTID.

### Prestazioni

I vantaggi di `mysqldump` sono la praticità e la flessibilità di poter visualizzare o anche modificare l'output prima del ripristino, clonare database per lo sviluppo o creare piccole varianti di un database per i test. Non è però pensato come soluzione veloce o scalabile per grandi quantità di dati: anche se il backup richiede tempi ragionevoli, il ripristino può essere molto lento, perché rieseguire gli statement SQL comporta I/O su disco per l'inserimento, la creazione degli indici, ecc. Per backup e ripristino su larga scala è più adatto un backup fisico, che copia i file di dati nel formato originale.

`mysqldump` può leggere i contenuti di una tabella riga per riga oppure caricarli interamente in memoria prima di scriverli: il buffering in memoria può essere un problema con tabelle grandi. Per procedere riga per riga si usa `--quick` (o `--opt`, che lo attiva). `--opt` è attiva per impostazione predefinita; per attivare il buffering in memoria si usa `--skip-quick`. Per generare un dump da ricaricare su un server MySQL molto vecchio si usa `--skip-opt` anziché `--opt` o `--extended-insert`.

### Opzioni principali

| Opzione | Effetto |
|---|---|
| `--all-databases`, `-A` | Esporta tutte le tabelle di tutti i database (equivale a `--databases` con tutti i nomi). Da MySQL 8.4 per includere stored routine ed eventi servono esplicitamente `--routines` e `--events` |
| `--databases`, `-B` | Tratta tutti gli argomenti come nomi di database e include `CREATE DATABASE` e `USE` prima di ciascuno |
| `--tables` | Annulla `--databases`: gli argomenti successivi sono nomi di tabelle |
| `--routines`, `-R` | Include procedure e funzioni memorizzate (`CREATE PROCEDURE` e `CREATE FUNCTION`); richiede il privilegio globale `SELECT` |
| `--events`, `-E` | Include gli eventi dell'Event Scheduler (`CREATE EVENT`); richiede il privilegio `EVENT` |
| `--triggers` | Include i trigger di ogni tabella; attiva per impostazione predefinita, si disattiva con `--skip-triggers`; richiede il privilegio `TRIGGER` |
| `--no-data`, `-d` | Non scrive righe di dati: utile per ottenere solo gli `CREATE TABLE` e creare una copia vuota della tabella |
| `--no-create-info`, `-t` | Non scrive gli statement `CREATE TABLE` |
| `--where='cond'`, `-w` | Esporta solo le righe selezionate dalla condizione `WHERE` (virgolette obbligatorie se contiene spazi o caratteri speciali della shell) |
| `--ignore-table=db.tbl` | Non esporta la tabella indicata (anche per viste); si ripete per più tabelle |
| `--ignore-views` | Esclude le viste dal dump |
| `--add-drop-table` | Aggiunge `DROP TABLE` prima di ogni `CREATE TABLE` |
| `--complete-insert`, `-c` | `INSERT` completi con i nomi delle colonne |
| `--extended-insert`, `-e` | `INSERT` multi-riga con più liste `VALUES`: file più piccolo e inserimenti più veloci al ripristino |
| `--quick`, `-q` | Legge una riga alla volta, utile per tabelle grandi |
| `--add-locks` | Racchiude ogni tabella tra `LOCK TABLES` e `UNLOCK TABLES` (inserimenti più rapidi al ripristino) |
| `--disable-keys`, `-K` | Racchiude gli `INSERT` tra `ALTER TABLE ... DISABLE KEYS` ed `ENABLE KEYS`: gli indici sono creati dopo l'inserimento (efficace solo sugli indici non univoci delle tabelle MyISAM) |
| `--opt` | Attiva per impostazione predefinita; abbreviazione di `--add-drop-table --add-locks --create-options --disable-keys --extended-insert --lock-tables --quick --set-charset`. Si disattiva con `--skip-opt` |
| `--single-transaction` | Imposta l'isolamento `REPEATABLE READ` e invia `START TRANSACTION` prima di esportare: esporta lo stato coerente delle sole tabelle transazionali (InnoDB) senza bloccare le applicazioni |
| `--lock-tables`, `-l` | Blocca per ogni database tutte le tabelle da esportare, in `READ LOCAL` |
| `--lock-all-tables`, `-x` | Blocca tutte le tabelle di tutti i database con un lock globale in lettura per tutta la durata del dump; disattiva `--single-transaction` e `--lock-tables` |
| `--flush-logs`, `-F` | Ruota i file di log del server prima del dump (richiede `RELOAD`) |
| `--source-data[=value]` | Scrive nell'output le coordinate del binary log; richiede `RELOAD` e binary log attivo. Con valore 2 la riga `CHANGE REPLICATION SOURCE TO` è commentata |
| `--delete-source-logs` | Su una sorgente di replica, elimina i binary log dopo il dump |
| `--result-file=file`, `-r` | Scrive l'output nel file indicato |
| `--tab=dir`, `-T` | Scrive per ogni tabella un file con `CREATE TABLE` e un file di testo con i dati |
| `--no-autocommit` | Racchiude gli `INSERT` di ogni tabella tra `SET autocommit = 0` e `COMMIT` |
| `--order-by-primary` | Ordina le righe per chiave primaria o per il primo indice univoco (utile da MyISAM a InnoDB, ma rallenta il dump) |
| `--column-statistics` | Aggiunge `ANALYZE TABLE` per generare istogrammi al ricaricamento (disattiva per impostazione predefinita) |

Alcune note sulle opzioni transazionali:

- `--single-transaction` garantisce la coerenza solo per le tabelle InnoDB: eventuali tabelle MyISAM o MEMORY esportate possono comunque cambiare. Durante il dump nessun'altra connessione dovrebbe usare `ALTER TABLE`, `CREATE TABLE`, `DROP TABLE`, `RENAME TABLE` e `TRUNCATE TABLE`, perché una lettura coerente non è isolata da questi statement e il `SELECT` di `mysqldump` potrebbe ottenere contenuti errati o fallire. `--single-transaction` e `--lock-tables` si escludono a vicenda, perché `LOCK TABLES` esegue implicitamente il commit delle transazioni in sospeso. Per tabelle grandi si combina `--single-transaction` con `--quick`.
- Per le tabelle transazionali come InnoDB `--single-transaction` è molto meglio di `--lock-tables`, perché non richiede alcun lock. `--lock-tables` blocca le tabelle database per database, quindi non garantisce la coerenza logica tra database diversi; opzioni come `--opt` lo attivano automaticamente, e per annullarlo si usa `--skip-lock-tables` in fondo alla lista delle opzioni.
- `--flush-logs` insieme a `--all-databases` ruota i log per ogni database esportato, tranne con `--lock-all-tables`, `--source-data` o `--single-transaction`: in questi casi li ruota una sola volta, nel momento del blocco globale. Per far coincidere dump e rotazione si usa `--flush-logs` insieme a una di queste opzioni.
- `--source-data` disattiva automaticamente `--lock-tables` e attiva `--lock-all-tables`, a meno che non sia specificato anche `--single-transaction`: in tal caso il lock globale in lettura è acquisito solo per un breve istante all'inizio del dump.
- L'ordine delle opzioni conta, perché sono elaborate dalla prima all'ultima: per esempio `--disable-keys --lock-tables --skip-opt` equivale a `--skip-opt` da solo. Per attivare solo alcune funzioni di `--opt` si usano `--skip-opt` seguito dalle opzioni volute (per esempio `--skip-opt --disable-keys --lock-tables`); per escluderne alcune si usa `--skip-` per ciascuna (per esempio `--skip-extended-insert --skip-quick`).

### Esempi

Backup di un intero database e ripristino:

```bash
mysqldump db_name > backup-file.sql
mysql db_name < backup-file.sql
```

Un altro modo di ricaricare il file:

```bash
mysql -e "source /path-to-backup/backup-file.sql" db_name
```

Copia dei dati da un server MySQL a un altro:

```bash
mysqldump --opt db_name | mysql --host=remote_host -C db_name
```

Più database con un solo comando, oppure tutti i database:

```bash
mysqldump --databases db_name1 [db_name2 ...] > my_databases.sql
mysqldump --all-databases > all_databases.sql
```

Backup online per tabelle InnoDB:

```bash
mysqldump --all-databases --source-data --single-transaction > all_databases.sql
```

Il backup acquisisce un lock globale in lettura all'inizio (`FLUSH TABLES WITH READ LOCK`), poi legge le coordinate del binary log e rilascia il lock; se in quel momento sono in esecuzione statement lunghi, il server può restare fermo finché terminano. Dopo, il dump non usa lock. Se gli aggiornamenti sono brevi, il lock iniziale non è percepibile, anche con molti aggiornamenti.

Per il *point-in-time recovery* (o «roll-forward»: ripristinare un vecchio backup e riapplicare le modifiche successive) è utile ruotare il binary log o almeno conoscere le coordinate a cui corrisponde il dump:

```bash
mysqldump --all-databases --source-data=2 > all_databases.sql
mysqldump --all-databases --flush-logs --source-data=2 > all_databases.sql
```

`--source-data` si può usare insieme a `--single-transaction` per ottenere comodamente un backup online adatto al point-in-time recovery con tabelle InnoDB.

### Restrizioni

- Per impostazione predefinita `mysqldump` non esporta gli schemi `performance_schema` e `sys`: per esportarli vanno nominati esplicitamente (anche con `--databases`; per `performance_schema` si usa anche `--skip-lock-tables`). Non esporta `INFORMATION_SCHEMA`, né gli statement `CREATE TABLESPACE` di InnoDB, né il database `ndbinfo` di NDB Cluster.
- Per il database `mysql` include gli statement per ricreare le tabelle `general_log` e `slow_query_log`, ma non il contenuto dei log.
- Per problemi di backup delle viste dovuti a privilegi insufficienti, si concede il privilegio `SHOW VIEW` agli utenti che hanno `CREATE VIEW`.

## Ripristino di backup in formato SQL

Per ricaricare un dump scritto da `mysqldump` composto da statement SQL lo si usa come input per il client `mysql`. Se il dump è stato creato con `--all-databases` o `--databases`, contiene gli statement `CREATE DATABASE` e `USE`, quindi non occorre specificare un database predefinito:

```bash
mysql < dump.sql
```

In alternativa, dall'interno di `mysql`, con il comando `source`:

```sql
source dump.sql
```

Se il file è il dump di un singolo database e non contiene `CREATE DATABASE` e `USE`, si crea prima il database (se necessario) e poi si indica il suo nome al caricamento:

```bash
mysqladmin create db1
mysql db1 < dump.sql
```

Oppure, dall'interno di `mysql`:

```sql
CREATE DATABASE IF NOT EXISTS db1;
USE db1;
source dump.sql
```

In PowerShell il carattere `<` è riservato per usi futuri: serve un approccio alternativo, per esempio con le virgolette: `cmd.exe /c "mysql < dump.sql"`.
