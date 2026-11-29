# Window function

*Fonte: MySQL 8.4 Reference Manual, https://dev.mysql.com/doc/refman/8.4/en/ — pagine `window-functions-usage.html`, `window-function-descriptions.html`, `window-functions-frames.html`, `window-functions-named-windows.html`, `window-function-restrictions.html`.*

## Cos'è una window function

Una window function esegue un calcolo di tipo aggregato su un insieme di righe della query. A differenza di un'aggregazione, che raggruppa le righe in un'unica riga di risultato, una window function produce **un risultato per ogni riga** della query.

- La riga per cui viene valutata la funzione è detta **riga corrente**.
- Le righe della query collegate alla riga corrente, su cui si calcola la funzione, formano la **finestra** (*window*) della riga corrente.

Per gli esempi si usa una tabella `sales`:

```sql
SELECT * FROM sales ORDER BY country, year, product;
```

```
+------+---------+------------+--------+
| year | country | product    | profit |
+------+---------+------------+--------+
| 2000 | Finland | Computer   |   1500 |
| 2000 | Finland | Phone      |    100 |
| 2001 | Finland | Phone      |     10 |
| 2000 | India   | Calculator |     75 |
| 2000 | India   | Calculator |     75 |
| 2000 | India   | Computer   |   1200 |
| 2000 | USA     | Calculator |     75 |
| 2000 | USA     | Computer   |   1500 |
| 2001 | USA     | Calculator |     50 |
| 2001 | USA     | Computer   |   1500 |
| 2001 | USA     | Computer   |   1200 |
| 2001 | USA     | TV         |    150 |
| 2001 | USA     | TV         |    100 |
+------+---------+------------+--------+
```

Le due aggregazioni seguenti producono una somma globale e una somma per paese; in entrambi i casi le righe vengono collassate:

```sql
SELECT SUM(profit) AS total_profit
FROM sales;

SELECT country, SUM(profit) AS country_profit
FROM sales
GROUP BY country
ORDER BY country;
```

```
+--------------+
| total_profit |
+--------------+
|         7535 |
+--------------+

+---------+----------------+
| country | country_profit |
+---------+----------------+
| Finland |           1610 |
| India   |           1350 |
| USA     |           4575 |
+---------+----------------+
```

Con `SUM()` usata come window function le righe non vengono collassate:

```sql
SELECT
  year, country, product, profit,
  SUM(profit) OVER() AS total_profit,
  SUM(profit) OVER(PARTITION BY country) AS country_profit
FROM sales
ORDER BY country, year, product, profit;
```

```
+------+---------+------------+--------+--------------+----------------+
| year | country | product    | profit | total_profit | country_profit |
+------+---------+------------+--------+--------------+----------------+
| 2000 | Finland | Computer   |   1500 |         7535 |           1610 |
| 2000 | Finland | Phone      |    100 |         7535 |           1610 |
| 2001 | Finland | Phone      |     10 |         7535 |           1610 |
| 2000 | India   | Calculator |     75 |         7535 |           1350 |
| 2000 | India   | Calculator |     75 |         7535 |           1350 |
| 2000 | India   | Computer   |   1200 |         7535 |           1350 |
| 2000 | USA     | Calculator |     75 |         7535 |           4575 |
| 2000 | USA     | Computer   |   1500 |         7535 |           4575 |
| 2001 | USA     | Calculator |     50 |         7535 |           4575 |
| 2001 | USA     | Computer   |   1200 |         7535 |           4575 |
| 2001 | USA     | Computer   |   1500 |         7535 |           4575 |
| 2001 | USA     | TV         |    100 |         7535 |           4575 |
| 2001 | USA     | TV         |    150 |         7535 |           4575 |
+------+---------+------------+--------+--------------+----------------+
```

Ogni operazione di finestra è segnalata dalla clausola `OVER`, che indica come suddividere le righe in gruppi:

- la prima `OVER` è vuota: l'intero insieme di righe è un'unica partizione, quindi la funzione produce la somma globale, ripetuta su ogni riga;
- la seconda `OVER` partiziona per paese: la somma è calcolata per ciascuna partizione e riportata su ogni riga di quella partizione.

Le window function sono ammesse solo nella lista di selezione e nella clausola `ORDER BY`. Le righe del risultato sono determinate dalla clausola `FROM`, dopo l'elaborazione di `WHERE`, `GROUP BY` e `HAVING`; l'esecuzione delle finestre avviene prima di `ORDER BY`, `LIMIT` e `SELECT DISTINCT`.

## Funzioni utilizzabili con OVER

Molte funzioni di aggregazione accettano la clausola `OVER`: sono quindi usabili sia come funzioni di finestra (con `OVER`) sia come normali aggregazioni (senza `OVER`):

```
AVG()
BIT_AND()
BIT_OR()
BIT_XOR()
COUNT()
JSON_ARRAYAGG()
JSON_OBJECTAGG()
MAX()
MIN()
STDDEV_POP(), STDDEV(), STD()
STDDEV_SAMP()
SUM()
VAR_POP(), VARIANCE()
VAR_SAMP()
```

MySQL supporta inoltre funzioni non aggregate utilizzabili **solo** come window function; per queste la clausola `OVER` è obbligatoria:

```
CUME_DIST()
DENSE_RANK()
FIRST_VALUE()
LAG()
LAST_VALUE()
LEAD()
NTH_VALUE()
NTILE()
PERCENT_RANK()
RANK()
ROW_NUMBER()
```

| Funzione | Descrizione |
|---|---|
| `CUME_DIST()` | Valore di distribuzione cumulativa |
| `DENSE_RANK()` | Posizione della riga corrente nella partizione, senza salti |
| `FIRST_VALUE()` | Valore dell'argomento calcolato sulla prima riga del frame |
| `LAG()` | Valore dell'argomento calcolato su una riga che precede la corrente nella partizione |
| `LAST_VALUE()` | Valore dell'argomento calcolato sull'ultima riga del frame |
| `LEAD()` | Valore dell'argomento calcolato su una riga che segue la corrente nella partizione |
| `NTH_VALUE()` | Valore dell'argomento calcolato sull'N-esima riga del frame |
| `NTILE()` | Numero del gruppo (bucket) della riga corrente nella partizione |
| `PERCENT_RANK()` | Valore di rango percentuale |
| `RANK()` | Posizione della riga corrente nella partizione, con salti |
| `ROW_NUMBER()` | Numero della riga corrente nella partizione |

## Sintassi della clausola OVER

La clausola `OVER` ha due forme:

```
over_clause:
    {OVER (window_spec) | OVER window_name}
```

Nel primo caso la specifica della finestra compare tra parentesi; nel secondo si fa riferimento a una finestra con nome definita altrove nella query tramite la clausola `WINDOW`. La specifica ha diverse parti, tutte facoltative:

```
window_spec:
    [window_name] [partition_clause] [order_clause] [frame_clause]
```

Se `OVER()` è vuota, la finestra comprende tutte le righe della query. Altrimenti le clausole presenti determinano quali righe concorrono al risultato e come sono partizionate e ordinate.

- **`window_name`**: nome di una finestra definita da una clausola `WINDOW`. Se compare da solo nella `OVER`, definisce completamente la finestra; se sono presenti anche clausole di partizione, ordinamento o frame, queste modificano l'interpretazione della finestra con nome.
- **`partition_clause`**: `PARTITION BY` indica come dividere le righe in gruppi. Il risultato per una riga si basa sulle righe della partizione che la contiene. Se `PARTITION BY` è omessa, esiste un'unica partizione con tutte le righe. Il partizionamento delle window function è diverso dal partizionamento delle tabelle.

  ```
  partition_clause:
      PARTITION BY expr [, expr] ...
  ```

  Lo standard SQL richiede solo nomi di colonna dopo `PARTITION BY`; MySQL permette anche espressioni. Per esempio, con una colonna `TIMESTAMP` di nome `ts`, lo standard ammette `PARTITION BY ts` ma non `PARTITION BY HOUR(ts)`, mentre MySQL ammette entrambe.
- **`order_clause`**: `ORDER BY` indica come ordinare le righe in ciascuna partizione. Le righe uguali secondo l'ordinamento sono dette **peer**. Se `ORDER BY` è omessa, le righe della partizione non hanno un ordine di elaborazione e sono tutte peer.

  ```
  order_clause:
      ORDER BY expr [ASC|DESC] [, expr [ASC|DESC]] ...
  ```

  Il verso predefinito è `ASC`. I valori `NULL` vengono prima nell'ordinamento ascendente e dopo in quello discendente. L'`ORDER BY` dentro una finestra vale per le singole partizioni: per ordinare l'intero risultato serve un `ORDER BY` a livello di query.
- **`frame_clause`**: un *frame* è un sottoinsieme della partizione corrente (vedi più avanti).

## ROW_NUMBER() e ordinamento nella partizione

`ROW_NUMBER()` restituisce il numero di ogni riga all'interno della propria partizione. Per impostazione predefinita le righe di una partizione non sono ordinate e la numerazione è non deterministica; per ordinarle si inserisce `ORDER BY` nella definizione della finestra. La query seguente mostra la differenza (colonne `row_num1` senza ordinamento e `row_num2` con ordinamento):

```sql
SELECT
  year, country, product, profit,
  ROW_NUMBER() OVER(PARTITION BY country) AS row_num1,
  ROW_NUMBER() OVER(PARTITION BY country ORDER BY year, product) AS row_num2
FROM sales;
```

```
+------+---------+------------+--------+----------+----------+
| year | country | product    | profit | row_num1 | row_num2 |
+------+---------+------------+--------+----------+----------+
| 2000 | Finland | Computer   |   1500 |        2 |        1 |
| 2000 | Finland | Phone      |    100 |        1 |        2 |
| 2001 | Finland | Phone      |     10 |        3 |        3 |
| 2000 | India   | Calculator |     75 |        2 |        1 |
| 2000 | India   | Calculator |     75 |        3 |        2 |
| 2000 | India   | Computer   |   1200 |        1 |        3 |
| 2000 | USA     | Calculator |     75 |        5 |        1 |
| 2000 | USA     | Computer   |   1500 |        4 |        2 |
| 2001 | USA     | Calculator |     50 |        2 |        3 |
| 2001 | USA     | Computer   |   1500 |        3 |        4 |
| 2001 | USA     | Computer   |   1200 |        7 |        5 |
| 2001 | USA     | TV         |    150 |        1 |        6 |
| 2001 | USA     | TV         |    100 |        6 |        7 |
+------+---------+------------+--------+----------+----------+
```

`ROW_NUMBER()` assegna numeri diversi anche alle righe peer; per assegnare lo stesso valore ai peer si usano `RANK()` o `DENSE_RANK()`.

## Funzioni di ranking: RANK, DENSE_RANK, PERCENT_RANK, CUME_DIST, NTILE

Per tutte queste funzioni si usa `ORDER BY` per ordinare le righe della partizione; senza `ORDER BY` tutte le righe sono peer.

- **`RANK()`**: posizione della riga nella partizione, **con salti**. I peer sono pari merito e ricevono lo stesso rango; il valore successivo ha un rango maggiorato del numero di peer meno uno.
- **`DENSE_RANK()`**: come `RANK()`, ma **senza salti**: il valore successivo ha un rango superiore di uno.
- **`PERCENT_RANK()`**: percentuale di valori della partizione minori del valore della riga corrente, escluso il valore più alto. I valori vanno da 0 a 1 e si ottengono dalla formula `(rank - 1) / (rows - 1)`, dove `rank` è il rango della riga e `rows` il numero di righe della partizione.
- **`CUME_DIST()`**: distribuzione cumulativa, cioè la percentuale di valori della partizione minori o uguali a quello della riga corrente. Equivale al numero di righe che precedono la riga corrente (o sono peer) diviso il totale delle righe della partizione; i valori vanno da 0 a 1. Senza `ORDER BY` tutte le righe sono peer e il valore è N/N = 1.
- **`NTILE(N)`**: divide la partizione in N gruppi (*bucket*) e restituisce il numero del gruppo della riga corrente, da 1 a N. `N` deve essere un intero positivo letterale (non `NULL`); può essere una costante, un parametro `?`, una variabile utente o una variabile locale di una stored routine.

Confronto tra `RANK()` e `DENSE_RANK()` su un insieme di valori `val` con duplicati (tabella `numbers`):

```sql
SELECT
  val,
  ROW_NUMBER() OVER w AS 'row_number',
  RANK()       OVER w AS 'rank',
  DENSE_RANK() OVER w AS 'dense_rank'
FROM numbers
WINDOW w AS (ORDER BY val);
```

```
+------+------------+------+------------+
| val  | row_number | rank | dense_rank |
+------+------------+------+------------+
|    1 |          1 |    1 |          1 |
|    1 |          2 |    1 |          1 |
|    2 |          3 |    3 |          2 |
|    3 |          4 |    4 |          3 |
|    3 |          5 |    4 |          3 |
|    3 |          6 |    4 |          3 |
|    4 |          7 |    7 |          4 |
|    4 |          8 |    7 |          4 |
|    5 |          9 |    9 |          5 |
+------+------------+------+------------+
```

`CUME_DIST()` e `PERCENT_RANK()` sugli stessi valori:

```sql
SELECT
  val,
  ROW_NUMBER()   OVER w AS 'row_number',
  CUME_DIST()    OVER w AS 'cume_dist',
  PERCENT_RANK() OVER w AS 'percent_rank'
FROM numbers
WINDOW w AS (ORDER BY val);
```

```
+------+------------+--------------------+--------------+
| val  | row_number | cume_dist          | percent_rank |
+------+------------+--------------------+--------------+
|    1 |          1 | 0.2222222222222222 |            0 |
|    1 |          2 | 0.2222222222222222 |            0 |
|    2 |          3 | 0.3333333333333333 |         0.25 |
|    3 |          4 | 0.6666666666666666 |        0.375 |
|    3 |          5 | 0.6666666666666666 |        0.375 |
|    3 |          6 | 0.6666666666666666 |        0.375 |
|    4 |          7 | 0.8888888888888888 |         0.75 |
|    4 |          8 | 0.8888888888888888 |         0.75 |
|    5 |          9 |                  1 |            1 |
+------+------------+--------------------+--------------+
```

`NTILE()` con 2 e 4 gruppi:

```sql
SELECT
  val,
  ROW_NUMBER() OVER w AS 'row_number',
  NTILE(2)     OVER w AS 'ntile2',
  NTILE(4)     OVER w AS 'ntile4'
FROM numbers
WINDOW w AS (ORDER BY val);
```

```
+------+------------+--------+--------+
| val  | row_number | ntile2 | ntile4 |
+------+------------+--------+--------+
|    1 |          1 |      1 |      1 |
|    1 |          2 |      1 |      1 |
|    2 |          3 |      1 |      1 |
|    3 |          4 |      1 |      2 |
|    3 |          5 |      1 |      2 |
|    3 |          6 |      2 |      3 |
|    4 |          7 |      2 |      3 |
|    4 |          8 |      2 |      4 |
|    5 |          9 |      2 |      4 |
+------+------------+--------+--------+
```

## LAG() e LEAD()

```
LAG(expr [, N[, default]]) [null_treatment] over_clause
LEAD(expr [, N[, default]]) [null_treatment] over_clause
```

- `LAG()` restituisce il valore di `expr` calcolato sulla riga che **precede** la corrente di N righe nella partizione; `LEAD()` quello della riga che **segue** di N righe.
- Se non esiste tale riga, il risultato è `default`. Se N o `default` mancano, valgono rispettivamente 1 e `NULL`.
- N deve essere un intero non negativo letterale (se è 0, `expr` è valutata sulla riga corrente); non può essere `NULL` né negativo, e può essere una costante, un parametro `?`, una variabile utente o una variabile locale di una stored routine.
- `null_treatment` è la clausola facoltativa che indica come trattare i `NULL`; MySQL ammette solo `RESPECT NULLS` (il valore predefinito: i `NULL` sono considerati nel calcolo). `IGNORE NULLS` viene riconosciuta dal parser ma produce un errore.

Sono usate spesso per calcolare differenze tra righe adiacenti (tabella `series`):

```sql
SELECT
  t, val,
  LAG(val)        OVER w AS 'lag',
  LEAD(val)       OVER w AS 'lead',
  val - LAG(val)  OVER w AS 'lag diff',
  val - LEAD(val) OVER w AS 'lead diff'
FROM series
WINDOW w AS (ORDER BY t);
```

```
+----------+------+------+------+----------+-----------+
| t        | val  | lag  | lead | lag diff | lead diff |
+----------+------+------+------+----------+-----------+
| 12:00:00 |  100 | NULL |  125 |     NULL |       -25 |
| 13:00:00 |  125 |  100 |  132 |       25 |        -7 |
| 14:00:00 |  132 |  125 |  145 |        7 |       -13 |
| 15:00:00 |  145 |  132 |  140 |       13 |         5 |
| 16:00:00 |  140 |  145 |  150 |       -5 |       -10 |
| 17:00:00 |  150 |  140 |  200 |       10 |       -50 |
| 18:00:00 |  200 |  150 | NULL |       50 |      NULL |
+----------+------+------+------+----------+-----------+
```

Qui `LAG()` e `LEAD()` usano i valori predefiniti (N = 1, `default` = `NULL`): la prima riga non ha una riga precedente e l'ultima non ha una riga successiva, quindi il risultato è `NULL`.

Le due funzioni servono anche a calcolare somme. Con i primi numeri della serie di Fibonacci nella tabella `fib` (`SELECT n FROM fib ORDER BY n` restituisce 1, 1, 2, 3, 5, 8) si può generare il numero successivo e quello ancora dopo:

```sql
SELECT
  n,
  LAG(n, 1, 0)      OVER w AS 'lag',
  LEAD(n, 1, 0)     OVER w AS 'lead',
  n + LAG(n, 1, 0)  OVER w AS 'next_n',
  n + LEAD(n, 1, 0) OVER w AS 'next_next_n'
FROM fib
WINDOW w AS (ORDER BY n);
```

```
+------+------+------+--------+-------------+
| n    | lag  | lead | next_n | next_next_n |
+------+------+------+--------+-------------+
|    1 |    0 |    1 |      1 |           2 |
|    1 |    1 |    2 |      2 |           3 |
|    2 |    1 |    3 |      3 |           5 |
|    3 |    2 |    5 |      5 |           8 |
|    5 |    3 |    8 |      8 |          13 |
|    8 |    5 |    0 |     13 |           8 |
+------+------+------+--------+-------------+
```

I numeri iniziali di Fibonacci si possono generare anche con una common table expression ricorsiva.

## Il frame della finestra

Un **frame** è un sottoinsieme della partizione corrente, definito rispetto alla riga corrente: si muove quindi nella partizione al variare della riga corrente. Definendo un frame dall'inizio della partizione alla riga corrente si calcolano totali progressivi; definendolo come N righe da una parte e dall'altra della riga corrente si calcolano medie mobili.

```sql
SELECT
  time, subject, val,
  SUM(val) OVER (PARTITION BY subject ORDER BY time
                 ROWS UNBOUNDED PRECEDING)
    AS running_total,
  AVG(val) OVER (PARTITION BY subject ORDER BY time
                 ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING)
    AS running_average
FROM observations;
```

```
+----------+---------+------+---------------+-----------------+
| time     | subject | val  | running_total | running_average |
+----------+---------+------+---------------+-----------------+
| 07:00:00 | st113   |   10 |            10 |          9.5000 |
| 07:15:00 | st113   |    9 |            19 |         14.6667 |
| 07:30:00 | st113   |   25 |            44 |         18.0000 |
| 07:45:00 | st113   |   20 |            64 |         22.5000 |
| 07:00:00 | xh458   |    0 |             0 |          5.0000 |
| 07:15:00 | xh458   |   10 |            10 |          5.0000 |
| 07:30:00 | xh458   |    5 |            15 |         15.0000 |
| 07:45:00 | xh458   |   30 |            45 |         20.0000 |
| 08:00:00 | xh458   |   25 |            70 |         27.5000 |
+----------+---------+------+---------------+-----------------+
```

Per `running_average` non esiste una riga di frame prima della prima né dopo l'ultima: `AVG()` calcola la media delle righe disponibili.

Operano sulle righe del frame corrente le funzioni di aggregazione usate come window function e le funzioni non aggregate `FIRST_VALUE()`, `LAST_VALUE()` e `NTH_VALUE()`. Le funzioni seguenti usano invece sempre l'intera partizione: lo standard prevede che non abbiano frame, e MySQL accetta una clausola di frame ma la ignora:

```
CUME_DIST()
DENSE_RANK()
LAG()
LEAD()
NTILE()
PERCENT_RANK()
RANK()
ROW_NUMBER()
```

### FIRST_VALUE(), LAST_VALUE() e NTH_VALUE()

- `FIRST_VALUE(expr)`: valore di `expr` sulla prima riga del frame.
- `LAST_VALUE(expr)`: valore di `expr` sull'ultima riga del frame.
- `NTH_VALUE(expr, N) [from_first_last]`: valore di `expr` sull'N-esima riga del frame; se tale riga non esiste, il risultato è `NULL`. `N` deve essere un intero positivo letterale (non `NULL`). La clausola `from_first_last` è prevista dallo standard, ma MySQL ammette solo `FROM FIRST` (predefinito, il calcolo parte dalla prima riga); `FROM LAST` produce un errore. Per ottenere lo stesso effetto si ordina in senso inverso.

```sql
SELECT
  time, subject, val,
  FIRST_VALUE(val)  OVER w AS 'first',
  LAST_VALUE(val)   OVER w AS 'last',
  NTH_VALUE(val, 2) OVER w AS 'second',
  NTH_VALUE(val, 4) OVER w AS 'fourth'
FROM observations
WINDOW w AS (PARTITION BY subject ORDER BY time
             ROWS UNBOUNDED PRECEDING);
```

```
+----------+---------+------+-------+------+--------+--------+
| time     | subject | val  | first | last | second | fourth |
+----------+---------+------+-------+------+--------+--------+
| 07:00:00 | st113   |   10 |    10 |   10 |   NULL |   NULL |
| 07:15:00 | st113   |    9 |    10 |    9 |      9 |   NULL |
| 07:30:00 | st113   |   25 |    10 |   25 |      9 |   NULL |
| 07:45:00 | st113   |   20 |    10 |   20 |      9 |     20 |
| 07:00:00 | xh458   |    0 |     0 |    0 |   NULL |   NULL |
| 07:15:00 | xh458   |   10 |     0 |   10 |     10 |   NULL |
| 07:30:00 | xh458   |    5 |     0 |    5 |     10 |   NULL |
| 07:45:00 | xh458   |   30 |     0 |   30 |     10 |     30 |
| 08:00:00 | xh458   |   25 |     0 |   25 |     10 |     30 |
+----------+---------+------+-------+------+--------+--------+
```

Ogni funzione usa le righe del frame corrente, che nella definizione mostrata va dalla prima riga della partizione alla riga corrente. Per `NTH_VALUE()` il frame non sempre contiene la riga richiesta: in quel caso il risultato è `NULL`.

### Sintassi del frame

```
frame_clause:
    frame_units frame_extent

frame_units:
    {ROWS | RANGE}

frame_extent:
    {frame_start | frame_between}

frame_between:
    BETWEEN frame_start AND frame_end

frame_start, frame_end: {
    CURRENT ROW
  | UNBOUNDED PRECEDING
  | UNBOUNDED FOLLOWING
  | expr PRECEDING
  | expr FOLLOWING
}
```

- **`ROWS`**: il frame è definito da posizioni di riga iniziale e finale; gli scarti sono differenze di numero di riga rispetto alla riga corrente.
- **`RANGE`**: il frame è definito da un intervallo di valori; gli scarti sono differenze di valore rispetto al valore della riga corrente.
- Si può indicare solo l'inizio del frame (la fine è implicitamente la riga corrente) oppure usare `BETWEEN` per entrambi gli estremi; con `BETWEEN`, `frame_start` non può essere successivo a `frame_end`.

Significato degli estremi:

| Estremo | Significato |
|---|---|
| `CURRENT ROW` | Con `ROWS` è la riga corrente; con `RANGE` sono i peer della riga corrente |
| `UNBOUNDED PRECEDING` | La prima riga della partizione |
| `UNBOUNDED FOLLOWING` | L'ultima riga della partizione |
| `expr PRECEDING` | Con `ROWS`, `expr` righe prima della riga corrente. Con `RANGE`, le righe con valore uguale al valore corrente meno `expr`; se il valore corrente è `NULL`, i peer della riga |
| `expr FOLLOWING` | Con `ROWS`, `expr` righe dopo la riga corrente. Con `RANGE`, le righe con valore uguale al valore corrente più `expr`; se il valore corrente è `NULL`, i peer della riga |

`expr` può essere un parametro `?` (in uno statement preparato), un letterale numerico non negativo o un intervallo temporale nella forma `INTERVAL val unit`, dove `val` è un valore non negativo e `unit` indica l'unità (le unità ammesse sono quelle di `DATE_ADD()`). `RANGE` su un'espressione numerica o temporale richiede un `ORDER BY` su un'espressione, rispettivamente, numerica o temporale. Esempi validi:

```
10 PRECEDING
INTERVAL 5 DAY PRECEDING
5 FOLLOWING
INTERVAL '2:30' MINUTE_SECOND FOLLOWING
```

### Frame predefinito

Se la clausola di frame manca, il frame predefinito dipende dalla presenza di `ORDER BY`:

- **con `ORDER BY`**: il frame va dall'inizio della partizione alla riga corrente, inclusi tutti i peer della riga corrente. Equivale a:

  ```
  RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
  ```
- **senza `ORDER BY`**: il frame comprende tutte le righe della partizione (perché senza `ORDER BY` sono tutte peer). Equivale a:

  ```
  RANGE BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
  ```

Poiché il frame predefinito cambia con la presenza di `ORDER BY`, aggiungerlo per ottenere risultati deterministici può modificare i valori prodotti (per esempio quelli di `SUM()`). Per ottenere gli stessi risultati ma ordinati si indica un frame esplicito, valido con o senza `ORDER BY`.

### Frame e valori NULL

Il significato di un frame può non essere ovvio quando il valore della riga corrente è `NULL`. Esempi:

| Specifica | Frame risultante |
|---|---|
| `ORDER BY X ASC RANGE BETWEEN 10 FOLLOWING AND 15 FOLLOWING` | Parte e termina su `NULL`: include solo le righe con valore `NULL` |
| `ORDER BY X ASC RANGE BETWEEN 10 FOLLOWING AND UNBOUNDED FOLLOWING` | Parte da `NULL` e termina a fine partizione; con `ASC` i `NULL` vengono per primi, quindi è l'intera partizione |
| `ORDER BY X DESC RANGE BETWEEN 10 FOLLOWING AND UNBOUNDED FOLLOWING` | Parte da `NULL` e termina a fine partizione; con `DESC` i `NULL` sono per ultimi, quindi sono solo le righe `NULL` |
| `ORDER BY X ASC RANGE BETWEEN 10 PRECEDING AND UNBOUNDED FOLLOWING` | Parte da `NULL` e termina a fine partizione; con `ASC` è l'intera partizione |
| `ORDER BY X ASC RANGE BETWEEN 10 PRECEDING AND 10 FOLLOWING` | Parte e termina su `NULL`: solo righe `NULL` |
| `ORDER BY X ASC RANGE BETWEEN 10 PRECEDING AND 1 PRECEDING` | Parte e termina su `NULL`: solo righe `NULL` |
| `ORDER BY X ASC RANGE BETWEEN UNBOUNDED PRECEDING AND 10 FOLLOWING` | Parte dall'inizio della partizione e termina sulle righe `NULL`; con `ASC` i `NULL` vengono per primi, quindi sono solo le righe `NULL` |

## Finestre con nome (WINDOW)

Una finestra può essere definita una volta e richiamata per nome nelle clausole `OVER`, tramite la clausola `WINDOW`. Se presente, compare tra `HAVING` e `ORDER BY`:

```
WINDOW window_name AS (window_spec)
    [, window_name AS (window_spec)] ...
```

`window_spec` è lo stesso tipo di specifica che compare tra le parentesi di una `OVER`:

```
window_spec:
    [window_name] [partition_clause] [order_clause] [frame_clause]
```

È utile quando più clausole `OVER` definirebbero la stessa finestra. Query che ripete la definizione:

```sql
SELECT
  val,
  ROW_NUMBER() OVER (ORDER BY val) AS 'row_number',
  RANK()       OVER (ORDER BY val) AS 'rank',
  DENSE_RANK() OVER (ORDER BY val) AS 'dense_rank'
FROM numbers;
```

La stessa query scritta con una finestra con nome:

```sql
SELECT
  val,
  ROW_NUMBER() OVER w AS 'row_number',
  RANK()       OVER w AS 'rank',
  DENSE_RANK() OVER w AS 'dense_rank'
FROM numbers
WINDOW w AS (ORDER BY val);
```

Una finestra con nome facilita anche le prove: basta modificare la definizione nella clausola `WINDOW` anziché più clausole `OVER`.

Se la `OVER` usa la forma `OVER (window_name ...)` anziché `OVER window_name`, la finestra con nome può essere estesa con altre clausole. Nell'esempio la finestra `w` definisce il partizionamento, mentre le `OVER` la modificano con ordinamenti diversi:

```sql
SELECT
  DISTINCT year, country,
  FIRST_VALUE(year) OVER (w ORDER BY year ASC) AS first,
  FIRST_VALUE(year) OVER (w ORDER BY year DESC) AS last
FROM sales
WINDOW w AS (PARTITION BY country);
```

Una `OVER` può solo **aggiungere** proprietà a una finestra con nome, non modificarle: se la definizione contiene già una proprietà di partizione, ordinamento o frame, la `OVER` che la richiama non può specificare la stessa proprietà, altrimenti si ha un errore.

```sql
-- Ammesso: le proprietà sono di tipo diverso
OVER (w ORDER BY country)
... WINDOW w AS (PARTITION BY country)

-- Non ammesso: PARTITION BY è già presente nella finestra con nome
OVER (w PARTITION BY year)
... WINDOW w AS (PARTITION BY country)
```

La definizione di una finestra con nome può a sua volta iniziare con un altro `window_name`: sono ammessi riferimenti in avanti e all'indietro, ma non cicli.

```sql
-- Ammesso: riferimenti in avanti e all'indietro, senza cicli
WINDOW w1 AS (w2), w2 AS (), w3 AS (w1)

-- Non ammesso: contiene un ciclo
WINDOW w1 AS (w2), w2 AS (w3), w3 AS (w1)
```

## Restrizioni

- Lo standard SQL vieta di usare le window function in `UPDATE` e `DELETE` per aggiornare le righe; è invece permesso usarle in una subquery di questi statement per selezionare le righe.
- MySQL non supporta: la sintassi `DISTINCT` nelle window function aggregate; le window function annidate; gli estremi di frame dinamici che dipendono dal valore della riga corrente.
- Il parser riconosce, ma poi segnala con un errore, questi costrutti: l'unità di frame `GROUPS` (sono supportate solo `ROWS` e `RANGE`); la clausola `EXCLUDE` della specifica del frame; `IGNORE NULLS` (è supportato solo `RESPECT NULLS`); `FROM LAST` (è supportato solo `FROM FIRST`).
- Una singola `SELECT` supporta al massimo 127 finestre. Una query può contenere più `SELECT`, ciascuna con il proprio limite di 127. Il numero di finestre distinte è la somma delle finestre con nome e di quelle implicite specificate nella `OVER` di ogni window function. Query con un numero molto elevato di finestre possono richiedere di aumentare la dimensione predefinita dello stack dei thread (variabile di sistema `thread_stack`).
