# Stored procedure e stored function

*Fonte: MySQL 8.4 Reference Manual, https://dev.mysql.com/doc/refman/8.4/en/ — pagine `create-procedure.html`, `stored-routines-syntax.html`, `stored-programs-defining.html`, `stored-routines-privileges.html`, `stored-objects.html`.*

## Cosa sono le stored routine

Una **stored routine** è una procedura (*stored procedure*) o una funzione (*stored function*) memorizzata nel server. Si creano con `CREATE PROCEDURE` e `CREATE FUNCTION`, si eliminano con `DROP PROCEDURE` e `DROP FUNCTION` e si modificano con `ALTER PROCEDURE` e `ALTER FUNCTION`.

- Una **procedura** si invoca con lo statement `CALL` e può restituire valori solo tramite variabili di output.
- Una **funzione** si richiama all'interno di uno statement, come qualsiasi altra funzione (indicandone il nome in un'espressione), e restituisce un valore scalare durante la valutazione dell'espressione.
- Il corpo di una routine può usare statement composti.

Una routine è associata a un database specifico (per impostazione predefinita quello corrente; per associarla a un altro database si indica il nome nella forma `db_name.sp_name`). Ciò comporta che:

- quando la routine viene invocata, viene eseguito un `USE db_name` implicito (annullato alla fine della routine); gli statement `USE` all'interno delle routine non sono permessi. I riferimenti a oggetti di database diversi da quello predefinito della routine vanno qualificati con il nome del database;
- i nomi delle routine possono essere qualificati con il nome del database, per riferirsi a una routine non presente nel database corrente: per esempio `CALL test.p()` o `test.f()`;
- quando un database viene eliminato, vengono eliminate anche tutte le routine associate.

## Definire un programma memorizzato: il comando delimiter

Ogni programma memorizzato ha un corpo costituito da uno statement SQL, che può essere composto da più statement separati dal carattere punto e virgola (`;`). Per esempio, la procedura seguente ha un corpo formato da un blocco `BEGIN ... END` che contiene uno statement `SET` e un ciclo `REPEAT` con un altro `SET`:

```sql
CREATE PROCEDURE dorepeat(p1 INT)
BEGIN
  SET @x = 0;
  REPEAT SET @x = @x + 1; UNTIL @x > p1 END REPEAT;
END;
```

Se si usa il client `mysql` per definire un programma che contiene il carattere `;`, nasce un problema: per impostazione predefinita `mysql` riconosce il punto e virgola come delimitatore di statement, quindi occorre ridefinire temporaneamente il delimitatore perché l'intera definizione venga inviata al server. Si usa il comando `delimiter`: il delimitatore è cambiato in `//`, così l'intera definizione passa al server come un unico statement, e viene poi ripristinato a `;` prima di invocare la procedura. Il `;` nel corpo viene inoltrato al server anziché essere interpretato da `mysql`.

```sql
delimiter //

CREATE PROCEDURE dorepeat(p1 INT)
BEGIN
  SET @x = 0;
  REPEAT SET @x = @x + 1; UNTIL @x > p1 END REPEAT;
END
//

delimiter ;

CALL dorepeat(1000);
SELECT @x;
```

```
+------+
| @x   |
+------+
| 1001 |
+------+
```

Il delimitatore può essere una stringa diversa da `//`, di uno o più caratteri; conviene evitare il carattere backslash (`\`), che in MySQL è il carattere di escape.

## CREATE PROCEDURE e CREATE FUNCTION

```
CREATE
    [DEFINER = user]
    PROCEDURE [IF NOT EXISTS] sp_name ([proc_parameter[,...]])
    [characteristic ...] routine_body

CREATE
    [DEFINER = user]
    FUNCTION [IF NOT EXISTS] sp_name ([func_parameter[,...]])
    RETURNS type
    [characteristic ...] routine_body

proc_parameter:
    [ IN | OUT | INOUT ] param_name type

func_parameter:
    param_name type

type:
    Any valid MySQL data type

characteristic: {
    COMMENT 'string'
  | LANGUAGE SQL
  | [NOT] DETERMINISTIC
  | { CONTAINS SQL | NO SQL | READS SQL DATA | MODIFIES SQL DATA }
  | SQL SECURITY { DEFINER | INVOKER }
}

routine_body:
    SQL routine
```

- `CREATE FUNCTION` è usato in MySQL anche per le *loadable function* (funzioni esterne), che condividono lo spazio dei nomi con le stored function.
- Se il nome della routine coincide con quello di una funzione SQL predefinita, si ha un errore di sintassi a meno che si inserisca uno spazio tra il nome e la parentesi che segue, sia nella definizione sia nelle chiamate successive: conviene evitare i nomi di funzioni SQL esistenti. La modalità SQL `IGNORE_SPACE` si applica alle funzioni predefinite, non alle routine: gli spazi dopo il nome di una routine sono sempre ammessi.
- `IF NOT EXISTS` evita un errore se esiste già una routine con lo stesso nome (supportato sia per le funzioni sia per le procedure).
- L'elenco dei parametri tra parentesi deve sempre essere presente: se non ci sono parametri si usa `()`. I nomi dei parametri non distinguono maiuscole e minuscole.

### Parametri IN, OUT e INOUT

Ogni parametro è per impostazione predefinita di tipo `IN`; per cambiarlo si usano `OUT` o `INOUT` prima del nome. La specifica `IN`/`OUT`/`INOUT` vale solo per le `PROCEDURE`: per una `FUNCTION` i parametri sono sempre `IN`.

| Tipo | Comportamento |
|---|---|
| `IN` | Passa un valore alla procedura. La procedura può modificarlo, ma la modifica non è visibile al chiamante quando la procedura termina |
| `OUT` | Passa un valore dalla procedura al chiamante. Il valore iniziale nella procedura è `NULL`; il valore è visibile al chiamante al termine |
| `INOUT` | Inizializzato dal chiamante, può essere modificato dalla procedura e ogni modifica è visibile al chiamante al termine |

Per ogni parametro `OUT` o `INOUT`, nello statement `CALL` si passa una variabile definita dall'utente per ottenerne il valore al ritorno. Se la procedura è chiamata da un'altra stored routine, si può passare come parametro `OUT` o `INOUT` anche un parametro della routine o una variabile locale; se è chiamata da un trigger, si può passare `NEW.col_name`. I parametri di routine non possono essere referenziati negli statement preparati all'interno della routine.

### Esempio: procedura con parametri IN e OUT

La procedura, dato un codice paese, conta le città di quel paese presenti nella tabella `city` del database `world`. Il codice è passato con un parametro `IN`, il conteggio è restituito con un parametro `OUT`:

```sql
delimiter //

CREATE PROCEDURE citycount (IN country CHAR(3), OUT cities INT)
BEGIN
  SELECT COUNT(*) INTO cities FROM world.city
  WHERE CountryCode = country;
END//

delimiter ;

CALL citycount('JPN', @cities); -- cities in Japan
SELECT @cities;
```

```
+---------+
| @cities |
+---------+
|     248 |
+---------+
```

```sql
CALL citycount('FRA', @cities); -- cities in France
SELECT @cities;
```

```
+---------+
| @cities |
+---------+
|      40 |
+---------+
```

### Esempio: funzione

La clausola `RETURNS` è ammessa solo per le `FUNCTION`, per le quali è obbligatoria: indica il tipo restituito, e il corpo deve contenere uno statement `RETURN value`. Se `RETURN` restituisce un valore di tipo diverso, il valore è convertito al tipo corretto (per esempio, se `RETURNS` indica un tipo `ENUM` o `SET` e `RETURN` restituisce un intero, il valore restituito è la stringa del corrispondente membro di `ENUM` o dell'insieme di membri di `SET`). La funzione seguente prende un parametro, esegue un'operazione con una funzione SQL e restituisce il risultato; qui non serve `delimiter` perché la definizione non contiene `;` interni:

```sql
CREATE FUNCTION hello (s CHAR(20))
  RETURNS CHAR(50) DETERMINISTIC
  RETURN CONCAT('Hello, ',s,'!');

SELECT hello('world');
```

```
+----------------+
| hello('world') |
+----------------+
| Hello, world!  |
+----------------+
```

I tipi dei parametri e i tipi restituiti possono essere qualsiasi tipo di dato valido; l'attributo `COLLATE` si può usare se preceduto da una specifica `CHARACTER SET`.

### Corpo della routine

Il `routine_body` è uno statement SQL valido: può essere semplice (`SELECT`, `INSERT`) oppure composto con `BEGIN` ed `END`, che può contenere dichiarazioni, cicli e altre strutture di controllo. In pratica le stored function usano statement composti, a meno che il corpo sia un solo `RETURN`.

- Le routine possono contenere statement DDL (come `CREATE` e `DROP`); le procedure (ma non le funzioni) possono contenere statement transazionali SQL come `COMMIT`. Le funzioni non possono contenere statement che eseguono commit o rollback espliciti o impliciti.
- Gli statement che restituiscono un result set si possono usare in una procedura ma non in una funzione. Il divieto include le `SELECT` senza clausola `INTO var_list` e altri statement come `SHOW`, `EXPLAIN` e `CHECK TABLE`. Se lo si può stabilire alla definizione si ha l'errore `Not allowed to return a result set from a function` (`ER_SP_NO_RETSET`); se solo in esecuzione, l'errore `PROCEDURE %s can't return a result set in the given context` (`ER_SP_BADSELECT`).
- MySQL consente nelle procedure l'uso di normali `SELECT` (senza cursori né variabili locali): il result set è inviato direttamente al client. Più `SELECT` generano più result set, quindi il client deve usare una libreria che supporti più result set e specificare l'opzione `CLIENT_MULTI_RESULTS` alla connessione.
- Una variabile utente referenziata in una procedura ha il tipo determinato alla prima invocazione e lo mantiene nelle invocazioni successive.
- Le stored function **non** possono essere ricorsive. La ricorsione nelle procedure è permessa ma disabilitata per impostazione predefinita: si abilita impostando la variabile di sistema `max_sp_recursion_depth` a un valore maggiore di zero (può essere necessario aumentare anche `thread_stack`).
- MySQL memorizza il valore di `sql_mode` in vigore quando la routine è creata o modificata e la esegue sempre con quell'impostazione, indipendentemente dalla modalità SQL corrente del server. Il passaggio dalla modalità del chiamante a quella della routine avviene dopo la valutazione degli argomenti e l'assegnazione dei valori ai parametri: se la routine è definita in strict mode ma invocata in modalità non strict, l'assegnazione degli argomenti ai parametri non avviene in strict mode.

### Caratteristiche

- **`COMMENT 'string'`**: estensione MySQL che descrive la routine; è mostrata da `SHOW CREATE PROCEDURE` e `SHOW CREATE FUNCTION`.
- **`LANGUAGE SQL`**: il server ignora la caratteristica; sono supportate solo routine SQL.
- **`[NOT] DETERMINISTIC`**: una routine è deterministica se produce sempre lo stesso risultato per gli stessi parametri di input. Se non si indica nessuna delle due, il valore predefinito è `NOT DETERMINISTIC`: per dichiarare deterministica una funzione occorre indicare esplicitamente `DETERMINISTIC`. La valutazione si basa sull'«onestà» di chi crea la routine: MySQL non verifica che una routine `DETERMINISTIC` sia priva di statement non deterministici, ma una dichiarazione errata può influire su risultati e prestazioni (dichiarare deterministica una routine non deterministica può portare a piani di esecuzione errati; il contrario può impedire ottimizzazioni disponibili). Con il binary logging attivo, la caratteristica influenza le definizioni accettate. Una routine con `NOW()` (o sinonimi) o `RAND()` è non deterministica ma può essere sicura per la replica: `NOW()` è replicata correttamente perché il binary log include il timestamp; `RAND()` lo è se chiamata una sola volta durante l'esecuzione.
- **Natura dell'uso dei dati** (caratteristiche solo consultive: il server non le usa per limitare gli statement eseguibili):
  - `CONTAINS SQL`: la routine non contiene statement che leggono o scrivono dati (valore predefinito); esempi: `SET @x = 1` o `DO RELEASE_LOCK('abc')`;
  - `NO SQL`: la routine non contiene statement SQL;
  - `READS SQL DATA`: contiene statement che leggono dati (per esempio `SELECT`) ma non che li scrivono;
  - `MODIFIES SQL DATA`: contiene statement che possono scrivere dati (per esempio `INSERT` o `DELETE`).
- **`SQL SECURITY { DEFINER | INVOKER }`**: specifica il contesto di sicurezza, cioè se la routine viene eseguita con i privilegi dell'account indicato nella clausola `DEFINER` o dell'utente che la invoca (l'account deve avere il permesso di accedere al database associato). Il valore predefinito è `DEFINER`. L'utente che invoca la routine deve avere il privilegio `EXECUTE`, come l'account `DEFINER` se la routine è eseguita nel contesto del definer.

### DEFINER e SQL SECURITY: esempio

La clausola `DEFINER` indica l'account MySQL da usare per il controllo dei privilegi in esecuzione per le routine con `SQL SECURITY DEFINER`. Se presente, il valore è un account nella forma `'user_name'@'host_name'`, `CURRENT_USER` o `CURRENT_USER()`; i valori ammessi dipendono dai privilegi posseduti. Se omessa, il definer è l'utente che esegue `CREATE PROCEDURE` o `CREATE FUNCTION` (equivale a `DEFINER = CURRENT_USER`). Nel corpo di una routine definita con `SQL SECURITY DEFINER`, `CURRENT_USER` restituisce il valore di `DEFINER`.

```sql
CREATE DEFINER = 'admin'@'localhost' PROCEDURE account_count()
BEGIN
  SELECT 'Number of accounts:', COUNT(*) FROM mysql.user;
END;
```

La procedura ha come `DEFINER` l'account `'admin'@'localhost'` chiunque la definisca, ed è eseguita con i privilegi di quell'account chiunque la invochi (la caratteristica di sicurezza predefinita è `DEFINER`): riesce o fallisce a seconda che l'invocante abbia il privilegio `EXECUTE` e `'admin'@'localhost'` abbia il privilegio `SELECT` sulla tabella `mysql.user`. Con `SQL SECURITY INVOKER`:

```sql
CREATE DEFINER = 'admin'@'localhost' PROCEDURE account_count()
SQL SECURITY INVOKER
BEGIN
  SELECT 'Number of accounts:', COUNT(*) FROM mysql.user;
END;
```

il `DEFINER` resta `'admin'@'localhost'`, ma la procedura è eseguita con i privilegi dell'utente che la invoca: riesce o fallisce a seconda che l'invocante abbia i privilegi `EXECUTE` sulla procedura e `SELECT` su `mysql.user`.

Per impostazione predefinita, quando si esegue una routine con `SQL SECURITY DEFINER`, MySQL non attiva alcun ruolo per l'account `DEFINER`, solo i ruoli predefiniti (a meno che sia abilitata la variabile `activate_all_roles_on_login`, nel qual caso sono attivati tutti i ruoli concessi al definer, compresi quelli obbligatori). I privilegi concessi tramite ruoli non sono quindi controllati per impostazione predefinita al momento di `CREATE PROCEDURE` o `CREATE FUNCTION`. Se l'esecuzione deve avvenire con ruoli diversi da quelli predefiniti, il corpo del programma può eseguire `SET ROLE` per attivare i ruoli richiesti, con cautela perché i privilegi assegnati ai ruoli possono cambiare.

### Tipi di dato di parametri e variabili

Per i parametri, le variabili locali create con `DECLARE` e i valori restituiti:

- le assegnazioni sono controllate per mancata corrispondenza dei tipi e overflow: i problemi di conversione e overflow producono avvisi, o errori in strict SQL mode;
- si possono assegnare solo valori scalari (per esempio `SET x = (SELECT 1, 2)` non è valido);
- per i tipi carattere, se la dichiarazione include `CHARACTER SET`, si usano il character set indicato e la sua collation predefinita; se è presente anche `COLLATE`, si usa quella collation. Senza `CHARACTER SET` e `COLLATE` si usano il character set e la collation del database in vigore al momento della creazione (variabili `character_set_database` e `collation_database`); per evitarlo, si indicano esplicitamente `CHARACTER SET` e `COLLATE` per i parametri carattere. Se si modificano il character set o la collation predefiniti del database, le routine che devono usare i nuovi valori vanno eliminate e ricreate.

## Privilegi

Il sistema di privilegi MySQL considera le stored routine così:

- il privilegio `CREATE ROUTINE` serve per creare routine;
- il privilegio `ALTER ROUTINE` serve per modificarle o eliminarle: è concesso automaticamente al creatore della routine, se necessario, e gli viene revocato quando la routine è eliminata;
- il privilegio `EXECUTE` serve per eseguire le routine: è concesso automaticamente al creatore (e revocato all'eliminazione). Inoltre la caratteristica `SQL SECURITY` predefinita è `DEFINER`, che permette l'esecuzione agli utenti che hanno accesso al database associato;
- se la variabile `automatic_sp_privileges` è 0, `EXECUTE` e `ALTER ROUTINE` non sono concessi e revocati automaticamente al creatore;
- se è abilitato il binary logging, `CREATE FUNCTION` può richiedere il privilegio `SUPER`.

Il creatore della routine è l'account usato per eseguire lo statement `CREATE`, e può essere diverso dall'account indicato come `DEFINER`. L'account `DEFINER` vede tutte le proprietà della routine, compresa la definizione, tramite: la tabella `ROUTINES` dell'Information Schema, `SHOW CREATE FUNCTION` e `SHOW CREATE PROCEDURE`, `SHOW FUNCTION CODE` e `SHOW PROCEDURE CODE`, `SHOW FUNCTION STATUS` e `SHOW PROCEDURE STATUS`. Per gli altri account l'accesso dipende dai privilegi: con `SHOW_ROUTINE` o `SELECT` globale si vedono tutte le proprietà, definizione inclusa; con `CREATE ROUTINE`, `ALTER ROUTINE` o `EXECUTE` concessi con un ambito che include la routine si vedono tutte le proprietà tranne la definizione.
