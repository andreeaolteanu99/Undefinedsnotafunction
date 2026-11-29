# DML: inserire, leggere, aggiornare ed eliminare i dati

Il **DML** (*Data Manipulation Language*) raggruppa le istruzioni che permettono di manipolare i record: creazione, lettura, aggiornamento e cancellazione (**CRUD**, *Create, Read, Update, Delete*).

Una volta creata la struttura del database ci si ritrova con una serie di tabelle vuote. Prima di aggiungere record a una tabella è necessario conoscere il tipo di dato previsto per ogni campo, quali campi non possono avere valore nullo, quali hanno l'incremento automatico. Nell'inserimento:

- i dati di tipo stringa (date comprese) vanno racchiusi tra apici o virgolette; i dati numerici no;
- non si inseriscono i valori dei campi definiti con `AUTO_INCREMENT`.

## Consistenza dei dati

La **consistenza dei dati** è una proprietà fondamentale dei database: garantisce che i dati rispettino regole e vincoli predefiniti, mantenendo uno stato valido e coerente. In altre parole, i dati devono essere sempre corretti e rispettare le regole definite dal database.

```sql
CREATE TABLE studenti (
  id INT PRIMARY KEY,                       -- unicità e non nullità
  nome VARCHAR(50),                         -- dominio + obbligatorietà
  età TINYINT UNSIGNED CHECK (età >= 18)    -- vincolo di valore
);
```

La consistenza è una delle proprietà ACID (Atomicità, Consistenza, Isolamento, Durabilità), fondamentali per la corretta esecuzione delle transazioni, tipicamente nei database relazionali.

## INSERT INTO

`INSERT INTO` inserisce nuovi record in una tabella. L'istruzione ha due parti:

- `INSERT INTO` seleziona la tabella e i campi per cui effettuare l'inserimento;
- `VALUE` / `VALUES` elenca i valori da inserire nei campi.

```sql
INSERT INTO tableName(field1, field3)
VALUES(value1, value3);
```

Con un solo `INSERT` si possono inserire più record, separando con una virgola l'elenco dei valori di ciascun record:

```sql
INSERT INTO tableName(field1, field2, field3,…)
VALUES(r1_value1, r1_value2, r1_value3, …),(r2_value1, r2_value2, r2_value3),(…);
```

### INSERT senza elenco dei campi

Si può omettere l'elenco dei campi se si inserisce un record rispettando l'ordine dei campi della tabella:

```sql
INSERT INTO tableName
VALUES(value1, value2, value3);
```

In questo caso vanno forniti i valori di **tutti** i campi, anche quelli `AUTO_INCREMENT` o `TIMESTAMP`: per questi si passa `default` per l'inserimento automatico. Per i campi che accettano valori nulli si può passare `null` o `default`.

```sql
INSERT INTO studente
VALUES(default, 'fabio','rossi','fbr@gmail.com', null, default);
```

## SELECT: mostrare i record di una tabella

Per visualizzare i record di una tabella si usa `SELECT`. Per vedere tutte le colonne si usa il carattere jolly `*`; con `FROM` si indica la tabella da interrogare:

```sql
SELECT * FROM tableName;
```

È preferibile selezionare campi specifici anziché tutti i campi, elencando dopo `SELECT` i campi di interesse separati da virgola:

```sql
SELECT fieldName, fieldName2, fieldName3 FROM tableName;
```

## INSERT INTO … SELECT

`INSERT INTO … SELECT` inserisce automaticamente dati in una tabella copiandoli da un'altra. Ad esempio, per popolare la tabella `amici` con i dati già presenti in `studenti`:

```sql
INSERT INTO amici(nome, cognome)
SELECT nome, cognome
FROM studenti;
```

Condizioni:

- la tabella di destinazione (`amici`) deve esistere;
- i tipi di dato dei campi selezionati devono essere compatibili;
- l'ordine dei campi nella `SELECT` deve corrispondere a quello dei campi indicati in `INSERT`.

### Duplicare una tabella e il suo contenuto

Per duplicare esattamente una tabella (con indici e chiavi) e il suo contenuto servono due istruzioni separate:

```sql
CREATE TABLE studenti_bk LIKE studenti;
INSERT INTO studenti_bk SELECT * FROM studenti;
```

Con una sola istruzione si può usare `CREATE TABLE … [AS] SELECT`: in questo caso gli indici **non** vengono ricreati, quindi la struttura delle due tabelle è diversa.

```sql
CREATE TABLE studenti_bk2 [AS]
SELECT * FROM studenti;
```

## UPDATE

`UPDATE` modifica il valore di una o più colonne di record già esistenti e si usa insieme a `SET`:

```sql
UPDATE tableName
SET field1 = value1, field2 = value2
WHERE field3 = value3;
```

- dopo `UPDATE` si indica la tabella interessata;
- con `SET` si specificano le colonne da modificare e i valori da assegnare; per agire su più campi si separano le coppie campo/valore con una virgola;
- con `WHERE` (opzionale) si stabiliscono le condizioni che determinano quali righe vengono modificate. **Attenzione**: se `WHERE` è omessa, vengono aggiornati *tutti* i record per le colonne indicate.

### Errori sui valori non ammessi

Nell'inserire o modificare dati bisogna ricordare come sono state definite le colonne. Se il valore è troppo lungo o non è compreso nella definizione della colonna, MySQL restituisce un errore e non effettua alcuna modifica:

```sql
UPDATE studenti SET genere = 's' WHERE id = 1;
```

```text
ERROR 1265 (01000): Data truncated for column 'genere' at row 1
```

Il campo `genere` della tabella `studenti` è definito come `ENUM('f','m','nb')`, quindi accetta solo i valori `f`, `m` o `nb`: qui si tenta di inserire un valore non ammesso. Il comportamento dipende dalla variabile globale `@@sql_mode`: di default MySQL lavora in *strict mode*.

### SQL mode e strict mode

Il server MySQL può funzionare in diverse **modalità SQL** e applicarle in modo diverso a client diversi, a seconda del valore della variabile di sistema `SQL_MODE`. I DBA possono impostare la modalità globale in base ai requisiti operativi del server e ogni applicazione può impostare la modalità della propria sessione. Le modalità influiscono sulla sintassi SQL supportata da MySQL e sui controlli di convalida dei dati, il che semplifica l'uso di MySQL in ambienti diversi e insieme ad altri server di database.

Per vedere la modalità attiva:

```sql
SELECT @@SQL_MODE;
```

```text
+------------------------------------------------------+
| @@SQL_MODE                                           |
+------------------------------------------------------+
| NO_ZERO_IN_DATE,NO_ZERO_DATE,NO_ENGINE_SUBSTITUTION  |
+------------------------------------------------------+
```

Per operare in una sessione in *strict mode* (con controlli attivi sui campi) bisogna impostare la variabile all'inizio della sessione di connessione:

```sql
SET SQL_MODE = 'TRADITIONAL';
```

Documentazione: https://dev.mysql.com/doc/refman/8.0/en/sql-mode.html

## DELETE

`DELETE` elimina record da una tabella. Va usata la clausola condizionale `WHERE` per scegliere quali record eliminare: senza di essa vengono eliminati tutti i record.

```sql
DELETE
FROM tableName
WHERE field = value;
```

Esempio:

```sql
DELETE
FROM studenti
WHERE genere = 'm';
```

### Svuotare una tabella: TRUNCATE o DELETE

Per eliminare tutti i record di una tabella si usa `TRUNCATE`:

```sql
TRUNCATE [TABLE] tableName;
```

È la soluzione più veloce: elimina la struttura della tabella e ne ricrea una identica ma vuota, azzerando anche il valore di eventuali campi `AUTO_INCREMENT`.

Con `DELETE` senza `WHERE` i record vengono invece eliminati uno per uno:

```sql
DELETE FROM tableName;
```

Funziona perfettamente, ma è poco efficiente perché il tempo dipende dal numero di righe presenti. Inoltre, usando `DELETE`, il valore di un eventuale `AUTO_INCREMENT` resta invariato; per azzerarlo:

```sql
ALTER TABLE tableName AUTO_INCREMENT = 1;
```

## Commenti

MySQL supporta tre stili di commento:

- `#` : dal simbolo fino a fine riga;
- `-- ` : dal doppio trattino fino a fine riga; il secondo trattino deve essere seguito da almeno uno spazio bianco o da un carattere di controllo (spazio, tab, a capo e così via);
- `/* commento */` : come nel linguaggio C; consente commenti su più righe e commenti inline.

L'esempio seguente mostra tutti e tre gli stili:

```sql
SELECT 1 + 1;     # Questo commento continua fino alla fine della riga
SELECT 1 + 1;     -- Questo commento continua fino alla fine della riga
SELECT 1 /* questo è un commento in linea */ + 1;
SELECT 1 +
/*
questo è un commento
su più linee
*/
1;
```
