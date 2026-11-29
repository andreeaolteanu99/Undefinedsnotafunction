# Eventi (Event Scheduler)

*Fonte: MySQL 8.4 Reference Manual, https://dev.mysql.com/doc/refman/8.4/en/ — pagine `events-overview.html`, `events-syntax.html`, `create-event.html`, `events-privileges.html`.*

## Cos'è un evento

Gli **eventi** MySQL sono attività eseguite secondo una pianificazione (per questo si parla anche di *scheduled event*). Creare un evento significa creare un oggetto del database con un nome, che contiene uno o più statement SQL da eseguire a uno o più intervalli regolari, a partire da una data e un'ora precise e fino a un termine. Il concetto è simile a `crontab` di Unix (i «cron job») o al Task Scheduler di Windows.

Questi task sono talvolta chiamati «trigger temporali», perché sono oggetti attivati dal passare del tempo; si preferisce però il termine *evento* per evitare confusioni con i trigger: un trigger è un oggetto del database i cui statement sono eseguiti in risposta a un tipo specifico di evento che avviene su una data tabella, mentre un evento pianificato è un oggetto i cui statement sono eseguiti allo scadere di un intervallo di tempo specificato. Lo standard SQL non prevede la pianificazione degli eventi, ma altri sistemi di database hanno implementazioni simili.

Caratteristiche principali:

- un evento è identificato in modo univoco dal suo nome e dallo schema a cui è assegnato;
- un evento esegue un'azione specifica secondo una pianificazione. L'azione è uno statement SQL, eventualmente composto in un blocco `BEGIN ... END`. La pianificazione può essere **una tantum** (l'evento è eseguito una sola volta) o **ricorrente** (l'azione si ripete a intervalli regolari, con una data e un'ora di inizio e/o di fine, o nessuna delle due: per impostazione predefinita la pianificazione di un evento ricorrente inizia appena creato e prosegue a tempo indeterminato, finché non viene disabilitato o eliminato);
- se un evento ripetuto non termina entro il proprio intervallo, più istanze dell'evento possono essere in esecuzione contemporaneamente. Se non è desiderabile, occorre prevedere un meccanismo che lo impedisca, per esempio la funzione `GET_LOCK()` o il blocco di righe o tabelle;
- gli utenti creano, modificano ed eliminano gli eventi con appositi statement SQL. Gli statement di creazione o modifica sintatticamente non validi falliscono con un errore. Un utente può includere nell'azione statement che richiedono privilegi che non possiede: lo statement di creazione o modifica riesce, ma l'azione dell'evento fallisce;
- molte proprietà di un evento si possono impostare o modificare con `ALTER EVENT`: nome, pianificazione, persistenza (se viene conservato dopo la scadenza), stato (abilitato o disabilitato), azione e schema assegnato;
- il definer predefinito di un evento è l'utente che lo ha creato, a meno che sia stato modificato: in tal caso è l'utente che ha eseguito l'ultimo `ALTER EVENT`. Un evento può essere modificato da qualunque utente con il privilegio `EVENT` sul database per cui è definito;
- l'azione può includere la maggior parte degli statement ammessi nelle stored routine.

## CREATE EVENT

```
CREATE
    [DEFINER = user]
    EVENT
    [IF NOT EXISTS]
    event_name
    ON SCHEDULE schedule
    [ON COMPLETION [NOT] PRESERVE]
    [ENABLE | DISABLE | DISABLE ON {REPLICA | SLAVE}]
    [COMMENT 'string']
    DO event_body;

schedule: {
    AT timestamp [+ INTERVAL interval] ...
  | EVERY interval
    [STARTS timestamp [+ INTERVAL interval] ...]
    [ENDS timestamp [+ INTERVAL interval] ...]
}

interval:
    quantity {YEAR | QUARTER | MONTH | DAY | HOUR | MINUTE |
              WEEK | SECOND | YEAR_MONTH | DAY_HOUR | DAY_MINUTE |
              DAY_SECOND | HOUR_MINUTE | HOUR_SECOND | MINUTE_SECOND}
```

`CREATE EVENT` crea e pianifica un nuovo evento. **L'evento non viene eseguito se l'Event Scheduler non è abilitato**: lo si abilita o disabilita impostando la variabile di sistema globale `event_scheduler`, il che richiede privilegi sufficienti per impostare variabili di sistema globali. Per creare un evento serve il privilegio `EVENT` sullo schema in cui lo si crea.

I requisiti minimi di uno statement valido sono le parole chiave `CREATE EVENT` più un nome di evento (univoco nello schema), una clausola `ON SCHEDULE` che stabilisce quando e con quale frequenza l'evento viene eseguito e una clausola `DO` con lo statement da eseguire.

```sql
CREATE EVENT myevent
    ON SCHEDULE AT CURRENT_TIMESTAMP + INTERVAL 1 HOUR
    DO
      UPDATE myschema.mytable SET mycol = mycol + 1;
```

L'evento `myevent` viene eseguito una sola volta, un'ora dopo la creazione, incrementando di 1 il valore della colonna `mycol` della tabella `myschema.mytable`.

### Nome, schema e opzioni

- `event_name` deve essere un identificatore MySQL valido di lunghezza massima 64 caratteri e non distingue maiuscole e minuscole (non si possono avere `myevent` e `MyEvent` nello stesso schema). Le regole sono le stesse dei nomi delle stored routine.
- Un evento è associato a uno schema: se il nome non lo indica si usa quello predefinito (corrente); per crearlo in uno schema specifico si qualifica il nome con `schema_name.event_name`. Lo schema dell'evento è lo schema predefinito per i riferimenti alle tabelle nella clausola `DO`: i riferimenti a tabelle di altri schemi vanno qualificati.
- `DEFINER` specifica l'account da usare per il controllo dei privilegi al momento dell'esecuzione; se omesso, è l'utente che esegue `CREATE EVENT`. Nel corpo, `CURRENT_USER` restituisce l'account `DEFINER`.
- `IF NOT EXISTS` ha lo stesso significato che per `CREATE TABLE`: se esiste già un evento con quel nome nello stesso schema non viene eseguita alcuna azione e non si ha errore (viene generato un avviso).
- `ON COMPLETION [NOT] PRESERVE`: normalmente, una volta scaduto, l'evento viene eliminato subito. `ON COMPLETION PRESERVE` annulla questo comportamento; `NOT PRESERVE` rende esplicito il comportamento predefinito non persistente.
- `ENABLE | DISABLE | DISABLE ON REPLICA`: `DISABLE` crea l'evento ma lo mantiene non attivo; `ENABLE` rende esplicito lo stato predefinito (attivo). `DISABLE ON REPLICA` indica che l'evento è stato creato sul server sorgente e replicato, ma non viene eseguito sulla replica (sostituisce `DISABLE ON SLAVE`, deprecato).
- `COMMENT 'string'`: commento di al massimo 64 caratteri, tra apici.
- `DO event_body`: l'azione, cioè uno statement SQL. Quasi ogni statement valido in una stored routine si può usare come azione di un evento. Non è possibile creare un evento all'interno di una stored routine né da un altro evento.

### Clausola ON SCHEDULE

Determina quando, con che frequenza e per quanto tempo l'evento viene ripetuto. Ha due forme.

**`AT timestamp`** — evento una tantum, eseguito una sola volta alla data e all'ora indicate (valore `DATETIME` o `TIMESTAMP`, o espressione che dà un valore datetime). Se la data è nel passato si ha un avviso, e (con `ON COMPLETION NOT PRESERVE`) l'evento viene eliminato subito dopo la creazione:

```sql
SELECT NOW();
-- 2006-02-10 23:59:01

CREATE EVENT e_totals
    ON SCHEDULE AT '2006-02-10 23:59:00'
    DO INSERT INTO test.totals VALUES (NOW());
-- Query OK, 0 rows affected, 1 warning

SHOW WARNINGS\G
```

```
  Level: Note
   Code: 1588
Message: Event execution time is in the past and ON COMPLETION NOT
         PRESERVE is set. The event was dropped immediately after
         creation.
```

- Con `CURRENT_TIMESTAMP` l'evento agisce appena creato.
- La clausola `+ INTERVAL interval` permette di indicare un momento futuro relativo (per esempio «tra tre settimane»). L'intervallo è composto da una quantità e un'unità di tempo; non si possono usare unità con i microsecondi. Con alcuni tipi di intervallo si usano unità composte: per esempio «due minuti e dieci secondi» è `+ INTERVAL '2:10' MINUTE_SECOND`.
- Gli intervalli si possono combinare: `AT CURRENT_TIMESTAMP + INTERVAL 3 WEEK + INTERVAL 2 DAY` equivale a «tra tre settimane e due giorni». Ogni parte deve iniziare con `+ INTERVAL`.

**`EVERY interval`** — evento ricorrente: l'azione si ripete a intervalli regolari. L'intervallo segue `EVERY` (senza `+ INTERVAL`); `EVERY 6 WEEK` significa «ogni sei settimane». Si possono usare le stesse unità composte di `+ INTERVAL`.

- `STARTS timestamp` (facoltativa) indica quando l'azione inizia a ripetersi; può usare `+ INTERVAL`. Esempi: `EVERY 3 MONTH STARTS CURRENT_TIMESTAMP + INTERVAL 1 WEEK` («ogni tre mesi, a partire da una settimana da ora»); `EVERY 2 WEEK STARTS CURRENT_TIMESTAMP + INTERVAL '6:15' HOUR_MINUTE` («ogni due settimane, a partire da sei ore e quindici minuti da ora»). Senza `STARTS` equivale a `STARTS CURRENT_TIMESTAMP`: l'azione inizia a ripetersi subito.
- `ENDS timestamp` (facoltativa) indica quando l'evento smette di ripetersi; può usare `+ INTERVAL`. Esempio: `EVERY 12 HOUR STARTS CURRENT_TIMESTAMP + INTERVAL 30 MINUTE ENDS CURRENT_TIMESTAMP + INTERVAL 4 WEEK` («ogni dodici ore, a partire da trenta minuti da ora e fino a quattro settimane da ora»). Senza `ENDS` l'evento prosegue a tempo indeterminato.
- Si possono usare `STARTS`, `ENDS`, entrambe o nessuna.

La clausola `ON SCHEDULE` può usare espressioni con funzioni predefinite di MySQL e variabili utente per ottenere i valori di timestamp o intervallo, ma non stored function, funzioni caricabili né riferimenti a tabelle (è ammesso `SELECT FROM DUAL`); vale per `CREATE EVENT` e `ALTER EVENT`.

Gli orari nella clausola sono interpretati usando il valore corrente di `time_zone` della sessione, che diventa il fuso orario dell'evento (usato per la pianificazione e valido durante l'esecuzione). Gli orari sono convertiti in UTC e memorizzati insieme al fuso dell'evento, così l'esecuzione procede come definito indipendentemente da successive modifiche del fuso del server o dall'ora legale.

### Esempi di azioni

Evento ricorrente che ogni ora svuota la tabella `sessions` dello schema `site_activity`:

```sql
CREATE EVENT e_hourly
    ON SCHEDULE
      EVERY 1 HOUR
    COMMENT 'Clears out sessions table each hour.'
    DO
      DELETE FROM site_activity.sessions;
```

Come per le routine, nella clausola `DO` si può usare la sintassi composta con `BEGIN` ed `END`:

```sql
delimiter |

CREATE EVENT e_daily
    ON SCHEDULE
      EVERY 1 DAY
    COMMENT 'Saves total number of sessions then clears the table each day'
    DO
      BEGIN
        INSERT INTO site_activity.totals (time, total)
          SELECT CURRENT_TIMESTAMP, COUNT(*)
            FROM site_activity.sessions;
        DELETE FROM site_activity.sessions;
      END |

delimiter ;
```

Sono possibili statement composti più complessi, come quelli delle routine. Questo esempio usa variabili locali, un handler di errore e un costrutto di controllo del flusso:

```sql
delimiter |

CREATE EVENT e
    ON SCHEDULE
      EVERY 5 SECOND
    DO
      BEGIN
        DECLARE v INTEGER;
        DECLARE CONTINUE HANDLER FOR SQLEXCEPTION BEGIN END;

        SET v = 0;

        WHILE v < 5 DO
          INSERT INTO t1 VALUES (0);
          UPDATE t2 SET s1 = s1 + 1;
          SET v = v + 1;
        END WHILE;
    END |

delimiter ;
```

Non si possono passare parametri direttamente da o verso gli eventi, ma all'interno di un evento si può invocare una stored routine con parametri:

```sql
CREATE EVENT e_call_myproc
    ON SCHEDULE
      AT CURRENT_TIMESTAMP + INTERVAL 1 DAY
    DO CALL myproc(5, 27);
```

### Note sul corpo dell'evento

- MySQL memorizza il valore di `sql_mode` in vigore alla creazione o modifica dell'evento e lo esegue sempre con quell'impostazione.
- Uno statement `CREATE EVENT` che contiene `ALTER EVENT` nella clausola `DO` sembra riuscire, ma quando il server esegue l'evento la sua esecuzione fallisce con un errore.
- Gli statement che restituiscono solo un result set, come `SELECT` o `SHOW`, non hanno effetto in un evento: il loro output non viene inviato al client né memorizzato. Si possono invece usare `SELECT ... INTO` e `INSERT INTO ... SELECT`, che memorizzano un risultato.
- Se il definer di un evento ha privilegi sufficienti per impostare variabili di sistema globali, l'evento può leggere e scrivere variabili globali. Poiché concedere tali privilegi comporta un potenziale rischio di abuso, occorre estrema cautela.

## Privilegi

Per abilitare o disabilitare l'esecuzione degli eventi pianificati si imposta la variabile di sistema globale `event_scheduler`, il che richiede privilegi sufficienti per impostare variabili di sistema globali.

Il privilegio **`EVENT`** regola la creazione, la modifica e l'eliminazione degli eventi e si concede con `GRANT`. Ha ambito globale o a livello di schema: concederlo su una singola tabella produce un errore.

```sql
GRANT EVENT ON myschema.* TO jon@ghidora;   -- sullo schema myschema
GRANT EVENT ON *.* TO jon@ghidora;          -- su tutti gli schemi
GRANT EVENT ON myschema.mytable TO jon@ghidora;
-- ERROR 1144 (42000): Illegal GRANT/REVOKE command; please
-- consult the manual to see which privileges can be used
```

Un evento viene eseguito con i privilegi del suo **definer** e non può eseguire azioni per cui il definer non ha i privilegi necessari. Per esempio, se `jon@ghidora` ha il privilegio `EVENT` e `SELECT` su `myschema` ma nessun altro, può creare l'evento:

```sql
CREATE EVENT e_store_ts
    ON SCHEDULE
      EVERY 10 SECOND
    DO
      INSERT INTO myschema.mytable VALUES (UNIX_TIMESTAMP());
```

L'utente attende e poi esegue `SELECT * FROM mytable;` aspettandosi nuove righe, ma la tabella è vuota: non avendo il privilegio `INSERT`, l'evento non ha effetto. Nel log degli errori di MySQL si vede che l'evento viene eseguito ma l'azione fallisce:

```
2013-09-24T12:41:31.261992Z 25 [ERROR] Event Scheduler:
[jon@ghidora][cookbook.e_store_ts] INSERT command denied to user
'jon'@'ghidora' for table 'mytable'
2013-09-24T12:41:31.262022Z 25 [Note] Event Scheduler:
[jon@ghidora].[myschema.e_store_ts] event execution failed.
```

Poiché l'utente probabilmente non ha accesso al log degli errori, si può verificare la validità dello statement eseguendolo direttamente:

```sql
INSERT INTO myschema.mytable VALUES (UNIX_TIMESTAMP());
-- ERROR 1142 (42000): INSERT command denied to user
-- 'jon'@'ghidora' for table 'mytable'
```

Nella tabella `EVENTS` dell'Information Schema l'evento `e_store_ts` risulta esistente e abilitato, ma con la colonna `LAST_EXECUTED` a `NULL`:

```sql
SELECT * FROM INFORMATION_SCHEMA.EVENTS
    WHERE EVENT_NAME='e_store_ts'
    AND EVENT_SCHEMA='myschema'\G
```

```
    EVENT_SCHEMA: myschema
      EVENT_NAME: e_store_ts
         DEFINER: jon@ghidora
      EVENT_BODY: SQL
EVENT_DEFINITION: INSERT INTO myschema.mytable VALUES (UNIX_TIMESTAMP())
      EVENT_TYPE: RECURRING
  INTERVAL_VALUE: 5
  INTERVAL_FIELD: SECOND
          STATUS: ENABLED
   ON_COMPLETION: NOT PRESERVE
   LAST_EXECUTED: NULL
```

Per revocare il privilegio si usa `REVOKE`:

```sql
REVOKE EVENT ON myschema.* FROM jon@ghidora;
```

**Importante:** revocare il privilegio `EVENT` a un utente non elimina né disabilita gli eventi che ha creato; un evento non viene migrato né eliminato se l'utente che lo ha creato viene rinominato o eliminato. Per esempio, se `jon@ghidora` ha i privilegi `EVENT` e `INSERT` su `myschema` e crea l'evento `e_insert` (`EVERY 7 SECOND`, `INSERT INTO myschema.mytable`), anche dopo che `root` revoca `EVENT` all'utente, o esegue `DROP USER jon@ghidora;` o `RENAME USER jon@ghidora TO someotherguy@ghidora;`, l'evento `e_insert` continua a essere eseguito, inserendo una riga ogni sette secondi. Lo si verifica esaminando la tabella `EVENTS` dell'Information Schema prima e dopo lo statement.

Le definizioni degli eventi sono memorizzate nel data dictionary. Per eliminare un evento creato da un altro utente occorre essere l'utente `root` di MySQL o un altro utente con i privilegi necessari. I privilegi `EVENT` sono memorizzati nelle colonne `Event_priv` delle tabelle `mysql.user` (valore `'Y'` solo con il privilegio globale `GRANT EVENT ON *.*`) e `mysql.db` (una riga per il privilegio a livello di schema): non serve manipolarle direttamente, perché `GRANT EVENT` e `REVOKE EVENT` eseguono le operazioni necessarie.

### Variabili di stato

Cinque variabili di stato contano le operazioni relative agli eventi (non gli statement eseguiti dagli eventi):

| Variabile | Contenuto |
|---|---|
| `Com_create_event` | Numero di `CREATE EVENT` eseguiti dall'ultimo riavvio del server |
| `Com_alter_event` | Numero di `ALTER EVENT` eseguiti dall'ultimo riavvio |
| `Com_drop_event` | Numero di `DROP EVENT` eseguiti dall'ultimo riavvio |
| `Com_show_create_event` | Numero di `SHOW CREATE EVENT` eseguiti dall'ultimo riavvio |
| `Com_show_events` | Numero di `SHOW EVENTS` eseguiti dall'ultimo riavvio |

Si visualizzano tutte insieme con:

```sql
SHOW STATUS LIKE '%event%';
```
