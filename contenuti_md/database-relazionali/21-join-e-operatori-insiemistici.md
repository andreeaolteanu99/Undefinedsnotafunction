# JOIN e operatori insiemistici

## Esempio guida: il database «Corsi»

Gli esempi di questo modulo usano il database di una piattaforma web per l'acquisto di corsi.

**Requisiti.**

- Gli utenti (studenti) devono essere registrati sulla piattaforma; per registrarsi servono nome, cognome ed email. Si memorizza anche la data di registrazione.
- Gli studenti possono acquistare molti corsi, quindi i corsi sono a pagamento. Si memorizza anche la data di acquisto.
- Il prezzo del corso può variare nel tempo.
- I corsi si riferiscono a materie come Java, Basi di programmazione, HTML, CSS, CMS, JavaScript, React, PHP…
- Ogni corso è tenuto da un docente; un docente può insegnare in più corsi.

### Modello concettuale

Il diagramma E-R individua quattro entità:

- `DOCENTE` (id, nome, cognome, email);
- `CORSO` (id, titolo, prezzo, docente_id);
- `UTENTE` (id, nome, cognome, email, data_registrazione);
- `Insegnare`: associazione 1-N tra docente e corso;
- `Acquistare/Iscrivere`: associazione N-N tra utente e corso, con gli attributi `prezzo` e `data_acquisto`.

[GRAFICO / IMMAGINE: diagramma E-R del database Corsi (e rappresentazione UML equivalente) — entità DOCENTE, CORSO, UTENTE; associazioni Insegnare (1-N) e Acquistare/Iscrivere (N-N)]

### Modello logico

Nel modello logico le associazioni diventano tabelle e chiavi:

- `DOCENTI` (PK `id`, `nome`, `cognome`, `email`);
- `CORSI` (PK `id`, `titolo`, `prezzo`, FK `docente_id`);
- `UTENTI` (PK `id`, `nome`, `cognome`, `email`, `data_registrazione`);
- `ISCRIZIONI` (FK + PK `corso_id`, FK + PK `studente_id`, `prezzo`, `data_acquisto`): l'associazione molti a molti si realizza con una tabella intermedia la cui chiave primaria è composta dalle due chiavi esterne.

[GRAFICO / IMMAGINE: schema logico con simbologia delle relazioni uno a uno, uno a molti e molti a molti — tabelle DOCENTI, CORSI, ISCRIZIONI, UTENTI]

### Dati di esempio

**UTENTI**

| id | cognome | nome | email |
|---|---|---|---|
| 1 | Esposito | Giuseppe | esposito.g@icloud.com |
| 2 | Pautasso | Carlo | cpautasso@gmail.com |
| 3 | Piras | Efisio | efpiras@gmail.com |
| 4 | Conti | Renzo | conti.renzo@icloud.com |
| 5 | Rigon | Paolo | prigon@gmail.com |

**ISCRIZIONI**

| corso_id | studente_id | prezzo | data |
|---|---|---|---|
| 1 | 1 | 180.00 | 22/9/2022 |
| 1 | 2 | 180.00 | 23/9/2022 |
| 3 | 1 | 300.00 | 25/9/2022 |
| 2 | 3 | 120.00 | 28/9/2022 |

**DOCENTI**

| id | cognome | nome | email |
|---|---|---|---|
| 1 | Rossi | Mario | rossi.mario@icloud.com |
| 2 | Verdi | Paola | verdi.paola@gmail.com |
| 3 | Bruni | Marco | bruni.marco@gmail.com |
| 4 | Bianchi | Daniele | bianchi.daniele@icloud.com |

**CORSI**

| id | titolo | prezzo | docente_id |
|---|---|---|---|
| 1 | Php | 200.00 | 4 |
| 2 | Javascript | 120.00 | 2 |
| 3 | Java | 300.00 | 4 |

Il prezzo in `ISCRIZIONI` è quello pagato al momento dell'acquisto, e può quindi differire dal prezzo corrente in `CORSI`.

Il campo `docente_id` della tabella `CORSI` è la **chiave esterna** e `id` della tabella `DOCENTI` è il **campo chiave** a cui si lega. Il *join* tra le due tabelle abbina a ogni corso il docente il cui `id` coincide con `docente_id`:

| id | titolo | prezzo | docente_id | id | cognome | nome | email |
|---|---|---|---|---|---|---|---|
| 1 | Php | 200.00 | 4 | 4 | Bianchi | Daniele | bianchi.daniele@icloud.com |
| 2 | Javascript | 120.00 | 2 | 2 | Verdi | Paola | verdi.paola@gmail.com |
| 3 | Java | 300.00 | 4 | 4 | Bianchi | Daniele | bianchi.daniele@icloud.com |

[GRAFICO / IMMAGINE: collegamento logico tra le tabelle CORSI e DOCENTI — chiave esterna docente_id e campo chiave id]

### Creazione delle tabelle

Allo schema disegnato manca la definizione dei domini di ogni attributo: bisogna decidere il tipo di dato, le eventuali opzioni, gli indici. La tabella `studenti` può partire da quella già creata, per avere un'anagrafica più completa (con più attributi rispetto allo schema), controllando e adeguando la struttura a questo database. Lo schema di riferimento è:

- `DOCENTI`: PK `id`, `nome`, `cognome`, `email`;
- `CORSI`: PK `id`, `titolo`, `prezzo`, FK `docente_id`;
- `STUDENTI`: PK `id`, `nome`, `cognome`, `email`, `data_isc`;
- `ISCRIZIONI`: FK+PK `corso_id`, FK+PK `studente_id`, `prezzo`, `data_acquisto`.

## Interrogare più tabelle con WHERE

Per estrarre l'elenco dei corsi con il relativo docente servono le tabelle `docenti` e `corsi`, in relazione uno a molti (un docente insegna in più corsi, un corso è insegnato da un solo docente). La tabella `corsi` contiene la chiave esterna `docente_id`, in cui è memorizzato l'`id` del docente che insegna quel corso.

```sql
SELECT nome, cognome, email, titolo
FROM docenti, corsi
WHERE docenti.id = corsi.docente_id;
```

La clausola `WHERE` seleziona solo i record che hanno corrispondenza, quindi solo i corsi per i quali è associato un docente.

Per l'elenco degli studenti con i corsi a cui sono iscritti servono tre tabelle: il titolo è in `corsi`, nome e cognome in `studenti`, l'iscrizione in `iscrizioni` (associazione molti a molti).

```sql
SELECT nome, cognome, email, titolo
FROM studenti, iscrizioni, corsi
WHERE studenti.id = iscrizioni.studente_id
AND corsi.id = iscrizioni.corso_id;
```

L'operatore `AND` assicura che entrambe le condizioni siano vere.

Per l'elenco completo delle informazioni sui corsi servono quattro tabelle (`studenti`, `docenti`, `corsi`, `iscrizioni`):

```sql
SELECT studenti.nome, studenti.cognome, studenti.email, titolo, docenti.cognome,
docenti.nome
FROM studenti, iscrizioni, corsi, docenti
WHERE studenti.id = iscrizioni.studente_id
AND corsi.id = iscrizioni.corso_id
AND docenti.id = corsi.docente_id;
```

Vengono estratti solo i valori che hanno una corrispondenza in tutte le tabelle.

### Equijoin (join semplice)

```sql
SELECT corsi.id, titolo, prezzo, docente_id, docenti.id, nome, email
FROM docenti, corsi
WHERE docenti.id = corsi.docente_id;
```

La query che mostra i corsi con il relativo docente è un esempio di **join semplice** (*equijoin*). La relazione tra le tabelle è data dall'uguaglianza tra la chiave della tabella padre e la chiave esterna della tabella figlia. Il risultato contiene solo i valori corrispondenti: una riga che non soddisfa la condizione non viene mostrata.

## La sintassi JOIN

Le `JOIN` combinano righe di due o più tabelle sulla base di chiavi comuni o di altre condizioni.

- `INNER JOIN`: restituisce solo le righe che hanno corrispondenza in tutte le tabelle.
- `LEFT JOIN` / `RIGHT JOIN`: restituiscono tutte le righe di una tabella anche se non c'è corrispondenza nella tabella collegata.
- `CROSS JOIN`, `SELF JOIN`, non-equi join: altri modi di combinare le righe.

Le `JOIN` operano riga per riga, a differenza di `UNION`, che lavora su interi insiemi di risultati.

`JOIN` è un costrutto SQL che mette in relazione due tabelle ed è alternativo alla forma con `WHERE`. Scopo della `JOIN` è unire le tabelle restituendo un risultato combinato in base a uno o più campi che trovano corrispondenza in tutte le tabelle coinvolte. Il collegamento avviene con `INNER JOIN` e la relazione si stabilisce con la clausola `ON`, che identifica i campi che devono essere uguali:

```sql
SELECT tabella1.campo1, tabella2.campo2
FROM tabella1
INNER JOIN tabella2 ON tabella1.key = tabella2.key
```

### JOIN su più tabelle

Un join tra *n* tabelle richiede almeno *n − 1* condizioni di join: tra 3 tabelle servono almeno 2 condizioni. Per le tabelle `a`, `b`, `c`:

```sql
SELECT *
FROM a, b, c
WHERE a.key=b.key
AND b.key=c.key;
```

Con la sintassi `JOIN`:

```sql
SELECT *
FROM a
[INNER] JOIN b ON a.key=b.key
[INNER] JOIN c ON b.key=c.key;
```

### INNER JOIN

Elenco dei corsi con il relativo docente (la parola `INNER` si può omettere):

```sql
SELECT titolo AS Corso, cognome AS Cognome, nome AS Nome, email
FROM docenti d
JOIN corsi c
ON c.docente_id = d.id;
```

Elenco degli studenti con il relativo corso:

```sql
SELECT cognome AS Cognome, nome AS Nome, email, titolo AS Corso
FROM studenti s
JOIN iscrizioni i ON s.id = i.studente_id
JOIN corsi c ON c.id = i.corso_id;
```

### Riepilogo dei tipi di join

Nelle sintassi seguenti `A` è la tabella di sinistra (la prima che compare nella query) e `B` quella di destra.

| Tipo | Che cosa estrae | Sintassi |
|---|---|---|
| `INNER JOIN` | Solo i valori che hanno corrispondenza in tutte le tabelle | `SELECT list FROM tableA INNER JOIN tableB ON A.key=B.key` |
| `LEFT JOIN` | Tutti i valori di A, anche senza corrispondenza in B | `SELECT list FROM tableA LEFT JOIN tableB ON A.key=B.key` |
| `RIGHT JOIN` | Tutti i valori di B, anche senza corrispondenza in A | `SELECT list FROM tableA RIGHT JOIN tableB ON A.key=B.key` |
| `LEFT JOIN` esclusivo | Solo i valori di A senza corrispondenza in B | `… LEFT JOIN tableB ON A.key=B.key WHERE B.key IS NULL` |
| `RIGHT JOIN` esclusivo | Solo i valori di B senza corrispondenza in A | `… RIGHT JOIN tableB ON A.key=B.key WHERE A.key IS NULL` |
| `FULL OUTER JOIN` | Valori con e senza corrispondenza | `SELECT list FROM tableA FULL OUTER JOIN tableB ON A.key=B.key` |
| `FULL OUTER JOIN` esclusivo | Solo i valori senza corrispondenza | `… FULL OUTER JOIN tableB ON A.key=B.key WHERE A.key IS NULL OR B.key IS NULL` |

[GRAFICO / IMMAGINE: diagrammi di Venn dei tipi di join — INNER, LEFT, RIGHT, LEFT esclusivo, RIGHT esclusivo, FULL OUTER, FULL OUTER esclusivo]

### OUTER JOIN

A differenza delle `INNER JOIN`, le `OUTER JOIN` selezionano i risultati anche in assenza di corrispondenza su entrambe le tabelle. In MySQL esistono due tipi di `OUTER JOIN`:

- **`LEFT JOIN`**: estrae tutti i valori della tabella di sinistra anche se non hanno corrispondenza nella tabella di destra;
- **`RIGHT JOIN`**: estrae tutti i valori della tabella di destra anche se non hanno corrispondenza nella tabella di sinistra.

Tabella di sinistra e di destra si riferiscono all'ordine in cui compaiono le tabelle nella query.

Elenco dei docenti, compresi quelli a cui non è stato associato alcun corso (`docenti` è la tabella di sinistra):

```sql
SELECT cognome, nome, email, titolo AS corso
FROM docenti d
LEFT JOIN corsi c
ON d.id = c.docente_id;
```

Con `RIGHT JOIN` si ottengono anche i record della tabella di destra (`corsi`) senza corrispondenza nella tabella di sinistra (`docenti`):

```sql
SELECT titolo AS corso, cognome, nome, email
FROM docenti d
RIGHT JOIN corsi c
ON d.id = c.docente_id;
```

Per estrarre **solo** i docenti a cui non è assegnato alcun corso si usa ancora `LEFT JOIN` e si selezionano i record per cui la chiave della tabella di destra è `NULL`:

```sql
SELECT cognome, nome, email
FROM docenti d
LEFT JOIN corsi c
ON d.id = c.docente_id
WHERE c.id IS NULL;
```

Per estrarre solo i corsi a cui non è associato alcun docente:

```sql
SELECT titolo AS corso
FROM docenti d
RIGHT JOIN corsi c
ON d.id = c.docente_id
WHERE d.id IS NULL;
```

### FULL OUTER JOIN

In MySQL la `FULL OUTER JOIN` **non è implementata**, ma si ottiene ugualmente con l'unione (`UNION`) di una `LEFT JOIN` e di una `RIGHT JOIN`:

```sql
SELECT cognome, nome, email, titolo AS corso
FROM docenti d
LEFT JOIN corsi c
ON d.id = c.docente_id
UNION
SELECT cognome, nome, email, titolo AS corso
FROM docenti d
RIGHT JOIN corsi c
ON d.id = c.docente_id
ORDER BY corso;
```

Per ottenere solo i record senza corrispondenza (gli «esclusi»):

```sql
SELECT cognome, nome, email, titolo AS corso
FROM docenti d
LEFT JOIN corsi c
ON d.id = c.docente_id
WHERE c.id IS NULL
UNION
SELECT cognome, nome, email, titolo AS corso
FROM docenti d
RIGHT JOIN corsi c
ON d.id = c.docente_id
WHERE d.id IS NULL
ORDER BY corso;
```

### SELF JOIN

Si supponga una tabella `impiegati` con gli attributi `nome`, `cognome`, `ruolo`, `id_resp` (l'`id` del responsabile di ciascun impiegato) e `stipendio`. Per ottenere l'elenco degli impiegati con il loro responsabile si usa una **self join**, ossia una join della tabella con se stessa, resa possibile dagli alias:

```sql
SELECT i.cognome, i.nome, i.ruolo, r.cognome Responsabile
FROM impiegati i
JOIN impiegati r
ON i.id_responsabile = r.id
ORDER BY ruolo;
```

Per includere anche gli impiegati che non hanno un responsabile (cioè i responsabili stessi) si usa `LEFT JOIN`:

```sql
SELECT i.cognome, i.nome, i.ruolo, r.cognome Responsabile
FROM impiegati i
LEFT JOIN impiegati r
ON i.id_responsabile = r.id
ORDER BY ruolo;
```

### Scorciatoia USING

Se la chiave e la chiave esterna hanno lo stesso nome (ad esempio `docente_id` sia nella tabella `docenti` sia nella tabella `corsi`) si può scrivere la join con `USING`, che elenca le colonne che devono esistere in entrambe le tabelle:

```sql
SELECT cognome, nome, email, titolo AS corso
FROM docenti
JOIN corsi
USING (docente_id);
```

> *Integrazione editoriale:* l'esempio presuppone che la chiave primaria della tabella `docenti` si chiami `docente_id`. Nello schema del database «Corsi» la chiave si chiama invece `id`: in quel caso `USING` non è applicabile e si usa la forma esplicita `JOIN corsi ON docenti.id = corsi.docente_id`.

### CROSS JOIN

La `CROSS JOIN` restituisce il **prodotto cartesiano** di due tabelle: ogni riga della prima è combinata con tutte le righe della seconda. Date, ad esempio, le tabelle `prodotti` (elenco dei prodotti) e `colori` (colori disponibili), il risultato ha *n × m* righe.

```sql
SELECT prodotto, colore
FROM prodotti
CROSS JOIN colori;
```

Si ottiene lo stesso risultato scrivendo `INNER JOIN` senza condizione:

```sql
SELECT prodotto, colore
FROM prodotti
INNER JOIN colori;
```

Usare `CROSS JOIN` in modo esplicito rende il codice più chiaro e leggibile, ed evita l'ambiguità o l'impressione che sia stata dimenticata la condizione `ON`.

### JOIN in UPDATE e DELETE

La sintassi `JOIN` si può usare anche per aggiornare ed eliminare dati. Nell'esempio seguente si riduce del 10% il prezzo dei corsi senza studenti iscritti:

```sql
UPDATE Corsi c
LEFT JOIN Iscrizioni i ON c.id = i.corso_id
SET c.prezzo = c.prezzo * 0.90
WHERE i.corso_id IS NULL;
```

Nell'esempio seguente si eliminano i docenti che non hanno corsi assegnati:

```sql
DELETE d FROM docenti d
LEFT JOIN corsi c
ON d.id = c.docente_id
WHERE c.id IS NULL;
```

### Non equi-join

Un **non equi-join** combina le righe di due tabelle usando una condizione diversa dall'uguaglianza (`<`, `<=`, `>`, `>=`, `!=` e simili).

Esempio con le tabelle `studenti` e `generazioni`. La tabella `generazioni` (da creare nel database, con i campi `id`, `generazione`, `anno_inizio`, `anno_fine`) definisce gli intervalli di anni di ogni generazione:

| Generazione | Dal | Al |
|---|---|---|
| Boomers | 1946-01-01 | 1964-12-31 |
| Generazione X | 1965-01-01 | 1980-12-31 |
| Millennials | 1981-01-01 | 1996-12-31 |
| Generazione Z | 1997-01-01 | 2012-12-31 |

Una tabella di questo tipo è detta **tabella di lookup**: contiene un insieme di valori di riferimento usati per:

- classificare o categorizzare i dati di altre tabelle;
- ridurre la ridondanza (normalizzazione);
- centralizzare e standardizzare valori ricorrenti;
- rendere le query più chiare e manutenibili.

Per associare ogni studente alla propria generazione in base alla data di nascita serve un non equi-join. Due esempi equivalenti con operatori diversi (il primo è più leggibile):

```sql
SELECT s.cognome, s.nome, s.data_nascita, g.generazione
FROM studenti s
JOIN generazioni g
ON s.data_nascita
BETWEEN g.anno_inizio AND g.anno_fine
ORDER BY s.data_nascita;
```

```sql
SELECT s.cognome, s.nome, s.data_nascita, g.generazione
FROM studenti s
JOIN generazioni g
ON s.data_nascita >= g.anno_inizio
AND s.data_nascita <= g.anno_fine
ORDER BY s.data_nascita;
```

## Combinare risultati: UNION, INTERSECT ed EXCEPT

Le operazioni `UNION`, `INTERSECT` ed `EXCEPT` combinano gli insiemi di risultati di due o più query separate:

- `UNION` unisce le righe di più query in un unico risultato;
- `INTERSECT` restituisce solo le righe comuni alle query;
- `EXCEPT` restituisce solo le righe della prima query non presenti nella seconda.

**Attenzione:** MySQL supporta `INTERSECT` ed `EXCEPT` a partire dalla versione 8.0.31.

### UNION

L'operatore `UNION` combina due o più insiemi di risultati, anche provenienti da tabelle diverse, in un unico insieme:

```sql
SELECT COLUMN1, COLUMN2 FROM table1
UNION [DISTINCT | ALL]
SELECT COLUMN1, COLUMN2 FROM table2
UNION [DISTINCT | ALL]
SELECT COLUMN1, COLUMN2 FROM table3;
```

Perché una `UNION` funzioni, il numero di colonne selezionate deve essere uguale in ciascuna delle query unite.

Per impostazione predefinita `UNION` elimina le righe duplicate, anche se `DISTINCT` non è indicato esplicitamente: `UNION` è quindi la scorciatoia di `UNION DISTINCT`. Con `UNION ALL` le righe duplicate, se presenti, vengono mostrate. `UNION ALL` è più veloce di `UNION DISTINCT`.

Esempio: elenco di stati e capitali dei tre continenti.

```sql
SELECT stato, capitale FROM europa
UNION ALL
SELECT stato, capitale FROM africa
UNION ALL
SELECT stato, capitale FROM americhe
ORDER BY stato;
```

Altro esempio, con una colonna costante che indica la provenienza:

```sql
SELECT *, 'parente' FROM parenti
UNION ALL
SELECT *, 'amico' FROM amici
ORDER BY cognome, nome;
```

Esempio con le generazioni: la query mostra per ogni studente la generazione di appartenenza, riunendo i risultati in un unico insieme.

```sql
SELECT cognome, data_nascita, 'X' Generazione
FROM studenti
WHERE data_nascita <= '1980-12-31'
UNION ALL
SELECT cognome, data_nascita, 'Millennials' Generazione
FROM studenti
WHERE data_nascita BETWEEN '1981-01-01' AND '1996-12-31'
UNION ALL
SELECT cognome, data_nascita, 'Z' Generazione
FROM studenti
WHERE data_nascita >= '1997-01-01'
ORDER BY data_nascita;
```

### INTERSECT ed EXCEPT

`INTERSECT` restituisce solo i valori comuni alle due query:

```sql
SELECT nome, cognome FROM amici
INTERSECT -- [DISTINCT | ALL]
SELECT nome, cognome FROM parenti;
```

`EXCEPT` restituisce i valori della prima query che non sono presenti nella seconda:

```sql
SELECT nome, cognome FROM amici
EXCEPT -- [DISTINCT | ALL]
SELECT nome, cognome FROM parenti;
```

Per impostazione predefinita `INTERSECT` ed `EXCEPT` eliminano le righe duplicate, anche senza `DISTINCT` esplicito. Con `INTERSECT ALL` o `EXCEPT ALL` i duplicati, se presenti, vengono mostrati; le varianti `ALL` sono più veloci di quelle `DISTINCT`.

### L'istruzione TABLE

Al posto di `SELECT` si può usare l'istruzione `TABLE`, oppure un mix delle due:

```sql
TABLE europa
UNION ALL
SELECT id, stato, capitale FROM africa
UNION ALL
TABLE americhe
ORDER BY stato;
```

Lo stesso vale per `INTERSECT` ed `EXCEPT`. Sintassi completa: https://dev.mysql.com/doc/refman/8.4/en/set-operations.html

## Alias

Gli **alias** rinominano temporaneamente una tabella o l'intestazione di un campo. La parola `AS` è opzionale.

### Alias per le colonne

L'alias di colonna si può usare con `GROUP BY`, `ORDER BY` o `HAVING` per riferirsi alla colonna.

```sql
SELECT data_nascita AS `Data di nascita`
FROM studente;

SELECT (campo1 - campo2) AS risultato
FROM nome_tabella
[WHERE condizione];
```

`AS` si può anche omettere: `SELECT data_nascita 'Data di nascita'`. Se l'alias è un nome composto (come `Data di nascita`) o contiene lettere accentate (come `Età`) conviene racchiuderlo tra backtick `` ` `` per evitare risultati inattesi. Approfondimento: https://dev.mysql.com/doc/refman/8.0/en/problems-with-alias.html

### Alias per le tabelle

Gli alias di tabella abbreviano i nomi e rendono le query più concise e leggibili.

```sql
SELECT d.nome, d.cognome, d.email, c.titolo AS `Titolo Corso`
FROM docenti AS d, corsi AS c
WHERE d.id = c.docente_id
ORDER BY `Titolo Corso`;
```

- Una volta assegnato un alias a una tabella, in tutta la query va usato **solo l'alias**, non il nome originale.
- Per leggibilità conviene indicare sempre l'alias della tabella davanti ai nomi delle colonne, anche quando non ci sono ambiguità.
- Se più tabelle hanno colonne con lo stesso nome, l'alias (o, se non definito, il nome originale della tabella) è **obbligatorio** per specificare da quale tabella proviene il dato ed evitare errori.

Query completa sui corsi, con gli alias, su quattro tabelle (`studenti`, `docenti`, `corsi`, `iscrizioni`):

```sql
SELECT
s.nome `Nome studente`,
s.cognome `Cognome studente`,
s.email `Contatto studente`,
c.titolo `Iscritto a`,
d.cognome `Cognome docente`,
d.nome `Nome docente`
FROM studenti s, corsi c, iscrizioni i, docenti d
WHERE s.id = i.studente_id
AND c.id = i.corso_id
AND d.id = c.docente_id;
```
