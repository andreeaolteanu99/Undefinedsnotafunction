# Raggruppamenti: DISTINCT, GROUP BY e HAVING

## DISTINCT: selezionare valori unici

Per visualizzare i risultati senza ripetizioni si usa `DISTINCT`.

### DISTINCT su una colonna

```sql
SELECT DISTINCT cognome
FROM studenti;
```

La query restituisce tutti i cognomi distinti presenti nella tabella `studenti`: un cognome che compare più volte viene mostrato una sola volta.

### DISTINCT su più colonne

Con più colonne `DISTINCT` si applica all'**intera combinazione** dei valori:

```sql
SELECT DISTINCT cognome, nome
FROM studenti
ORDER BY cognome;
```

Vengono eliminate solo le righe in cui sono identici sia il cognome sia il nome. Se due studenti hanno lo stesso nome ma cognomi diversi, entrambe le righe restano nel risultato.

### DISTINCT con WHERE

`DISTINCT` si può combinare con `WHERE` per filtrare i dati prima di rimuovere i duplicati:

```sql
SELECT DISTINCT cognome
FROM studenti
WHERE cognome LIKE 'V%'
ORDER BY cognome;
```

La query seleziona solo i cognomi che iniziano con la lettera «V», elimina i duplicati e ordina il risultato alfabeticamente.

## GROUP BY

`GROUP BY` è una clausola opzionale della `SELECT` che raggruppa i dati in base ai valori di una o più colonne. Per raggruppare i record della tabella `studenti` per cognome:

```sql
SELECT cognome
FROM studenti
GROUP BY cognome;
```

Il risultato è lo stesso della query con `DISTINCT`:

```sql
SELECT DISTINCT cognome
FROM studenti;
```

Entrambe restituiscono un elenco di cognomi univoci. Tuttavia `GROUP BY` si usa tipicamente insieme alle funzioni di aggregazione (`COUNT()`, `SUM()`, `AVG()` e così via), mentre `DISTINCT` serve solo a rimuovere i duplicati.

### GROUP BY con funzioni di aggregazione

Le potenzialità di `GROUP BY` emergono quando si usa una funzione di aggregazione (`COUNT()`, `AVG()`, `MAX()`, `MIN()`, `SUM()`).

Numero di studenti raggruppati per genere:

```sql
SELECT genere, COUNT(genere)
FROM studenti
GROUP BY genere;
```

Carico didattico di ogni docente, cioè numero totale di corsi assegnati a ciascuno:

```sql
SELECT cognome, nome, count(*) quanti
FROM docenti d
JOIN corsi c
ON c.docente_id = d.id
GROUP BY d.id
ORDER BY quanti DESC;
```

Età media degli studenti raggruppati per genere:

```sql
SELECT genere,
FLOOR(AVG(TIMESTAMPDIFF(YEAR,data_nascita,CURDATE()))) `età media`
FROM studenti
GROUP BY genere;
```

Ricavo totale generato da ciascun corso:

```sql
SELECT titolo, SUM(i.prezzo_pagato) `valore corso`
FROM corsi c
JOIN iscrizioni i
ON c.id = i.corso_id
GROUP BY titolo
ORDER BY `valore corso` DESC;
```

Per ciascuno studente: spesa media per i corsi, numero di iscrizioni, spesa totale, valore del corso più economico e di quello più caro a cui è iscritto:

```sql
SELECT
cognome,
nome,
round(avg(i.prezzo_pagato),2) `Spesa media`,
count(*) `Iscrizioni`,
sum(i.prezzo_pagato) `Totale speso`,
min(prezzo_pagato) `Minimo speso`,
max(prezzo_pagato) `Massimo speso`
FROM studenti s
JOIN iscrizioni i
ON s.id = i.studente_id
GROUP BY s.id;
```

> *Integrazione editoriale:* nello schema del database «Corsi» la colonna della tabella `iscrizioni` che memorizza l'importo pagato compare come `prezzo`, mentre queste query la chiamano `prezzo_pagato`. Si tratta della stessa colonna: il prezzo effettivamente pagato al momento dell'acquisto, distinto dal `prezzo` attuale della tabella `corsi` (che può variare nel tempo). Per eseguire le query su uno schema in cui la colonna si chiama `prezzo` basta sostituire `prezzo_pagato` con `i.prezzo`.

## HAVING

`GROUP BY` si usa anche insieme a `HAVING`, che aggiunge un filtro sui valori raggruppati. Docenti con più di un corso assegnato:

```sql
SELECT cognome, nome, count(*) quanti
FROM docenti d
JOIN corsi c
ON c.docente_id = d.id
GROUP BY d.id
HAVING quanti > 1
ORDER BY quanti DESC;
```

MySQL consente di usare gli alias in `HAVING`; ciò non vale per tutti gli RDBMS.

Cognomi che compaiono più di una volta nella tabella `studenti`:

```sql
SELECT cognome, COUNT(cognome) AS `numero`
FROM studenti
GROUP BY cognome
HAVING numero > 1
ORDER BY cognome;
```

La query filtra il result set mostrando solo i cognomi che hanno più di una occorrenza.

Raggruppamento per più colonne: studenti raggruppati per provincia e genere, contati, con un ulteriore filtro sui gruppi che hanno un conteggio maggiore di 1:

```sql
SELECT provincia, genere, COUNT(*) AS `numero`
FROM studenti
GROUP BY provincia, genere
HAVING `numero` > 1
ORDER BY provincia, genere;
```

### WHERE e HAVING a confronto

- `WHERE` seleziona i dati nelle tabelle originali in elaborazione, **prima** del raggruppamento.
- `HAVING` filtra i dati nel result set prodotto dalla query, **dopo** il raggruppamento: può quindi fare riferimento a valori aggregati e agli alias della clausola `SELECT`.

L'ordine di scrittura delle clausole in MySQL è:

```text
SELECT
FROM
WHERE
GROUP BY
HAVING
ORDER BY
LIMIT
```

Esempio: studenti a cui mancano meno di 31 giorni al compleanno.

```sql
SELECT nome, cognome, data_nascita, (DAYOFYEAR(CURDATE())-DAYOFYEAR(data_nascita)) AS Giorni
FROM studenti
HAVING Giorni BETWEEN -31 AND 0
ORDER BY Giorni;
```

`WHERE` può essere usato per ridurre il result set, ma **prima** del `GROUP BY`: `WHERE` filtra le righe, mentre per un ulteriore filtro sui gruppi si usa `HAVING`.

```sql
SELECT provincia, genere, COUNT(*) `numero`
FROM studenti
WHERE provincia != 'to'
GROUP BY provincia, genere
HAVING `numero` > 1
ORDER BY provincia;
```

Esempio conclusivo che combina raggruppamento, funzioni di aggregazione e di data, e filtro sui gruppi: età media e numero di studenti per provincia e genere, per i gruppi con più di uno studente.

```sql
SELECT
provincia,
genere,
FLOOR(AVG(TIMESTAMPDIFF(YEAR, data_nascita, curdate()))) `età media`,
count(*) `numero`
FROM studenti
GROUP BY provincia, genere
HAVING `numero` > 1
ORDER BY provincia, genere
```
