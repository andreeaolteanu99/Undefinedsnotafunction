# Modello relazionale e tipi di dato in MySQL

## Il modello relazionale

La **tabella** è la struttura dati fondamentale di un database relazionale. Con le tabelle si rappresentano le entità e le relazioni individuate nel modello concettuale.

- Una tabella è composta da **campi** (colonne o attributi) e da **record** (righe o tuple).
- Ogni campo rappresenta un **attributo** dell'entità o della relazione.
- Per ogni campo si individua un **dominio** (tipo di dato): alfanumerico, numerico, data e così via.
- Ogni record rappresenta una **istanza** (o occorrenza, o tupla) dell'entità o della relazione.
- Il modello relazionale garantisce l'**integrità referenziale**.

Il *modello concettuale* è la trasformazione delle specifiche espresse in linguaggio naturale, che definiscono la realtà descritta dal database, in uno schema grafico chiamato **diagramma E-R** (*Entity-Relationship*), basato su due concetti fondamentali: **entità** e **associazione** (o relazione).

## Normalizzazione

La **normalizzazione** è il processo di organizzazione dei dati in un database relazionale per ridurre ridondanze e anomalie. Fissa le regole da rispettare nel definire le tabelle e serve a garantire coerenza, integrità e facilità di manutenzione, suddividendo le informazioni in tabelle correlate tra loro tramite chiavi primarie ed esterne.

## Tipi di dato

Un **tipo di dato** definisce la natura delle informazioni memorizzate in un database: indica quali valori sono validi e come vengono interpretati e gestiti dal sistema (numeri, testi, date, strutture complesse).

In generale, i tipi di dato dei database si possono raggruppare così (l'elenco è astratto e applicabile a RDBMS, NoSQL, database di serie temporali e a grafo):

| Categoria | Tipi |
|---|---|
| Numerici | Interi (`int`, `long`); decimali / virgola mobile (`float`, `double`, `decimal`) |
| Testo / stringhe | Brevi (`char`, `varchar`); lunghi (`text`, `string`, `blob` per dati binari) |
| Data e ora | Data (`date`), ora (`time`), data completa (`datetime`, `timestamp`) |
| Booleano | Vero / falso (`bool`, `boolean`) |
| Complessi / strutturati | Array / liste; JSON / BSON; oggetti / documenti (tipici dei database document-oriented); mappe chiave-valore (tipiche dei key-value store) |
| Speciali | Geospaziali (coordinate, punti, poligoni); serie temporali (valori con timestamp); grafi / nodi (tipici dei graph database) |

In una tabella MySQL, per ciascuna colonna si può definire un tipo di dato (dominio) tra: **numerici** (interi e a virgola mobile), **stringa**, **data e ora** e **JSON**.

### Numerici interi

| Tipo | Intervallo di valori | Solo se positivi (`UNSIGNED`) |
|---|---|---|
| `BIT(M)` | Da 1 a 64 bit | — |
| `TINYINT` (1 byte) | da -128 a +127 | da 0 a 255 |
| `SMALLINT` (2 byte) | da -32 768 a +32 767 | da 0 a 65 535 |
| `MEDIUMINT` (3 byte) | da -8 388 608 a +8 388 607 | da 0 a 16 777 215 |
| `INT` (4 byte) | da -2 147 483 648 a +2 147 483 647 | da 0 a 4 294 967 295 |
| `BIGINT` (8 byte) | da -9 223 372 036 854 775 808 a +9 223 372 036 854 775 807 | da 0 a 18 446 744 073 709 551 615 |

Se in un campo numerico si cerca di inserire un valore maggiore di quello ammesso dal tipo scelto, MySQL produce un errore.

### Numeri in virgola mobile

| Tipo | Sintassi | Sintassi deprecata | Spazio |
|---|---|---|---|
| `FLOAT` | `FLOAT[(p)]`, con `p` tra 0 e 23 | `FLOAT`, `FLOAT(M,D)` | 4 byte |
| `DOUBLE` | `FLOAT[(p)]`, con `p` tra 24 e 53 | `DOUBLE`, `DOUBLE(M,D)` | 8 byte |
| `DECIMAL` | `DECIMAL(M,D)` | — | Dipende da `M` |

`FLOAT`, `DOUBLE` memorizzano valori approssimati; `DECIMAL` memorizza valori esatti.

Per `FLOAT` si può specificare la precisione con la sintassi `FLOAT(p)`, dove `p` è la precisione in bit: tra 0 e 23 la colonna è di tipo `FLOAT` (4 byte), tra 24 e 53 è di tipo `DOUBLE` (8 byte). La sintassi `FLOAT(p)` è supportata ma il valore non influisce realmente sul tipo.

MySQL consente anche la sintassi non standard (deprecata) `FLOAT(M,D)` o `DOUBLE(M,D)`, dove `M` è il numero totale di cifre memorizzabili (prima e dopo il punto decimale) e `D` è il numero di cifre dopo il punto. Una colonna dichiarata `FLOAT(7,4)` memorizza fino a 7 cifre in totale, di cui 4 decimali: i valori vanno quindi da -999.9999 a 999.9999.

Maggiori dettagli: https://dev.mysql.com/doc/refman/8.4/en/precision-math-decimal-characteristics.html

### Stringhe

Esempi di dichiarazione:

```sql
nome VARCHAR(20)
codiceFiscale CHAR(16)
titolo TINYTEXT
messaggio TEXT
```

| Tipo | Lunghezza massima |
|---|---|
| `CHAR(n)` | 255 caratteri |
| `VARCHAR(n)` | 65.535 byte (*) |
| `BINARY(b)` | 255 byte |
| `VARBINARY(b)` | 65.535 byte |
| `TINYTEXT` | 255 caratteri |
| `TINYBLOB` | 255 byte |
| `TEXT` | 65.535 caratteri |
| `BLOB` | 65.535 byte |
| `MEDIUMTEXT` | 16.777.215 caratteri |
| `MEDIUMBLOB` | 16.777.215 byte |
| `LONGTEXT` | 4.294.967.295 caratteri |
| `LONGBLOB` | 4.294.967.295 byte |
| `ENUM('value1','value2',...)` | usa 1 o 2 byte a seconda del numero di valori |
| `SET('value1','value2',...)` | fino a 64 valori distinti |

(*) Il limite è di 65.535 byte perché dipende dalla codifica adottata: con `utf8mb4` il massimo è di circa 16.383 caratteri.

#### CHAR e VARCHAR

`CHAR` e `VARCHAR` sono i tipi più utilizzati. La differenza è che `CHAR` ha **lunghezza fissa**, `VARCHAR` ha **lunghezza variabile**: in una colonna `CHAR(10)` tutti i valori occupano lo spazio massimo, anche se composti da soli 3 caratteri.

#### TEXT e BLOB

I tipi `TEXT` e `BLOB` (*Binary Large OBject*) permettono di memorizzare grandi quantità di dati: `TEXT` per dati testuali, `BLOB` per dati binari (ad esempio il sorgente di un'immagine).

#### TEXT o VARCHAR?

| | `TEXT` | `VARCHAR(M)` |
|---|---|---|
| Dimensione massima | Fissa, 65.535 caratteri (non si può limitare) | Variabile, `M` tra 1 e 65.535 |
| Spazio su disco | `2 + c` byte, con `c` lunghezza della stringa memorizzata | `1 + c` byte (se `M ≤ 255`) oppure `2 + c` byte (se `256 ≤ M ≤ 65535`) |
| Indici | Può essere indicizzato solo con un *prefix index* | Può far parte di un indice |

Per stringhe più lunghe di circa 64 KB si usano `MEDIUMTEXT` o `LONGTEXT`: `VARCHAR` non supporta valori così grandi.

#### ENUM e SET

`ENUM` e `SET` sono tipi di testo le cui colonne possono contenere solo valori predefiniti, elencati tra parentesi e separati da virgole subito dopo la dichiarazione.

- **`ENUM`** (enumerazione): contiene un insieme di valori prefissati e se ne può inserire **uno solo**.

  ```sql
  genere ENUM('F','M','NB')
  ```

  La colonna `genere` accetta solo i valori `F`, `M` o `NB`; con un valore diverso `INSERT` produce un errore.

- **`SET`**: è un'estensione di `ENUM`. I valori sono fissi come in `ENUM`, ma la colonna può assumere **più di un valore** tra quelli previsti.

  ```sql
  interessi SET('a','b','c','d')
  ```

### Data e ora

| Tipo | Formato | Intervallo |
|---|---|---|
| `DATETIME` | `YYYY-MM-DD HH:MM:SS` | da `'1000-01-01 00:00:00'` a `'9999-12-31 23:59:59'` |
| `DATE` | `YYYY-MM-DD` | da `'1000-01-01'` a `'9999-12-31'` |
| `TIME` | `HH:MM:SS` | da `'-838:59:59'` a `'838:59:59'` |
| `YEAR` | `YYYY` | un anno tra 1901 e 2155, oppure 0000 |
| `TIMESTAMP` | `YYYY-MM-DD HH:MM:SS` | da `'1970-01-01 00:00:01'` UTC a `'2038-01-19 03:14:07'` UTC |

I campi `DATETIME` contengono sia la data sia l'orario e i valori possono essere inseriti sia come stringhe sia come numeri.

Sia `DATETIME` sia `TIMESTAMP` possono memorizzare automaticamente la data corrente: in fase di definizione del campo si imposta il valore di default.

```sql
ins TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
data DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
```

#### DATETIME o TIMESTAMP?

**`TIMESTAMP`** memorizza data e ora usando il fuso orario del server per le conversioni automatiche da e verso UTC (*Coordinated Universal Time*). Quando un valore viene scritto in una colonna `TIMESTAMP`, MySQL lo converte in UTC e lo memorizza in quel formato; alla lettura lo riconverte nel fuso orario del server o in quello del client (se configurato). Questo lo rende utile quando gli stessi dati di data e ora devono essere mostrati a utenti in fusi orari diversi. Copre però solo l'intervallo dal 1970-01-01 00:00:01 UTC al 2038-01-19 03:14:07 UTC: per date al di fuori di questo intervallo non è adatto.

La differenza concettuale tra i due tipi:

| | `DATETIME` | `TIMESTAMP` |
|---|---|---|
| Che cosa rappresenta | Una data e un'ora fissate | Un istante preciso nel tempo |
| Fuso orario | Non dipende dal fuso orario | Basato su un riferimento globale (UTC) |
| Uso tipico | Regole, scadenze, appuntamenti | Eventi di sistema |
| Caratteristica | Valore «umano» e convenzionale | Garantisce tracciabilità e ordine temporale |
| Esempio | Scadenza di un concorso: 31/03/2026 ore 18:00, uguale per tutti ovunque si trovino | Creazione di un ordine: 31/03/2026 16:59:58 UTC, registra quando l'evento è realmente avvenuto |

`DATETIME` definisce la **regola** (quando scade qualcosa); `TIMESTAMP` registra il **fatto** (quando accade un evento). Un esempio di controllo che li coinvolge entrambi è: «l'ordine è stato creato prima della scadenza?». Regola pratica: **regole → `DATETIME`, eventi → `TIMESTAMP`**.

### JSON

MySQL supporta in modo nativo il tipo `JSON` per gli oggetti in notazione JSON. Rende più semplice archiviare, interrogare e recuperare documenti JSON rispetto al salvarli come stringhe di testo o come `BLOB` binari, e mette a disposizione una serie di funzioni dedicate (https://dev.mysql.com/doc/refman/8.0/en/json-function-reference.html).

Sintassi per definire un attributo di tipo JSON:

```sql
columnName JSON
```

## Attributi e vincoli di colonna

Gli **attributi** sono istruzioni aggiuntive passate al DBMS in fase di creazione (o modifica) di una colonna.

### Attributi per i campi numerici

- **`AUTO_INCREMENT`**: aumenta automaticamente il valore della colonna aggiungendo 1 al valore massimo già registrato nella tabella. Conviene usarlo in combinazione con `NOT NULL` e si può applicare a tutti i tipi interi.
- **`UNSIGNED`**: il campo non accetta valori negativi. Dalla versione MySQL 8.0.17 è deprecato per `FLOAT`, `DOUBLE` e `DECIMAL`.
- **`ZEROFILL`**: memorizza i numeri con zeri iniziali quando la lunghezza è inferiore a quella massima prevista. Ad esempio, un campo `INT ZEROFILL` con `M = 11` in cui si memorizza `1234` visualizza `00000001234` (il campo è sempre `UNSIGNED`). Dalla versione MySQL 8.0.17 è deprecato.

#### AUTO_INCREMENT (sequenze)

In MySQL una sequenza è un elenco di interi generati in ordine crescente (1, 2, 3…). Impostare l'attributo `AUTO_INCREMENT` su una colonna, tipicamente la chiave primaria, crea automaticamente una sequenza. Si applicano queste regole:

- ogni tabella può avere **una sola** colonna `AUTO_INCREMENT`, di tipo intero;
- la colonna deve essere **indicizzata**, cioè deve essere `PRIMARY KEY` oppure `UNIQUE`;
- la colonna deve avere il vincolo `NOT NULL`: impostando `AUTO_INCREMENT`, MySQL lo aggiunge implicitamente.

### Attributi universali

Si possono usare sia con campi numerici sia con campi stringa:

- **`DEFAULT`**: indica un valore predefinito per il campo, se lasciato vuoto. Si può usare con tutti i tipi di dato tranne `TEXT` e `BLOB`.
- **`NULL` / `NOT NULL`**: si può usare con tutti i tipi di campo e definisce se il campo può contenere il valore `NULL`.

### Vincoli

- **`CHECK (expression)`**: impone un vincolo sul dato da inserire.
- **`FOREIGN KEY`**: impone un vincolo riferito alla chiave esterna.

### Attributi e indici

- **`UNIQUE`**: imposta una regola di unicità; nessun dato nella colonna può essere ripetuto e un duplicato provoca un errore. La colonna può essere nulla.
- **`PRIMARY KEY`**: si può usare con tutti i tipi di dato (numerici e stringa); è una variante di `UNIQUE` che crea un indice primario sulla tabella (campo chiave).
- **`INDEX [KEY] (colonne)`**: crea un indice sulla tabella per migliorare le prestazioni di accesso ai dati.

#### Gli indici in breve

Gli indici servono a ottimizzare le prestazioni del database. Un **indice** è una struttura dati ausiliaria che permette di recuperare più velocemente i dati di una tabella, evitando di leggerne l'intero contenuto (*full table scan*) grazie a una selezione più mirata. Vanno usati con consapevolezza, per non ottenere l'effetto contrario e rallentare il database.
