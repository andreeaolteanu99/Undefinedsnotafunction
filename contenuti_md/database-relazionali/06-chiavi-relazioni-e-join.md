# Chiavi, relazioni e JOIN

In SQL le chiavi primarie e le chiavi esterne servono a stabilire relazioni tra le tabelle.

## Chiave primaria

Una **chiave primaria** (*primary key*) è una colonna, o un insieme di colonne, che identifica in modo univoco ogni record (riga) di una tabella. Questo vincolo garantisce che nessun record della tabella abbia lo stesso valore di chiave primaria, ed è per questo che una tabella può avere **una sola** chiave primaria. I valori della colonna della chiave primaria non possono inoltre essere `NULL`, quindi hanno sempre un valore valido.

In PostgreSQL, per rendere una colonna chiave primaria della tabella basta aggiungere `PRIMARY KEY` dopo il tipo di dato:

```sql
column_name data_type PRIMARY KEY
```

Esempio con una tabella `students`:

```sql
CREATE TABLE students (
  student_id SERIAL PRIMARY KEY,
  name VARCHAR(100)
);
```

Ogni studente ha un proprio `student_id`, che è la chiave primaria della tabella. Il tipo `SERIAL` è utile perché assicura che `student_id` abbia sempre un valore univoco.

### Chiave primaria composta

Una **chiave primaria composta** (*composite primary key*) serve quando una tabella non ha una singola colonna univoca per identificare la riga. In questo caso si usa come chiave primaria una combinazione di due o più colonne che, insieme, sono univoche. Le colonne della chiave composta si indicano alla creazione della tabella:

```sql
CREATE TABLE table_name (
  column1 data_type column_constraint,
  column2 data_type column_constraint,
  column3 data_type column_constraint,
  ...
  PRIMARY KEY (column1, column2)
);
```

Si consideri una tabella con le colonne `student_id` e `course_id` che indica quali studenti sono iscritti ai vari corsi. Ogni studente è iscritto a più corsi e ogni corso ha più studenti iscritti, quindi nessuna delle due colonne è univoca; però lo stesso studente non può essere iscritto allo stesso corso più di una volta. La combinazione delle due colonne può quindi essere la chiave primaria:

```sql
CREATE TABLE course_enrollments (
  student_id INT,
  course_id INT,
  ...
  PRIMARY KEY (student_id, course_id)
);
```

> *Integrazione editoriale:* nel sorgente la riga `PRIMARY KEY (student_id, course_id)` è seguita da una virgola, qui rimossa: in SQL l'ultima voce della definizione di una tabella non deve terminare con la virgola. I puntini `...` indicano eventuali altre colonne omesse.

Le chiavi primarie sono essenziali per garantire unicità e integrità dei dati, per ottimizzare il recupero dei dati e per stabilire relazioni con altre tabelle.

## Chiave esterna

Una **chiave esterna** (*foreign key*) è una colonna (o un insieme di colonne) di una tabella che fa riferimento alla chiave primaria di un'altra tabella. Una tabella può avere più chiavi esterne.

Nell'esempio seguente ci sono due tabelle, `customers` e `orders`:

```sql
CREATE TABLE customers (
  customer_id SERIAL PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  ...
);

CREATE TABLE orders (
  order_id SERIAL PRIMARY KEY,
  customer_id INTEGER,
  ...
  FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);
```

La chiave primaria di `customers` è `customer_id`, quella di `orders` è `order_id`. Nella tabella `orders` c'è però anche una colonna `customer_id`: serve a creare la relazione tra le due tabelle, perché ogni ordine conserva l'ID del cliente che lo ha effettuato. Per creare la relazione, la colonna `customer_id` di `orders` viene resa chiave esterna che fa riferimento alla colonna `customer_id` di `customers`:

```sql
FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
```

I valori di una colonna di chiave esterna devono corrispondere ai valori della chiave primaria della tabella referenziata oppure essere `NULL` (se la chiave esterna ammette `NULL`). Facendo corrispondere esattamente queste colonne nelle due tabelle, chiavi primarie ed esterne impediscono la creazione di record «orfani», cioè record che fanno riferimento a un record inesistente in un'altra tabella.

### Perché sono importanti

Chiavi primarie ed esterne sono fondamentali nei database relazionali: costituiscono l'aspetto «relazionale» di questi database e permettono di modellare i dati del mondo reale in modo accurato.

## Tipi di relazioni

L'aspetto «relazionale» dei database relazionali deriva dal fatto che i record di tabelle diverse possono avere diversi tipi di relazione. Le relazioni principali sono cinque:

- uno-a-uno (*one-to-one*);
- uno-a-molti (*one-to-many*);
- molti-a-uno (*many-to-one*);
- molti-a-molti (*many-to-many*);
- auto-referenziate (*self-referencing*), dette anche ricorsive.

### Uno-a-uno

Due tabelle hanno una relazione **uno-a-uno** quando ogni record della prima tabella può essere associato al massimo a un record della seconda, e viceversa. Se per esempio un'azienda assegna un solo veicolo a ciascun dipendente, il database può avere una tabella `employees` e una tabella `vehicles`, in cui ogni record di dipendente corrisponde a uno e un solo record di veicolo.

### Uno-a-molti e molti-a-uno

Nelle relazioni **uno-a-molti** un record di una tabella può essere associato a uno o più record di un'altra tabella. Con una tabella `customers` e una tabella `orders`, ogni cliente può essere associato a uno o più ordini, ma ogni ordine può essere associato a un solo cliente.

La relazione **molti-a-uno** è la stessa vista dalla prospettiva opposta: uno o più ordini possono essere associati a un cliente.

### Molti-a-molti

Nelle relazioni **molti-a-molti** un record di una tabella può essere associato a più record di un'altra tabella e viceversa. Si consideri il database di una biblioteca con, per semplicità, due sole tabelle: `books` e `authors`. Un autore può scrivere più libri e un libro può essere scritto da più autori.

Implementare questo tipo di relazione è un po' più complesso, perché il modello relazionale di base non supporta direttamente le relazioni molti-a-molti. Si crea di solito una **tabella intermedia** (*junction table*), che risolve il limite trasformando la relazione molti-a-molti in due relazioni uno-a-molti: una tra la prima tabella e la tabella intermedia, l'altra tra la seconda tabella e la tabella intermedia.

Il nome della tabella intermedia è di solito una combinazione delle entità; per `books` e `authors` si può chiamare `books_authors`. Nella tabella si associano gli autori ai loro libri con due colonne: una per l'ID dell'autore (`author_id`) e una per l'ID del libro (`book_id`). Sono chiavi esterne che fanno riferimento alle rispettive chiavi primarie nelle tabelle `authors` e `books`.

Con questa tabella si possono interrogare tutti gli autori di un dato libro o tutti i libri scritti da un dato autore. Usare una tabella intermedia semplifica le query, previene la ridondanza e semplifica lo schema del database.

### Relazioni auto-referenziate

Le relazioni **auto-referenziate** (*self-referencing*, o ricorsive) si hanno quando i record di una tabella possono essere collegati ad altri record della stessa tabella.

Comprendere queste relazioni è essenziale per progettare e modellare database complessi ed efficienti.

## I JOIN

Anche se i database relazionali organizzano i dati in tabelle separate, le operazioni `JOIN` di SQL permettono di combinare informazioni correlate di più tabelle per interrogare i dati.

Le varianti sono:

- `INNER JOIN`
- `FULL OUTER JOIN`
- `LEFT OUTER JOIN`
- `RIGHT OUTER JOIN`
- `SELF JOIN`
- `CROSS JOIN`

### Tabelle di esempio

La tabella `products` contiene ID, nome, categoria, prezzo e origine dei prodotti:

```sql
| product_id | product_name     | category    | price (USD) | origin        |
| ---------- | ---------------- | ----------- | ----------- | ------------- |
| 1          | Ice Cream        | Food        | 2.50        | India         |
| 2          | Pizza Margherita | Food        | 12.00       | Italy         |
| 3          | Sushi            | Food        | 18.75       | Japan         |
| 4          | T-Shirt          | Clothing    | 25.00       | USA           |
| 5          | Jeans            | Clothing    | 60.00       | Argentina     |
| 6          | Coffee           | Beverages   | 35.00       | France        |
| 7          | Juice            | Beverages   | 5.00        | Colombia      |
```

La tabella `sales` contiene ID della vendita, ID del prodotto, quantità e data della vendita:

```sql
| sale_id | product_id | quantity | sale_date  |
| ------- | ---------- | -------- | ---------- |
| 101     | 1          | 2        | 2025-07-18 |
| 102     | 2          | 3        | 2025-02-13 |
| 103     | 6          | 10       | 2025-06-08 |
| 104     | 5          | 8        | 2025-01-10 |
| 105     | 2          | 1        | 2025-05-15 |
```

### `INNER JOIN`

Un `INNER JOIN` filtra il risultato includendo solo le righe in cui i valori delle colonne di join indicate sono uguali in entrambe le tabelle. In pratica restituisce l'intersezione dei dati.

[GRAFICO / IMMAGINE: diagramma di Venn dell'INNER JOIN, solo l'intersezione evidenziata]

```sql
SELECT *
FROM products
INNER JOIN sales
  ON products.product_id = sales.product_id;
```

Vengono prese solo le righe con lo stesso `product_id` in entrambe le tabelle: un prodotto assente dalla tabella `sales` o da `products` non viene incluso. Risultato:

```sql
product_id | product_name     | category  | price | origin    | sale_id | product_id | quantity | sale_date
---------- | ---------------- | --------- |-------|-----------|---------|------------|----------|------------
     1     | Ice Cream        | Food      |  2.50 | India     |     101 |          1 |        2 | 2025-07-18
     2     | Pizza Margherita | Food      | 12.00 | Italy     |     102 |          2 |        3 | 2025-02-13
     2     | Pizza Margherita | Food      | 12.00 | Italy     |     105 |          2 |        1 | 2025-05-15
     5     | Jeans            | Clothing  | 60.00 | Argentina |     104 |          5 |        8 | 2025-01-10
     6     | Coffee           | Beverages | 35.00 | France    |     103 |          6 |       10 | 2025-06-08
```

Si vedono solo i prodotti venduti. `'Pizza Margherita'` è presente in `sales` con `product_id` uguale a `2`, quindi compare nel risultato; le `'T-Shirt'` (`product_id` `4`) non sono state vendute, non sono presenti in entrambe le tabelle e quindi sono escluse. Il join unisce due o più tabelle in una sola, perciò si vedono tutte le colonne di entrambe, compresa `product_id` due volte.

### `FULL OUTER JOIN`

Un `FULL OUTER JOIN` restituisce tutte le righe di entrambe le tabelle. Se c'è corrispondenza nelle colonne indicate, i dati vengono combinati e si ottengono tutte le colonne del record corrispondente; se non c'è corrispondenza in una delle due tabelle, le colonne mancanti sono riempite con valori `NULL`.

[GRAFICO / IMMAGINE: diagramma di Venn del FULL OUTER JOIN, entrambi gli insiemi evidenziati]

```sql
SELECT *
FROM products
FULL OUTER JOIN sales
  ON products.product_id = sales.product_id;
```

```sql
product_id | product_name     | category  | price | origin    | sale_id | product_id | quantity | sale_date
---------- | ---------------- | --------- |-------|-----------|---------|------------|----------|------------
         1 | Ice Cream        | Food      |  2.50 | India     |     101 |          1 |        2 | 2025-07-18
         2 | Pizza Margherita | Food      | 12.00 | Italy     |     102 |          2 |        3 | 2025-02-13
         3 | Sushi            | Food      | 18.75 | Japan     |         |            |          |
         4 | T-Shirt          | Clothing  | 25.00 | USA       |         |            |          |
         5 | Jeans            | Clothing  | 60.00 | Argentina |     104 |          5 |        8 | 2025-01-10
         6 | Coffee           | Beverages | 35.00 | France    |     103 |          6 |       10 | 2025-06-08
         7 | Juice            | Beverages |  5.00 | Colombia  |         |            |          |
         2 | Pizza Margherita | Food      | 12.00 | Italy     |     105 |          2 |        1 | 2025-05-15
```

`'Pizza Margherita'` ha tutti i dati, comprese le colonne di `sales`, perché c'è corrispondenza. `'T-Shirt'` ha invece colonne vuote (`NULL`) perché in `sales` non è stata trovata alcuna corrispondenza (il prodotto non è stato venduto).

### `LEFT OUTER JOIN`

Un `LEFT OUTER JOIN` restituisce tutti i record della tabella di sinistra e, per ciascuna riga, le informazioni corrispondenti della tabella di destra. Se non c'è corrispondenza, le colonne della tabella di destra sono riempite con `NULL`.

[GRAFICO / IMMAGINE: diagramma di Venn del LEFT OUTER JOIN, insieme di sinistra evidenziato]

```sql
SELECT *
FROM products
LEFT JOIN sales
  ON products.product_id = sales.product_id;
```

```sql
product_id | product_name     | category  | price | origin    | sale_id | product_id | quantity | sale_date
---------- | ---------------- | --------- |-------|-----------|---------|------------|----------|------------
         1 | Ice Cream        | Food      |  2.50 | India     |     101 |          1 |        2 | 2025-07-18
         2 | Pizza Margherita | Food      | 12.00 | Italy     |     102 |          2 |        3 | 2025-02-13
         3 | Sushi            | Food      | 18.75 | Japan     |         |            |          |
         4 | T-Shirt          | Clothing  | 25.00 | USA       |         |            |          |
         5 | Jeans            | Clothing  | 60.00 | Argentina |     104 |          5 |        8 | 2025-01-10
         6 | Coffee           | Beverages | 35.00 | France    |     103 |          6 |       10 | 2025-06-08
         7 | Juice            | Beverages |  5.00 | Colombia  |         |            |          |
         2 | Pizza Margherita | Food      | 12.00 | Italy     |     105 |          2 |        1 | 2025-05-15
```

In questo caso il risultato coincide con quello del `FULL OUTER JOIN`, perché include tutte le righe della prima tabella, `products`.

### `RIGHT OUTER JOIN`

Un `RIGHT OUTER JOIN` è molto simile, ma restituisce tutti i record della tabella di destra e, per ciascuna riga, le informazioni corrispondenti della tabella di sinistra. Se non c'è corrispondenza, le colonne della tabella di sinistra sono riempite con `NULL`.

[GRAFICO / IMMAGINE: diagramma di Venn del RIGHT OUTER JOIN, insieme di destra evidenziato]

```sql
SELECT *
FROM products
RIGHT JOIN sales
  ON products.product_id = sales.product_id;
```

```sql
product_id | product_name     | category  | price | origin    | sale_id | product_id | quantity | sale_date
---------- | ---------------- | --------- |-------|-----------|---------|------------|----------|------------
         1 | Ice Cream        | Food      |  2.50 | India     |     101 |          1 |        2 | 2025-07-18
         2 | Pizza Margherita | Food      | 12.00 | Italy     |     102 |          2 |        3 | 2025-02-13
         6 | Coffee           | Beverages | 35.00 | France    |     103 |          6 |       10 | 2025-06-08
         5 | Jeans            | Clothing  | 60.00 | Argentina |     104 |          5 |        8 | 2025-01-10
         2 | Pizza Margherita | Food      | 12.00 | Italy     |     105 |          2 |        1 | 2025-05-15
```

Il risultato ha meno righe perché prende tutti i record della tabella di destra (qui `sales`), che ha meno righe di `products`. Se trova una corrispondenza in `products`, ne riporta i dati; altrimenti le colonne sono `NULL`. In questo caso ogni prodotto venduto ha un record in `products`, quindi i dati sono completi.

### `SELF JOIN`

Un `SELF JOIN` unisce una tabella con se stessa: si può immaginare come l'unione di due copie della stessa tabella. È utile per confrontare righe diverse all'interno della stessa tabella.

### `CROSS JOIN`

Un `CROSS JOIN`, detto anche prodotto cartesiano (*Cartesian Join*), unisce ogni riga della prima tabella con ogni riga della seconda, generando tutte le possibili combinazioni di righe. Non richiede alcuna condizione per unire le tabelle.

### Perché usare i JOIN

Le operazioni `JOIN` sono fondamentali per lavorare con SQL: scegliendo quella giusta si ottengono i dati di cui si ha bisogno nel modo più efficiente possibile.
