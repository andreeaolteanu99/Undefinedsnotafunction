# Viste (VIEW)

*Fonte: MySQL 8.4 Reference Manual, https://dev.mysql.com/doc/refman/8.4/en/ — pagine `create-view.html`, `view-syntax.html`, `view-algorithms.html`, `view-updatability.html`, `view-restrictions.html`.*

## Cos'è una vista

Una **vista** è una query `SELECT` memorizzata con un nome nel database: selezionare dalla vista equivale a eseguire la `SELECT` che la definisce. Una vista appartiene a un database; per impostazione predefinita viene creata nel database corrente, ma si può indicare il database con la sintassi `db_name.view_name`. All'interno di un database tabelle di base e viste condividono lo stesso spazio dei nomi, quindi una tabella e una vista non possono avere lo stesso nome.

## CREATE VIEW

```
CREATE
    [OR REPLACE]
    [ALGORITHM = {UNDEFINED | MERGE | TEMPTABLE}]
    [DEFINER = user]
    [SQL SECURITY { DEFINER | INVOKER }]
    VIEW view_name [(column_list)]
    AS select_statement
    [WITH [CASCADED | LOCAL] CHECK OPTION]
```

`CREATE VIEW` crea una nuova vista oppure, con `OR REPLACE`, ne sostituisce una esistente (se la vista non esiste, `CREATE OR REPLACE VIEW` equivale a `CREATE VIEW`). Per creare la vista serve il privilegio `CREATE VIEW` e un privilegio qualsiasi su ogni colonna selezionata; sulle colonne usate altrove nella `SELECT` serve il privilegio `SELECT`. Con `OR REPLACE` serve anche il privilegio `DROP` sulla vista.

```sql
CREATE VIEW test.v AS SELECT * FROM t;
```

La `select_statement` può:

- selezionare da tabelle di base o da altre viste, e usare join, `UNION` e subquery;
- usare un'istruzione `VALUES` come sorgente o essere sostituita da un'istruzione `TABLE`, come in `CREATE TABLE ... SELECT`;
- non riferirsi ad alcuna tabella:

```sql
CREATE VIEW v_today (today) AS SELECT CURRENT_DATE;
```

Le colonne selezionate possono essere semplici riferimenti a colonne oppure espressioni (funzioni, costanti, operatori, ecc.). Come in una tabella di base, i nomi delle colonne della vista devono essere univoci. Per impostazione predefinita si usano i nomi delle colonne della `SELECT`; per assegnarne altri si indica `column_list`, un elenco di identificatori separati da virgole, con tanti nomi quante sono le colonne selezionate.

Esempio di vista con due colonne di una tabella e un'espressione calcolata:

```sql
CREATE TABLE t (qty INT, price INT);
INSERT INTO t VALUES(3, 50);
CREATE VIEW v AS SELECT qty, price, qty*price AS value FROM t;
SELECT * FROM v;
```

```
+------+-------+-------+
| qty  | price | value |
+------+-------+-------+
|    3 |    50 |   150 |
+------+-------+-------+
```

La definizione di una vista è «congelata» al momento della creazione e non risente delle successive modifiche alle tabelle sottostanti: se la vista è definita con `SELECT *`, le colonne aggiunte in seguito alla tabella non entrano nella vista, e le colonne eliminate producono un errore quando si seleziona dalla vista.

### Restrizioni sulla definizione

- La `SELECT` non può riferirsi a variabili di sistema o definite dall'utente, né (in un programma memorizzato) a parametri o variabili locali del programma, né a parametri di statement preparati.
- Ogni tabella o vista citata deve esistere. Se dopo la creazione una di esse viene eliminata, l'uso della vista produce un errore; per verificare questo tipo di problemi si usa `CHECK TABLE`.
- La definizione non può riferirsi a una tabella `TEMPORARY` e non si può creare una vista `TEMPORARY`.
- A una vista non si può associare un trigger.
- Gli alias di colonna sono controllati rispetto alla lunghezza massima di 64 caratteri per le colonne (non quella di 256 caratteri per gli alias).
- `ORDER BY` è ammesso nella definizione, ma viene ignorato se si seleziona dalla vista con uno statement che ha un proprio `ORDER BY`.
- Le altre opzioni e clausole della definizione si sommano a quelle dello statement che usa la vista, ma l'effetto è indefinito. Per esempio, se la vista contiene `LIMIT` e lo statement ha un proprio `LIMIT`, non è definito quale dei due si applichi. Lo stesso vale per opzioni come `ALL`, `DISTINCT` o `SQL_SMALL_RESULT` dopo `SELECT` e per clausole come `INTO`, `FOR UPDATE`, `FOR SHARE`, `LOCK IN SHARE MODE` e `PROCEDURE`.
- I risultati di una vista possono cambiare se si modifica l'ambiente di elaborazione delle query tramite variabili di sistema:

```sql
CREATE VIEW v (mycol) AS SELECT 'abc';
SET sql_mode = '';
SELECT "mycol" FROM v;
-- risultato: mycol

SET sql_mode = 'ANSI_QUOTES';
SELECT "mycol" FROM v;
-- risultato: abc
```

## Sicurezza: DEFINER e SQL SECURITY

Le clausole `DEFINER` e `SQL SECURITY` stabiliscono quale account MySQL si usa per controllare i privilegi quando viene eseguito uno statement che usa la vista.

- `SQL SECURITY` può valere `DEFINER` (predefinito) o `INVOKER`: i privilegi necessari devono essere posseduti, rispettivamente, dall'utente che ha definito la vista o da quello che la invoca.
- `DEFINER` è un account nella forma `'user_name'@'host_name'`, `CURRENT_USER` o `CURRENT_USER()`; i valori ammessi dipendono dai privilegi posseduti. Se la clausola è omessa, il definer è l'utente che esegue `CREATE VIEW` (come `DEFINER = CURRENT_USER`).
- Nella definizione di una vista `CURRENT_USER` restituisce per impostazione predefinita il `DEFINER` della vista; per le viste con `SQL SECURITY INVOKER` restituisce l'account di chi invoca la vista.

Il controllo dei privilegi avviene così:

1. Alla definizione, il creatore deve avere i privilegi necessari sugli oggetti di primo livello usati dalla vista (almeno un privilegio per ogni colonna nella lista di selezione e `SELECT` per ogni colonna usata altrove). Se la definizione richiama una stored function, si possono verificare solo i privilegi necessari per invocarla: quelli richiesti dal suo interno si controllano solo durante l'esecuzione, perché invocazioni diverse possono seguire percorsi diversi.
2. L'utente che usa la vista deve avere i privilegi adeguati sulla vista stessa (`SELECT` per leggere, `INSERT` per inserire, e così via).
3. Quando la vista viene usata, i privilegi sugli oggetti che essa accede sono controllati rispetto al `DEFINER` o all'invoker, secondo il valore di `SQL SECURITY`.
4. Se l'uso della vista fa eseguire una stored function, i privilegi per gli statement al suo interno dipendono dalla caratteristica `SQL SECURITY` della funzione: con `DEFINER` la funzione gira con i privilegi dell'account definer; con `INVOKER` con i privilegi determinati dalla caratteristica `SQL SECURITY` della vista.

Per esempio, la vista seguente richiama una stored function `f()`:

```sql
CREATE VIEW v AS SELECT * FROM t WHERE t.id = f(t.name);
```

Se `f()` contiene:

```sql
IF name IS NULL then
  CALL p1();
ELSE
  CALL p2();
END IF;
```

i privilegi per eseguire gli statement in `f()` si controllano durante l'esecuzione: possono servire privilegi su `p1()` o `p2()`, a seconda del percorso, e l'utente che deve possederli è determinato dai valori di `SQL SECURITY` della vista `v` e della funzione `f()`.

Le clausole `DEFINER` e `SQL SECURITY` sono estensioni allo standard SQL, nel quale le viste seguono le regole di `SQL SECURITY DEFINER`: il definer della vista, cioè il proprietario dello schema, ottiene i privilegi applicabili sulla vista (per esempio `SELECT`) e può concederli. MySQL non ha il concetto di «proprietario» dello schema e aggiunge quindi una clausola per identificare il definer: è per questo che il `DEFINER` predefinito è l'account di chi crea la vista.

## Algoritmi di elaborazione

La clausola facoltativa `ALGORITHM` (estensione MySQL, valida per `CREATE VIEW` e `ALTER VIEW`) influisce sul modo in cui MySQL elabora la vista. I valori sono tre:

| Valore | Comportamento |
|---|---|
| `MERGE` | Il testo dello statement che usa la vista e la definizione della vista vengono fusi: parti della definizione sostituiscono le parti corrispondenti dello statement |
| `TEMPTABLE` | I risultati della vista sono letti in una tabella temporanea, che poi serve per eseguire lo statement |
| `UNDEFINED` | MySQL sceglie l'algoritmo; preferisce `MERGE` quando possibile, perché di solito è più efficiente e perché una vista non è aggiornabile se si usa una tabella temporanea |

Senza clausola `ALGORITHM`, l'algoritmo predefinito dipende dal flag `derived_merge` della variabile di sistema `optimizer_switch`. Un motivo per specificare esplicitamente `TEMPTABLE` è che i lock sulle tabelle sottostanti possono essere rilasciati dopo la creazione della tabella temporanea e prima del suo uso per completare lo statement: il rilascio può essere più rapido che con `MERGE`, e gli altri client che usano la vista restano bloccati meno a lungo.

L'algoritmo di una vista è `UNDEFINED` in tre casi: manca la clausola `ALGORITHM`; è indicato esplicitamente `ALGORITHM = UNDEFINED`; è indicato `ALGORITHM = MERGE` per una vista che può essere elaborata solo con una tabella temporanea (MySQL emette un avviso e imposta l'algoritmo a `UNDEFINED`). Il `MERGE` non è utilizzabile con gli stessi costrutti che impediscono la fusione per le tabelle derivate e le common table expression, per esempio `SELECT DISTINCT` o `LIMIT` nella definizione.

Gli esempi seguenti mostrano il funzionamento di `MERGE` con questa vista:

```sql
CREATE ALGORITHM = MERGE VIEW v_merge (vc1, vc2) AS
SELECT c1, c2 FROM t WHERE c3 > 100;
```

**Esempio 1** — `SELECT * FROM v_merge;`: `v_merge` diventa `t`, `*` diventa `vc1, vc2` (cioè `c1, c2`) e viene aggiunta la clausola `WHERE` della vista. Lo statement eseguito è:

```sql
SELECT c1, c2 FROM t WHERE c3 > 100;
```

**Esempio 2** — `SELECT * FROM v_merge WHERE vc1 < 100;`: il trattamento è simile, ma `vc1 < 100` diventa `c1 < 100` e la `WHERE` della vista si aggiunge a quella dello statement con `AND` (con parentesi per garantire la precedenza corretta):

```sql
SELECT c1, c2 FROM t WHERE (c3 > 100) AND (c1 < 100);
```

In sostanza lo statement eseguito ha una clausola `WHERE` della forma `WHERE (select WHERE) AND (view WHERE)`.

## Viste aggiornabili e inseribili

Alcune viste sono **aggiornabili**: si possono usare in `UPDATE`, `DELETE` o `INSERT` per modificare il contenuto della tabella sottostante. Tabelle derivate e common table expression possono comparire in `UPDATE` e `DELETE` multi-tabella, ma solo per leggere i dati e individuare le righe da modificare. In generale i riferimenti alle viste devono essere aggiornabili, cioè fondibili (*merged*) e non materializzati.

Perché una vista sia aggiornabile deve esserci una **corrispondenza uno a uno** tra le righe della vista e quelle della tabella sottostante. Una vista **non** è aggiornabile se contiene:

- funzioni di aggregazione o window function (`SUM()`, `MIN()`, `MAX()`, `COUNT()`, ecc.);
- `DISTINCT`;
- `GROUP BY`;
- `HAVING`;
- `UNION` o `UNION ALL`;
- una subquery nella lista di selezione (le subquery non dipendenti falliscono per `INSERT` ma sono ammesse per `UPDATE` e `DELETE`; con subquery dipendenti nessuno statement di modifica è permesso);
- certi join (vedi sotto);
- un riferimento a una vista non aggiornabile nella clausola `FROM`;
- una subquery nella clausola `WHERE` che si riferisce a una tabella della clausola `FROM`;
- solo valori letterali (non c'è alcuna tabella da aggiornare);
- `ALGORITHM = TEMPTABLE` (una tabella temporanea rende sempre la vista non aggiornabile);
- più riferimenti a una stessa colonna di una tabella di base (fallisce per `INSERT`, è ammesso per `UPDATE` e `DELETE`).

Una colonna generata in una vista è considerata aggiornabile perché le si può assegnare un valore; se la si aggiorna esplicitamente, l'unico valore ammesso è `DEFAULT`.

Una vista **multi-tabella** può essere aggiornabile se elaborabile con l'algoritmo `MERGE`: deve usare un join interno (non un join esterno né una `UNION`) e può essere modificata una sola tabella alla volta, quindi la clausola `SET` deve nominare solo colonne di una delle tabelle. Le viste con `UNION ALL` non sono ammesse anche se in teoria potrebbero essere aggiornabili.

Una vista aggiornabile è anche **inseribile** (si può usare con `INSERT`) se soddisfa questi requisiti sulle colonne:

- nessun nome di colonna duplicato;
- la vista contiene tutte le colonne della tabella di base che non hanno un valore predefinito;
- le colonne della vista sono semplici riferimenti a colonne, non espressioni come `3.14159`, `col1 + 3`, `UPPER(col2)`, `col3 / col4` o `(subquery)`.

MySQL imposta alla creazione della vista un flag di aggiornabilità: `YES` se `UPDATE`, `DELETE` e operazioni simili sono legittimi, `NO` altrimenti. Lo stato del flag è visibile nella colonna `IS_UPDATABLE` della tabella `VIEWS` dell'Information Schema; il server sa quindi sempre se una vista è aggiornabile. Se non lo è, gli statement `UPDATE`, `DELETE` e `INSERT` vengono rifiutati (e anche una vista aggiornabile può non essere inseribile). L'aggiornabilità può dipendere dalla variabile di sistema `updatable_views_with_limit`.

### Esempi con viste composte

Si supponga che esistano queste tabelle e viste:

```sql
CREATE TABLE t1 (x INTEGER);
CREATE TABLE t2 (c INTEGER);
CREATE VIEW vmat AS SELECT SUM(x) AS s FROM t1;
CREATE VIEW vup AS SELECT * FROM t2;
CREATE VIEW vjoin AS SELECT * FROM vmat JOIN vup ON vmat.s=vup.c;
```

- **`INSERT`**: la tabella di inserimento può essere un riferimento a una vista fusa. Se la vista è un join, tutti i suoi componenti devono essere aggiornabili (non materializzati); per una vista multi-tabella `INSERT` funziona se inserisce in una sola tabella.

  ```sql
  INSERT INTO vjoin (c) VALUES (1);   -- non valido: un componente del join non è aggiornabile
  INSERT INTO vup (c) VALUES (1);     -- valido: nessun componente materializzato
  ```
- **`UPDATE`**: le tabelle aggiornate possono essere riferimenti a viste fuse. Se la vista è un join, **almeno un** componente deve essere aggiornabile (diversamente da `INSERT`). In un `UPDATE` multi-tabella i riferimenti aggiornati devono essere tabelle di base o viste aggiornabili; i riferimenti non aggiornati possono essere viste materializzate o tabelle derivate.

  ```sql
  UPDATE vjoin SET c=c+1;   -- valido: c appartiene alla parte aggiornabile del join
  UPDATE vjoin SET x=x+1;   -- non valido: x appartiene alla parte non aggiornabile

  UPDATE vup JOIN (SELECT SUM(x) AS s FROM t1) AS dt ON ...
  SET c=c+1;                -- valido: il riferimento aggiornato è una vista aggiornabile (vup)

  UPDATE vup JOIN (SELECT SUM(x) AS s FROM t1) AS dt ON ...
  SET s=s+1;                -- non valido: tenta di aggiornare una tabella derivata materializzata
  ```
- **`DELETE`**: le tabelle da cui si elimina devono essere viste fuse; i join non sono ammessi (diversamente da `INSERT` e `UPDATE`).

  ```sql
  DELETE vjoin WHERE ...;   -- non valido: la vista è un join
  DELETE vup WHERE ...;     -- valido: vista fusa (aggiornabile)
  DELETE vup FROM vup JOIN (SELECT SUM(x) AS s FROM t1) AS dt ON ...;   -- valido: elimina da una vista fusa
  ```

Una vista in cui non tutte le colonne sono semplici riferimenti (per esempio con colonne espressione) non è inseribile, ma può comunque essere aggiornabile se si aggiornano solo le colonne che non sono espressioni:

```sql
CREATE VIEW v AS SELECT col1, 1 AS col2 FROM t;

UPDATE v SET col1 = 0;   -- ammesso
UPDATE v SET col2 = 0;   -- non ammesso: aggiorna una colonna espressione
```

Se la tabella contiene una colonna `AUTO_INCREMENT`, un inserimento tramite una vista inseribile che non include tale colonna non modifica il valore di `LAST_INSERT_ID()`, perché gli effetti dell'inserimento di valori predefiniti in colonne non presenti nella vista non devono essere visibili.

## WITH CHECK OPTION

La clausola `WITH CHECK OPTION` si può indicare per una vista aggiornabile per impedire inserimenti o aggiornamenti di righe diverse da quelle per cui la clausola `WHERE` della `select_statement` è vera. Quando la vista è definita in termini di un'altra vista, le parole chiave determinano l'ambito del controllo:

- `LOCAL`: il controllo si limita alla vista che si sta definendo;
- `CASCADED`: vengono valutati anche i controlli delle viste sottostanti;
- se non si indica nessuna delle due, il valore predefinito è `CASCADED`.

## Restrizioni sulle viste

- Una definizione di vista può fare riferimento al massimo a 61 tabelle.
- L'elaborazione delle viste non è ottimizzata: non si può creare un indice su una vista. Gli indici si possono usare per le viste elaborate con l'algoritmo `MERGE`; una vista elaborata con `TEMPTABLE` non può sfruttare gli indici delle tabelle sottostanti (che si possono invece usare durante la generazione delle tabelle temporanee). Poiché le viste non hanno indici, gli *index hint* non si applicano e il loro uso con una vista non è permesso.
- Vale il principio generale per cui non si può modificare una tabella e selezionarla nella stessa subquery. Lo stesso principio vale se si seleziona da una vista che seleziona dalla tabella in una subquery e la vista è valutata con l'algoritmo `MERGE`:

  ```sql
  CREATE VIEW v1 AS
  SELECT * FROM t2 WHERE EXISTS (SELECT 1 FROM t1 WHERE t1.a = t2.a);

  UPDATE t1, v2 SET t1.a = 1 WHERE t1.b = v2.b;
  ```

  Se la vista è valutata con una tabella temporanea, si può invece selezionare dalla tabella nella subquery della vista e modificare quella tabella nella query esterna, perché la vista è memorizzata in una tabella temporanea. È un altro motivo per cui può convenire forzare `ALGORITHM = TEMPTABLE`.
- Con `DROP TABLE` o `ALTER TABLE` si può eliminare o modificare una tabella usata in una vista, anche se ciò invalida la vista: non viene emesso alcun avviso, e l'errore compare solo più tardi, quando la vista viene usata. `CHECK TABLE` permette di individuare le viste invalidate.
- L'obiettivo generale è che ogni vista teoricamente aggiornabile lo sia anche nella pratica; esistono ancora alcune limitazioni.
- Un utente a cui sono concessi i privilegi di base per creare una vista (`CREATE VIEW` e `SELECT`) non può eseguire `SHOW CREATE VIEW` sulla vista se non gli è concesso anche il privilegio `SHOW VIEW`. Ciò può causare errori nel backup con `mysqldump` per privilegi insufficienti. La soluzione è concedere manualmente `SHOW VIEW` agli utenti a cui è concesso `CREATE VIEW`, perché MySQL non lo concede implicitamente alla creazione della vista.
- `SHOW CREATE VIEW` mostra le definizioni con una clausola `AS alias_name` per ogni colonna; se la colonna è un'espressione, l'alias predefinito è il testo dell'espressione, che può essere molto lungo. Poiché gli alias in `CREATE VIEW` sono controllati rispetto al limite di 64 caratteri, le viste create dall'output di `SHOW CREATE VIEW` falliscono se un alias lo supera. Di conseguenza le definizioni possono non replicarsi su repliche più recenti che applicano il limite e i file di dump creati con `mysqldump` possono non essere caricabili su server che lo applicano. La soluzione è modificare le viste problematiche usando alias più brevi, eliminando e ricreando la vista con `DROP VIEW` e `CREATE VIEW` oppure sostituendola con `CREATE OR REPLACE VIEW`. In caso di problemi nel ricaricare un dump, si può anche modificare il file di dump, ma ciò non cambia le definizioni originali e può causare problemi nei dump successivi.
