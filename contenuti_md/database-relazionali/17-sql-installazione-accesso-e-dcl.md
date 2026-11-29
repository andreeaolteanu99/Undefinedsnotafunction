# SQL, installazione di MySQL, accesso e DCL

## SQL: il linguaggio dei database relazionali

**SQL** (*Structured Query Language*) è il linguaggio che permette di estrarre e manipolare i dati di un database. È lo standard dei sistemi relazionali: tutti i prodotti RDBMS lo adottano come insieme di comandi a disposizione dell'utente.

### Tipi di istruzioni SQL

| Categoria | Nome esteso | Scopo |
|---|---|---|
| **DCL** | Data Control Language | Gestisce il controllo degli accessi e i permessi degli utenti |
| **DDL** | Data Definition Language | Definisce la struttura del database |
| **DML** | Data Manipulation Language | Modifica i dati contenuti nel database: inserimento, variazione, cancellazione |
| **TCL** | Transaction Control Language | Gestisce le transazioni |
| **Query Language** | — | Permette di porre interrogazioni al database |

Esempi di istruzioni per ciascuna categoria:

```sql
-- DCL: controllo degli accessi e dei permessi
CREATE USER 'vecchione'@'host' IDENTIFIED BY 'password';
GRANT ALL
ON nomedb.*
TO 'user'@'host';

-- DDL: definizione della struttura
CREATE DATABASE databaseName;                       -- crea un nuovo database
DROP DATABASE databaseName;                         -- cancella il database
CREATE TABLE tableName(…);                          -- crea una nuova tabella nel DB
ALTER TABLE tableName … ;                           -- modifica la struttura di una tabella
DROP TABLE tableName … ;                            -- cancella una tabella dal DB
CREATE INDEX indexName … ;                          -- crea un indice su una certa tabella
ALTER TABLE tableName DROP INDEX indexName … ;      -- elimina l'indice specificato

-- DML: inserimento, cancellazione, aggiornamento
INSERT INTO tableName(field1, field2, …)
VALUES ('value1', 'value2', '…');

DELETE FROM tableName
WHERE column_name = some_value;

UPDATE tableName
SET column_name = new_value
WHERE column_name = some_value;

-- TCL: transazioni
COMMIT;                                  -- rende definitive le operazioni sul database
ROLLBACK;                                -- ripristina i dati eliminando le modifiche temporanee
SAVEPOINT save_point_name(…);            -- crea un punto di salvataggio

-- Query Language: interrogazioni
SELECT field(s)
FROM table(s)
WHERE condition(s);
```

Con `SELECT` si selezionano campi (attributi) da una o più tabelle e li si restituisce all'utente sotto forma di una «nuova tabella» (*result set*). La clausola `WHERE` permette di filtrare il result set in base a certe regole.

### Standard e dialetti

SQL è un linguaggio standard, ma i diversi RDBMS usano **dialetti** propri. Lo standard ANSI SQL è come l'italiano grammaticale, mentre MySQL, Oracle e T-SQL sono come i dialetti regionali: ci si capisce su quasi tutto, ma per le cose specifiche ognuno ha i suoi termini.

**Il «cuore» comune (Core SQL).** L'80-90% delle istruzioni SQL funziona nei diversi RDBMS:

- le clausole `SELECT`, `FROM`, `WHERE`;
- gli operatori `JOIN` (`INNER`, `LEFT`, `RIGHT`);
- i raggruppamenti `GROUP BY` e `HAVING`;
- i comandi DML di base (`INSERT`, `UPDATE`, `DELETE`).

**Perché esistono i dialetti.**

- *Ottimizzazione*: ogni produttore (Oracle, Microsoft, la community di MySQL) vuole che il proprio database sia il più veloce o il più facile da usare e per questo introduce scorciatoie, come `LIMIT` in MySQL o `TOP` in SQL Server.
- *Funzionalità avanzate*: lo standard SQL evolve lentamente; se un RDBMS vuole introdurre una nuova funzionalità prima che lo standard sia approvato, deve creare una propria sintassi «dialettale» (ad esempio le funzioni JSON di MySQL).

La logica del linguaggio SQL appresa con MySQL è una base universale. Se si usa un altro RDBMS (PostgreSQL, Oracle, Microsoft SQL Server…) conviene consultare la documentazione ufficiale di quel DBMS per verificare come sono implementate le istruzioni specifiche.

## Installazione di MySQL 8

Dal sito di MySQL (https://dev.mysql.com/downloads/mysql/) si scarica il pacchetto relativo al proprio sistema operativo (Linux, Windows o macOS).

Il client `mysql` viene installato nella cartella che contiene l'eseguibile, ad esempio:

- Windows: `C:\Program Files\MySQL\MySQL Server 8.0\bin`
- macOS: `/usr/local/mysql-8.0.26-macos10.15-x86_64/bin`

## Avvio del servizio

MySQL viene eseguito come **servizio** (o *daemon*, in italiano «demone»): un programma in esecuzione continua nel sistema operativo, il cui compito è restare in attesa di richieste per fornire funzionalità specifiche. Il demone di MySQL si chiama **`mysqld`** e, a seconda della configurazione scelta durante l'installazione, viene avviato automaticamente all'avvio del sistema.

Per verificare che il servizio sia attivo si usa `mysqladmin`:

```bash
mysqladmin -u root -p ping
```

Fornendo le credenziali corrette, se il DBMS è attivo viene stampato un messaggio di conferma:

```text
mysqld is alive
```

Se invece non è attivo si ottiene un errore di connessione:

```text
mysqladmin: connect to server at 'localhost' failed
error: 'Can't connect to local MySQL server through socket '/tmp/mysql.sock' (2)'
Check that mysqld is running and that the socket: '/tmp/mysql.sock' exists!
```

### Avviare e arrestare il servizio

- **macOS**: tra le Preferenze di Sistema c'è un pannello di controllo per il servizio MySQL, con il pulsante *Stop / Start MySQL Server*.
- **Windows**: si apre la finestra *Esegui* con `Win + R`, si digita `services.msc`, si cerca il servizio MySQL corrispondente alla versione installata e si sceglie *Interrompi*, *Avvia* o *Riavvia*.

## Accesso al DBMS come amministratore (DBA)

Da terminale si accede a MySQL con:

```bash
mysql -u root -p
```

Viene richiesta la password creata in fase di installazione e compare il monitor di MySQL:

```text
Welcome to the MySQL monitor. Commands end with ; or \g.
Your MySQL connection id is 16
Server version: 8.0.23 MySQL Community Server - GPL

Copyright (c) 2000, 2021, Oracle and/or its affiliates.

Oracle is a registered trademark of Oracle Corporation and/or its
affiliates. Other names may be trademarks of their respective
owners.

Type 'help;' or '\h' for help. Type '\c' to clear the current input statement.

mysql>
```

Per vedere l'elenco dei database disponibili:

```sql
mysql> show databases;
```

In una prima installazione si trovano questi database:

```text
+--------------------+
| Database           |
+--------------------+
| information_schema |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
4 rows in set (0.01 sec)
```

Sono database di servizio, disponibili solo all'amministratore del sistema; `information_schema` e `performance_schema` sono accessibili anche all'utente per ottenere informazioni sul proprio database e sulle prestazioni delle query.

## DCL: utenti e privilegi

Le istruzioni DCL gestiscono il controllo degli accessi e i permessi degli utenti.

### Creare un utente

`CREATE USER` crea l'utente e gli assegna una password:

```sql
CREATE USER 'appweb'@'localhost' IDENTIFIED BY 'appweb2026!';
```

La password indicata dopo `IDENTIFIED BY` è associata all'utente e si scrive «in chiaro».

### GRANT: assegnare privilegi

```sql
GRANT istruzioni_consentite
ON namedatabase.*
TO 'nameuser'@'hostuser';
```

- `istruzioni_consentite`: i privilegi concessi, ad esempio `CREATE`, `SELECT`, `UPDATE`, `DELETE`, `ALTER`, `DROP`. Per concedere tutti i permessi si usa la parola chiave `ALL`.
- `namedatabase.*`: il database su cui l'utente potrà eseguire le istruzioni consentite. `.*` indica tutte le tabelle del database; si può indicare anche il nome di una o più tabelle. Per tutti i database si usa `*.*`.
- `nameuser`: il nome dell'utente a cui si assegnano (o si vogliono assegnare) i permessi.
- `hostuser`: l'host o gli host da cui è ammessa la connessione. Per indicare più indirizzi IP si usa il carattere jolly `%`, ad esempio `130.192.200.%`.

### REVOKE: revocare privilegi

Valgono le stesse regole di `GRANT`:

```sql
REVOKE istruzioni_revocate
ON databaseName.*
FROM 'user'@'host';
```

Per togliere all'utente tutti i privilegi su uno specifico database:

```sql
REVOKE ALL PRIVILEGES
ON databaseName.*
FROM 'user'@'host';
```

Per togliergli tutti i privilegi su qualunque database del sistema:

```sql
REVOKE ALL PRIVILEGES
ON *.*
FROM 'user'@'host';
```

### Cambiare la password

Per cambiare la password di un utente (da `root`):

```sql
ALTER USER 'userName'@'host' IDENTIFIED BY 'newpass';
```

Per cambiare la propria password:

```sql
ALTER USER USER() IDENTIFIED BY 'newpass';
```

### Verificare i permessi, eliminare e elencare gli utenti

Privilegi di uno specifico utente:

```sql
SHOW GRANTS FOR 'user'@'localhost';
```

Privilegi dell'utente attualmente connesso a MySQL:

```sql
SHOW GRANTS FOR CURRENT_USER;
```

Eliminare un utente (il comando rimuove l'utente e i suoi permessi):

```sql
DROP USER 'user'@'localhost';
```

Elenco degli utenti MySQL (solo per l'utente `root`):

```sql
SELECT user, host FROM mysql.user;
```

## Accesso al DBMS come utente

Da terminale si accede a MySQL con le credenziali dell'utente creato; la password richiesta è quella assegnata all'utente:

```bash
mysql -u nomeUser -p
```

Il monitor di MySQL si presenta come per l'amministratore, e si possono elencare i database a cui l'utente ha accesso:

```sql
mysql> show databases;
```

Per poter lavorare su un database occorre «prenderne possesso» con l'istruzione `USE` seguita dal nome del database assegnato (senza `;` a chiusura del comando):

```sql
use nomeDatabase
```

Da terminale si può anche accedere direttamente a un database per cui si hanno i privilegi, passando a `mysql` tutti i parametri (tranne la password) e il nome del database:

```bash
mysql -u nomeUser -p nomeDatabase
```

In questo modo non serve più `USE`: si è già dentro il database e si può lavorarci.

Nelle applicazioni, di solito, esiste un file dedicato alla connessione al database in cui vengono passati tutti i parametri di connessione, compreso l'host e in alcuni casi la porta (dipende dal provider del servizio).
