# Integrità referenziale e vincoli

## Integrità referenziale e FOREIGN KEY

L'**integrità referenziale** è un insieme di regole che garantiscono la validità delle relazioni tra i record di tabelle correlate. Serve a prevenire la modifica o l'eliminazione accidentale di dati collegati. Le **chiavi esterne** (*foreign key*) permettono di definire il comportamento del database quando si tenta di eliminare, inserire o modificare un record della tabella primaria collegato a uno o più record della tabella secondaria.

In MySQL le chiavi esterne si possono usare solo se:

- entrambe le tabelle usano il motore **InnoDB**;
- il campo della tabella primaria è una chiave primaria o `UNIQUE` (il campo referenziato deve essere indicizzato e unico);
- i campi correlati hanno lo stesso tipo di dato (bastano tipi compatibili), la stessa *signedness*, la stessa lunghezza e, se la chiave è una stringa, la stessa collation;
- i campi coinvolti nella relazione hanno un indice (ad esempio `PRIMARY KEY`, `UNIQUE` o `INDEX`);
- non si usano campi di tipo `BLOB` o `TEXT` nelle chiavi coinvolte.

### Le chiavi esterne del database «Corsi»

Nel database `Corsi` (tabelle `docenti`, `corsi`, `studenti` e la tabella associativa `iscrizioni`) ci sono tre chiavi esterne:

1. `docente_id` nella tabella `corsi`, legato all'`id` della tabella `docenti`;
2. `corso_id` nella tabella associativa `iscrizioni`, legato all'`id` della tabella `corsi`;
3. `studente_id` nella tabella associativa `iscrizioni`, legato all'`id` della tabella `studenti`.

[GRAFICO / IMMAGINE: diagramma E-R del database Corsi con le tre chiavi esterne FK1, FK2 e FK3 evidenziate]

Occorre quindi chiedersi:

1. che cosa succede nella tabella `corsi` quando si elimina o si aggiorna un docente nella tabella `docenti`;
2. che cosa succede nella tabella `iscrizioni` quando si elimina o si aggiorna un corso nella tabella `corsi`;
3. che cosa succede nella tabella `iscrizioni` quando si elimina o si aggiorna uno studente nella tabella `studenti`.

### Azioni referenziali

Si possono definire azioni diverse da attivare in caso di cancellazione (`ON DELETE`) o modifica (`ON UPDATE`):

- **`CASCADE`**: la cancellazione o la modifica di un record nella tabella primaria provoca la cancellazione o la modifica dei record collegati nella tabella secondaria.
- **`SET NULL`**: in caso di eliminazione o modifica di un record nella tabella primaria, nei record collegati della tabella secondaria il campo di chiave esterna viene impostato a `NULL`. L'azione è utilizzabile solo se il campo interessato della tabella secondaria non è `NOT NULL`.
- **`RESTRICT` o `NO ACTION`**: in MySQL si comportano allo stesso modo. Impediscono direttamente la modifica o la cancellazione dei record della tabella primaria: è come non eseguire alcuna azione. È il comportamento predefinito se non si indica altro nel creare il vincolo di chiave esterna. Nello standard SQL, invece, i due comportamenti non sono equivalenti: `RESTRICT` esegue il controllo immediatamente (*immediate constraint check*), `NO ACTION` lo rimanda (*deferred constraint check*).

### Creare una chiave esterna

Esempio: un vincolo tra le tabelle `docenti` e `corsi` tramite i campi `docenti.id` e `corsi.docente_id`.

```sql
CREATE TABLE docenti (
  id INT AUTO_INCREMENT,
  nome VARCHAR(30),
  cognome VARCHAR(50),
  email VARCHAR(100),
  PRIMARY KEY(id));

CREATE TABLE corsi (
  id INT AUTO_INCREMENT,
  titolo VARCHAR(100),
  prezzo DECIMAL(6,2),
  docente_id INT,
  PRIMARY KEY (id),
  INDEX docente_key(docente_id), -- se non inserito viene aggiunto dal motore MySQL
  CONSTRAINT fk_corsi_docenti    -- nome della FOREIGN KEY (opzionale: se omesso lo assegna il motore)
  FOREIGN KEY(docente_id) REFERENCES docenti(id)
  ON DELETE RESTRICT
  ON UPDATE RESTRICT);           -- le azioni si possono omettere: RESTRICT/NO ACTION sono il default
```

In questo modo:

- si crea nella tabella secondaria `corsi` una chiave esterna, chiamata `fk_corsi_docenti`, riferita al campo `id` della tabella primaria `docenti`;
- si impostano le azioni da seguire in caso di eliminazione o aggiornamento di un record nella tabella `docenti`: non si può eliminare un docente se il suo `id` è presente nella tabella `corsi`.

### Esempio con RESTRICT

```sql
DELETE FROM docenti
WHERE id = 1;
```

La query restituisce l'errore:

```text
Cannot delete or update a parent row: a foreign key…
```

Prima di eliminare il docente bisogna eliminare le dipendenze nella tabella `corsi`:

```sql
DELETE FROM corsi
WHERE docente_id=1;
```

A questo punto la query precedente può essere eseguita:

```sql
DELETE FROM docenti
WHERE id = 1;
```

### Modificare una chiave esterna

Per modificare una `FOREIGN KEY` bisogna prima eliminarla e poi ricrearla con le nuove regole:

```sql
ALTER TABLE corsi
DROP FOREIGN KEY fk_corsi_docenti;

ALTER TABLE corsi ADD CONSTRAINT fk_corsi_docenti
FOREIGN KEY(docente_id) REFERENCES docenti(id)
ON DELETE CASCADE ON UPDATE CASCADE;
```

Con `CASCADE` la query seguente elimina a cascata tutti i record associati nella tabella figlia (`corsi`):

```sql
DELETE FROM docenti
WHERE id = 1;
```

Variante con `SET NULL`:

```sql
ALTER TABLE corsi
DROP FOREIGN KEY fk_corsi_docenti;

ALTER TABLE corsi ADD CONSTRAINT fk_corsi_docenti
FOREIGN KEY(docente_id) REFERENCES docenti(id)
ON DELETE SET NULL ON UPDATE CASCADE;
```

Eliminando un docente dalla tabella `docenti`, il campo `docente_id` dei corsi collegati viene impostato a `NULL`:

```sql
DELETE FROM docenti
WHERE id = 1;
```

La query viene eseguita e, contemporaneamente, le righe della tabella `corsi` con `docente_id = 1` vengono aggiornate impostando `docente_id` a `NULL`.

### Chiave esterna sulla stessa tabella (self-foreign key)

Una chiave esterna può riferirsi alla stessa tabella in cui è definita. Esempio: una tabella `impiegati` in cui per ciascun impiegato si registra anche l'identificativo del suo responsabile.

```sql
CREATE TABLE IF NOT EXISTS impiegati (
  id int auto_increment,
  nome varchar(50),
  cognome varchar(50),
  ruolo varchar(50),
  responsabile_id int,
  stipendio decimal(6,2),
  FOREIGN KEY (responsabile_id) REFERENCES impiegati(id)
  ON DELETE SET NULL,
  PRIMARY KEY(id)
);
```

Il campo `responsabile_id` è una chiave esterna riferita all'`id` di ciascun impiegato.

### Controllo delle chiavi esterne in fase di INSERT

Quando una tabella contiene una chiave esterna, MySQL verifica che i valori inseriti rispettino i vincoli di integrità referenziale anche in un'operazione di `INSERT`. Non si può inserire un record nella tabella `corsi` indicando un valore di `docente_id` che non esiste nella tabella `docenti`. Se `docenti` contiene gli id 1, 3, 4, 6, 7, 8, 10:

```sql
INSERT INTO Corsi(titolo, prezzo, docente_id)
VALUES('JQuery', 100.00, 12);
```

MySQL blocca l'operazione perché il valore 12 non esiste nella tabella `docenti`, violando il vincolo di chiave esterna.

### Visualizzare le chiavi esterne

Definizione della chiave esterna di una tabella:

```sql
SHOW CREATE TABLE nome_tabella;
```

Tutte le chiavi esterne di un database:

```sql
SELECT TABLE_NAME, COLUMN_NAME, CONSTRAINT_NAME, REFERENCED_TABLE_NAME, REFERENCED_COLUMN_NAME
FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE
WHERE TABLE_SCHEMA = 'nome_db'
/* AND TABLE_NAME = 'nome_tabella' */
AND referenced_column_name IS NOT NULL;
```

Tutte le informazioni sui vincoli di chiave esterna di un database:

```sql
SELECT * FROM INFORMATION_SCHEMA.REFERENTIAL_CONSTRAINTS
WHERE CONSTRAINT_SCHEMA = 'nome_db';
```

Questa vista può sostituire la query precedente basata su `KEY_COLUMN_USAGE` quando serve sapere esattamente quali chiavi esterne esistono, come sono configurate e quali azioni eseguono in caso di `UPDATE`/`DELETE`. La query su `KEY_COLUMN_USAGE` è utile per vedere quali colonne partecipano alla relazione, ma non contiene le informazioni su `CASCADE`, `SET NULL`, `RESTRICT` e così via.

### Disabilitare temporaneamente i controlli

I controlli sulle chiavi esterne si possono disabilitare temporaneamente tramite la variabile di sistema `FOREIGN_KEY_CHECKS`:

```sql
SET FOREIGN_KEY_CHECKS = 0;
```

e vanno ripristinati dopo l'eventuale inserimento massivo di record:

```sql
SET FOREIGN_KEY_CHECKS = 1;
```

Disabilitare i controlli può essere utile durante il popolamento massivo del database, quando i dati vengono caricati senza rispettare l'ordine logico delle dipendenze tra tabelle: con la chiave esterna attiva, ad esempio, non si possono caricare i corsi prima dei docenti.

**Attenzione: non è raccomandato in produzione.**

Con `SET FOREIGN_KEY_CHECKS = 0` MySQL ignora temporaneamente i vincoli di integrità referenziale: si possono inserire, aggiornare o cancellare dati senza che il database controlli le chiavi esterne. I dati già presenti e quelli inseriti mentre i controlli sono disabilitati non vengono modificati né ripuliti automaticamente. Riattivando i controlli (`SET FOREIGN_KEY_CHECKS = 1`) il database **non corregge** i dati che violano i vincoli: solo le nuove operazioni saranno soggette ai controlli e i dati che violano le chiavi esterne restano nel database fino a una correzione manuale.

## Vincoli (CONSTRAINT)

I **vincoli** impongono regole sui dati che possono essere inseriti in una tabella. Servono a garantire l'integrità dei dati direttamente a livello di database, evitando di delegare tutto il controllo all'applicazione. Quando un'istruzione viola un vincolo, MySQL genera un errore e ne impedisce l'esecuzione.

I tipi principali di vincolo sono:

- **`PRIMARY KEY`**: identifica univocamente ogni riga della tabella; i valori devono essere unici e non nulli.
- **`FOREIGN KEY`**: impone che i valori di una colonna (o di un gruppo di colonne) corrispondano ai valori di una chiave primaria di un'altra tabella, garantendo l'integrità referenziale.
- **`UNIQUE`**: richiede che i valori di una colonna (o di una combinazione di colonne) non si ripetano all'interno della tabella.
- **`CHECK`**: verifica che i valori inseriti soddisfino una condizione specifica (ad esempio `CHECK (età >= 18)`); se la condizione è falsa, l'inserimento viene bloccato.

### Il vincolo CHECK in MySQL

A partire da MySQL 8.0.16 i vincoli `CHECK` vengono **applicati**; nelle versioni precedenti le espressioni di vincolo erano accettate dalla sintassi ma ignorate.

Un `CHECK` si può definire in due modi:

1. come parte della definizione di una colonna: `[CONSTRAINT [constraint_name]] CHECK (expression)`;
2. come vincolo di tabella: `[CONSTRAINT [constraint_name]] CHECK (expression)`, che può riferirsi a più colonne.

Regole di funzionamento:

- prima che una riga venga inserita o aggiornata, tutti i vincoli `CHECK` vengono valutati; se un'espressione restituisce `false`, la riga non viene inserita o aggiornata;
- nei vincoli `CHECK` si possono usare espressioni deterministiche; non sono ammessi riferimenti a colonne di altre tabelle, subquery o funzioni non deterministiche;
- se al vincolo non si dà un nome, ne riceve uno generato automaticamente.

Per eliminare successivamente un vincolo `CHECK`:

```sql
ALTER TABLE nome_tabella DROP CONSTRAINT nome_vincolo;
```

In MySQL i `CHECK` sono trattati come vincoli di tabella e possono essere rimossi con `DROP CONSTRAINT` a partire da MySQL 8.0.19.

### CHECK alla creazione della tabella

```sql
CREATE TABLE libri2 (
  id int AUTO_INCREMENT,
  titolo varchar(255),
  prezzo decimal(6,2) NOT NULL,
  pagine smallint unsigned CHECK (pagine > 0) /* CONSTRAINT chk_pagine CHECK (pagine > 0) */,
  editore_id int,
  PRIMARY KEY (id),
  /* CHECK su due colonne */
  CONSTRAINT chk_prezzo_pagine CHECK ((prezzo > 0) AND (pagine > 0))
);
```

### CHECK su una tabella esistente

Con nome scelto dall'utente:

```sql
ALTER TABLE studenti
ADD CONSTRAINT ck_eta CHECK(eta >= 18);

ALTER TABLE libri
ADD CONSTRAINT ck_prezzo CHECK(prezzo > 0);
```

Con nome assegnato dal motore (nella forma `[nome_tabella]_chk_[numero sequenziale 1,2,…]`):

```sql
ALTER TABLE studenti
ADD CHECK(eta >= 18);

ALTER TABLE libri
ADD CHECK(prezzo > 0);
```

### Visualizzare i vincoli CHECK

Nome e definizione dei vincoli `CHECK` di una tabella:

```sql
SHOW CREATE TABLE nome_tabella;
SHOW CREATE TABLE libri2;
```

Elenco dei vincoli `CHECK` di una tabella tramite `information_schema`:

```sql
SELECT *
FROM INFORMATION_SCHEMA.TABLE_CONSTRAINTS
WHERE CONSTRAINT_TYPE = 'CHECK'
AND TABLE_NAME = 'libri';
```

Elenco dei vincoli `CHECK` di un database, con la definizione del vincolo:

```sql
SELECT cc.CONSTRAINT_NAME, cc.CHECK_CLAUSE, tc.TABLE_NAME
FROM INFORMATION_SCHEMA.CHECK_CONSTRAINTS cc
JOIN INFORMATION_SCHEMA.TABLE_CONSTRAINTS tc
ON cc.CONSTRAINT_NAME = tc.CONSTRAINT_NAME
WHERE tc.CONSTRAINT_TYPE = 'CHECK'
AND tc.CONSTRAINT_SCHEMA = 'nome_database';
```

### I limiti dei CHECK

I vincoli `CHECK` non sostituiscono la validazione applicativa, ma rappresentano l'**ultima linea di difesa** del database: garantiscono che dati non validi non possano esistere, indipendentemente dall'applicazione che li inserisce.
