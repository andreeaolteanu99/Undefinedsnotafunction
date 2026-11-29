# Transazioni

*Fonte: MySQL 8.4 Reference Manual, https://dev.mysql.com/doc/refman/8.4/en/ — pagine `commit.html`, `innodb-autocommit-commit-rollback.html`, `innodb-transaction-isolation-levels.html`.*

## Controllo delle transazioni

Una **transazione** raggruppa più statement in un'unica unità: le modifiche diventano permanenti insieme (`COMMIT`) oppure vengono annullate insieme (`ROLLBACK`).

```
START TRANSACTION
    [transaction_characteristic [, transaction_characteristic] ...]

transaction_characteristic: {
    WITH CONSISTENT SNAPSHOT
  | READ WRITE
  | READ ONLY
}

BEGIN [WORK]
COMMIT [WORK] [AND [NO] CHAIN] [[NO] RELEASE]
ROLLBACK [WORK] [AND [NO] CHAIN] [[NO] RELEASE]
SET autocommit = {0 | 1}
```

| Statement | Effetto |
|---|---|
| `START TRANSACTION` o `BEGIN` | Avvia una nuova transazione |
| `COMMIT` | Conferma la transazione corrente, rendendo permanenti le modifiche |
| `ROLLBACK` | Annulla la transazione corrente e le sue modifiche |
| `SET autocommit` | Disabilita o abilita la modalità autocommit predefinita per la sessione corrente |

## Modalità autocommit

Per impostazione predefinita MySQL funziona con `autocommit` abilitato: quando non si è all'interno di una transazione, ogni statement è atomico, come se fosse racchiuso tra `START TRANSACTION` e `COMMIT`. Non si può usare `ROLLBACK` per annullarne l'effetto; se però si verifica un errore durante l'esecuzione dello statement, questo viene annullato. In InnoDB tutta l'attività dell'utente avviene all'interno di una transazione: con l'autocommit abilitato ogni statement SQL forma una transazione a sé, e MySQL esegue un commit dopo ogni statement che non ha restituito errore (se uno statement restituisce un errore, il comportamento dipende dall'errore).

Per disabilitare implicitamente l'autocommit per una singola serie di statement si usa `START TRANSACTION`:

```sql
START TRANSACTION;
SELECT @A:=SUM(salary) FROM table1 WHERE type=1;
UPDATE table2 SET summary=@A WHERE type=1;
COMMIT;
```

Con `START TRANSACTION` l'autocommit resta disabilitato finché la transazione non termina con `COMMIT` o `ROLLBACK`; poi la modalità torna allo stato precedente.

Per disabilitare l'autocommit esplicitamente:

```sql
SET autocommit=0;
```

Dopo aver impostato `autocommit` a zero, le modifiche alle tabelle transazionali (come quelle InnoDB o NDB) non diventano permanenti immediatamente: serve `COMMIT` per salvarle su disco o `ROLLBACK` per ignorarle. Con l'autocommit disabilitato, la sessione ha sempre una transazione aperta: `COMMIT` o `ROLLBACK` terminano la transazione corrente e ne inizia una nuova. Se una sessione con autocommit disabilitato termina senza confermare esplicitamente l'ultima transazione, MySQL la annulla. `autocommit` è una variabile di sessione e va impostata per ogni sessione (per disabilitarlo in ogni nuova connessione si usa la relativa variabile di sistema del server).

Alcuni statement terminano implicitamente una transazione, come se si fosse eseguito un `COMMIT` prima dello statement.

## Statement e modificatori

- `BEGIN` e `BEGIN WORK` sono alias di `START TRANSACTION`. `START TRANSACTION` è la sintassi SQL standard, è il modo consigliato per avviare una transazione ad hoc e ammette modificatori che `BEGIN` non ammette. `BEGIN` è diverso dalla parola chiave `BEGIN` che apre un blocco composto `BEGIN ... END`, il quale non avvia una transazione: all'interno di tutti i programmi memorizzati (stored procedure e function, trigger, eventi) il parser tratta `BEGIN [WORK]` come inizio di un blocco `BEGIN ... END`, quindi in quel contesto si avvia una transazione con `START TRANSACTION`.
- **`WITH CONSISTENT SNAPSHOT`** avvia una lettura coerente per gli storage engine che la supportano (solo InnoDB); l'effetto è lo stesso di `START TRANSACTION` seguito da una `SELECT` da una qualsiasi tabella InnoDB. Non cambia il livello di isolamento corrente: fornisce uno snapshot coerente solo se il livello è `REPEATABLE READ` (l'unico che permette la lettura coerente); per gli altri livelli la clausola viene ignorata con un avviso.
- **`READ WRITE`** e **`READ ONLY`** impostano la modalità di accesso della transazione, consentendo o vietando le modifiche alle tabelle usate. `READ ONLY` impedisce alla transazione di modificare o bloccare tabelle (transazionali e non) visibili alle altre transazioni, ma consente di modificare le tabelle temporanee (le modifiche DDL non sono ammesse, come per le tabelle permanenti). Per le query su tabelle InnoDB MySQL abilita ottimizzazioni aggiuntive quando la transazione è nota come di sola lettura: indicare `READ ONLY` le garantisce quando lo stato non può essere determinato automaticamente. Se non si specifica alcuna modalità si applica quella predefinita (di norma read/write); non si possono indicare entrambe nello stesso statement. Se la variabile di sistema `read_only` è abilitata, avviare esplicitamente una transazione con `START TRANSACTION READ WRITE` richiede il privilegio `CONNECTION_ADMIN` (o il privilegio `SUPER`, deprecato).
- **`COMMIT [WORK] [AND [NO] CHAIN] [[NO] RELEASE]`** e **`ROLLBACK`**: `AND CHAIN` fa iniziare una nuova transazione appena termina quella corrente, con lo stesso livello di isolamento e la stessa modalità di accesso. `RELEASE` fa disconnettere la sessione del client dopo la fine della transazione. La parola `NO` annulla `CHAIN` o `RELEASE`, utile se la variabile di sistema `completion_type` è impostata per concatenare o rilasciare per impostazione predefinita.
- Avviare una transazione fa eseguire il commit di qualsiasi transazione in sospeso e rilascia i lock di tabella acquisiti con `LOCK TABLES` (come con `UNLOCK TABLES`); non rilascia invece un lock globale in lettura acquisito con `FLUSH TABLES WITH READ LOCK`.
- Molte API per scrivere applicazioni client (come JDBC) offrono metodi propri per avviare transazioni, che possono (e a volte devono) essere usati al posto dell'invio dello statement `START TRANSACTION`. In API come PHP, Perl DBI, JDBC, ODBC o l'interfaccia C standard di MySQL, gli statement di controllo delle transazioni come `COMMIT` si inviano come stringhe, come ogni altro statement SQL; alcune API offrono anche funzioni o metodi dedicati.

## Esempio

Due transazioni: la prima viene confermata, la seconda annullata.

```sql
CREATE TABLE customer (a INT, b CHAR (20), INDEX (a));

-- Transazione con autocommit attivo.
START TRANSACTION;
INSERT INTO customer VALUES (10, 'Heikki');
COMMIT;

-- Altra transazione con autocommit disattivato.
SET autocommit=0;
INSERT INTO customer VALUES (15, 'John');
INSERT INTO customer VALUES (20, 'Paul');
DELETE FROM customer WHERE b = 'Heikki';

-- Si annullano i due inserimenti e la cancellazione.
ROLLBACK;

SELECT * FROM customer;
```

```
+------+--------+
| a    | b      |
+------+--------+
|   10 | Heikki |
+------+--------+
1 row in set (0.00 sec)
```

Per usare transazioni multi-statement si disattiva l'autocommit con `SET autocommit = 0` e si chiude ogni transazione con `COMMIT` o `ROLLBACK`; per lasciarlo attivo si inizia ogni transazione con `START TRANSACTION` e la si chiude con `COMMIT` o `ROLLBACK`. Il comportamento predefinito di MySQL (autocommit attivo) può risultare insolito a chi ha esperienza con altri sistemi, in cui è prassi emettere una sequenza di statement DML e confermarli o annullarli insieme.

`COMMIT` rende permanenti e visibili alle altre sessioni le modifiche della transazione corrente; `ROLLBACK` annulla tutte le modifiche. Entrambi rilasciano tutti i lock InnoDB acquisiti durante la transazione.

## Avvertenze

- Per ottenere i migliori risultati, le transazioni dovrebbero usare solo tabelle gestite da un unico storage engine transazionale. Altrimenti:
  - con tabelle di più storage engine transazionali (come InnoDB) e un livello di isolamento diverso da `SERIALIZABLE`, quando una transazione esegue il commit un'altra transazione in corso che usa le stesse tabelle può vedere solo alcune delle sue modifiche: l'atomicità non è garantita e si possono avere incoerenze (se le transazioni miste sono rare, si può impostare `SERIALIZABLE` per singola transazione con `SET TRANSACTION ISOLATION LEVEL`);
  - le modifiche alle tabelle non transazionali sono memorizzate subito, indipendentemente dallo stato dell'autocommit;
  - un `ROLLBACK` dopo l'aggiornamento di una tabella non transazionale produce un avviso (`ER_WARNING_NOT_COMPLETE_ROLLBACK`): le modifiche alle tabelle transazionali sono annullate, quelle alle tabelle non transazionali no.
- Ogni transazione è registrata nel binary log in un unico blocco al `COMMIT`; le transazioni annullate non vengono registrate (eccezione: se includono modifiche a tabelle non transazionali, che non si possono annullare, l'intera transazione è registrata con un `ROLLBACK` finale perché le modifiche vengano replicate).
- L'annullamento può essere un'operazione lenta e può avvenire implicitamente (per esempio in caso di errore): per questo `SHOW PROCESSLIST` mostra `Rolling back` nella colonna `State` della sessione anche per i rollback impliciti.
- Quando InnoDB annulla completamente una transazione, rilascia tutti i lock che aveva impostato. Se invece un singolo statement SQL all'interno di una transazione viene annullato per un errore (per esempio chiave duplicata), i lock impostati dallo statement restano finché la transazione è attiva, perché InnoDB memorizza i lock di riga in un formato che non permette di sapere in seguito quale statement ha impostato quale lock.
- Se una `SELECT` in una transazione chiama una stored function e uno statement della funzione fallisce, quello statement è annullato; se poi si esegue `ROLLBACK` per la transazione, viene annullata l'intera transazione.

## Livelli di isolamento

L'isolamento è la **I** dell'acronimo ACID: il livello di isolamento è l'impostazione che regola l'equilibrio tra prestazioni e affidabilità, coerenza e riproducibilità dei risultati quando più transazioni modificano e interrogano i dati contemporaneamente.

InnoDB offre tutti e quattro i livelli di isolamento descritti dallo standard SQL:1992: `READ UNCOMMITTED`, `READ COMMITTED`, `REPEATABLE READ` e `SERIALIZABLE`. **Il livello predefinito è `REPEATABLE READ`.** Un utente può cambiare il livello di isolamento per una sessione o per tutte le connessioni successive con `SET TRANSACTION`; per impostare il livello predefinito del server per tutte le connessioni si usa l'opzione `--transaction-isolation` dalla riga di comando o in un file di opzioni.

InnoDB supporta ciascun livello con strategie di lock diverse. Si può imporre un alto grado di coerenza con il `REPEATABLE READ` predefinito per operazioni su dati critici in cui la conformità ACID è importante; oppure si possono allentare le regole di coerenza con `READ COMMITTED` o `READ UNCOMMITTED` in situazioni come i report di massa, dove la coerenza precisa e la ripetibilità dei risultati contano meno della riduzione del sovraccarico dei lock. `SERIALIZABLE` impone regole ancora più rigide di `REPEATABLE READ` ed è usato soprattutto in situazioni specializzate, come le transazioni XA e la diagnosi di problemi di concorrenza e deadlock. L'elenco va dal livello più usato al meno usato.

### REPEATABLE READ

È il livello predefinito di InnoDB. Le letture coerenti all'interno della stessa transazione leggono lo *snapshot* stabilito dalla prima lettura: più `SELECT` semplici (non bloccanti) nella stessa transazione sono coerenti anche tra loro.

Per le letture bloccanti (`SELECT` con `FOR UPDATE` o `FOR SHARE`), `UPDATE` e `DELETE`, il blocco dipende dal tipo di condizione di ricerca:

- per un indice univoco con condizione di ricerca univoca, InnoDB blocca solo il record di indice trovato, non l'intervallo (*gap*) che lo precede;
- per le altre condizioni, InnoDB blocca l'intervallo di indice scansionato, usando *gap lock* o *next-key lock* per impedire alle altre sessioni di inserire righe negli intervalli coperti.

Non è consigliato mescolare in una stessa transazione `REPEATABLE READ` statement bloccanti (`UPDATE`, `INSERT`, `DELETE` o `SELECT ... FOR ...`) e `SELECT` non bloccanti, perché di solito in tali casi si vuole `SERIALIZABLE`: una `SELECT` non bloccante mostra lo stato del database da una vista di lettura composta dalle transazioni confermate prima della sua creazione e prima delle scritture della transazione corrente, mentre gli statement bloccanti usano lo stato più recente del database. In generale questi due stati sono incoerenti tra loro e difficili da interpretare.

### READ COMMITTED

Ogni lettura coerente, anche all'interno della stessa transazione, imposta e legge un proprio snapshot aggiornato. Per le letture bloccanti, `UPDATE` e `DELETE`, InnoDB blocca solo i record di indice, non gli intervalli che li precedono, e permette quindi l'inserimento libero di nuovi record accanto ai record bloccati. I gap lock sono usati solo per il controllo dei vincoli di chiave esterna e delle chiavi duplicate. Poiché il gap locking è disattivato, possono verificarsi problemi di **righe fantasma** (*phantom rows*), perché altre sessioni possono inserire nuove righe negli intervalli.

Con `READ COMMITTED` è supportato solo il binary logging basato sulle righe: se si usa con `binlog_format=MIXED`, il server usa automaticamente il logging basato sulle righe. Altri effetti:

- per `UPDATE` e `DELETE`, InnoDB mantiene i lock solo sulle righe che aggiorna o elimina; i lock dei record non corrispondenti sono rilasciati dopo la valutazione della condizione `WHERE`. Ciò riduce molto la probabilità di deadlock, che possono comunque verificarsi;
- per `UPDATE`, se una riga è già bloccata, InnoDB esegue una lettura *semi-coerente*: restituisce a MySQL l'ultima versione confermata della riga, così che MySQL stabilisca se corrisponde alla `WHERE`. Se corrisponde, MySQL rilegge la riga e questa volta InnoDB la blocca o attende il lock.

Esempio con una tabella senza indici (per i lock si usa l'indice clusterizzato nascosto):

```sql
CREATE TABLE t (a INT NOT NULL, b INT) ENGINE = InnoDB;
INSERT INTO t VALUES (1,2),(2,3),(3,2),(4,3),(5,2);
COMMIT;
```

```sql
-- Sessione A
START TRANSACTION;
UPDATE t SET b = 5 WHERE b = 3;

-- Sessione B (dopo la sessione A)
UPDATE t SET b = 4 WHERE b = 2;
```

InnoDB, eseguendo ogni `UPDATE`, acquisisce prima un lock esclusivo (x-lock) su ogni riga, poi decide se modificarla: se non la modifica rilascia il lock, altrimenti lo mantiene fino alla fine della transazione.

Con `REPEATABLE READ`, il primo `UPDATE` acquisisce un x-lock su ogni riga letta e non ne rilascia nessuno:

```
x-lock(1,2); retain x-lock
x-lock(2,3); update(2,3) to (2,5); retain x-lock
x-lock(3,2); retain x-lock
x-lock(4,3); update(4,3) to (4,5); retain x-lock
x-lock(5,2); retain x-lock
```

Il secondo `UPDATE` si blocca non appena tenta di acquisire un lock (il primo li mantiene su tutte le righe) e prosegue solo dopo il commit o il rollback del primo:

```
x-lock(1,2); block and wait for first UPDATE to commit or roll back
```

Con `READ COMMITTED`, il primo `UPDATE` acquisisce un x-lock su ogni riga letta e rilascia quelli delle righe che non modifica:

```
x-lock(1,2); unlock(1,2)
x-lock(2,3); update(2,3) to (2,5); retain x-lock
x-lock(3,2); unlock(3,2)
x-lock(4,3); update(4,3) to (4,5); retain x-lock
x-lock(5,2); unlock(5,2)
```

Per il secondo `UPDATE`, InnoDB esegue una lettura semi-coerente:

```
x-lock(1,2); update(1,2) to (1,4); retain x-lock
x-lock(2,3); unlock(2,3)
x-lock(3,2); update(3,2) to (3,4); retain x-lock
x-lock(4,3); unlock(4,3)
x-lock(5,2); update(5,2) to (5,4); retain x-lock
```

Se la condizione `WHERE` include una colonna indicizzata e InnoDB usa l'indice, per acquisire e mantenere i lock di record conta solo la colonna indicizzata. Nell'esempio seguente il primo `UPDATE` acquisisce e mantiene un x-lock su ogni riga con `b = 2`; il secondo si blocca quando tenta di acquisire x-lock sugli stessi record, perché usa anch'esso l'indice sulla colonna `b`:

```sql
CREATE TABLE t (a INT NOT NULL, b INT, c INT, INDEX (b)) ENGINE = InnoDB;
INSERT INTO t VALUES (1,2,3),(2,2,4);
COMMIT;

-- Sessione A
START TRANSACTION;
UPDATE t SET b = 3 WHERE b = 2 AND c = 3;

-- Sessione B
UPDATE t SET b = 4 WHERE b = 2 AND c = 4;
```

Il livello `READ COMMITTED` si può impostare all'avvio o cambiare in esecuzione, globalmente per tutte le sessioni o per singola sessione.

### READ UNCOMMITTED

Le `SELECT` sono eseguite senza lock, ma può essere usata una versione precedente di una riga: le letture non sono quindi coerenti (**dirty read**, lettura sporca). Per il resto, il livello funziona come `READ COMMITTED`.

### SERIALIZABLE

Simile a `REPEATABLE READ`, ma InnoDB converte implicitamente tutte le `SELECT` semplici in `SELECT ... FOR SHARE` se l'autocommit è disabilitato. Se l'autocommit è abilitato, la `SELECT` è una transazione a sé: è quindi nota come di sola lettura, può essere serializzata se eseguita come lettura coerente (non bloccante) e non deve bloccarsi per le altre transazioni (per forzare una `SELECT` semplice a bloccarsi se altre transazioni hanno modificato le righe selezionate, si disabilita l'autocommit). Le operazioni DML che leggono dati dalle tabelle dei privilegi di MySQL (tramite un join o una subquery) senza modificarle non acquisiscono lock di lettura su di esse, qualunque sia il livello di isolamento.

| Livello | Letture | Lock | Note |
|---|---|---|---|
| `READ UNCOMMITTED` | Non coerenti (dirty read) | Nessun lock sulle `SELECT` | Per il resto come `READ COMMITTED` |
| `READ COMMITTED` | Snapshot nuovo a ogni lettura coerente | Solo record di indice, senza gap lock | Possibili righe fantasma; meno deadlock |
| `REPEATABLE READ` (predefinito) | Snapshot della prima lettura | Record, gap lock o next-key lock a seconda della condizione | — |
| `SERIALIZABLE` | Come `REPEATABLE READ`; `SELECT` semplici → `SELECT ... FOR SHARE` con autocommit disattivato | Più restrittivo | Usato in casi specializzati (XA, diagnosi di concorrenza e deadlock) |
