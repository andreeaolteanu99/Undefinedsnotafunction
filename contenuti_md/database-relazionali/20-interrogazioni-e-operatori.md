# Interrogazioni e operatori

Le interrogazioni (*query*) sono lo strumento con cui si estraggono i dati da un database. In questo modulo si usano le tabelle `studenti`, `libro` e `impiegati` come esempi.

## Query di base

Il comando `SELECT` visualizza i record inseriti in una tabella. Si possono elencare i campi desiderati oppure usare il carattere jolly `*` per selezionare tutte le colonne:

```sql
SELECT field1, field2, field3 FROM tableName;
SELECT * FROM tableName;
```

## ORDER BY

`ORDER BY` ordina i risultati di una query. È seguita dal campo (o dai campi) su cui si basa l'ordinamento. L'ordine predefinito è crescente (`ASC`).

```sql
SELECT *
FROM studenti
ORDER BY cognome;
```

Con `DESC` l'ordinamento è decrescente:

```sql
SELECT *
FROM studenti
ORDER BY cognome DESC;
```

Per ordinare per cognome in senso decrescente e, a parità di cognome, per età in senso crescente:

```sql
SELECT *
FROM studenti
ORDER BY cognome DESC, eta;
```

## LIMIT

`LIMIT` definisce il numero massimo di record da visualizzare. Accetta due argomenti: il primo, `offset`, è opzionale e indica l'indice da cui partire; il secondo indica quanti record mostrare.

```sql
SELECT *
FROM tableName
ORDER BY field
LIMIT {[offset,] row_count | row_count OFFSET offset};
```

Per mostrare solo i primi 10 record della tabella `studenti`:

```sql
SELECT *
FROM studenti
ORDER BY cognome
LIMIT 10;
```

Per mostrare 10 record a partire dall'undicesimo si ricordi che l'indice parte da 0: l'undicesimo record ha indice 10.

```sql
SELECT *
FROM studenti
ORDER BY cognome
LIMIT 10 , 10;    -- equivalente a LIMIT 10 OFFSET 10, alternativa più leggibile
```

## WHERE

`WHERE` filtra i risultati di una query, mostrando solo i record che soddisfano la condizione imposta. La condizione si esprime con gli operatori. Ad esempio, per selezionare nome e cognome degli studenti di genere maschile:

```sql
SELECT nome, cognome
FROM studenti
WHERE genere = 'm';
```

## Operatori

| Categoria | Operatori |
|---|---|
| Confronto | `=`, `<>`, `!=`, `>`, `>=`, `<`, `<=` |
| Logici | `AND`, `OR`, `NOT` |
| Confronto avanzato | `IN`, `NOT IN`, `BETWEEN`, `NOT BETWEEN`, `IS NULL`, `IS NOT NULL`, `LIKE`, `NOT LIKE`, `REGEXP` |
| Matematici | `+`, `-`, `*`, `/`, `%` |

### Operatori di confronto

| Operatore | Descrizione |
|---|---|
| `=` | Uguale |
| `<>` | Diverso |
| `!=` | Diverso |
| `>` | Maggiore |
| `>=` | Maggiore o uguale |
| `<` | Minore |
| `<=` | Minore o uguale |

Esempi:

```sql
SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE genere = 'f'
ORDER BY cognome, nome;

SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE citta <> 'torino'
ORDER BY cognome, nome;

SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE data_nascita >= '1989-12-31'
ORDER BY data_nascita;
```

### Operatori logici: AND e OR

Con `AND` **tutte** le condizioni devono essere vere:

```sql
SELECT field(s)
FROM tableName
WHERE condition1 AND condition2 AND condition3;
```

```sql
SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE genere = 'm' AND provincia = 'to';
```

La query filtra gli studenti maschi della provincia di Torino.

Con `OR` **almeno una** delle condizioni deve essere vera:

```sql
SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE genere = 'm' OR provincia = 'to';
```

La query filtra gli studenti maschi e gli studenti della provincia di Torino (tra i quali possono esserci anche studentesse).

**Attenzione alla precedenza:** `AND` ha precedenza su `OR`, quindi conviene usare le parentesi per una migliore leggibilità. Senza parentesi la query è potenzialmente ambigua:

```sql
SELECT * FROM studenti
WHERE cognome = 'verdi' OR cognome = 'rossi'
AND provincia = 'to';   -- AND ha precedenza
```

Con le parentesi l'ordine di valutazione è esplicito:

```sql
SELECT * FROM studenti
WHERE cognome = 'verdi' OR (cognome = 'rossi'
AND provincia = 'to');   -- AND ha precedenza
```

Esempio con più condizioni:

```sql
SELECT * FROM studenti
WHERE (cognome = 'verdi' OR cognome = 'rossi')
AND (provincia = 'to' OR provincia = 'al');
```

### Operatore logico NOT

`NOT` nega le condizioni indicate.

```sql
-- studenti il cui genere non è 'm'
SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE NOT genere = 'm';

-- studenti il cui genere non è 'm' e la cui provincia è 'to'
SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE NOT genere = 'm' AND provincia = 'to';

-- studenti il cui genere non è 'm' e la cui provincia non è 'to'
SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE NOT genere = 'm' AND NOT provincia = 'to';
```

Per negare una o più condizioni è preferibile usare `<>` o `!=`: `NOT` può confondere e rendere la query meno leggibile.

### IN e NOT IN

`IN` permette di selezionare i record indicando più valori di campo. Lo stesso risultato si ottiene con `OR`, ma diventa scomodo quando i valori da confrontare sono molti.

```sql
SELECT nome, cognome, email, data_nascita, provincia
FROM studenti
WHERE provincia IN ('to','cn','at','no');
```

`NOT IN` funziona in modo analogo ma mostra i record che **non** contengono i valori elencati:

```sql
SELECT nome, cognome, email, data_nascita, provincia
FROM studenti
WHERE provincia NOT IN ('to','cn','at','no');
```

**Attenzione:** `NOT IN` non considera i valori `NULL`; per includerli serve una condizione aggiuntiva.

### BETWEEN e NOT BETWEEN

`BETWEEN` seleziona un intervallo di valori, con estremi **inclusi**. I valori possono essere numeri, testo o date.

```sql
SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE data_nascita BETWEEN '1985-01-01' AND '1994-12-31';
```

**Attenzione:** `NOT BETWEEN` non considera i valori `NULL`.

### IS NULL e IS NOT NULL

`IS NULL` mostra i record che non hanno un valore impostato per un campo; `IS NOT NULL` mostra quelli che ce l'hanno.

```sql
SELECT nome, cognome, email, data_nascita
FROM studenti
WHERE data_nascita IS NULL;
```

Questi operatori permettono di individuare i record che hanno bisogno di informazioni aggiuntive.

### LIKE e NOT LIKE

`LIKE` permette ricerche testuali con *pattern matching*. **Attenzione:** `NOT LIKE` non considera i valori `NULL`.

```sql
SELECT * FROM studenti WHERE cognome LIKE 'v%';
SELECT * FROM studenti WHERE nome LIKE '%a';
SELECT * FROM studenti WHERE indirizzo LIKE 'via %';
SELECT * FROM studenti WHERE email LIKE '%gmail.com';
SELECT * FROM studenti WHERE nome LIKE 'paol_';
SELECT * FROM studenti WHERE nome LIKE '_a%';
```

La differenza tra le query dipende dalla posizione del carattere `%`, che significa «qualsiasi sequenza di caratteri dopo» oppure «prima». Il carattere `_` indica invece **un solo** carattere.

| Wildcard | Descrizione |
|---|---|
| `%` | sostituisce zero o più caratteri |
| `_` | sostituisce un singolo carattere |
| `[elenco caratteri]` | pattern di caratteri da trovare (con wildcard) |

Non bisogna abusare dei caratteri jolly: i criteri di ricerca che iniziano con un carattere jolly sono quelli con i tempi di elaborazione più lunghi.

### REGEXP

`REGEXP_LIKE()` (di cui `REGEXP` e `RLIKE` sono sinonimi) è un operatore più potente di `LIKE`, perché consente di usare molti più simboli per ricerche complesse.

```sql
SELECT * FROM studenti WHERE REGEXP_LIKE(nome,'ra');
SELECT * FROM studenti WHERE nome REGEXP 'ra';
SELECT * FROM studenti WHERE nome REGEXP '^mar';        -- inizia con 'mar'
SELECT * FROM studenti WHERE nome REGEXP 'co$';         -- finisce con 'co'
SELECT * FROM studenti WHERE nome REGEXP 'mar|ara|ola'; -- contiene una delle alternative
```

I simboli si possono combinare:

```sql
SELECT * FROM studenti WHERE nome REGEXP '^mar|ara|co$';
SELECT * FROM studenti WHERE nome REGEXP '^(mar|ara)|co$';  -- comincia per 'mar' o 'ara' o finisce con 'co'
```

Combinazioni di pattern con classi di caratteri:

```sql
SELECT * FROM studenti WHERE nome REGEXP '[mcp]a';
SELECT * FROM studenti WHERE nome REGEXP 'a[ero]';
SELECT * FROM studenti WHERE nome REGEXP 'l[ao]$';
SELECT * FROM studenti WHERE nome REGEXP '^[a-m]';   -- oppure '^[n-z]'
```

Approfondimenti:

- https://dev.mysql.com/doc/refman/8.0/en/regexp.html#operator_regexp
- https://dev.mysql.com/doc/refman/8.0/en/regexp.html#regexp-syntax

### Operatori matematici

MySQL supporta i classici operatori aritmetici:

- `+` addizione
- `-` sottrazione
- `*` moltiplicazione
- `/` divisione
- `%` modulo (resto della divisione tra due numeri)

Sono utili, ad esempio, per svolgere calcoli all'interno di una `SELECT`, come la sottrazione di due campi:

```sql
SELECT (field1 - field2)
FROM tableName
[WHERE condition(s)];
```

Si possono anche eseguire calcoli direttamente con `SELECT`:

```sql
SELECT 6 / 2 ;          -- 3
SELECT 35 % 3 ;         -- 2
SELECT (35 / 3) * 2 ;   -- 23.3334
```

## Campi calcolati al volo

Con `SELECT` si possono aggiungere alla query campi **calcolati**, cioè risultati di operazioni algebriche su campi esistenti. La query seguente restituisce il titolo del libro, il prezzo corrente e il prezzo aumentato del 10%:

```sql
SELECT titolo, prezzo, prezzo * 1.1
FROM libro;
```

Gli operatori aritmetici permettono così di eseguire calcoli su ogni riga del risultato.

## Colonne generate

Una **colonna generata** è una colonna di una tabella il cui valore non può essere impostato esplicitamente con un'istruzione DML. Il valore è invece generato automaticamente da un'espressione, che può basarsi sui valori di altre colonne della tabella oppure richiamare funzioni incorporate o funzioni definite dall'utente (UDF). Le colonne generate sono dette anche colonne calcolate o colonne virtuali.

Esistono due tipi di colonne generate:

- **`STORED`** (o *persistent*): il valore è effettivamente memorizzato nella tabella;
- **`VIRTUAL`**: il valore non viene memorizzato, ma calcolato dinamicamente quando si interroga la tabella. È l'impostazione predefinita.

### Sintassi

```sql
column_name data_type [GENERATED ALWAYS] AS
( <expression> )
[VIRTUAL | STORED] [NOT NULL | NULL] [UNIQUE [KEY]] [PRIMARY KEY] [COMMENT <text>]
```

Esempio: un campo generato che contiene nome e cognome dello studente:

```sql
ALTER TABLE studente ADD fullName VARCHAR(255) AS (CONCAT(nome,' ',cognome))
AFTER cognome;
```

Esempio: un campo generato che calcola il prezzo del libro IVA inclusa:

```sql
ALTER TABLE libro
ADD prezzo_iva DECIMAL(6,2) GENERATED ALWAYS AS (prezzo * 1.10) STORED
AFTER prezzo;
```

Approfondimento: https://dev.mysql.com/doc/refman/8.0/en/create-table-generated-columns.html

### Limiti sulle espressioni

- Sono consentiti valori letterali, funzioni integrate **deterministiche** e operatori. Una funzione è deterministica se, a parità di dati nelle tabelle, più invocazioni producono lo stesso risultato indipendentemente dall'utente connesso. Non sono deterministiche, ad esempio, `CONNECTION_ID()`, `CURRENT_USER()`, `NOW()`, `CURDATE()`.
- Non sono consentite subquery.
- Una colonna generata può fare riferimento ad altre colonne generate, ma solo a quelle definite prima nella tabella; può invece fare riferimento a qualsiasi colonna di base (non generata), indipendentemente dalla posizione.
- L'attributo `AUTO_INCREMENT` non può essere usato in una definizione di colonna generata, e una colonna `AUTO_INCREMENT` non può essere usata come colonna di base.
- Se la valutazione dell'espressione provoca un troncamento o fornisce un input errato a una funzione, l'istruzione `CREATE TABLE` termina con un errore e l'operazione DDL viene rifiutata.

La maggior parte delle espressioni deterministiche e delle funzioni integrate è supportata, ma alcune funzioni non possono essere usate per motivi tecnici. In tal caso si ottiene un errore simile a:

```text
ERROR 1901 (HY000): Function or expression 'dayname()' cannot be used in the GENERATED
ALWAYS AS clause of `v`
```

Esempio di espressione **non** utilizzabile, perché usa la funzione non deterministica `CURDATE()`:

```sql
ALTER TABLE studenti ADD eta TINYINT AS (TIMESTAMPDIFF(YEAR,data_nascita,CURDATE()))
VIRTUAL;
```
