# Trigger

*Fonte: MySQL 8.4 Reference Manual, https://dev.mysql.com/doc/refman/8.4/en/ — pagine `stored-objects.html`, `triggers.html`, `trigger-syntax.html`, `create-trigger.html`.*

## Oggetti memorizzati nel database

Gli *stored object* sono oggetti del database definiti da codice SQL memorizzato sul server per l'esecuzione successiva:

- **stored procedure**: creata con `CREATE PROCEDURE` e invocata con `CALL`; non ha un valore di ritorno ma può modificare i propri parametri perché il chiamante li esamini e può generare result set da restituire al client;
- **stored function**: creata con `CREATE FUNCTION` e usata come una funzione predefinita, richiamandola in un'espressione, durante la cui valutazione restituisce un valore;
- **trigger**: creato con `CREATE TRIGGER` e associato a una tabella; si attiva quando per la tabella si verifica un determinato evento, come un inserimento o un aggiornamento;
- **evento**: creato con `CREATE EVENT` e invocato dal server secondo una pianificazione;
- **vista**: creata con `CREATE VIEW`; quando viene referenziata produce un result set e funge da tabella virtuale.

La terminologia riflette la gerarchia: le *stored routine* comprendono procedure e funzioni; i *programmi memorizzati* comprendono routine, trigger ed eventi; gli *oggetti memorizzati* comprendono i programmi memorizzati e le viste. Per ogni tipo di oggetto esistono statement `CREATE`, `ALTER` e `DROP` che controllano quali oggetti esistono e come sono definiti. Le definizioni dei programmi memorizzati hanno un corpo che può usare statement composti, cicli, condizioni e variabili dichiarate.

## Cos'è un trigger

Un **trigger** è un oggetto del database con un nome, associato a una tabella, che si attiva quando per la tabella si verifica un determinato evento. Per creare e per eliminare un trigger si usano gli statement `CREATE TRIGGER` e `DROP TRIGGER`.

Esempio: un trigger associato a una tabella, che si attiva per gli `INSERT` e funge da accumulatore, sommando i valori inseriti in una delle colonne.

```sql
CREATE TABLE account (acct_num INT, amount DECIMAL(10,2));

CREATE TRIGGER ins_sum BEFORE INSERT ON account
FOR EACH ROW SET @sum = @sum + NEW.amount;
```

`CREATE TRIGGER` crea un trigger di nome `ins_sum` associato alla tabella `account`, con clausole che specificano il momento di azione, l'evento scatenante e cosa fare all'attivazione:

- la parola chiave `BEFORE` indica il **momento di azione** (*action time*): il trigger si attiva prima di ogni riga inserita nella tabella. L'altra parola chiave ammessa è `AFTER`;
- la parola chiave `INSERT` indica l'**evento** (*trigger event*), cioè il tipo di operazione che attiva il trigger. Si possono creare trigger anche per le operazioni `DELETE` e `UPDATE`;
- lo statement che segue `FOR EACH ROW` definisce il **corpo** del trigger, cioè lo statement da eseguire a ogni attivazione, che avviene una volta per ogni riga interessata dall'evento. Nell'esempio il corpo è un semplice `SET` che accumula in una variabile utente i valori inseriti nella colonna `amount`; `NEW.amount` significa «il valore della colonna `amount` da inserire nella nuova riga».

Per usare il trigger si azzera la variabile accumulatore, si esegue un `INSERT` e si controlla il valore della variabile:

```sql
SET @sum = 0;
INSERT INTO account VALUES(137,14.98),(141,1937.50),(97,-100.00);
SELECT @sum AS 'Total amount inserted';
```

```
+-----------------------+
| Total amount inserted |
+-----------------------+
|               1852.48 |
+-----------------------+
```

Il valore di `@sum` dopo l'`INSERT` è 14.98 + 1937.50 − 100, cioè 1852.48.

Per eliminare il trigger si usa `DROP TRIGGER`, indicando lo schema se il trigger non è in quello predefinito:

```sql
DROP TRIGGER test.ins_sum;
```

Se si elimina una tabella, vengono eliminati anche tutti i suoi trigger.

## CREATE TRIGGER

```
CREATE
    [DEFINER = user]
    TRIGGER [IF NOT EXISTS] trigger_name
    trigger_time trigger_event
    ON tbl_name FOR EACH ROW
    [trigger_order]
    trigger_body

trigger_time: { BEFORE | AFTER }

trigger_event: { INSERT | UPDATE | DELETE }

trigger_order: { FOLLOWS | PRECEDES } other_trigger_name
```

- Il trigger è associato alla tabella `tbl_name`, che deve essere una tabella permanente: non si può associare un trigger a una tabella `TEMPORARY` né a una vista.
- I nomi dei trigger esistono nello spazio dei nomi dello schema: devono essere univoci all'interno di uno schema, mentre trigger di schemi diversi possono avere lo stesso nome.
- `IF NOT EXISTS` evita un errore se esiste già, nello stesso schema, un trigger con lo stesso nome sulla stessa tabella.
- Servono il privilegio `TRIGGER` sulla tabella associata (e, con il binary logging attivo, può servire `SUPER`).
- **`trigger_time`**: `BEFORE` o `AFTER`, per indicare che il trigger si attiva prima o dopo ogni riga da modificare. I controlli di base sui valori delle colonne avvengono prima dell'attivazione del trigger, quindi non si possono usare trigger `BEFORE` per convertire in valori validi valori non adatti al tipo della colonna.
- **`trigger_event`**: il tipo di operazione che attiva il trigger. Non rappresenta tanto un tipo letterale di statement SQL quanto un tipo di operazione sulla tabella.
  - `INSERT`: il trigger si attiva ogni volta che viene inserita una nuova riga (per esempio con `INSERT`, `LOAD DATA` e `REPLACE`);
  - `UPDATE`: si attiva ogni volta che una riga viene modificata (per esempio con `UPDATE`);
  - `DELETE`: si attiva ogni volta che una riga viene eliminata (per esempio con `DELETE` e `REPLACE`). `DROP TABLE` e `TRUNCATE TABLE` non lo attivano, perché non usano `DELETE`; nemmeno l'eliminazione di una partizione.
- Un caso potenzialmente fuorviante è `INSERT INTO ... ON DUPLICATE KEY UPDATE ...`: per ogni riga si attiva un trigger `BEFORE INSERT`, seguito da un trigger `AFTER INSERT` oppure da entrambi i trigger `BEFORE UPDATE` e `AFTER UPDATE`, a seconda che la riga abbia una chiave duplicata.
- Le azioni a cascata delle chiavi esterne **non** attivano i trigger.
- **`trigger_body`**: lo statement da eseguire all'attivazione. Per eseguire più statement si usa il costrutto composto `BEGIN ... END`, che consente di usare gli stessi statement ammessi nelle stored routine. Alcuni statement non sono ammessi nei trigger.
- MySQL memorizza il valore di `sql_mode` in vigore alla creazione del trigger e ne esegue sempre il corpo con quell'impostazione.
- Nel corpo si può fare riferimento alle colonne della *subject table* (la tabella associata al trigger) con gli alias `OLD` e `NEW`. `OLD.col_name` si riferisce a una colonna di una riga esistente prima che sia aggiornata o eliminata; `NEW.col_name` a una colonna di una nuova riga da inserire o di una riga esistente dopo l'aggiornamento. I trigger non possono usare `NEW.col_name` né `OLD.col_name` per riferirsi a colonne generate.
- Se si usa `LOCK TABLES` per bloccare una tabella con trigger, vengono bloccate anche le tabelle usate nel trigger.

### Sicurezza: DEFINER

La clausola `DEFINER` specifica l'account MySQL da usare per controllare i privilegi al momento dell'attivazione del trigger. Se presente, il valore è `'user_name'@'host_name'`, `CURRENT_USER` o `CURRENT_USER()`; se omessa, il definer è l'utente che esegue `CREATE TRIGGER` (equivale a `DEFINER = CURRENT_USER`).

- Alla creazione, l'utente che esegue lo statement deve avere il privilegio `TRIGGER`.
- All'attivazione, i privilegi sono controllati rispetto all'utente `DEFINER`, che deve avere: il privilegio `TRIGGER` sulla tabella; il privilegio `SELECT` sulla tabella se il corpo usa riferimenti a colonne tramite `OLD.col_name` o `NEW.col_name`; il privilegio `UPDATE` sulla tabella se nel corpo ci sono assegnazioni `SET NEW.col_name = value`; ogni altro privilegio normalmente richiesto dagli statement eseguiti dal trigger.
- Nel corpo, `CURRENT_USER` restituisce l'account usato per il controllo dei privilegi all'attivazione, cioè l'utente `DEFINER`, non l'utente le cui azioni hanno attivato il trigger.

## OLD e NEW

- In un trigger `INSERT` si può usare solo `NEW.col_name`: non esiste una vecchia riga.
- In un trigger `DELETE` si può usare solo `OLD.col_name`: non esiste una nuova riga.
- In un trigger `UPDATE` si usa `OLD.col_name` per le colonne di una riga prima dell'aggiornamento e `NEW.col_name` per le colonne dopo l'aggiornamento.

`OLD` e `NEW` sono estensioni MySQL ai trigger e non distinguono maiuscole e minuscole. Una colonna indicata con `OLD` è di sola lettura: la si può leggere (con il privilegio `SELECT`) ma non modificare. Una colonna indicata con `NEW` si può leggere con il privilegio `SELECT`; in un trigger `BEFORE` si può anche cambiare il valore con `SET NEW.col_name = value` (se si ha il privilegio `UPDATE`), quindi si può usare un trigger per modificare i valori da inserire in una nuova riga o da usare per aggiornare una riga. Questo `SET` non ha effetto in un trigger `AFTER`, perché la modifica della riga è già avvenuta.

In un trigger `BEFORE`, il valore `NEW` di una colonna `AUTO_INCREMENT` è 0, non il numero di sequenza generato automaticamente quando la riga viene effettivamente inserita.

## Più trigger sulla stessa tabella

Si possono definire più trigger per una tabella con lo stesso evento e lo stesso momento di azione (per esempio due trigger `BEFORE UPDATE`). Per impostazione predefinita si attivano nell'ordine di creazione. Per influenzare l'ordine si indica, dopo `FOR EACH ROW`, una clausola `FOLLOWS` o `PRECEDES` con il nome di un trigger esistente con lo stesso evento e lo stesso momento di azione: con `FOLLOWS` il nuovo trigger si attiva dopo quello esistente, con `PRECEDES` prima.

```sql
CREATE TRIGGER ins_transaction BEFORE INSERT ON account
FOR EACH ROW PRECEDES ins_sum
SET
@deposits = @deposits + IF(NEW.amount>0,NEW.amount,0),
@withdrawals = @withdrawals + IF(NEW.amount<0,-NEW.amount,0);
```

Questo trigger è simile a `ins_sum`, ma accumula separatamente i depositi e i prelievi. La clausola `PRECEDES` lo fa attivare prima di `ins_sum`; senza di essa si attiverebbe dopo, perché è stato creato dopo.

## Trigger con più statement

Con il costrutto `BEGIN ... END` si definisce un trigger che esegue più statement; nel blocco si può usare anche altra sintassi ammessa nelle stored routine, come condizioni e cicli. Come per le routine, se si usa il programma `mysql` occorre ridefinire il delimitatore. L'esempio definisce un trigger `UPDATE` che controlla il nuovo valore con cui aggiornare ogni riga e lo modifica perché resti nell'intervallo da 0 a 100. Deve essere un trigger `BEFORE`, perché il valore va controllato prima di essere usato per aggiornare la riga:

```sql
delimiter //
CREATE TRIGGER upd_check BEFORE UPDATE ON account
FOR EACH ROW
BEGIN
    IF NEW.amount < 0 THEN
        SET NEW.amount = 0;
    ELSEIF NEW.amount > 100 THEN
        SET NEW.amount = 100;
    END IF;
END;//
delimiter ;
```

Può essere più semplice definire a parte una stored procedure e invocarla dal trigger con un semplice `CALL`; è vantaggioso anche per eseguire lo stesso codice da più trigger.

## Limitazioni sugli statement di un trigger

- Il trigger non può usare `CALL` per invocare stored procedure che restituiscono dati al client o che usano SQL dinamico (le procedure possono restituire dati al trigger tramite parametri `OUT` o `INOUT`).
- Il trigger non può usare statement che iniziano o terminano, esplicitamente o implicitamente, una transazione, come `START TRANSACTION`, `COMMIT` o `ROLLBACK` (`ROLLBACK` a un `SAVEPOINT` è ammesso perché non termina una transazione).

## Gestione degli errori

- Se un trigger `BEFORE` fallisce, l'operazione sulla riga corrispondente non viene eseguita.
- Un trigger `BEFORE` si attiva al tentativo di inserire o modificare la riga, indipendentemente dal successo del tentativo.
- Un trigger `AFTER` viene eseguito solo se i trigger `BEFORE` e l'operazione sulla riga sono stati eseguiti con successo.
- Un errore in un trigger `BEFORE` o `AFTER` fa fallire l'intero statement che ha attivato il trigger.
- Per le tabelle transazionali il fallimento di uno statement dovrebbe causare l'annullamento di tutte le modifiche dello statement: poiché il fallimento di un trigger fa fallire lo statement, causa anche il rollback. Per le tabelle non transazionali il rollback non è possibile, quindi anche se lo statement fallisce le modifiche eseguite prima dell'errore restano in vigore.

## Esempio con riferimenti ad altre tabelle

I trigger possono contenere riferimenti diretti a tabelle per nome, come il trigger `testref`:

```sql
CREATE TABLE test1(a1 INT);
CREATE TABLE test2(a2 INT);
CREATE TABLE test3(a3 INT NOT NULL AUTO_INCREMENT PRIMARY KEY);
CREATE TABLE test4(
  a4 INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  b4 INT DEFAULT 0
);

delimiter |

CREATE TRIGGER testref BEFORE INSERT ON test1
  FOR EACH ROW
  BEGIN
    INSERT INTO test2 SET a2 = NEW.a1;
    DELETE FROM test3 WHERE a3 = NEW.a1;
    UPDATE test4 SET b4 = b4 + 1 WHERE a4 = NEW.a1;
  END;
|

delimiter ;

INSERT INTO test3 (a3) VALUES
  (NULL), (NULL), (NULL), (NULL), (NULL),
  (NULL), (NULL), (NULL), (NULL), (NULL);

INSERT INTO test4 (a4) VALUES
  (0), (0), (0), (0), (0), (0), (0), (0), (0), (0);
```

Inserendo i valori seguenti in `test1`:

```sql
INSERT INTO test1 VALUES
(1), (3), (1), (7), (1), (8), (4), (4);
```

le quattro tabelle contengono questi dati: `test1` e `test2` contengono entrambe le 8 righe inserite (1, 3, 1, 7, 1, 8, 4, 4); `test3` conserva solo le righe non eliminate dal trigger:

```
+----+
| a3 |
+----+
|  2 |
|  5 |
|  6 |
|  9 |
| 10 |
+----+
```

e `test4` ha la colonna `b4` incrementata una volta per ogni valore corrispondente inserito in `test1`:

```
+----+------+
| a4 | b4   |
+----+------+
|  1 |    3 |
|  2 |    0 |
|  3 |    1 |
|  4 |    2 |
|  5 |    0 |
|  6 |    0 |
|  7 |    1 |
|  8 |    1 |
|  9 |    0 |
| 10 |    0 |
+----+------+
```
