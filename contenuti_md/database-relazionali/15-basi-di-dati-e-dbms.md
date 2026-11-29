# Basi di dati e DBMS

## Strumenti

Per seguire gli esempi sono utili i seguenti strumenti:

- **MySQL Community Server**: il database server.
- **Terminale / shell**: ambiente a riga di comando per interagire con il database tramite istruzioni SQL.
- **MySQL Workbench**: ambiente grafico per interagire con il database.
- **DBeaver**: altro ambiente grafico per interagire con il database.
- **Documentazione ufficiale MySQL**: https://dev.mysql.com/doc/refman/8.4/en

## Che cos'è un database

Un **database** (o *base di dati*) è una raccolta organizzata di dati correlati tra loro, archiviati in un formato facilmente accessibile e utilizzati per rappresentare una porzione del mondo reale. È strutturato in modo da consentire una gestione efficiente dei dati, permettendo operazioni di inserimento, aggiornamento, ricerca e cancellazione.

In informatica i database (abbreviati *DB*) sono gli archivi in cui le applicazioni memorizzano i dati in modo **persistente**, per poterli poi leggere, modificare o eliminare. La persistenza è la capacità di un dato di essere conservato oltre la durata di esecuzione di un singolo programma, restando disponibile anche in seguito.

Un database è quindi un insieme di dati:

- organizzati;
- strutturati;
- persistenti (salvati nel tempo);
- gestiti tramite un software chiamato **DBMS**.

Si può pensare a un database come a un archivio digitale intelligente che permette di salvare, cercare e aggiornare informazioni in modo ordinato e sicuro. Esempi tipici sono l'elenco dei clienti, gli studenti e i loro voti, i prodotti e i prezzi, gli ordini e le fatture. Senza database i dati sarebbero sparsi, duplicati o difficili da gestire.

### Dati e informazione

- **Dato**: rappresentazione grezza di un fatto, di un numero o di un evento; è l'unità elementare di informazione e può essere un numero, una parola, un'immagine e così via. Una stringa come `"Maria"` o un numero come `30` sono dati grezzi che, da soli, non raccontano molto.
- **Informazione**: dato elaborato, dotato di significato e di contesto. Qualsiasi contenuto significativo che si possa trasmettere, raccogliere o interpretare è informazione; perché sia utile, però, deve essere organizzata e strutturata in una forma che ne consenta una facile elaborazione.

Per rendere significativi i dati grezzi dell'esempio basta inserirli in un contesto strutturato: «Maria ha 30 anni».

## Il DBMS

Il **DBMS** (*Database Management System*) è il software per la creazione e la manipolazione di un database. È un software di tipo server (architettura client-server) che ha il compito di gestire uno o più database: interviene come **intermediario** in ogni operazione che i programmi compiono sui dati. Inoltre:

- definisce gli utenti e gli amministratori di un database;
- fornisce meccanismi di sicurezza, protezione e controllo dell'integrità dei dati.

### Componenti di un sistema di basi di dati

Un sistema di basi di dati è composto da:

- **dati**: le informazioni vere e proprie;
- **hardware**: computer e server;
- **software (DBMS)**: il programma che gestisce i dati;
- **utenti**: persone o applicazioni che usano i dati;
- **procedure**: regole su come usare e gestire il database.

### Funzioni principali di un DBMS

Il DBMS serve a:

- garantire l'**indipendenza dei dati** (applicazioni e dati sono separati);
- gestire **sicurezza e autorizzazioni**;
- permettere l'**accesso contemporaneo** a più utenti;
- assicurare **integrità e coerenza** dei dati;
- eseguire **backup e ripristino**;
- migliorare le **prestazioni** con l'ottimizzazione delle query.

| Funzione | Descrizione |
|---|---|
| Gestione dati | Crea, legge, modifica, elimina |
| Sicurezza | Controllo degli accessi, permessi |
| Integrità | Regole sui dati, relazioni |
| Concorrenza | Accessi simultanei |
| Persistenza | Salvataggio stabile nel tempo |
| Architettura | Funziona come server in ambienti client-server |

In sintesi, il DBMS è l'intermediario tra i programmi e i dati e garantisce coerenza, sicurezza e prestazioni.

### Componenti interni di un DBMS

- **Motore di archiviazione**: gestisce come i dati vengono salvati.
- **Motore delle query**: interpreta ed esegue le istruzioni SQL.
- **Gestore delle transazioni**: garantisce che i dati siano consistenti.
- **Controllo degli accessi**: gestisce utenti, ruoli e permessi.
- **Catalogo (metadati)**: contiene le informazioni sulla struttura del database.

### RDBMS

Un **RDBMS** (*Relational Database Management System*) è un DBMS basato sul **modello relazionale**: i dati sono strutturati in *relazioni* (comunemente chiamate tabelle), eventualmente associate tra loro tramite vincoli di integrità referenziale (*foreign key*).

MySQL appartiene alla famiglia dei DBMS e, all'interno di questa, al sottogruppo degli RDBMS. Un altro sottogruppo è quello dei DBMS NoSQL, di cui fa parte MongoDB.

## Database file-server e client-server

### File-server

I database *file-server* sono semplici file a cui i programmi accedono direttamente per inserire, visualizzare, modificare o cancellare i dati. Hanno alcuni limiti:

- il sistema accede fisicamente al file;
- più il file è grande, maggiore è il tempo di accesso;
- l'accesso contemporaneo di più utenti rallenta notevolmente il database.

Esempi: MS Access, FileMaker.

### Client-server

I database *client-server* sono un servizio che mette a disposizione il software per interagire con i dati, gestito e manutenuto dai **DBA** (*Database Administrator*). Esempi:

- Microsoft SQL Server, Oracle, MySQL, DB2 (RDBMS);
- PostgreSQL (ORDBMS, *object-relational database system*);
- MongoDB (NoSQL, document store);
- Neo4j (NoSQL, grafo).

Un esempio tipico di richiesta dati: un form HTML invia una richiesta HTTP a un web server; il codice lato server (PHP, Python, Java…) invia una query SQL al database (ad esempio MySQL), che restituisce un *result set*; il web server risponde infine al client.

[GRAFICO / IMMAGINE: schema client-server — form HTML → richiesta HTTP → web server (PHP/Python/Java) → query SQL → database MySQL → result set → risposta]

#### Vantaggi dei database client-server

1. I client non accedono fisicamente al file del database: inviano soltanto la query al motore e il server restituisce solo i dati richiesti.
2. **Velocità**: al crescere delle dimensioni del database il tempo di una query resta pressoché identico, perché in rete viaggiano soltanto la richiesta e i dati restituiti; la dimensione del database diventa irrilevante per il client.
3. Il motore gestisce tutte le connessioni simultanee degli utenti e sfrutta al meglio le prestazioni dell'hardware.
4. **Sicurezza**: in un sistema file-server il file può in certe situazioni arrivare a corrompersi; in un sistema client-server questo non deve poter accadere mai.
5. La sicurezza è garantita anche dalle funzioni offerte dai database client-server. In un sistema gestionale aziendale tutte le tabelle sono collegate tra loro: la mancanza di una gestione delle relazioni può portare a gravi problemi di integrità dei dati.

## Architettura del servizio database

Il database è un servizio che qualcuno fornisce. Nell'architettura client-server il servizio può essere erogato in tre modi: **on premise**, **in cloud** (su macchina virtuale) o come **database as a service**.

### On premise

Il database risiede su server fisici di proprietà dell'azienda, nel suo data center o nei suoi uffici.

- **Hardware**: acquisto, installazione e manutenzione di server, dischi, RAM e cavi di rete sono a carico dell'azienda.
- **Ambiente**: spetta all'azienda garantire condizioni ottimali per la continuità del servizio (condizionamento, continuità elettrica con UPS, sicurezza fisica dei locali).
- **Gestione**: il controllo è totale, a fronte di costi molto alti.
- **Sicurezza**: la sicurezza dei dati è affidata ai DBA.

### Database in cloud (IaaS, *Infrastructure as a Service*)

Si affitta una **macchina virtuale** (VM) presso un provider (come Google Cloud o AWS) e vi si installa il software del database necessario (ad esempio MySQL o MongoDB Community Server).

- **Gestione**: aggiornamenti del sistema operativo, patch di sicurezza del database e backup manuali sono a carico dello sviluppatore.
- **Controllo**: totale sulla configurazione del server.
- **Responsabilità**: se il database smette di funzionare o di rispondere, ad esempio perché il disco è pieno, la responsabilità è dello sviluppatore.

### DBaaS (*Database as a Service*)

È un servizio **completamente gestito dal provider** (ad esempio Google Cloud SQL o MongoDB Atlas).

- **Gestione**: il provider si occupa di aggiornamenti, ridondanza, backup automatici e scalabilità.
- **Controllo**: si accede solo alle funzionalità del database.
- **Responsabilità**: il provider garantisce l'*uptime* tramite un accordo sui livelli di servizio (**SLA**).

### Confronto

| Architettura | Hardware | Costi | Controllo | Manutenzione |
|---|---|---|---|---|
| On-premise | Acquistato e gestito dall'azienda | Alti costi iniziali (hardware) | Massimo (anche fisico) | Totale (hardware + software) |
| Database su VM (cloud) | Affittato (VM) | Fisso per la VM | Totale sul software | Patching e backup manuali |
| DBaaS (es. Atlas) | Trasparente (non visibile) | A piano o a consumo | Solo sulle funzionalità del database | Gestita dal provider |

## Concetti generali sui database

| Concetto | Note |
|---|---|
| Dati | Informazioni salvate (numeri, testi, immagini, vettori) |
| Database | Archivio organizzato di dati persistenti |
| DBMS | Software che gestisce i dati |
| Utenti / ruoli | Persone o applicazioni che accedono ai dati |
| Operazioni principali | Inserimento, aggiornamento, cancellazione, lettura |
| Integrità dei dati | Dati coerenti, corretti e affidabili |
| Sicurezza / autorizzazioni | Chi può leggere o scrivere i dati |
| Backup e restore | Protezione dei dati da guasti o perdite |
| Persistenza | I dati restano salvati anche dopo la chiusura |
| Indipendenza dei dati | Applicazioni e dati sono separati |
| Scalabilità | Capacità di crescere con dati o utenti |
| Accesso concorrente / multi-utenza | Più utenti possono lavorare contemporaneamente |
| Modello dei dati | Organizzazione concettuale dei dati (relazionale, documentale, a grafo, vettoriale…) |

### Concetti specifici dei database relazionali

| Concetto | Applicabilità | Note |
|---|---|---|
| Normalizzazione | Solo RDBMS | Organizzazione delle tabelle per ridurre ridondanza e incongruenze |
| Query SQL | Solo RDBMS / database SQL | Linguaggio per interrogare e aggiornare i dati |
| Chiavi primarie / esterne | Solo RDBMS | Identificano righe uniche e collegano le tabelle |
| Join | Solo RDBMS | Collegamento tra tabelle basato sulle chiavi |

## ACID: le quattro proprietà fondamentali

Le proprietà **ACID** definiscono le regole che rendono le modifiche ai dati affidabili, coerenti e durature:

- **Atomicity (atomicità)**: ogni operazione di modifica è «tutto o niente»; o viene completata per intero, o non avviene affatto.
- **Consistency (coerenza)**: il database passa sempre da uno stato valido a un altro stato valido, rispettando regole e vincoli.
- **Isolation (isolamento)**: le operazioni concorrenti degli utenti non interferiscono tra loro; ogni transazione si comporta come se fosse eseguita da sola.
- **Durability (durabilità)**: una volta confermata, una modifica resta salvata anche se il sistema si blocca subito dopo.

Rilevanza nei diversi tipi di database:

- **RDBMS tradizionali**: ACID è pienamente garantito.
- **NoSQL**: non sempre sono garantite tutte le proprietà ACID. Molti database NoSQL puntano su scalabilità e prestazioni: alcuni offrono ACID solo a livello di singolo documento (ad esempio MongoDB), altri sacrificano l'isolamento completo per ottenere prestazioni maggiori.

## Strutture dati e modelli di database

Le **strutture dati** rappresentano il modo in cui le informazioni sono organizzate e memorizzate per facilitarne il recupero e la gestione. Ogni struttura ha caratteristiche specifiche che la rendono più o meno adatta a certi scenari applicativi. Nei sistemi di basi di dati queste strutture sono implementate attraverso diversi **modelli di database**, ciascuno pensato per esigenze specifiche di utilizzo, prestazioni e scalabilità.

### Relazionale

I dati sono organizzati in **tabelle** (o *relazioni*), paragonabili a fogli di calcolo. Ogni tabella ha **colonne** (campi) e **righe** (record): le righe rappresentano entità specifiche, le colonne ne descrivono gli attributi. Le tabelle sono collegate tramite chiavi primarie ed esterne.

Esempi: MySQL, PostgreSQL, Oracle, SQL Server. I database relazionali sono ottimi quando i dati sono strutturati e hanno relazioni definite, come in applicazioni aziendali, siti web o sistemi gestionali.

### Time series

Una **serie temporale** è una sequenza di misurazioni ordinate nel tempo, usata per tracciare cambiamenti e osservare tendenze. I database di questo tipo:

- sono ottimizzati per scritture continue di dati temporali (*append-only*);
- eseguono in modo efficiente query su intervalli di tempo e aggregazioni (media, minimo, massimo per ora o per giorno);
- offrono funzioni integrate: compressione, *downsampling* (riduzione del dettaglio dei dati vecchi) e *retention policy* (eliminazione automatica dopo un certo periodo);
- usano il formato *timestamp* + *tag* + uno o più valori.

Esempi: InfluxDB, TimescaleDB, OpenTSDB. Esempio: una stazione meteo che registra più grandezze ogni ora.

```json
{
  "timestamp": "2025-02-21T12:00:00Z",
  "tags": { "sensor_id": "stazione_01", "luogo": "Genova" },
  "fields": { "temperatura": 22.5, "umidita": 48.2, "pressione": 1013.2 }
}
```

### Colonnare

Memorizza i dati **per colonne** anziché per righe, il che è vantaggioso per analisi su grandi volumi di dati. Esempio di database colonnare analitico: Amazon Redshift, ottimizzato per query su grandi dataset.

Si consideri un'analisi di vendite con questi dati di partenza:

| Prodotto | Data | Vendite |
|---|---|---|
| A | Gennaio | 100 |
| A | Febbraio | 110 |
| B | Gennaio | 130 |
| B | Febbraio | 140 |

Sul disco un database colonnare li archivia per colonna:

```text
Prodotto: [A, A, B, B]
Data:     [Gennaio, Febbraio, Gennaio, Febbraio]
Vendite:  [100, 110, 130, 140]
```

Per calcolare le vendite totali per mese, il database legge dal disco solo le colonne necessarie (`Data` e `Vendite`), ignorando le altre:

| Mese | Vendite totali |
|---|---|
| Gennaio | 230 |
| Febbraio | 250 |

Il risultato è identico a quello di un RDBMS. La differenza è che, con una tabella di 100 colonne di cui servono solo le vendite, un RDBMS legge dal disco tutte e 100 le colonne, mentre il database colonnare legge soltanto quella delle vendite. Per questo si chiama colonnare ed è nato per i Big Data.

### NoSQL (*Not Only SQL*)

Pensato per scalabilità e flessibilità. **NoSQL non indica un singolo modello, ma una famiglia di database con caratteristiche diverse.** Le tipologie principali sono:

- **Document-oriented**: archivia i dati in documenti JSON o BSON (ad esempio MongoDB, CouchDB). Ideale per dati semi-strutturati, dove ogni documento può avere campi diversi, e permette query su attributi specifici del documento.
- **Key-value store**: struttura chiave-valore (ad esempio Redis, DynamoDB). Semplice e veloce: ogni dato è identificato da una chiave unica. È ottimizzato per l'accesso diretto e la scalabilità, non per query complesse o relazioni tra dati.
- **Wide-column store**: variante del database colonnare (Apache Cassandra, Google Bigtable). Privilegia scalabilità e distribuzione più dell'analisi complessa; ogni riga può avere molte colonne, anche diverse da riga a riga, ed è ottimizzata per accedere rapidamente a sottoinsiemi di dati.
- **Graph database**: gestisce dati fatti di nodi e connessioni (ad esempio Neo4j).

Esempio di database documentale (MongoDB) che memorizza il profilo di un utente:

```json
{
  "nome": "Mario",
  "cognome": "Rossi",
  "email": "mario.rossi@example.com"
}
```

### A grafo

Memorizza i dati come **nodi** (oggetti) e **archi** (relazioni orientate).

- Nodi: utenti, pagine, post, commenti. Archi: «segue», «amico di», «ha scritto».
- Nodi e archi possono avere attributi (ad esempio nome ed età per un utente, data di inizio per una relazione).
- Sono ideali per interrogare reti di connessioni (amici di amici, percorsi, raccomandazioni).

Esempi: Neo4j, ArangoDB, Amazon Neptune.

Un arco si può rappresentare così: `[UTENTE A] ---SEGUE---> [UTENTE B]`. Nodi e archi sono memorizzati separatamente e ogni arco collega due nodi tramite i loro identificativi:

```json
{
  "nodi": [
    { "id": "A", "nome": "Utente A" },
    { "id": "B", "nome": "Utente B" }
  ],
  "archi": [
    { "da": "A", "a": "B", "relazione": "segue",
      "data_inizio": "2025-01-10", "categoria": "amico stretto" }
  ]
}
```

Nell'arco, `relazione`, `data_inizio` e `categoria` sono gli attributi dell'arco.

### Vettoriale

I **database vettoriali** memorizzano i dati come **vettori numerici** (*embedding*): liste di numeri, prodotte da modelli di intelligenza artificiale, che rappresentano il significato di testi, immagini o suoni. Invece di cercare corrispondenze esatte, trovano i dati **più simili** calcolando la distanza tra vettori. Usi tipici:

- ricerca semantica: risultati in base al significato, non alle sole parole usate;
- sistemi di raccomandazione: contenuti simili a quelli già apprezzati;
- ricerca di immagini simili e riconoscimento di contenuti;
- chatbot e sistemi basati su AI (ad esempio recupero dei documenti pertinenti da fornire al modello).

Esempi: Pinecone, Milvus, Weaviate, Qdrant, Chroma (e l'estensione pgvector per PostgreSQL).

Un testo viene trasformato in un vettore, e testi dal significato simile producono vettori vicini:

```text
"gatto"  → [0.12, 0.87, 0.34, ...]
"felino" → [0.10, 0.85, 0.36, ...]   ← vicino: significato simile
"auto"   → [0.91, 0.05, 0.62, ...]   ← lontano: significato diverso
```

Il database confronta i vettori e restituisce quelli più vicini al vettore della domanda.

### Vantaggi e svantaggi dei modelli

| Modello | Vantaggi | Svantaggi |
|---|---|---|
| Relazionale | Strutturato, sicuro, supporta le transazioni | Scalabilità limitata |
| Time series | Ottimizzato per dati temporali | Meno flessibile per altri tipi di dati |
| Colonnare | Ottime prestazioni su grandi dataset | Non adatto a transazioni complesse |
| Grafo | Ottimo per dati con relazioni complesse | Più difficile da modellare |
| NoSQL | Scalabilità, flessibilità | Minore supporto per le transazioni ACID |

## Progettazione di un database

La progettazione procede in tre livelli successivi, dal più astratto al più concreto.

### Modello concettuale

- **Definizione**: rappresenta i dati e le loro relazioni a un livello astratto, senza preoccuparsi di dettagli tecnici o implementativi.
- **Obiettivo**: descrivere la struttura dei dati in modo comprensibile per utenti e analisti, senza vincoli tecnologici.
- **Strumento tipico**: diagrammi Entity-Relationship (ER) o diagrammi delle classi UML (*Unified Modeling Language*).
- **Indipendenza dal DBMS**: non dipende dal tipo di database (relazionale, NoSQL o altro).

### Modello logico

- **Definizione**: traduce il modello concettuale in una struttura più dettagliata, aderente alle regole di un particolare tipo di database (ad esempio relazionale).
- **Obiettivo**: definire tabelle, attributi, chiavi primarie e chiavi esterne, mantenendo ancora un livello di astrazione dalla tecnologia specifica.
- **Strumento tipico**: schema relazionale (tabelle, colonne, vincoli).
- **Dipendenza dal tipo di database**: nel modello relazionale le associazioni tra tabelle si definiscono con chiavi primarie ed esterne.

### Modello fisico

- **Definizione**: rappresenta la struttura effettiva del database così come verrà implementata su uno specifico DBMS.
- **Obiettivo**: ottimizzare il database per le prestazioni, definendo dettagli come tipi di dato specifici, indici, partizionamento e così via.
- **Strumento tipico**: SQL DDL (*Data Definition Language*) per creare tabelle, vincoli e indici.
- **Dipendenza dal DBMS**: è strettamente legato a un DBMS specifico (ad esempio MySQL, PostgreSQL, Oracle).

[GRAFICO / IMMAGINE: le tre fasi della progettazione — modello concettuale → modello logico → modello fisico]
