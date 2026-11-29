# Grafi

## Cosa sono i grafi

I **grafi** sono strutture dati usate per rappresentare le connessioni o le relazioni tra oggetti o entità, e vengono spesso usati per modellare **reti**. Tra i tipi di rete che si possono modellare con un grafo ci sono i social network, le reti di trasporto, le reti di comunicazione e persino i sistemi di raccomandazione. Per esempio, un grafo può rappresentare le connessioni tra gli utenti di una piattaforma social o i collegamenti tra le città di una rete stradale. Sono molto versatili.

Un grafo viene spesso rappresentato come un insieme di punti o cerchi collegati da linee. Cerchi e linee rappresentano le due componenti principali di un grafo: **nodi** e **archi**.

[GRAFICO / IMMAGINE: grafo semplice con cinque nodi A, B, C, D, E. A è collegato a B; B è collegato ad A, C e D; C è collegato a B e D; D è collegato a B, C ed E; E è collegato a D]

- I **nodi** (*nodes*), detti anche **vertici** (*vertices*), rappresentano gli oggetti o le entità che fanno parte della rete modellata dal grafo: possono essere utenti, prodotti, stazioni, città o qualsiasi altra entità del modello. Nell'esempio i nodi sono cerchi con le lettere A, B, C, D ed E, per distinguerli visivamente.
- Gli **archi** (*edges*) sono le connessioni tra i nodi. Se due nodi sono collegati da un arco, significa che sono in qualche modo connessi nella rete. Nell'esempio ci sono cinque archi che collegano le varie coppie di nodi: il nodo A è collegato al nodo B, il nodo B è collegato ai nodi A, C e D, e così via.

Il significato specifico della connessione dipende dal contesto: può essere fisico, come una strada reale che collega due città, oppure più astratto, come il legame tra due utenti di un social network.

Se due nodi sono collegati direttamente da un arco, come A e B nell'esempio, si dicono **nodi adiacenti**.

[GRAFICO / IMMAGINE: lo stesso grafo con i nodi A e B evidenziati per mostrare che sono nodi adiacenti]

## Tipi di grafo

Esistono diversi tipi di grafo, con caratteristiche e applicazioni differenti. Ecco alcuni dei principali.

### Grafi non orientati

I **grafi non orientati** (*undirected graphs*) sono grafi i cui archi non hanno una direzione specifica. Questo tipo di arco si rappresenta di solito con una linea retta tra i nodi.

[GRAFICO / IMMAGINE: grafo non orientato, con tutti gli archi disegnati come linee rette senza frecce]

Se c'è un arco che collega i nodi A e B, la connessione funziona in entrambe le direzioni: da A a B e da B ad A. A seconda della rete modellata, la connessione può avere significati diversi. Per esempio, se si modellano le connessioni tra gli utenti di un social network, significa che l'utente A è connesso all'utente B e l'utente B è connesso all'utente A: la connessione è **bidirezionale**.

### Grafi orientati

Nei **grafi orientati** (*directed graphs*) gli archi hanno invece una direzione specifica. Se c'è una connessione dal nodo A al nodo B, ciò non implica necessariamente che ci sia una connessione dal nodo B al nodo A. Gli archi di un grafo orientato sono spesso rappresentati come linee rette che terminano con una freccia per indicare la direzione.

Nell'esempio seguente si può andare dal nodo A al nodo B ma non dal B all'A, a causa della direzione dell'arco.

[GRAFICO / IMMAGINE: grafo orientato con le frecce A→B, B→C, C→D, D→B, D→E]

Un grafo orientato è utile, per esempio, per modellare una rete stradale con strade a senso unico: dalla città A si può andare alla città B attraverso quella strada, ma non dalla B alla A, per la quale servirà un percorso diverso.

Se tra due nodi di un grafo orientato esiste una connessione a doppio senso, la si rappresenta con **due archi orientati** tra di essi. Nell'esempio seguente si può andare dal nodo B al nodo D e dal nodo D al nodo B, perché i due nodi sono collegati da due archi, ciascuno con la propria direzione.

[GRAFICO / IMMAGINE: grafo orientato con una connessione bidirezionale tra B e D, rappresentata da due frecce, una da B a D e una da D a B]

### Grafi con nodi etichettati

In un **grafo con nodi etichettati** (*vertex labeled graph*) ogni nodo è associato a un'**etichetta** (*label*) o identificatore, oltre ai suoi dati. Le etichette servono a identificare i nodi, a rappresentarli visivamente e a memorizzare informazioni aggiuntive su di essi. Per esempio, in un grafo che rappresenta una rete di trasporti i nodi potrebbero essere città e le etichette i loro nomi, le coordinate o qualsiasi altra caratteristica utile ai fini del modello.

### Grafi ciclici

I **grafi ciclici** (*cyclic graphs*) sono grafi orientati con almeno un **ciclo**. Un ciclo è un percorso che si può seguire lungo gli archi di un grafo e che riporta al nodo iniziale da cui si è partiti.

Nell'esempio seguente c'è un grafo orientato che, a un'osservazione più attenta, contiene un ciclo: partendo dal nodo B, andando al nodo C e poi al nodo D, si può tornare al nodo B attraverso gli archi orientati. Questo è un ciclo, quindi il grafo è ciclico.

[GRAFICO / IMMAGINE: grafo orientato con un ciclo B → C → D → B]

### Grafi con archi etichettati e grafi pesati

Nei **grafi con archi etichettati** (*edge labeled graphs*) gli archi sono associati a etichette, di solito disegnate accanto all'arco corrispondente.

I **grafi pesati** (*weighted graphs*) sono un tipo specifico di grafo con archi etichettati, in cui le etichette rappresentano valori che si possono confrontare e usare per operazioni aritmetiche. Alcuni archi hanno un **peso** (*weight*) maggiore, altri minore. I pesi rappresentano il "costo" dell'arco: per esempio la distanza tra due città o il tempo necessario per andare da una città all'altra.

Nell'esempio seguente il peso è scritto accanto al relativo arco. Il "costo" per andare dal nodo B al nodo D è 3 e, poiché il grafo è non orientato, è lo stesso costo per tornare dal nodo D al nodo B.

[GRAFICO / IMMAGINE: grafo pesato con pesi numerici accanto a ogni arco, per esempio peso 3 tra i nodi B e D]

### Grafi orientati aciclici (DAG)

Un altro tipo molto comune di grafo in informatica è il **grafo orientato aciclico** (*directed acyclic graph*, **DAG**): un grafo orientato **senza cicli**.

Nell'esempio seguente è orientato perché ogni arco ha una direzione, ed è aciclico perché non ha cicli: partendo da un nodo specifico non è possibile tornare ad esso, a causa della direzione degli archi (le connessioni sono A→B, B→C, B→D, C→D, D→E).

[GRAFICO / IMMAGINE: DAG con connessioni da A a B, da B a C, da B a D, da C a D e da D a E]

### Grafi non connessi

L'ultimo tipo di grafo trattato è il **grafo non connesso** (*disconnected graph*): un grafo con due o più gruppi di nodi non collegati da alcun arco. Un esempio reale è un social network con due o più gruppi di persone che non si conoscono e non hanno amici in comune.

Nell'esempio seguente la prima componente ha i nodi A, B e C (A è collegato a B, B è collegato a C), la seconda componente ha i nodi D ed E collegati tra loro. Tra le due componenti non ci sono archi, quindi il grafo è non connesso.

[GRAFICO / IMMAGINE: grafo non connesso con due componenti separate: {A, B, C} e {D, E}]

I grafi si possono implementare in vari modi, tra cui insiemi, funzioni e array (vedi più avanti in questo modulo le matrici e le liste di adiacenza). Conoscere i grafi e le caratteristiche dei vari tipi è essenziale per risolvere un'ampia gamma di problemi dell'informatica e di altri campi.

## Ricerca in profondità e in ampiezza (DFS e BFS)

Quando si inizia a lavorare con strutture dati e algoritmi si scopre presto che una delle operazioni più comuni è **visitare ogni nodo**. Questo processo si chiama **attraversamento** (*traversal*) della struttura dati. Gli attraversamenti servono a fare qualcosa con ogni singolo nodo: stampare i valori, cercare un valore specifico o eseguire certe operazioni sui nodi. Visitando sistematicamente ogni nodo ci si assicura di non saltarne nessuno.

Ma come stabilire l'ordine in cui attraversare la struttura? Da dove partire e come scegliere il nodo successivo? Senza un modo chiaro di attraversare la struttura dati, percorrerla sarebbe come camminare in un labirinto senza un percorso da seguire. Per questo diventano importanti algoritmi come la **ricerca in ampiezza** (*breadth-first search*, **BFS**) e la **ricerca in profondità** (*depth-first search*, **DFS**). Sono usati comunemente per attraversare i grafi e per trovare un percorso tra due nodi; quando si usano per attraversare una struttura dati, definiscono l'ordine in cui visitare i nodi per essere certi di non saltarne nessuno.

### Ricerca in ampiezza (BFS)

La BFS è un algoritmo che **visita tutti i nodi vicini prima di passare al livello successivo** del grafo. Può essere usata per trovare il **percorso più breve** tra due nodi in un grafo non pesato: analizzando tutti i nodi di ogni livello, trova per primo il percorso con il minor numero di archi.

Di solito la BFS si implementa con una **queue** (coda) per tenere traccia dei nodi da visitare. Le code seguono il metodo FIFO (*first in, first out*): il primo nodo aggiunto alla coda è il primo a essere rimosso.

L'algoritmo funziona così:

1. Si parte da un nodo specifico.
2. Quel nodo viene marcato come visitato e aggiunto alla coda.
3. Finché la coda non è vuota, si rimuove dalla coda (*dequeue*) il nodo corrente; poi, per ognuno dei suoi vicini, se non è stato visitato lo si marca come visitato e lo si aggiunge alla coda.

Una considerazione importante: poiché la BFS richiede di memorizzare una coda, che può contenere molti nodi, i **requisiti di spazio** dell'algoritmo possono essere notevoli, soprattutto per grafi con molti nodi sullo stesso livello.

Vediamo un esempio di BFS applicata a un tipo particolare di grafo chiamato **albero** (*tree*). Gli alberi sono sostanzialmente grafi senza cicli in cui i nodi sono organizzati in una gerarchia (i cicli sono percorsi che iniziano e finiscono nello stesso nodo). Applichiamo la BFS a questo albero:

[GRAFICO / IMMAGINE: albero con nodi A–G disposti in gerarchia: A è la radice con figli B e C; B ha figli D ed E; C ha figli F e G]

| Passo | Operazione | Queue (coda) | Visited (visitati) |
|---|---|---|---|
| 1 | Si parte dalla radice A: la si aggiunge alla coda e la si marca subito come visitata | `[A]` | `{A}` |
| 2 | Si rimuove A dalla coda; si aggiungono i suoi figli non visitati (B e poi C) e li si marca come visitati | `[B, C]` | `{A, B, C}` |
| 3 | Si rimuove B; si aggiungono i figli non visitati D ed E | `[C, D, E]` | `{A, B, C, D, E}` |
| 4 | Si rimuove C; si aggiungono i figli non visitati F e G | `[D, E, F, G]` | `{A, B, C, D, E, F, G}` |
| 5 | Si rimuove D: non ha figli non visitati, l'insieme dei visitati non cambia | `[E, F, G]` | `{A, B, C, D, E, F, G}` |
| 6 | Si rimuove E: nessun figlio non visitato | `[F, G]` | `{A, B, C, D, E, F, G}` |
| 7 | Si rimuove F: nessun figlio non visitato | `[G]` | `{A, B, C, D, E, F, G}` |
| 8 | Si rimuove G: nessun figlio non visitato | `[]` | `{A, B, C, D, E, F, G}` |

L'ordine in cui i nodi dello stesso livello vengono aggiunti alla coda dipende dall'implementazione della struttura dati e dall'ordine in cui gli archi sono memorizzati nella rappresentazione del grafo. Se l'implementazione è coerente, l'ordine specifico in cui si attraversano i nodi dello stesso livello non influisce sulla correttezza dell'algoritmo: tutti i nodi vengono comunque visitati livello per livello.

Quando la coda è vuota, l'attraversamento è completo. I nodi sono stati attraversati in quest'ordine:

**A → B → C → D → E → F → G**

[GRAFICO / IMMAGINE: lo stesso albero con frecce che mostrano l'ordine di attraversamento BFS A, B, C, D, E, F, G, livello per livello]

Si noti come l'algoritmo visiti i nodi **per livello**: si parte dal nodo A, si passa al livello successivo per visitare B e C, poi al livello successivo per D, E, F e G. Questo è il principio fondamentale della BFS.

### Ricerca in profondità (DFS)

Mentre la BFS visita prima tutti i nodi vicini dello stesso livello, la DFS **segue ogni ramo il più in profondità possibile prima di tornare indietro** (*backtracking*). Si può immaginare l'algoritmo come l'esplorazione di un labirinto: si sceglie un percorso e lo si segue fino a un vicolo cieco o all'uscita; se si arriva a un vicolo cieco, si torna indietro e si sceglie un altro percorso.

La DFS è usata comunemente per risolvere rompicapo con un'unica soluzione, per rilevare i cicli in un grafo e per trovare le componenti connesse di un grafo.

Si può implementare con la **ricorsione** oppure con una struttura dati **stack** (pila) per tenere traccia dei nodi. Gli stack seguono il metodo LIFO (*last in, first out*): l'ultimo nodo aggiunto allo stack è il primo a esserne rimosso.

L'algoritmo funziona così:

1. Si parte da un nodo specifico.
2. Quel nodo viene marcato come visitato e aggiunto allo stack.
3. Finché lo stack non è vuoto, si estrae (*pop*) il nodo corrente: è il momento in cui lo si "visita" o lo si elabora (per esempio stampandone il valore). Poi tutti i suoi vicini non visitati vengono marcati come visitati e aggiunti allo stack.

Uno dei limiti dell'algoritmo è che **non è sempre garantito che trovi il percorso più breve** tra due nodi in un grafo non pesato.

Vediamo un esempio di DFS applicata allo stesso albero.

[GRAFICO / IMMAGINE: lo stesso albero A–G, pronto per la dimostrazione della DFS]

| Passo | Operazione | Stack (pila) | Visited (visitati) |
|---|---|---|---|
| 1 | Si parte dalla radice A: la si marca come visitata e la si aggiunge allo stack | `[A]` | `{A}` |
| 2 | Si estrae A; si aggiungono i figli B e C in ordine inverso (prima C, poi B) in modo che B sia in cima (LIFO) e venga elaborato per primo; li si marca come visitati | `[C, B]` | `{A, B, C}` |
| 3 | Si estrae B; si aggiungono i figli D ed E in ordine inverso (prima E, poi D) e li si marca come visitati | `[C, E, D]` | `{A, B, C, D, E}` |
| 4 | Si estrae D: non ha figli da aggiungere | `[C, E]` | `{A, B, C, D, E}` |
| 5 | Si estrae E: non ha figli da aggiungere | `[C]` | `{A, B, C, D, E}` |
| 6 | Si estrae C; si aggiungono i figli F e G in ordine inverso (prima G, poi F) e li si marca come visitati | `[G, F]` | `{A, B, C, D, E, F, G}` |
| 7 | Si estrae F: non ha figli da aggiungere | `[G]` | `{A, B, C, D, E, F, G}` |
| 8 | Si estrae G: non ha figli da aggiungere | `[]` | `{A, B, C, D, E, F, G}` |

Quando lo stack è vuoto l'attraversamento è completo e tutti i nodi sono stati visitati. L'ordine di visita è:

**A → B → D → E → C → F → G**

[GRAFICO / IMMAGINE: albero con numeri che mostrano l'ordine di attraversamento DFS: A(1), B(2), D(3), E(4), C(5), F(6), G(7)]

Si noti come si parta dal nodo A e si scenda lungo l'albero fino al nodo B e ai nodi D ed E, prima di risalire al nodo C e poi ai nodi F e G. Questo è il principio fondamentale della DFS: **percorrere un cammino completo prima di tornare indietro** e cercare altri percorsi.

In questo esempio abbiamo usato uno stack. In alternativa, la DFS si può implementare con la **ricorsione**: la funzione elabora il nodo corrente e poi richiama sé stessa per ciascuno dei suoi vicini non visitati; è lo stack delle chiamate di funzione a gestire implicitamente l'ordine LIFO.

### BFS e DFS a confronto

BFS e DFS sono entrambi algoritmi essenziali per attraversare grafi e alberi:

| | BFS | DFS |
|---|---|---|
| Strategia | Esplora i nodi livello per livello | Segue un ramo il più in profondità possibile prima di tornare indietro |
| Struttura di supporto | Queue (FIFO) | Stack (LIFO) o ricorsione |
| Adatta a | Trovare il percorso più breve in un grafo non pesato | Risolvere labirinti, rilevare cicli, trovare componenti connesse |

Conoscerne pro e contro aiuta a scegliere l'algoritmo giusto per un problema specifico.

## Matrici e liste di adiacenza

I grafi sono strutture dati molto potenti, formate da un insieme di nodi (o vertici) e dagli archi che li collegano. Nel codice ci sono due modi comuni di implementarli:

- le **matrici di adiacenza** (*adjacency matrices*);
- le **liste di adiacenza** (*adjacency lists*).

### Matrici di adiacenza

Una **matrice di adiacenza** è un array bidimensionale in cui righe e colonne rappresentano i vertici del grafo. I valori nella matrice rappresentano gli archi, cioè le connessioni tra i nodi. Per esempio, se una matrice è memorizzata in una variabile `matrix`, il valore in `matrix[i][j]`, dove `i` è la riga e `j` la colonna, rappresenta l'arco o la connessione tra il nodo `i` e il nodo `j`.

I valori hanno significati diversi a seconda che il grafo sia pesato o meno:

- se il grafo è **non pesato**, il valore `1` indica che esiste un arco tra quei nodi, mentre `0` indica che non c'è alcun arco;
- se il grafo è **pesato**, il valore rappresenta il peso dell'arco che collega i nodi.

Un grande vantaggio della matrice di adiacenza è che verificare se esiste un arco tra due nodi richiede tempo costante **O(1)**: basta trovare quel valore nell'array 2D. Questa efficienza ha però un prezzo: le matrici di adiacenza hanno un grande requisito di spazio quadratico, **O(V²)**, dove `V` è il numero di nodi del grafo. Questo è inefficiente per i **grafi sparsi** (*sparse graphs*), cioè quelli con pochi archi: in tal caso si memorizzano molti `0` per rappresentare l'assenza di archi, e questi `0` occupano comunque memoria.

Le matrici di adiacenza sono inefficienti anche per trovare i vicini di un nodo, perché bisogna scorrere un'intera riga o colonna per trovare gli `0` e gli `1` che rappresentano gli archi. Nel caso peggiore ci vuole tempo **O(V)**.

Vediamo la matrice di adiacenza di questo grafo.

[GRAFICO / IMMAGINE: grafo con quattro nodi A, B, C, D: A è collegato a B, C e D; B è collegato ad A e D; C è collegato ad A; D è collegato ad A e B]

Nella matrice di adiacenza:

- ogni **riga** rappresenta un nodo (la prima riga è il nodo A, la seconda il nodo B, e così via);
- ogni **colonna** rappresenta a sua volta un nodo;
- ogni **valore** indica se esiste un arco tra la coppia di nodi: `0` significa che non c'è alcun arco, `1` che c'è.

I valori sulla **diagonale** indicano se ciascun nodo ha un **self-loop** (un arco che collega il nodo a sé stesso). Nell'esempio sono tutti `0` perché il grafo non ha self-loop.

Ecco una rappresentazione visiva della matrice, per mostrare come righe e colonne corrispondano ai nodi. La prima riga è `[0, 1, 1, 1]` perché il nodo A ha archi verso i nodi B, C e D:

```
#      A  B  C  D
# A   [0, 1, 1, 1],
# B   [1, 0, 0, 1],
# C   [1, 0, 0, 0],
# D   [1, 1, 0, 0]
```

E la stessa matrice implementata in codice JavaScript:

```js
const adjacencyMatrix = [
  [0, 1, 1, 1], // The neighbors of A are B, C, and D
  [1, 0, 0, 1], // The neighbors of B are A and D
  [1, 0, 0, 0], // The only neighbor of C is A
  [1, 1, 0, 0]  // The neighbors of D are A and B
];
```

### Liste di adiacenza

Un altro modo comune di rappresentare i grafi è usare le **liste di adiacenza**. Una lista di adiacenza è un array o un oggetto (o una `Map`) che memorizza tutti i vicini di ciascun nodo. Si implementa in due modi comuni:

- come **array**, in cui ogni indice rappresenta un nodo e l'array memorizzato in quell'indice contiene i suoi vicini;
- come **oggetto** (o `Map`), in cui ogni chiave rappresenta un nodo e il valore associato (un array) contiene i suoi vicini.

Le liste di adiacenza sono più efficienti delle matrici in termini di spazio: hanno complessità spaziale **O(V + E)**, dove `V` è il numero di vertici (nodi) ed `E` il numero di archi. Sono efficienti anche per trovare tutti i nodi vicini, perché basta accedere alla lista associata al nodo.

Anche qui c'è però un compromesso: le liste di adiacenza sono meno efficienti delle matrici per determinare se esiste un arco tra due nodi. La ricerca richiede di solito tempo **O(deg(v))** (dove `deg(v)` è il numero di vicini del nodo che si sta controllando) e, nel caso peggiore, **O(V)** se un nodo è collegato a tutti gli altri.

Ecco la lista di adiacenza dello stesso grafo, implementata come **oggetto**: ogni chiave è un nodo e il valore associato è un array con tutti i vicini del nodo corrispondente.

```js
const adjacencyList = {
  A: ["B", "C", "D"],
  B: ["A", "D"],
  C: ["A"],
  D: ["A", "B"]
};
```

In alternativa si può implementare come **array 2D**, dove ogni indice rappresenta un nodo: l'indice 0 è il nodo A, l'indice 1 il nodo B e così via.

```js
const adjacencyList = [
  ["B", "C", "D"], // Neighbors of A (index 0)
  ["A", "D"],      // Neighbors of B (index 1)
  ["A"],           // Neighbors of C (index 2)
  ["A", "B"]       // Neighbors of D (index 3)
];
```

Anche se questo array 2D può somigliare alla matrice di adiacenza, le due strutture sono molto diverse:

- la **matrice di adiacenza** memorizza `0`, `1` o altri valori che rappresentano gli archi o i loro pesi;
- la **lista di adiacenza** memorizza l'elenco effettivo di tutti i vicini di ciascun nodo.

È una differenza molto importante da avere chiara.

### Matrice o lista?

| | Matrice di adiacenza | Lista di adiacenza |
|---|---|---|
| Spazio | `O(V²)` | `O(V + E)` |
| C'è un arco tra due nodi? | `O(1)` | `O(deg(v))`, nel caso peggiore `O(V)` |
| Trovare i vicini di un nodo | `O(V)` (si scorre una riga o colonna) | Efficiente (si accede alla lista del nodo) |
| Adatta a | Grafi **densi**, con molti archi | Grafi **sparsi**: è di solito la scelta preferita negli scenari reali |

Entrambe sono importanti per implementare i grafi; la scelta dipende dalle dimensioni del grafo e da come servono i dati.
