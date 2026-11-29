# DDL: creare e modificare database e tabelle

Il **DDL** (*Data Definition Language*) raggruppa le istruzioni che definiscono la struttura del database: creazione, modifica ed eliminazione di database, tabelle e indici.

## Creare un database

Dopo aver effettuato l'accesso, si crea un database con `CREATE DATABASE` (sinonimo: `CREATE SCHEMA`) seguito dal nome:

```sql
CREATE DATABASE databaseName;
```

Se il database esiste già, MySQL segnala un errore:

```text
ERROR 1007 (HY000): Can't create database 'nomedatabase'; database exists
```

Con la sintassi seguente MySQL verifica prima l'esistenza del database: se non esiste lo crea, se esiste risponde con un `OK` accompagnato da un warning.

```sql
CREATE DATABASE IF NOT EXISTS databaseName;
```

```text
Query OK, 1 row affected, 1 warning (0.01 sec)
```

### Charset e collation

Alla creazione si possono anche specificare il **set di caratteri** (*charset*) e la **collation** (le regole di confronto e ordinamento dei caratteri). I valori indicati sostituiscono quelli predefiniti a livello di server.

```sql
CREATE DATABASE IF NOT EXISTS databaseName
CHARACTER SET utf8
COLLATE utf8_general_ci;
```

Per vedere come è stato creato un database:

```sql
SHOW CREATE DATABASE databaseName;
```

Per elencare i set di caratteri e le collation disponibili:

```sql
SHOW CHARACTER SET;
SHOW COLLATION;
```

## Eliminare un database

Per eliminare un database si usa `DROP DATABASE` (sinonimo: `DROP SCHEMA`) seguito dal nome:

```sql
DROP DATABASE databaseName;
DROP DATABASE IF EXISTS databaseName;
```

Con la clausola opzionale `IF EXISTS` si evita l'errore nel caso il database sia già stato eliminato.

## Creare le tabelle

Una tabella si crea con `CREATE TABLE nome_tabella(...)`. Tra le parentesi si definiscono tutti i campi:

- per ogni campo si indica il **dominio** (tipo di dato), che dice al sistema quale tipo di dati verrà memorizzato;
- per ogni campo si indicano anche gli eventuali **attributi**.

Sintassi generale:

```sql
CREATE TABLE IF NOT EXISTS nome_tabella(
  id INT AUTO_INCREMENT PRIMARY KEY,
  fieldName1 VARCHAR(60) NOT NULL,
  fieldName2 DATE,
  fieldName3 TINYINT
)
[ENGINE InnoDB CHARACTER SET utf8 COLLATE utf8_general_ci];
```

Esempio: una tabella `studenti` con il campo `id` come chiave primaria.

```sql
CREATE TABLE IF NOT EXISTS studenti(
  id INT AUTO_INCREMENT,
  nome VARCHAR(20),
  cognome VARCHAR(30) NOT NULL,
  genere ENUM('m','f'),
  indirizzo VARCHAR(100),
  citta VARCHAR(30),
  provincia CHAR(2) DEFAULT 'To',
  regione VARCHAR(30) DEFAULT 'Piemonte',
  email VARCHAR(100) NOT NULL UNIQUE,
  data_nascita date,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY(id)
);
```

### Verificare la creazione e la struttura

Per controllare che la tabella sia stata creata si elencano le tabelle presenti:

```sql
SHOW TABLES;
```

Per vedere l'istruzione con cui la tabella è stata creata:

```sql
SHOW CREATE TABLE tableName;
```

Per visualizzare la struttura della tabella:

```sql
DESCRIBE tableName;
DESC tableName;
```

### Rinominare una tabella

```sql
ALTER TABLE tableName RENAME newtableName;
RENAME TABLE tableName TO newtableName;
```

## Informazioni sulle tabelle

Per conoscere la struttura di una tabella con più o meno informazioni (valore di `AUTO_INCREMENT`, data di creazione, collation) si usano questi comandi:

```sql
DESCRIBE tableName;                -- mostrano le stesse informazioni
DESC tableName;
SHOW COLUMNS FROM tableName;       -- (anche FIELDS) stesse informazioni
SHOW FULL COLUMNS FROM tableName;  -- informazioni aggiuntive (privilegi e commenti)

SHOW INDEX FROM tableName;
SHOW TABLE STATUS LIKE 'tableName';   -- mostra anche il valore di AUTO_INCREMENT
```

Per conoscere soltanto il valore di `AUTO_INCREMENT` di una tabella si può interrogare anche il database `INFORMATION_SCHEMA`:

```sql
SELECT table_name, auto_increment
FROM information_schema.tables
WHERE table_schema = 'databaseName';
-- AND TABLE_NAME = 'tableName';
```

Le statistiche delle tabelle vengono memorizzate in una cache. Per disabilitarla e avere sempre i dati più recenti si porta a 0 la variabile di server che indica la durata della cache (operazione riservata all'utente DBA, `root`):

```sql
SET PERSIST information_schema_stats_expiry = 0;
```

### INFORMATION_SCHEMA

`INFORMATION_SCHEMA` fornisce l'accesso ai **metadati** del database: informazioni sul server MySQL come il nome di un database o di una tabella, il tipo di dato di una colonna, i privilegi di accesso e così via.

- È una banca dati presente all'interno di ciascuna istanza di MySQL, in cui sono memorizzate le informazioni su tutti gli altri database gestiti dal server.
- Contiene diverse tabelle di **sola lettura** (in realtà viste).
- Pur potendo selezionarlo come database predefinito con `USE`, se ne può solo leggere il contenuto: non si possono eseguire `INSERT`, `UPDATE` o `DELETE`.

Esempio: elenco delle tabelle di un database, con tipo di tabella ed engine associato.

```sql
SELECT table_name, table_type, engine, table_collation
FROM information_schema.tables
WHERE table_schema = 'databaseName'
ORDER BY table_name;
```

## Modificare le tabelle

`ALTER TABLE` serve ad aggiungere, eliminare o modificare le colonne di una tabella esistente.

Aggiungere un campo:

```sql
ALTER TABLE tableName
ADD [COLUMN] fieldName [DATATYPE];
```

Modificare nome e tipo di un campo:

```sql
ALTER TABLE tableName
CHANGE [COLUMN] fieldName newFieldName [DATATYPE];
```

Modificare solo il tipo di un campo:

```sql
ALTER TABLE tableName
MODIFY [COLUMN] fieldName [DATATYPE];
```

Modificare solo il nome di un campo:

```sql
ALTER TABLE tableName
RENAME COLUMN oldName TO newName;
```

Cancellare un campo:

```sql
ALTER TABLE tableName
DROP [COLUMN] fieldName;
```

Più modifiche si possono combinare in un'unica istruzione separandole con una virgola:

```sql
ALTER TABLE tableName
CHANGE fieldName newFieldName [DATATYPE],
ADD fieldName3 [DATATYPE] AFTER fieldName2,
DROP fieldName4;
```

### Posizione dei campi

Aggiungere un campo in una data posizione:

```sql
ALTER TABLE tableName
ADD fieldName2 [DATATYPE]
AFTER fieldName;
```

Usando `FIRST` al posto di `AFTER` il campo viene aggiunto in prima posizione; `FIRST` non richiede il nome di un altro campo.

Spostare un campo esistente:

```sql
ALTER TABLE tableName
MODIFY fieldName2 [DATATYPE]
AFTER fieldName;
```

Spostare un campo in prima posizione:

```sql
ALTER TABLE tableName
MODIFY fieldName2 [DATATYPE]
FIRST;
```

Se il campo è una chiave primaria, nel tipo di dato non va indicato l'attributo di chiave, altrimenti MySQL restituisce un errore.

### Gestire la chiave primaria

Aggiungere la `PRIMARY KEY` alla tabella (se non è già impostata):

```sql
ALTER TABLE tableName ADD PRIMARY KEY (field1[, field2, …]);
```

Aggiungere la `PRIMARY KEY` creando un apposito campo nuovo:

```sql
ALTER TABLE tableName
ADD id INT AUTO_INCREMENT PRIMARY KEY;
```

Eliminare la `PRIMARY KEY`:

```sql
ALTER TABLE tableName DROP PRIMARY KEY;
```

Per eliminare la chiave primaria di un campo `id` con `AUTO_INCREMENT` occorre prima rimuovere l'attributo `AUTO_INCREMENT`:

```sql
ALTER TABLE tableName MODIFY id INT;
```

## Duplicare una tabella

Si usa `CREATE TABLE` combinato con `LIKE`. L'istruzione duplica **solo la struttura** della tabella (indici e chiavi compresi):

```sql
CREATE TABLE tableNameCopy LIKE tableName;
```

Per duplicare anche il contenuto si possono combinare `CREATE TABLE … LIKE` con `INSERT INTO … SELECT`, oppure usare `CREATE TABLE … AS SELECT` (che però non ricrea gli indici).

## Eliminare una tabella

L'operazione inversa della creazione è `DROP TABLE`:

```sql
DROP TABLE tableName;
```

L'eliminazione di una tabella, come quella di un database, è **irreversibile**. Si possono eliminare più tabelle contemporaneamente:

```sql
DROP TABLE tableName, tableName2, tableName3;
```
