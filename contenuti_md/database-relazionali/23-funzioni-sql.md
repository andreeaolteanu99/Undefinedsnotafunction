# Funzioni SQL

Oltre a selezionare, filtrare e combinare i dati, SQL mette a disposizione **funzioni** che permettono di elaborare i valori contenuti nelle tabelle. Servono a:

- calcolare valori derivati dai dati (conteggi, somme, medie e così via);
- riassumere informazioni (ad esempio il numero di righe o il valore massimo);
- trasformare i dati (date, stringhe, numeri);
- rendere le query più espressive e potenti.

Le funzioni si possono usare all'interno di una `SELECT`, spesso in combinazione con `WHERE`, `JOIN` e `GROUP BY`.

## Funzioni di aggregazione

Le funzioni di aggregazione eseguono calcoli su un'intera colonna e permettono di guardare i dati nel loro insieme: media, numero di valori, somma totale e altro.

### AVG()

`AVG()` restituisce il valore medio dell'intero insieme di dati. **Non considera i valori nulli.**

```sql
SELECT AVG(campo)
FROM tabella;

SELECT AVG(prezzo) AS 'prezzo medio'
FROM corsi;
```

### COUNT()

`COUNT()` restituisce il numero di record trovati. `COUNT(*)` **considera** i valori nulli; `COUNT(colonna)` **non li considera**.

```sql
SELECT COUNT(*)
FROM tabella;
```

Il conteggio si può filtrare: vengono contati i record che soddisfano la condizione.

```sql
SELECT COUNT(*)
FROM tabella
WHERE condizione;
```

Per contare le studentesse:

```sql
SELECT COUNT(*)
FROM studenti
WHERE genere='f';
```

Per contare gli studenti a cui non è stato assegnato un valore per l'attributo `genere`:

```sql
SELECT COUNT(*)
FROM studenti
WHERE genere IS NULL;
```

### MAX() e MIN()

Restituiscono rispettivamente il valore più alto e il valore più basso del campo richiesto. **Non considerano i valori nulli.**

```sql
SELECT MAX(campo), MIN(campo)
FROM tabella;

SELECT MAX(prezzo) AS 'più caro', MIN(prezzo) AS 'più economico'
FROM corsi;
```

### SUM()

Restituisce la somma dei valori di un campo. **Non considera i valori nulli.**

```sql
SELECT SUM(campo)
FROM tabella;

SELECT SUM(prezzo) AS 'Valore corsi'
FROM corsi;
```

## Funzioni matematiche

### FLOOR() e CEILING()

Arrotondano i numeri con decimali rispettivamente verso l'intero più basso e verso l'intero più alto.

```sql
SELECT FLOOR(campo), CEILING(campo)
FROM tabella;

SELECT FLOOR(prezzo), CEILING(prezzo)
FROM libri;
```

### ROUND()

Rispetta l'arrotondamento matematico. Accetta un secondo argomento in cui indicare il numero di decimali.

```sql
SELECT ROUND(campo)
FROM tabella;

SELECT ROUND(prezzo,2)
FROM libri;
```

## Funzioni sulle stringhe

### LENGTH() e CHAR_LENGTH()

- `CHAR_LENGTH()` restituisce il numero di **caratteri** (spazi inclusi).
- `LENGTH()` restituisce il numero di **byte**, che può differire da `CHAR_LENGTH()` in presenza di caratteri speciali, accenti, emoji o alfabeti non latini.

Con caratteri ASCII semplici (ad esempio solo lettere inglesi) le due funzioni danno lo stesso risultato.

```sql
SELECT
  nome,
  CHAR_LENGTH(nome) AS `Numero caratteri`,
  LENGTH(nome) AS `Numero byte`
FROM studenti;
```

### CONCAT() e CONCAT_WS()

`CONCAT()` unisce due o più stringhe in una sola, senza separatori. `CONCAT_WS(separatore, str1, str2, ...)` fa lo stesso aggiungendo un separatore tra gli elementi (*WS* = *With Separator*).

```sql
-- Concatena nome e cognome con uno spazio
SELECT CONCAT(nome, ' ', cognome) AS `Nome completo`
FROM studenti;

-- CONCAT_WS evita di scrivere manualmente lo spazio
SELECT CONCAT_WS(' ', nome, cognome) AS `Nome completo`
FROM studenti;
```

### SUBSTRING()

Sintassi: `SUBSTRING(str, pos, len)` oppure `SUBSTRING(str FROM pos FOR len)`. Se `len` non è specificato, vengono presi tutti i caratteri a partire dalla posizione indicata.

```sql
SELECT nome, SUBSTRING(nome,2,3)
FROM studenti;
```

### LEFT() e RIGHT()

Mostrano un numero specificato di caratteri a partire da sinistra (`LEFT`) o da destra (`RIGHT`).

```sql
SELECT nome, LEFT(nome,1)
FROM studenti;

SELECT CONCAT(LEFT(nome,1),'.',cognome)
FROM studenti;
```

### REPLACE()

`REPLACE()` sostituisce parte del testo di un campo. Prende tre argomenti:

1. il campo di riferimento per la ricerca e la sostituzione;
2. la stringa da sostituire, tra apici;
3. la stringa nuova, tra apici.

Esempio: aggiornare le informazioni di un campo modificando solo una parte del valore.

```sql
UPDATE studenti
SET email = REPLACE(email, '.com', '.it');
```

La funzione si può usare anche in lettura, per sostituire «al volo» una sotto-stringa:

```sql
SELECT email, REPLACE(email, '.com', '.it')
FROM studenti;
```

`REPLACE()` è *case sensitive*: intercetta esattamente la stringa indicata, quindi «Testo» è diverso da «testo».

### Funzioni combinate

Le funzioni si possono annidare. Lunghezza media, in caratteri, della stringa nome + cognome:

```sql
SELECT AVG(LENGTH(nome)+LENGTH(cognome))
FROM studenti;

SELECT AVG(LENGTH(CONCAT(nome, cognome)))
FROM studenti;
```

Per eliminare i decimali: `FLOOR()` arrotonda verso il basso, `CEILING()` verso l'alto.

```sql
SELECT FLOOR(AVG(LENGTH(CONCAT(nome, cognome))))
FROM studenti;

SELECT CEILING(AVG(LENGTH(CONCAT(nome, cognome))))
FROM studenti;
```

## Funzioni informative

### LAST_INSERT_ID()

`LAST_INSERT_ID()` restituisce un valore `BIGINT UNSIGNED` (a 64 bit) che rappresenta il **primo** valore generato automaticamente e inserito con successo in una colonna `AUTO_INCREMENT` dall'ultima istruzione `INSERT` eseguita. Il valore resta invariato se nessuna riga viene inserita correttamente.

Dopo aver inserito una riga che genera un valore `AUTO_INCREMENT`:

```sql
INSERT INTO studenti(cognome, nome, email)
VALUE('rossi','marco','marco.rossi@gmail.com');
```

il valore si ottiene così:

```sql
SELECT LAST_INSERT_ID();
-- 28 : valore dell'auto increment inserito (il valore riportato è un esempio)
-- se si inseriscono più record viene sempre restituito il primo id inserito del gruppo
```

Documentazione: https://dev.mysql.com/doc/refman/8.0/en/information-functions.html

## Funzioni di data e ora

Per ottenere le informazioni temporali attuali si usano:

| Funzione | Descrizione |
|---|---|
| `NOW()` | Data e ora attuali. Sinonimi: `CURRENT_TIMESTAMP()` e `CURRENT_TIMESTAMP` |
| `CURDATE()` | Data attuale. Sinonimi: `CURRENT_DATE()` e `CURRENT_DATE` |
| `CURTIME()` | Orario attuale. Sinonimi: `CURRENT_TIME()` e `CURRENT_TIME` |

Dalle informazioni di data e ora si possono estrarre singoli elementi con funzioni apposite:

- giorno, mese e anno: `DAY()`, `MONTH()`, `YEAR()`;
- ore, minuti e secondi: `HOUR()`, `MINUTE()`, `SECOND()`;
- giorno della settimana o dell'anno: `DAYOFWEEK()` (da 1 a 7), `DAYOFYEAR()` (da 1 a 365);
- nome del giorno della settimana e del mese: `DAYNAME()`, `MONTHNAME()`.

```sql
SELECT YEAR(CURDATE());
SELECT MONTH(CURDATE());
SELECT DAY(CURDATE());
SELECT HOUR(CURTIME());
SELECT MINUTE(CURTIME());
SELECT SECOND(CURTIME());
SELECT DAYNAME(CURDATE());
SELECT DAYNAME('vostra_data_nascita'); # per sapere in che giorno della settimana si è nati
SELECT MONTHNAME(CURDATE());
```

Per avere i nomi in italiano occorre impostare la lingua (potrebbero mancare i privilegi necessari):

```sql
SET lc_time_names = 'it_IT';   # https://dev.mysql.com/doc/refman/5.7/en/locale-support.html
```

Per conoscere la lingua in uso:

```sql
SELECT @@lc_time_names;
```

Altre funzioni:

```sql
SELECT DAYOFWEEK(CURDATE());   # il numero restituito non cambia pur avendo impostato la lingua italiana
SELECT DAYOFMONTH(CURDATE());
SELECT DAYOFYEAR(CURDATE());
SELECT WEEKOFYEAR(CURDATE());
```

### Formattare date e orari: DATE_FORMAT() e TIME_FORMAT()

`DATE_FORMAT()` personalizza il formato di una data tramite metacaratteri:

| Metacarattere | Descrizione |
|---|---|
| `%d` | Giorno del mese (`%D`: numerale ordinale del giorno) |
| `%m` | Mese in numero (`%M`: mese in parole) |
| `%Y` | Anno su quattro cifre (`%y`: su due cifre) |
| `%H` | Ore, da 0 a 24 (`%h`: da 0 a 12) |
| `%i` | Minuti |
| `%s` o `%S` | Secondi |
| `%p` | AM o PM |

I metacaratteri valgono anche per altre funzioni: `STR_TO_DATE()`, `TIME_FORMAT()`, `UNIX_TIMESTAMP()`. Elenco completo: https://dev.mysql.com/doc/refman/8.0/en/date-and-time-functions.html#function_date-format

```sql
SELECT DATE_FORMAT('2017-02-28','%d/%m/%Y');   # restituisce: 28/02/2017
SELECT DATE_FORMAT('2017-02-28','%d/%m/%y');   # restituisce: 28/02/17
SELECT DATE_FORMAT('2017-02-28','%d %M %Y');   # restituisce: 28 Febbraio 2017
SELECT TIME_FORMAT('17:25:34','%H-%i');        # restituisce: 17-25
SELECT TIME_FORMAT('17:25:34','%h:%i %p');     # restituisce: 05:25 PM
SELECT TIME_FORMAT(CURTIME(),'sono le %H e %i minuti') AS 'che ore sono?';
# restituisce: 'sono le 18 e 58 minuti'
```

Interrogando una tabella, la formattazione della data può essere:

```sql
SELECT nome, cognome, DATE_FORMAT(data_nascita,'%d %M %Y')
FROM studenti;
```

Il formato indicato tra apici è una stringa, nella quale si può inserire anche del testo (come nell'esempio di `TIME_FORMAT()`).

### STR_TO_DATE()

`STR_TO_DATE(str, format)` prende una stringa (ad esempio `'01-01-2001'`) e un formato (ad esempio `'%d-%m-%Y'`) e restituisce un valore `DATETIME` se il formato contiene data e ora, oppure un valore `DATE` o `TIME` se contiene solo la data o solo l'ora. Se la data, l'ora o il `DATETIME` estratti da `str` non sono validi, restituisce `NULL` e genera un warning.

```sql
INSERT INTO studenti (nome, cognome, email, data_nascita)
VALUES ('marco','allegri','marco.allegri@gmail.com', STR_TO_DATE('05,10,1969','%d,%m,%Y'));

INSERT INTO studenti (nome, cognome, email, data_nascita)
VALUES ('marco','allegri','marco.allegri@gmail.com', STR_TO_DATE('1 February 2017','%d %M %Y'));

SELECT STR_TO_DATE(CONCAT_WS(',',"05","10","1969"),'%d,%m,%Y');
```

### Calcoli con date e orari

Per sommare un periodo a una data o a un orario si usano `ADDDATE()` e `ADDTIME()`.

```sql
SELECT ADDDATE('2017-03-01',INTERVAL 5 DAY);   # restituisce: 2017-03-06
SELECT ADDDATE('2017-03-01', 5);               # restituisce: 2017-03-06
```

Con `ADDDATE(data, numero)` il numero è interpretato come **giorni**; per specificare mesi, anni o altri intervalli occorre usare `INTERVAL`:

```sql
SELECT ADDDATE('2017-03-01',INTERVAL 5 YEAR);  # restituisce: 2022-03-01
```

Con `ADDTIME` si indica direttamente il lasso di tempo da sommare:

```sql
SELECT ADDTIME('17:25','05:05');     # restituisce: 22:30:00
SELECT ADDTIME('17:25','00:05:05');  # restituisce: 17:30:05
```

Per la sottrazione si usano `SUBDATE()` / `DATE_SUB()`, speculari a `ADDDATE()` / `DATE_ADD()`, e `SUBTIME()` per ore, minuti e secondi:

```sql
SELECT SUBDATE('2015-03-01',INTERVAL 5 DAY);   # restituisce: 2015-02-24
SELECT SUBTIME(CURTIME(),'03:03');
```

### DATEDIFF()

`DATEDIFF()` calcola il numero di **giorni** tra due date. Il risultato è positivo se la prima data è più recente della seconda, negativo altrimenti.

```sql
SELECT DATEDIFF('2017-03-01','2017-02-10');
SELECT DATEDIFF('2017-01-01','2017-02-10');
SELECT DATEDIFF(CURDATE(),'2020-04-10');
```

Per conoscere i giorni trascorsi da una certa data memorizzata in una tabella:

```sql
SELECT DATEDIFF(CURDATE(),data) FROM nome_tabella
WHERE condizioni;
```

### TIMESTAMPADD()

`TIMESTAMPADD(unità, intervallo, espr_datetime)` aggiunge l'intero `intervallo` all'espressione `DATE` o `DATETIME`. L'`unità` può essere: `MICROSECOND`, `SECOND`, `MINUTE`, `HOUR`, `DAY`, `WEEK`, `MONTH`, `QUARTER`, `YEAR`.

```sql
SELECT TIMESTAMPADD(MINUTE,1,'2003-01-02 00:01:00');
SELECT TIMESTAMPADD(WEEK,1,'2003-01-02');
```

### TIMESTAMPDIFF()

`TIMESTAMPDIFF(unità, espr1, espr2)` restituisce `espr2 - espr1`, dove le espressioni sono di tipo `DATETIME`. Una espressione può essere una data e l'altra un `DATETIME`: in questo contesto un valore `DATE` è trattato come un `DATETIME` con orario `00:00:00`. Il risultato è un intero espresso nell'unità indicata; le unità ammesse sono le stesse di `TIMESTAMPADD()`.

```sql
SELECT TIMESTAMPDIFF(MONTH,'2003-02-01','2003-05-01');
SELECT TIMESTAMPDIFF(YEAR,'2002-05-01','2001-01-01');
SELECT TIMESTAMPDIFF(MINUTE,'2003-02-01','2003-05-01 12:05:55');
```

### Calcolare l'età

`TIMESTAMPDIFF()` serve a calcolare l'età:

```sql
SELECT NOME, COGNOME, TIMESTAMPDIFF(YEAR, data_nascita, CURDATE()) AS `Età`
FROM studenti;
```

Lo stesso calcolo si può sfruttare in fase di `UPDATE` e di `INSERT`:

```sql
UPDATE studenti
SET eta = TIMESTAMPDIFF(YEAR, data_nascita, CURDATE());

INSERT INTO studenti
(nome, cognome, genere, data_nascita, email, eta)
VALUES ('paperina', 'duck', 'f', '1999-01-01', 'paperina_d@gmail.com',
TIMESTAMPDIFF(YEAR, data_nascita, CURDATE()));
```

Registrando la data di nascita è comunque sempre possibile ricavare l'età corretta, per cui memorizzarla in un campo a parte non è strettamente necessario.
