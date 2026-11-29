# EXPLAIN e ottimizzazione delle query

*Fonte: MySQL 8.4 Reference Manual, https://dev.mysql.com/doc/refman/8.4/en/ — pagine `using-explain.html`, `explain-output.html`, `execution-plan-information.html`, `select-optimization.html`. Dell'output di `EXPLAIN` sono riportati i valori più significativi; l'elenco completo dei valori di `Extra` è nella documentazione ufficiale.*

## Ottimizzare le istruzioni SELECT

Le query, nella forma di statement `SELECT`, eseguono tutte le operazioni di ricerca nel database. Ottimizzarle è una priorità, sia per ottenere tempi di risposta inferiori al secondo per le pagine web dinamiche, sia per ridurre di ore la generazione di grandi report notturni. Le tecniche valgono anche per costrutti come `CREATE TABLE ... AS SELECT`, `INSERT INTO ... SELECT` e le clausole `WHERE` di `DELETE`, che hanno considerazioni di prestazioni aggiuntive perché combinano scritture e letture.

Le considerazioni principali sono:

- per velocizzare una `SELECT ... WHERE` lenta, la prima cosa da verificare è se si può aggiungere un **indice**. Gli indici sulle colonne usate nella `WHERE` accelerano la valutazione, il filtraggio e il recupero finale dei risultati. Per non sprecare spazio su disco conviene costruire un piccolo insieme di indici che acceleri molte query correlate dell'applicazione. Gli indici sono particolarmente importanti per le query che coinvolgono più tabelle, con join e chiavi esterne; con `EXPLAIN` si determina quali indici sono usati da una `SELECT`;
- isolare e ottimizzare ogni parte della query che richiede troppo tempo, come una chiamata di funzione: a seconda della struttura della query, una funzione può essere chiamata per ogni riga del risultato o addirittura per ogni riga della tabella, amplificando molto ogni inefficienza;
- ridurre al minimo le scansioni complete di tabella (*full table scan*), soprattutto per le tabelle grandi;
- mantenere aggiornate le statistiche delle tabelle con `ANALYZE TABLE`, perché l'ottimizzatore disponga delle informazioni necessarie per costruire un piano di esecuzione efficiente;
- conoscere le tecniche di ottimizzazione, di indicizzazione e i parametri di configurazione specifici dello storage engine di ogni tabella (InnoDB e MyISAM hanno linee guida proprie);
- evitare di trasformare la query in modi che la rendano difficile da capire, soprattutto se l'ottimizzatore esegue già automaticamente alcune delle stesse trasformazioni;
- se un problema di prestazioni non si risolve con queste linee guida, studiare i dettagli interni della query leggendo il piano di `EXPLAIN` e modificando indici, clausole `WHERE`, clausole di join e così via (a un certo livello di competenza, leggere il piano di `EXPLAIN` può essere il primo passo per ogni query);
- regolare dimensione e proprietà delle aree di memoria usate per la cache (buffer pool di InnoDB, key cache di MyISAM): con un uso efficiente le query ripetute diventano più veloci perché i risultati vengono dalla memoria. Anche per una query già veloce grazie alla cache si può ottimizzare ulteriormente per ridurre la memoria necessaria, rendendo l'applicazione più scalabile (in grado di gestire più utenti simultanei e richieste più grandi senza forti cali di prestazioni);
- gestire i problemi di locking, perché la velocità di una query può essere influenzata dagli altri accessi concorrenti alle tabelle.

## Lo statement EXPLAIN

`EXPLAIN` fornisce informazioni su come MySQL esegue gli statement. Funziona con `SELECT`, `DELETE`, `INSERT`, `REPLACE` e `UPDATE`.

- Usato con uno statement spiegabile, mostra le informazioni dell'ottimizzatore sul **piano di esecuzione**: come MySQL elaborerebbe lo statement, comprese le informazioni su come le tabelle sono unite (*join*) e in quale ordine.
- Usato con `FOR CONNECTION connection_id` anziché con uno statement, mostra il piano di esecuzione dello statement in corso nella connessione indicata.
- Per le `SELECT`, produce informazioni aggiuntive sul piano visualizzabili con `SHOW WARNINGS` (formato esteso).
- È utile per esaminare query su tabelle partizionate.
- L'opzione `FORMAT` seleziona il formato di output: `TRADITIONAL` (predefinito) in forma tabellare, `JSON` in formato JSON.

Con `EXPLAIN` si può vedere dove aggiungere indici alle tabelle per velocizzare lo statement con una ricerca per indice, e si può verificare se l'ottimizzatore unisce le tabelle in un ordine ottimale. Per suggerire all'ottimizzatore un ordine di join corrispondente a quello in cui le tabelle sono nominate nella `SELECT`, si inizia lo statement con `SELECT STRAIGHT_JOIN` anziché `SELECT`; tuttavia `STRAIGHT_JOIN` può impedire l'uso degli indici perché disattiva le trasformazioni *semijoin*. Il *trace dell'ottimizzatore* può talvolta fornire informazioni complementari a quelle di `EXPLAIN`, ma il suo formato e contenuto possono cambiare tra le versioni.

Se gli indici non vengono usati quando si ritiene che dovrebbero esserlo, si esegue `ANALYZE TABLE` per aggiornare le statistiche della tabella (come la cardinalità delle chiavi) che influiscono sulle scelte dell'ottimizzatore.

`EXPLAIN tbl_name` è sinonimo di `DESCRIBE tbl_name` e di `SHOW COLUMNS FROM tbl_name`: serve anche a ottenere informazioni sulle colonne di una tabella.

```sql
EXPLAIN SELECT * FROM tbl_name WHERE primary_key = 1;
EXPLAIN FORMAT=JSON SELECT * FROM tbl_name WHERE primary_key = 1;
EXPLAIN FORMAT=TREE SELECT * FROM tbl_name WHERE primary_key = 1;
```

MySQL Workbench offre una funzione *Visual Explain* con una rappresentazione grafica dell'output.

## Formato dell'output

`EXPLAIN` restituisce una riga per ogni tabella usata nella `SELECT`, elencando le tabelle nell'ordine in cui MySQL le leggerebbe: legge una riga dalla prima tabella, trova una riga corrispondente nella seconda, poi nella terza e così via; quando tutte le tabelle sono elaborate, emette le colonne selezionate e torna indietro nell'elenco finché trova una tabella con altre righe corrispondenti; legge allora la riga successiva da questa tabella e il processo continua con la tabella seguente.

### Colonne dell'output

| Colonna | Nome in JSON | Significato |
|---|---|---|
| `id` | `select_id` | Identificatore della `SELECT` (numero progressivo nella query). Può essere `NULL` se la riga si riferisce al risultato di una `UNION` |
| `select_type` | — | Tipo di `SELECT` |
| `table` | `table_name` | Tabella a cui si riferisce la riga |
| `partitions` | `partitions` | Partizioni corrispondenti (`NULL` per le tabelle non partizionate) |
| `type` | `access_type` | Tipo di join |
| `possible_keys` | `possible_keys` | Indici tra cui MySQL può scegliere |
| `key` | `key` | Indice effettivamente scelto |
| `key_len` | `key_length` | Lunghezza della chiave scelta |
| `ref` | `ref` | Colonne o costanti confrontate con l'indice |
| `rows` | `rows` | Stima delle righe da esaminare |
| `filtered` | `filtered` | Percentuale di righe filtrate dalla condizione sulla tabella |
| `Extra` | — | Informazioni aggiuntive |

Le proprietà JSON con valore `NULL` non vengono mostrate nell'output JSON.

**`select_type`** — i valori possibili:

| Valore | Significato |
|---|---|
| `SIMPLE` | `SELECT` semplice (senza `UNION` né subquery) |
| `PRIMARY` | `SELECT` più esterna |
| `UNION` | Seconda o successiva `SELECT` di una `UNION` |
| `DEPENDENT UNION` | Seconda o successiva `SELECT` di una `UNION`, dipendente dalla query esterna |
| `UNION RESULT` | Risultato di una `UNION` |
| `SUBQUERY` | Prima `SELECT` di una subquery |
| `DEPENDENT SUBQUERY` | Prima `SELECT` di una subquery, dipendente dalla query esterna |
| `DERIVED` | Tabella derivata |
| `DEPENDENT DERIVED` | Tabella derivata dipendente da un'altra tabella |
| `MATERIALIZED` | Subquery materializzata |
| `UNCACHEABLE SUBQUERY` | Subquery il cui risultato non può essere messo in cache e va rivalutato per ogni riga della query esterna |
| `UNCACHEABLE UNION` | Seconda o successiva `SELECT` di una `UNION` che appartiene a una subquery non memorizzabile in cache |

`DEPENDENT` indica tipicamente una subquery correlata. Per `DEPENDENT SUBQUERY` la subquery viene rivalutata una sola volta per ogni insieme di valori diversi delle variabili del contesto esterno; per `UNCACHEABLE SUBQUERY` viene rivalutata per ogni riga del contesto esterno. Per gli statement diversi da `SELECT`, `select_type` mostra il tipo di statement (per esempio `DELETE`).

**`table`** — oltre al nome di una tabella può valere `<unionM,N>` (unione delle righe con `id` M e N), `<derivedN>` (risultato della tabella derivata della riga con `id` N, per esempio da una subquery nella `FROM`) o `<subqueryN>` (risultato di una subquery materializzata della riga con `id` N).

**`possible_keys`** — indica gli indici tra cui MySQL può scegliere per trovare le righe della tabella. È indipendente dall'ordine delle tabelle nell'output: alcune chiavi possono non essere utilizzabili con l'ordine di tabelle generato. Se è `NULL`, non ci sono indici rilevanti: si può migliorare la query esaminando la `WHERE` per individuare le colonne adatte a un indice, creare l'indice appropriato e ripetere `EXPLAIN`. Per vedere gli indici di una tabella si usa `SHOW INDEX FROM tbl_name`.

**`key`** — l'indice che MySQL ha deciso di usare. Può essere un indice non presente in `possible_keys` quando nessuno degli indici di `possible_keys` è adatto, ma tutte le colonne selezionate appartengono a un altro indice (*covering index*): la scansione dell'indice è più efficiente della scansione delle righe. Se è `NULL`, MySQL non ha trovato indici da usare. Per forzare o evitare un indice si usano `FORCE INDEX`, `USE INDEX` o `IGNORE INDEX`.

**`key_len`** — la lunghezza della chiave usata: permette di capire quante parti di una chiave composta MySQL utilizza. È `NULL` se `key` è `NULL`. Per il formato di memorizzazione delle chiavi, una colonna che può essere `NULL` aggiunge uno alla lunghezza rispetto a una `NOT NULL`.

**`ref`** — le colonne o costanti confrontate con l'indice indicato in `key`. Il valore `func` indica il risultato di una funzione (che può essere anche un operatore aritmetico): per vederla si usa `SHOW WARNINGS` dopo `EXPLAIN`.

**`rows`** — il numero di righe che MySQL ritiene di dover esaminare; per le tabelle InnoDB è una stima.

**`filtered`** — la percentuale stimata di righe filtrate dalla condizione sulla tabella. Il massimo è 100 (nessun filtraggio). `rows × filtered` dà il numero di righe che saranno unite alla tabella successiva: con `rows` = 1000 e `filtered` = 50.00, le righe unite alla tabella successiva sono 500.

### Tipi di join (colonna type)

Dal migliore al peggiore:

| Tipo | Descrizione |
|---|---|
| `system` | La tabella ha una sola riga (tabella di sistema); caso speciale di `const` |
| `const` | La tabella ha al più una riga corrispondente, letta all'inizio della query; i suoi valori sono trattati come costanti dall'ottimizzatore, quindi molto veloce. Si usa quando tutte le parti di una `PRIMARY KEY` o di un indice `UNIQUE` sono confrontate con costanti |
| `eq_ref` | Una sola riga viene letta da questa tabella per ogni combinazione di righe delle tabelle precedenti. È il miglior tipo dopo `system` e `const`; si usa quando il join usa tutte le parti di un indice che sia `PRIMARY KEY` o `UNIQUE NOT NULL`, con colonne indicizzate confrontate con `=` |
| `ref` | Vengono lette tutte le righe con valori di indice corrispondenti. Si usa se il join usa solo un prefisso sinistro della chiave o se la chiave non è `PRIMARY KEY` né `UNIQUE`; buon tipo se la chiave corrisponde a poche righe. Colonne indicizzate confrontate con `=` o `<=>` |
| `fulltext` | Il join usa un indice `FULLTEXT` |
| `ref_or_null` | Come `ref`, con una ricerca aggiuntiva delle righe con valori `NULL`; usato spesso nelle subquery (`key_column=expr OR key_column IS NULL`) |
| `index_merge` | Indica l'ottimizzazione Index Merge: `key` contiene l'elenco degli indici usati e `key_len` l'elenco delle parti di chiave più lunghe |
| `unique_subquery` | Sostituisce `eq_ref` per alcune subquery `IN` della forma `value IN (SELECT primary_key FROM single_table WHERE some_expr)`; è solo una funzione di ricerca per indice che sostituisce interamente la subquery |
| `index_subquery` | Simile a `unique_subquery`, ma per indici non univoci: `value IN (SELECT key_column FROM single_table WHERE some_expr)` |
| `range` | Vengono recuperate solo le righe in un dato intervallo, usando un indice (`key` indica quale); `ref` è `NULL`. Si usa quando una colonna chiave è confrontata con una costante con `=`, `<>`, `>`, `>=`, `<`, `<=`, `IS NULL`, `<=>`, `BETWEEN`, `LIKE` o `IN()` |
| `index` | Come `ALL`, ma viene scansionato l'albero dell'indice: o solo l'indice (se è un *covering index*, con `Using index` in `Extra`, di solito più veloce di `ALL` perché l'indice è più piccolo), oppure l'intera tabella leggendo le righe nell'ordine dell'indice (senza `Using index`) |
| `ALL` | Scansione completa della tabella per ogni combinazione di righe delle tabelle precedenti. Normalmente è un problema se la tabella è la prima non `const` e quasi sempre molto negativo negli altri casi; di solito si evita aggiungendo indici |

Esempi di query con i vari tipi:

```sql
-- const
SELECT * FROM tbl_name WHERE primary_key=1;
SELECT * FROM tbl_name
  WHERE primary_key_part1=1 AND primary_key_part2=2;

-- eq_ref
SELECT * FROM ref_table,other_table
  WHERE ref_table.key_column=other_table.column;
SELECT * FROM ref_table,other_table
  WHERE ref_table.key_column_part1=other_table.column
  AND ref_table.key_column_part2=1;

-- ref
SELECT * FROM ref_table WHERE key_column=expr;

-- ref_or_null
SELECT * FROM ref_table
  WHERE key_column=expr OR key_column IS NULL;

-- range
SELECT * FROM tbl_name
  WHERE key_column BETWEEN 10 and 20;
SELECT * FROM tbl_name
  WHERE key_column IN (10,20,30);
SELECT * FROM tbl_name
  WHERE key_part1 = 10 AND key_part2 IN (10,20,30);
```

### Informazioni aggiuntive (colonna Extra)

La colonna `Extra` dà ulteriori dettagli su come MySQL risolve la query. Per rendere le query il più veloci possibile occorre prestare attenzione ai valori **`Using filesort`** e **`Using temporary`** (in JSON, le proprietà `using_filesort` e `using_temporary_table` uguali a `true`). I valori più frequenti:

| Valore | Significato |
|---|---|
| `Using index` | I dati delle colonne vengono letti dal solo albero dell'indice, senza una ricerca aggiuntiva della riga: possibile quando la query usa solo colonne di un unico indice (*covering index*) |
| `Using index condition` | Le tabelle sono lette accedendo alle tuple dell'indice e verificando prima se leggere le righe complete: l'informazione dell'indice serve a rimandare («spingere in basso») la lettura delle righe se non necessaria |
| `Using index for group-by` | Un indice permette di recuperare tutte le colonne di una query `GROUP BY` o `DISTINCT` senza accedere alla tabella, leggendo pochi elementi dell'indice per gruppo |
| `Using where` | Una clausola `WHERE` restringe le righe da confrontare con la tabella successiva o da inviare al client. Se `Extra` non è `Using where` e il tipo di join è `ALL` o `index`, a meno che si voglia davvero esaminare tutte le righe, potrebbe esserci qualcosa di sbagliato nella query |
| `Using filesort` | MySQL deve eseguire un passaggio aggiuntivo per recuperare le righe in ordine: scorre le righe secondo il tipo di join, memorizza chiave di ordinamento e puntatore alla riga per le righe che soddisfano la `WHERE`, ordina le chiavi e legge le righe in ordine |
| `Using temporary` | Per risolvere la query serve una tabella temporanea per i risultati; tipicamente succede se la query contiene `GROUP BY` e `ORDER BY` con colonne diverse |
| `Using join buffer (Block Nested Loop)`, `(Batched Key Access)`, `(hash join)` | Le tabelle dei join precedenti sono lette a blocchi in un buffer e le loro righe usate dal buffer per il join con la tabella corrente; tra parentesi l'algoritmo usato |
| `Using MRR` | Le tabelle sono lette con la strategia Multi-Range Read |
| `Using sort_union(...)`, `Using union(...)`, `Using intersect(...)` | L'algoritmo con cui sono unite le scansioni di indice per il tipo `index_merge` |
| `Using index for skip scan` | È usato il metodo di accesso Skip Scan |
| `Backward index scan` | L'ottimizzatore usa un indice discendente su una tabella InnoDB; mostrato insieme a `Using index` |
| `Distinct` | MySQL cerca valori distinti e smette di cercare altre righe per la combinazione corrente dopo la prima corrispondenza |
| `FirstMatch(tbl_name)`, `LooseScan(m..n)` | Strategie semijoin |
| `Impossible WHERE` / `Impossible HAVING` | La clausola è sempre falsa e non può selezionare righe |
| `Impossible WHERE noticed after reading const tables` | MySQL ha letto le tabelle `const` (e `system`) e ha visto che la `WHERE` è sempre falsa |
| `No matching min/max row` | Nessuna riga soddisfa la condizione in una query come `SELECT MIN(...) FROM ... WHERE condition` |
| `no matching row in const table` | In un join, una tabella vuota o senza righe che soddisfino una condizione su indice univoco |
| `No tables used` | La query non ha `FROM` o ha `FROM DUAL` (anche per `INSERT` o `REPLACE` senza parte `SELECT`) |
| `Select tables optimized away` | L'ottimizzatore ha determinato che va restituita al più una riga e che per produrla basta leggere un insieme deterministico di righe (per esempio da indici), quindi nessuna tabella va letta durante l'esecuzione. Accade per query implicitamente raggruppate, come `SELECT MIN(c1), MIN(c2) FROM t1;` con un indice su ciascuna colonna |
| `Not exists` | MySQL ha ottimizzato un `LEFT JOIN`: dopo aver trovato una riga corrispondente ai criteri non esamina altre righe della tabella per la combinazione precedente. Può indicare anche che una condizione `NOT IN (subquery)` o `NOT EXISTS (subquery)` è stata trasformata in un *antijoin* |
| `Range checked for each record (index map: N)` | MySQL non ha trovato un buon indice, ma alcuni indici potrebbero essere usabili dopo che si conoscono i valori delle tabelle precedenti: per ogni combinazione di righe verifica se si può usare `range` o `index_merge`. Non molto veloce, ma meglio di un join senza indice. `N` è una maschera di bit degli indici (numerati da 1 nell'ordine di `SHOW INDEX`) |
| `Deleting all rows` | Per `DELETE`, il motore (per esempio MyISAM) elimina tutte le righe in modo semplice e veloce |
| `const row not found` | La tabella era vuota (per una query come `SELECT ... FROM tbl_name`) |
| `Zero limit` | La query aveva `LIMIT 0` e non può selezionare righe |
| `Plan isn't ready yet` | Con `EXPLAIN FOR CONNECTION`, l'ottimizzatore non ha ancora terminato il piano della connessione indicata |

Un *antijoin* è il complemento di un semijoin `table_a JOIN table_b ON condition`: restituisce tutte le righe di `table_a` per cui non esiste in `table_b` una riga che soddisfi la condizione. Esempio di query ottimizzata con `Not exists` (assumendo `t2.id` definita `NOT NULL`):

```sql
SELECT * FROM t1 LEFT JOIN t2 ON t1.id=t2.id
  WHERE t2.id IS NULL;
```

MySQL scorre `t1` e cerca le righe in `t2` con i valori di `t1.id`; se ne trova una sa che `t2.id` non può essere `NULL` e non scorre le altre righe di `t2` con lo stesso `id`: per ogni riga di `t1` basta una sola ricerca in `t2`, indipendentemente da quante righe corrispondano.

### Interpretare l'output

Il prodotto dei valori della colonna `rows` dà un'idea approssimativa di quante righe MySQL deve esaminare per eseguire la query. Se le query sono limitate con la variabile `max_join_size`, il prodotto è usato anche per decidere quali `SELECT` multi-tabella eseguire e quali interrompere.

L'esempio seguente mostra come un join multi-tabella possa essere ottimizzato progressivamente in base alle informazioni di `EXPLAIN`:

```sql
EXPLAIN SELECT tt.TicketNumber, tt.TimeIn,
               tt.ProjectReference, tt.EstimatedShipDate,
               tt.ActualShipDate, tt.ClientID,
               tt.ServiceCodes, tt.RepetitiveID,
               tt.CurrentProcess, tt.CurrentDPPerson,
               tt.RecordVolume, tt.DPPrinted, et.COUNTRY,
               et_1.COUNTRY, do.CUSTNAME
        FROM tt, et, et AS et_1, do
        WHERE tt.SubmitTime IS NULL
          AND tt.ActualPC = et.EMPLOYID
          AND tt.AssignedPC = et_1.EMPLOYID
          AND tt.ClientID = do.CUSTNMBR;
```

Ipotesi: le colonne confrontate sono dichiarate come `tt.ActualPC`, `tt.AssignedPC`, `tt.ClientID` di tipo `CHAR(10)` ed `et.EMPLOYID`, `do.CUSTNMBR` di tipo `CHAR(15)`; esistono indici su `tt.ActualPC`, `tt.AssignedPC`, `tt.ClientID` e chiavi primarie su `et.EMPLOYID` e `do.CUSTNMBR`; i valori di `tt.ActualPC` non sono distribuiti uniformemente.

**Prima di qualsiasi ottimizzazione**, tutti i tipi sono `ALL`:

```
table type possible_keys key  key_len ref  rows  Extra
et    ALL  PRIMARY       NULL NULL    NULL 74
do    ALL  PRIMARY       NULL NULL    NULL 2135
et_1  ALL  PRIMARY       NULL NULL    NULL 74
tt    ALL  AssignedPC,   NULL NULL    NULL 3872
           ClientID,
           ActualPC
      Range checked for each record (index map: 0x23)
```

Poiché il tipo è `ALL` per ogni tabella, MySQL sta generando il prodotto cartesiano di tutte le tabelle, cioè ogni combinazione di righe: 74 × 2135 × 74 × 3872 = 45.268.558.720 righe. Un problema è che MySQL usa gli indici in modo più efficiente se le colonne sono dichiarate con lo stesso tipo e la stessa dimensione (`VARCHAR` e `CHAR` sono considerati uguali se hanno la stessa dimensione): `tt.ActualPC` è `CHAR(10)` ed `et.EMPLOYID` è `CHAR(15)`. Si allunga la colonna:

```sql
ALTER TABLE tt MODIFY ActualPC VARCHAR(15);
```

**Secondo `EXPLAIN`:**

```
table type   possible_keys key     key_len ref         rows    Extra
tt    ALL    AssignedPC,   NULL    NULL    NULL        3872    Using
             ClientID,                                         where
             ActualPC
do    ALL    PRIMARY       NULL    NULL    NULL        2135
      Range checked for each record (index map: 0x1)
et_1  ALL    PRIMARY       NULL    NULL    NULL        74
      Range checked for each record (index map: 0x1)
et    eq_ref PRIMARY       PRIMARY 15      tt.ActualPC 1
```

Non è perfetto, ma il prodotto dei valori di `rows` è inferiore di un fattore 74 e la query viene eseguita in un paio di secondi. Si eliminano poi le differenze di lunghezza anche per gli altri due confronti:

```sql
ALTER TABLE tt MODIFY AssignedPC VARCHAR(15),
               MODIFY ClientID   VARCHAR(15);
```

**Terzo `EXPLAIN`:**

```
table type   possible_keys key      key_len ref           rows Extra
et    ALL    PRIMARY       NULL     NULL    NULL          74
tt    ref    AssignedPC,   ActualPC 15      et.EMPLOYID   52   Using
             ClientID,                                         where
             ActualPC
et_1  eq_ref PRIMARY       PRIMARY  15      tt.AssignedPC 1
do    eq_ref PRIMARY       PRIMARY  15      tt.ClientID   1
```

La query è ottimizzata quasi al meglio. Resta il fatto che, per impostazione predefinita, MySQL assume che i valori di `tt.ActualPC` siano distribuiti uniformemente, il che per `tt` non è vero; basta chiedere a MySQL di analizzare la distribuzione delle chiavi:

```sql
ANALYZE TABLE tt;
```

**Risultato finale:**

```
table type   possible_keys key     key_len ref           rows Extra
tt    ALL    AssignedPC    NULL    NULL    NULL          3872 Using
             ClientID,                                        where
             ActualPC
et    eq_ref PRIMARY       PRIMARY 15      tt.ActualPC   1
et_1  eq_ref PRIMARY       PRIMARY 15      tt.AssignedPC 1
do    eq_ref PRIMARY       PRIMARY 15      tt.ClientID   1
```

La colonna `rows` è una stima dell'ottimizzatore dei join di MySQL. Si verifica se i numeri sono vicini alla realtà confrontando il prodotto di `rows` con il numero effettivo di righe restituite; se differiscono molto, si può ottenere un miglioramento usando `STRAIGHT_JOIN` nella `SELECT` e provando a elencare le tabelle in un altro ordine nella clausola `FROM` (ricordando che `STRAIGHT_JOIN` può impedire l'uso degli indici disattivando le trasformazioni semijoin).

In alcuni casi `EXPLAIN SELECT` con una subquery può eseguire statement che modificano dati: succede quando la query esterna accede a tabelle e una query interna invoca una stored function che modifica righe, perché l'ottimizzatore esegue anche lo statement della subquery.
