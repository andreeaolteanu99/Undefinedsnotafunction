# Normalizzazione

La **normalizzazione** è il processo di organizzazione di un database relazionale basato su **forme normali** consolidate, con l'obiettivo di ridurre la ridondanza dei dati e migliorarne l'integrità.

Per normalizzare un database si analizzano gli attributi e le relazioni delle strutture delle tabelle, individuando le possibilità di semplificazione in base alle regole di normalizzazione. Poi si dividono i dati in tabelle più piccole e mirate, collegate tra loro tramite chiavi primarie ed esterne. Queste tabelle contengono tutti i dati originari, ma sono più facili da gestire, organizzare e utilizzare rispetto a tabelle più grandi.

## Vantaggi della normalizzazione

- **Meno ridondanza**: riduce lo spazio di archiviazione e previene incoerenze. Se per esempio cambia l'indirizzo di un cliente, basta aggiornarlo in un'unica tabella dei clienti invece che in ogni record degli ordini.
- **Integrità dei dati**: le dipendenze sono garantite dai vincoli di chiave primaria ed esterna, il che riduce la probabilità di anomalie di inserimento, aggiornamento ed eliminazione.
- **Manutenzione più semplice**: un database normalizzato è più facile da comprendere e mantenere, contribuendo a un sistema ben progettato.

## Prima forma normale (1NF)

Le regole da seguire per organizzare le tabelle si chiamano **forme normali**. Ogni forma normale si basa sulle precedenti, e le regole diventano più rigide man mano che si sale. La **prima forma normale** (1NF) è la forma di base, con le regole più semplici.

Una tabella è in 1NF se:

- **Ogni cella contiene un solo valore.** Se per esempio una tabella `students` contiene uno studente con più numeri di telefono, invece di memorizzarli in un elenco separato da virgole in un'unica cella si crea una tabella separata `phone_numbers`, con una chiave esterna che punta alla tabella `students`, e si memorizza un solo valore per cella. In questo modo ogni valore è atomico e il progetto è normalizzato.
- **Ogni record (riga) è univoco.** Le chiavi primarie impongono già questo requisito, ma la 1NF stabilisce esplicitamente che nella tabella non esistano righe duplicate.
- **L'ordine di righe e colonne non è rilevante.** I dati non devono dipendere dalla loro posizione fisica.

In sostanza la 1NF si concentra sul rendere i valori semplici e atomici.

## Seconda forma normale (2NF)

La **seconda forma normale** (2NF) si basa sulla 1NF: richiede che siano soddisfatti tutti i requisiti della 1NF più alcuni vincoli aggiuntivi.

### Superchiavi e chiavi candidate

Per comprendere la 2NF servono due concetti: superchiavi e chiavi candidate.

Una **superchiave** (*superkey*) è un qualsiasi insieme di attributi che identifica in modo univoco ogni riga di una tabella: due righe non possono avere valori identici in tutte le colonne della superchiave.

Si consideri una tabella `customers` con tre colonne:

```sql
customer_id | name | email
```

Si supponga che `customer_id` ed `email` debbano essere univoci per ogni record. Alcuni esempi di superchiavi per questa tabella sono:

- `customer_id`;
- `{ customer_id, name }`: la combinazione identifica in modo univoco le righe perché `customer_id` da solo è univoco, indipendentemente dall'unicità di `name`;
- `{ customer_id, name, email }`;
- `email`: poiché anche questa colonna ha il vincolo di unicità, ogni record può essere identificato in modo univoco dall'e-mail.

Qualsiasi insieme di attributi che, insieme, identifichi ogni riga può essere una superchiave.

Una **chiave candidata** (*candidate key*) è simile ma un po' diversa: è un insieme di una o più colonne della tabella in grado di identificare in modo univoco ogni record. Una tabella può avere più chiavi candidate, ma ne va scelta una come chiave primaria.

La differenza è che la superchiave può contenere anche attributi aggiuntivi non necessari per identificare le righe in modo univoco, mentre la chiave candidata contiene solo attributi che servono a identificarle. Nell'esempio, `customer_id`, `{ customer_id, name }`, `{ customer_id, name, email }` ed `email` possono essere superchiavi, ma solo `customer_id` ed `email` possono essere chiavi candidate, perché le chiavi candidate non possono includere attributi che non identificano la riga in modo univoco, come `name`. Questo illustra il principio di **minimalità** che distingue le chiavi candidate dalle superchiavi.

### Dipendenze parziali

La 2NF si basa sull'eliminazione delle **dipendenze parziali**. Una dipendenza parziale si verifica in una tabella quando un attributo che non fa parte della chiave primaria dipende solo da una parte di una chiave primaria composta (una chiave composta è una chiave primaria formata da più colonne). Può portare a ridondanza dei dati e anomalie di aggiornamento.

Si consideri una tabella `orders` con queste colonne:

```sql
order_id | item_id | order_date | quantity | order_shipping_city
```

La chiave primaria è la combinazione di `order_id` e `item_id`, perché lo stesso ID di articolo può comparire in ordini diversi, ma la loro combinazione è univoca. Esiste una dipendenza parziale tra `order_id` e `order_shipping_city`: `order_id` fa parte della chiave primaria e `order_shipping_city` dipende da `order_id`, perché tutti gli ordini con lo stesso ID hanno la stessa città di spedizione. La città di spedizione non dipende invece da `item_id`, che fa comunque parte della chiave primaria. Quindi `order_shipping_city` non dipende dall'intera chiave primaria.

Per risolvere il problema si divide la tabella in due tabelle più piccole, `order_header` e `order_items`. In `order_header` si memorizzano le informazioni generali sugli ordini:

```sql
order_id | order_date | order_shipping_city
```

In `order_items` si memorizzano le informazioni sugli articoli dei vari ordini inviati:

```sql
order_id | item_id | quantity
```

Con queste modifiche entrambe le tabelle sono in seconda forma normale.

## Terza forma normale (3NF)

La **terza forma normale** (3NF) si basa sulla seconda. Perché una tabella sia in 3NF deve:

- essere in 2NF;
- avere tutti gli attributi non chiave che dipendono direttamente dalla chiave primaria, cioè nessun attributo non chiave deve dipendere da un altro attributo non chiave.

### Dipendenze transitive

Una **dipendenza transitiva** si verifica quando un attributo che non fa parte della chiave primaria dipende da un altro attributo che non fa parte della chiave primaria, il quale a sua volta dipende dalla chiave primaria.

Si modifichi la tabella `orders` in modo che abbia queste colonne:

```sql
order_id | customer_id | customer_city | city_postal_code | order_date | quantity
```

La chiave primaria è `order_id`, perché identifica in modo univoco ogni riga. Nella tabella c'è una dipendenza transitiva:

```sql
order_id > customer_id > customer_city > city_postal_code
```

Il CAP della città è determinato dalla città del cliente, che è determinata dall'ID del cliente, a sua volta determinato dall'ID dell'ordine. `city_postal_code`, che non fa parte della chiave primaria, è determinato da `customer_city`, che neppure fa parte della chiave primaria, ma `customer_city` è determinata da `order_id` tramite `customer_id`. Ne consegue che il CAP si ripeterà per ogni ordine effettuato da clienti che abitano nella stessa città, causando ridondanza; inoltre una modifica del CAP di una città richiederebbe aggiornamenti su più record.

Per risolvere la dipendenza transitiva la tabella va divisa in più tabelle. Prima una tabella `orders`:

```sql
order_id | customer_id | order_date | quantity
```

Poi una tabella `customers`:

```sql
customer_id | city_name
```

E una tabella `cities`:

```sql
city_name | city_postal_code
```

In questo modo la dipendenza transitiva viene eliminata.

## Forma normale di Boyce-Codd (BCNF)

La **forma normale di Boyce-Codd** (BCNF) è nota anche come «forma normale 3.5», perché affronta alcune anomalie che la terza forma normale può non risolvere. Perché una tabella sia in BCNF deve:

- essere in 3NF;
- avere ogni lato sinistro di una dipendenza funzionale che sia una superchiave.

L'obiettivo è garantire che ogni attributo, o insieme di attributi, che ne determina un altro sia una superchiave, cioè una chiave candidata o un suo sovrainsieme.

## Conclusioni

Conoscere e applicare le forme normali è essenziale per progettare database relazionali robusti ed efficienti. Eliminando la ridondanza dei dati e garantendo dipendenze logiche, la normalizzazione porta a una migliore integrità dei dati, a minori requisiti di archiviazione e a una manutenzione del database più semplice. In genere conviene puntare a raggiungere almeno la terza forma normale (3NF).
