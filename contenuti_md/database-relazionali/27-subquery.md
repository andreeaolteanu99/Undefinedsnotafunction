# Subquery

*Fonte: MySQL 8.4 Reference Manual, https://dev.mysql.com/doc/refman/8.4/en/ — pagine `subqueries.html`, `scalar-subqueries.html`, `any-in-some-subqueries.html`, `all-subqueries.html`, `exists-and-not-exists-subqueries.html`, `correlated-subqueries.html`, `derived-tables.html`, `subquery-restrictions.html`.*

## Cos'è una subquery

Una **subquery** è uno statement `SELECT` all'interno di un altro statement. MySQL supporta tutte le forme e le operazioni che lo standard SQL richiede, oltre ad alcune funzionalità proprie.

```sql
SELECT * FROM t1 WHERE column1 = (SELECT column1 FROM t2);
```

Qui `SELECT * FROM t1 ...` è la query esterna (*outer query*) e `(SELECT column1 FROM t2)` è la subquery, annidata nella query esterna. Le subquery possono essere annidate l'una nell'altra a una profondità considerevole e devono sempre comparire tra parentesi.

Vantaggi principali:

- permettono di strutturare le query isolando ogni parte dello statement;
- offrono modi alternativi per eseguire operazioni che altrimenti richiederebbero join e unioni complessi;
- molti le trovano più leggibili di join o unioni complessi (proprio l'introduzione delle subquery ispirò il nome «Structured Query Language»).

L'esempio seguente mostra i punti principali della sintassi prevista dallo standard e supportata da MySQL:

```sql
DELETE FROM t1
WHERE s11 > ANY
 (SELECT COUNT(*) /* no hint */ FROM t2
  WHERE NOT EXISTS
   (SELECT * FROM t3
    WHERE ROW(5*t2.s1,77)=
     (SELECT 50,11*s1 FROM t4 UNION SELECT 50,77 FROM
      (SELECT * FROM t5) AS t5)));
```

Una subquery può restituire uno **scalare** (un singolo valore), una **riga**, una **colonna** o una **tabella** (una o più righe di una o più colonne): si parla di subquery scalari, di riga, di colonna e di tabella. Una subquery che restituisce un certo tipo di risultato è spesso utilizzabile solo in determinati contesti. Ci sono poche restrizioni sui tipi di statement in cui si possono usare subquery, e una subquery può contenere molte delle parole chiave e clausole di una `SELECT` ordinaria: `DISTINCT`, `GROUP BY`, `ORDER BY`, `LIMIT`, join, index hint, `UNION`, commenti, funzioni e così via. Lo statement esterno può essere `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `SET` o `DO`.

Nelle subquery si possono usare anche gli statement `TABLE` e `VALUES`. Le subquery con `VALUES` sono di solito versioni più prolisse di subquery riscrivibili in modo più compatto con la notazione insiemistica o con `SELECT` o `TABLE`. Se la tabella `ts` è creata con `CREATE TABLE ts VALUES ROW(2), ROW(4), ROW(6)`, questi statement sono equivalenti:

```sql
SELECT * FROM tt
    WHERE b > ANY (VALUES ROW(2), ROW(4), ROW(6));

SELECT * FROM tt
    WHERE b > ANY (SELECT * FROM ts);

SELECT * FROM tt
    WHERE b > ANY (TABLE ts);
```

## Subquery scalare come operando

Nella forma più semplice una subquery è scalare e restituisce un singolo valore. È un semplice operando, utilizzabile quasi ovunque sia lecito un valore di colonna singola o un letterale, e ha le caratteristiche di ogni operando: tipo di dato, lunghezza, possibilità di essere `NULL`, ecc.

```sql
CREATE TABLE t1 (s1 INT, s2 CHAR(5) NOT NULL);
INSERT INTO t1 VALUES(100, 'abcde');
SELECT (SELECT s2 FROM t1);
```

La subquery restituisce un singolo valore (`'abcde'`) di tipo `CHAR`, lunghezza 5, con il character set e la collation predefiniti al momento di `CREATE TABLE`, e può essere `NULL`. La nullabilità del valore selezionato non viene copiata, perché se il risultato della subquery è vuoto il risultato è `NULL`: se `t1` fosse vuota, il risultato sarebbe `NULL` anche se `s2` è `NOT NULL`.

Esistono contesti in cui una subquery scalare non può essere usata: se uno statement ammette solo un valore letterale non si può usare una subquery. Per esempio `LIMIT` richiede argomenti interi letterali e `LOAD DATA` un nome di file letterale.

Esempio con due tabelle:

```sql
CREATE TABLE t1 (s1 INT);
INSERT INTO t1 VALUES (1);
CREATE TABLE t2 (s1 INT);
INSERT INTO t2 VALUES (2);

SELECT (SELECT s1 FROM t2) FROM t1;
```

Il risultato è 2, perché `t2` contiene una riga con `s1` uguale a 2. La stessa query si può scrivere con `TABLE`:

```sql
SELECT (TABLE t2) FROM t1;
```

Una subquery scalare può far parte di un'espressione, ma vanno sempre usate le parentesi, anche quando è un argomento di funzione:

```sql
SELECT UPPER((SELECT s1 FROM t1)) FROM t2;
-- stesso risultato: SELECT UPPER((TABLE t1)) FROM t2
```

## Subquery con ANY, IN o SOME

Sintassi:

```
operand comparison_operator ANY (subquery)
operand IN (subquery)
operand comparison_operator SOME (subquery)
```

dove `comparison_operator` è uno tra `=  >  <  >=  <=  <>  !=`.

`ANY` deve seguire un operatore di confronto e significa «restituisci `TRUE` se il confronto è vero per **almeno uno** dei valori della colonna restituita dalla subquery».

```sql
SELECT s1 FROM t1 WHERE s1 > ANY (SELECT s1 FROM t2);
```

Se `t1` contiene una riga con valore 10, l'espressione è `TRUE` se `t2` contiene (21, 14, 7), perché 7 è minore di 10; è `FALSE` se `t2` contiene (20, 10) o se è vuota; è sconosciuta (`NULL`) se `t2` contiene (`NULL`, `NULL`, `NULL`).

- Con una subquery, `IN` è un alias di `= ANY`; i due statement seguenti sono equivalenti. `IN` e `= ANY` **non** sono sinonimi con un elenco di espressioni: `IN` lo accetta, `= ANY` no.

  ```sql
  SELECT s1 FROM t1 WHERE s1 = ANY (SELECT s1 FROM t2);
  SELECT s1 FROM t1 WHERE s1 IN    (SELECT s1 FROM t2);
  ```
- `NOT IN` non è un alias di `<> ANY`, ma di `<> ALL`.
- `SOME` è un alias di `ANY`:

  ```sql
  SELECT s1 FROM t1 WHERE s1 <> ANY  (SELECT s1 FROM t2);
  SELECT s1 FROM t1 WHERE s1 <> SOME (SELECT s1 FROM t2);
  ```

  `SOME` è usata di rado, ma chiarisce il significato: per i più, in italiano «a è diverso da qualsiasi b» significa «non esiste alcun b uguale ad a», mentre la sintassi SQL significa «esiste qualche b da cui a è diverso». Usare `<> SOME` evita ambiguità.

In una subquery scalare con `IN`, `ANY` o `SOME` si può usare `TABLE` purché la tabella abbia una sola colonna. Se `t2` ha una sola colonna, gli statement visti si possono scrivere così:

```sql
SELECT s1 FROM t1 WHERE s1 > ANY (TABLE t2);
SELECT s1 FROM t1 WHERE s1 = ANY (TABLE t2);
SELECT s1 FROM t1 WHERE s1 IN (TABLE t2);
SELECT s1 FROM t1 WHERE s1 <> ANY  (TABLE t2);
SELECT s1 FROM t1 WHERE s1 <> SOME (TABLE t2);
```

## Subquery con ALL

Sintassi:

```
operand comparison_operator ALL (subquery)
```

`ALL` deve seguire un operatore di confronto e significa «restituisci `TRUE` se il confronto è vero per **tutti** i valori della colonna restituita dalla subquery».

```sql
SELECT s1 FROM t1 WHERE s1 > ALL (SELECT s1 FROM t2);
```

Se `t1` contiene una riga con valore 10, l'espressione è `TRUE` se `t2` contiene (-5, 0, +5), perché 10 è maggiore di tutti e tre i valori; è `FALSE` se `t2` contiene (12, 6, `NULL`, -100), perché 12 è maggiore di 10; è sconosciuta (`NULL`) se `t2` contiene (0, `NULL`, 1). Se `t2` è vuota l'espressione è `TRUE`.

Casi limite (tabelle vuote o con `NULL`): quando `t2` è vuota

```sql
SELECT * FROM t1 WHERE 1 > ALL (SELECT s1 FROM t2);          -- TRUE
SELECT * FROM t1 WHERE 1 > (SELECT s1 FROM t2);               -- NULL
SELECT * FROM t1 WHERE 1 > ALL (SELECT MAX(s1) FROM t2);      -- NULL
```

In generale, scrivendo subquery conviene sempre verificare di aver considerato sia le tabelle con valori `NULL` sia quelle vuote.

`NOT IN` è un alias di `<> ALL`:

```sql
SELECT s1 FROM t1 WHERE s1 <> ALL (SELECT s1 FROM t2);
SELECT s1 FROM t1 WHERE s1 NOT IN (SELECT s1 FROM t2);
```

Come per `IN`, `ANY` e `SOME`, con `ALL` e `NOT IN` si può usare `TABLE` se la tabella della subquery ha una sola colonna e la subquery non dipende da un'espressione di colonna:

```sql
SELECT s1 FROM t1 WHERE s1 <> ALL (TABLE t2);
SELECT s1 FROM t1 WHERE s1 NOT IN (TABLE t2);
```

La query `SELECT * FROM t1 WHERE 1 > ALL (SELECT MAX(s1) FROM t2);` non è invece riscrivibile con `TABLE t2`, perché la subquery dipende da un'espressione di colonna.

## Subquery con EXISTS e NOT EXISTS

Se una subquery restituisce almeno una riga, `EXISTS subquery` è `TRUE` e `NOT EXISTS subquery` è `FALSE`.

```sql
SELECT column1 FROM t1 WHERE EXISTS (SELECT * FROM t2);
```

Tradizionalmente una subquery `EXISTS` inizia con `SELECT *`, ma potrebbe iniziare con `SELECT 5`, `SELECT column1` o qualsiasi altra cosa: MySQL ignora la lista di selezione, quindi non fa differenza. Nell'esempio, se `t2` contiene righe, anche solo di `NULL`, la condizione `EXISTS` è `TRUE`. È un caso poco realistico, perché una subquery `[NOT] EXISTS` contiene quasi sempre delle correlazioni. Esempi più realistici:

```sql
-- Quale tipo di negozio è presente in una o più città?
SELECT DISTINCT store_type FROM stores
  WHERE EXISTS (SELECT * FROM cities_stores
                WHERE cities_stores.store_type = stores.store_type);

-- Quale tipo di negozio non è presente in nessuna città?
SELECT DISTINCT store_type FROM stores
  WHERE NOT EXISTS (SELECT * FROM cities_stores
                    WHERE cities_stores.store_type = stores.store_type);

-- Quale tipo di negozio è presente in tutte le città?
SELECT DISTINCT store_type FROM stores
  WHERE NOT EXISTS (
    SELECT * FROM cities WHERE NOT EXISTS (
      SELECT * FROM cities_stores
       WHERE cities_stores.city = cities.city
       AND cities_stores.store_type = stores.store_type));
```

L'ultimo esempio è una query con `NOT EXISTS` doppiamente annidato. Formalmente risponde alla domanda «esiste una città con un negozio che non sia in `Stores`?», ma è più semplice dire che un `NOT EXISTS` annidato risponde alla domanda «x è `TRUE` per tutti gli y?».

Si può usare anche `TABLE` nella subquery; il risultato è lo stesso di `SELECT *` senza `WHERE`:

```sql
SELECT column1 FROM t1 WHERE EXISTS (TABLE t2);
```

## Subquery correlate

Una **subquery correlata** contiene un riferimento a una tabella che compare anche nella query esterna.

```sql
SELECT * FROM t1
  WHERE column1 = ANY (SELECT column1 FROM t2
                       WHERE t2.column2 = t1.column2);
```

La subquery fa riferimento a una colonna di `t1` anche se la sua clausola `FROM` non cita `t1`: MySQL cerca all'esterno della subquery e trova `t1` nella query esterna. Se `t1` contiene una riga con `column1 = 5` e `column2 = 6` e `t2` una riga con `column1 = 5` e `column2 = 7`, l'espressione semplice `... WHERE column1 = ANY (SELECT column1 FROM t2)` sarebbe `TRUE`, ma qui la `WHERE` della subquery è `FALSE` (perché (5,6) è diverso da (5,7)), quindi l'espressione nel suo complesso è `FALSE`.

**Regola di visibilità (scoping)**: MySQL valuta dall'interno verso l'esterno.

```sql
SELECT column1 FROM t1 AS x
  WHERE x.column1 = (SELECT column1 FROM t2 AS x
    WHERE x.column1 = (SELECT column1 FROM t3
      WHERE x.column2 = t3.column1));
```

Qui `x.column2` deve essere una colonna di `t2`, perché `SELECT column1 FROM t2 AS x ...` rinomina `t2`; non è una colonna di `t1`, che appartiene a una query più esterna.

### Trasformazione in tabella derivata

Quando è abilitato il flag `subquery_to_derived` di `optimizer_switch`, l'ottimizzatore può trasformare una subquery scalare correlata in una tabella derivata. Per evitare di materializzare più volte la tabella derivata, la si materializza una sola volta aggiungendo un raggruppamento sulla colonna di join della tabella interna (`t2.a`) e un outer join sul predicato «sollevato» (`t1.a = derived.a`), così da scegliere il gruppo corretto per ciascuna riga esterna. La query

```sql
SELECT * FROM t1
    WHERE ( SELECT a FROM t2
              WHERE t2.a=t1.a ) > 0;
```

può essere riscritta così:

```sql
SELECT t1.* FROM t1
    LEFT OUTER JOIN
        (SELECT a, COUNT(*) AS ct FROM t2 GROUP BY a) AS derived
    ON  t1.a = derived.a
        AND
        REJECT_IF(
            (ct > 1),
            "ERROR 1242 (21000): Subquery returns more than 1 row"
            )
    WHERE derived.a > 0;
```

`REJECT_IF()` rappresenta una funzione interna che verifica una condizione (qui `ct > 1`) e, se è vera, solleva un errore (qui `ER_SUBQUERY_NO_1_ROW`): è il controllo di cardinalità che l'ottimizzatore esegue prima di valutare il predicato sollevato, il quale viene valutato solo se la subquery non restituisce più di una riga.

La trasformazione è possibile se sono soddisfatte queste condizioni:

- la subquery può far parte della lista `SELECT`, di una condizione `WHERE` o `HAVING`, ma non di una condizione `JOIN`; non può contenere `LIMIT` o `OFFSET` né operazioni insiemistiche come `UNION`;
- la clausola `WHERE` può contenere uno o più predicati combinati con `AND`; se contiene un `OR` la trasformazione non è possibile. Almeno uno dei predicati deve essere idoneo alla trasformazione e nessuno deve impedirla;
- un predicato idoneo è un predicato di uguaglianza con l'operatore `=` (l'operatore null-safe `<=>` non è supportato; gli altri confronti non sono idonei). Da MySQL 8.4.0 gli operandi possono essere valori di colonna, costanti o espressioni che li includono, comprese funzioni deterministiche chiamate con valori di colonna come argomenti;
- un predicato `WHERE` con soli riferimenti interni non è idoneo, perché può essere valutato prima del raggruppamento; un predicato con soli riferimenti esterni è idoneo (si aggiunge un controllo di cardinalità senza raggruppamento nella tabella derivata);
- per essere idoneo un predicato deve avere un operando con soli riferimenti interni e uno con soli riferimenti esterni; altrimenti la trasformazione è rifiutata;
- una colonna correlata può comparire solo nella clausola `WHERE` della subquery (non nella lista `SELECT`, in un `JOIN` o `ORDER BY`, in `GROUP BY` o `HAVING`) né all'interno di una tabella derivata nella `FROM` della subquery;
- una colonna correlata non può far parte degli argomenti di una funzione di aggregazione, deve essere risolta nel blocco di query che contiene direttamente la subquery e non può comparire in una subquery scalare annidata nella `WHERE`;
- la subquery non può contenere window function né funzioni di aggregazione che aggregano in un blocco esterno alla subquery; un `COUNT()` nella lista `SELECT` deve essere al livello più alto e non può far parte di un'espressione.

## Tabelle derivate

Una **tabella derivata** è un'espressione che genera una tabella nell'ambito della clausola `FROM` di una query. Per esempio, una subquery nella clausola `FROM` di una `SELECT`:

```sql
SELECT ... FROM (subquery) [AS] tbl_name ...
```

Anche la funzione `JSON_TABLE()` genera una tabella ed è un altro modo per creare una tabella derivata:

```sql
SELECT * FROM JSON_TABLE(arg_list) [AS] tbl_name ...
```

La clausola `[AS] tbl_name` è obbligatoria perché ogni tabella nella `FROM` deve avere un nome; le colonne devono avere nomi univoci. In alternativa, dopo `tbl_name` si può indicare un elenco tra parentesi dei nomi delle colonne (in numero uguale a quello delle colonne della tabella):

```sql
SELECT ... FROM (subquery) [AS] tbl_name (col_list) ...
```

Esempio con la tabella `t1`:

```sql
CREATE TABLE t1 (s1 INT, s2 CHAR(5), s3 FLOAT);
INSERT INTO t1 VALUES (1,'1',1.0);
INSERT INTO t1 VALUES (2,'2',2.0);
SELECT sb1,sb2,sb3
  FROM (SELECT s1 AS sb1, s2 AS sb2, s3*2 AS sb3 FROM t1) AS sb
  WHERE sb1 > 1;
```

```
+------+------+------+
| sb1  | sb2  | sb3  |
+------+------+------+
|    2 | 2    |    4 |
+------+------+------+
```

Un altro esempio: per conoscere la media di un insieme di somme in una tabella raggruppata, questa query **non funziona**:

```sql
SELECT AVG(SUM(column1)) FROM t1 GROUP BY column1;
```

mentre questa fornisce l'informazione desiderata (il nome `sum_column1` usato nella subquery è riconosciuto nella query esterna):

```sql
SELECT AVG(sum_column1)
  FROM (SELECT SUM(column1) AS sum_column1
        FROM t1 GROUP BY column1) AS t1;
```

I nomi delle colonne di una tabella derivata provengono dalla sua lista di selezione; per fornirli esplicitamente si usa l'elenco tra parentesi dopo il nome:

```sql
SELECT * FROM (SELECT 1, 2, 3, 4) AS dt;
-- colonne: 1, 2, 3, 4

SELECT * FROM (SELECT 1, 2, 3, 4) AS dt (a, b, c, d);
-- colonne: a, b, c, d
```

Una tabella derivata può restituire uno scalare, una colonna, una riga o una tabella. Non può contenere riferimenti ad altre tabelle della stessa `SELECT` (per questo si usa una tabella derivata `LATERAL`).

### EXPLAIN e stored function che modificano dati

L'ottimizzatore determina le informazioni sulle tabelle derivate in modo che `EXPLAIN` non debba materializzarle. In certe circostanze, però, `EXPLAIN SELECT` può modificare i dati: succede se la query esterna accede a tabelle e una query interna invoca una stored function che modifica righe. Con le tabelle `t1` e `t2` nel database `d1` e una funzione `f1` che inserisce in `t2`:

```sql
CREATE DATABASE d1;
USE d1;
CREATE TABLE t1 (c1 INT);
CREATE TABLE t2 (c1 INT);
CREATE FUNCTION f1(p1 INT) RETURNS INT
  BEGIN
    INSERT INTO t2 VALUES (p1);
    RETURN p1;
  END;
```

- `EXPLAIN SELECT f1(5)` non ha effetto su `t2`: la `SELECT` non fa riferimento ad alcuna tabella (come si vede dalle colonne `table` ed `Extra` dell'output, che riportano `No tables used`). Lo stesso vale per `EXPLAIN SELECT NOW() AS a1, (SELECT f1(5)) AS a2`, dove la subquery è ridotta in fase di ottimizzazione (`Select 2 was reduced during optimization`).
- Se la `SELECT` esterna fa riferimento a tabelle, l'ottimizzatore esegue anche lo statement della subquery e `t2` viene modificata:

  ```sql
  EXPLAIN SELECT * FROM t1 AS a1, (SELECT f1(5)) AS a2\G
  SELECT * FROM t2;
  ```

  ```
  +------+
  | c1   |
  +------+
  |    5 |
  +------+
  ```

L'ottimizzazione delle tabelle derivate può essere applicata anche a molte subquery scalari correlate.

## Restrizioni sulle subquery

- In generale **non si può modificare una tabella e selezionarla nella stessa subquery**:

  ```sql
  DELETE FROM t WHERE ... (SELECT ... FROM t ...);
  UPDATE t ... WHERE col = (SELECT ... FROM t ...);
  {INSERT|REPLACE} INTO t (SELECT ... FROM t ...);
  ```

  Eccezione: il divieto non vale se per la tabella modificata si usa una tabella derivata materializzata anziché fusa nella query esterna. Il risultato della tabella derivata è materializzato come tabella temporanea, quindi le righe interessate di `t` sono già state selezionate quando avviene l'aggiornamento. Si può influenzare l'ottimizzatore perché materializzi una tabella derivata con l'optimizer hint `NO_MERGE`.

  ```sql
  UPDATE t ... WHERE col = (SELECT * FROM (SELECT ... FROM t...) AS dt ...);
  ```
- I confronti tra righe sono supportati solo in parte. Con `expr [NOT] IN subquery`, `expr` può essere una n-upla (con la sintassi del row constructor) e la subquery può restituire righe di n-uple. Con `expr op {ALL|ANY|SOME} subquery`, `expr` deve essere un valore scalare e la subquery deve essere di colonna, senza righe a più colonne. Quindi è supportato `(expr_1, ..., expr_n) [NOT] IN table_subquery`, ma **non** `(expr_1, ..., expr_n) op {ALL|ANY|SOME} subquery`. La ragione è che `IN` è implementato riscrivendolo come sequenza di confronti `=` e operazioni `AND`, cosa impossibile per `ALL`, `ANY` e `SOME`.
- MySQL non supporta `LIMIT` nelle subquery con certi operatori:

  ```sql
  SELECT * FROM t1
  WHERE s1 IN (SELECT s2 FROM t2 ORDER BY s1 LIMIT 1);
  ```

  ```
  ERROR 1235 (42000): This version of MySQL doesn't yet support
   'LIMIT & IN/ALL/ANY/SOME subquery'
  ```
- MySQL permette a una subquery di riferirsi a una stored function con effetti collaterali di modifica dei dati, per esempio l'inserimento di righe. Se `f()` inserisce righe, la query `SELECT ... WHERE x IN (SELECT f() ...);` può modificare i dati. È un'estensione dello standard SQL e può produrre risultati non deterministici, perché `f()` può essere eseguita un numero diverso di volte in esecuzioni diverse della stessa query, a seconda delle scelte dell'ottimizzatore. Con la replica *statement-based* o *mixed*, ciò può far produrre risultati diversi sul server sorgente e sulle repliche.
