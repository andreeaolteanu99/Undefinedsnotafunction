# Algoritmi, Big O e strutture dati lineari

## Cos'è un algoritmo

Ogni programma che gira su un dispositivo è formato da un insieme specifico di istruzioni, eseguite in un ordine preciso per portare a termine un compito. Il compito può essere ordinare un insieme di numeri, modificare un'immagine, tenere traccia di un inventario o persino far girare un videogioco.

Qui entrano in gioco gli **algoritmi**. Un algoritmo è un insieme di istruzioni non ambigue per risolvere un problema o eseguire un compito. Puoi pensare agli algoritmi come a "ricette": quando cucini, la ricetta elenca tutti gli ingredienti necessari e fornisce le istruzioni passo passo per preparare un piatto. Allo stesso modo, un algoritmo è una "ricetta" che dice al computer esattamente cosa fare e come farlo.

### Caratteristiche principali degli algoritmi

Gli algoritmi hanno due caratteristiche fondamentali:

- non possono proseguire all'infinito: devono terminare in un **numero finito di passi**;
- ogni passo deve essere **preciso e non ambiguo**.

Possono avere zero, uno o più input e generare uno o più output. I passi di un algoritmo sono indipendenti da qualsiasi linguaggio di programmazione; per farli girare su un computer, però, vanno implementati in un linguaggio, come Python o JavaScript.

### Correttezza ed efficienza

Un algoritmo è **corretto** se, per qualsiasi input valido, l'output coincide con quello atteso. Oltre che corretti, gli algoritmi devono essere anche **efficienti**. L'efficienza si misura in termini di tempo di esecuzione e di spazio in memoria necessario per completare il compito.

Conoscere l'efficienza di un algoritmo è molto importante perché dà un'idea di come si comporterà al crescere della dimensione dell'input. Ordinare 15 numeri interi non è la stessa cosa che ordinarne 1 milione. Se, al crescere della dimensione e della complessità del problema, l'algoritmo non è abbastanza efficiente, si può ottenere un programma lentissimo che può perfino mandare in crash l'intero sistema. Per questo è fondamentale sviluppare e scegliere gli algoritmi più efficienti possibile.

## Cos'è la notazione Big O

Qui diventa importante la **notazione Big O**. Essa descrive le prestazioni nel **caso peggiore** (*worst case*), ovvero il **tasso di crescita** (*growth rate*) di un algoritmo all'aumentare della dimensione dell'input. Il tasso di crescita indica come aumentano le risorse richieste dall'algoritmo al crescere dell'input.

La Big O si concentra sul caso peggiore perché permette di capire quanto un algoritmo possa essere efficiente anche nello scenario peggiore, indipendentemente dall'input.

Tornando all'esempio dell'ordinamento: ordinare 1 milione di interi richiede intuitivamente più tempo e risorse che ordinarne 15. Ma quanto di più? Dipende dall'algoritmo scelto per ordinarli. La notazione Big O non fornisce un numero esatto per descrivere l'efficienza di un algoritmo, ma dà un'idea di **come scala** al crescere dell'input, in base al numero di operazioni che l'algoritmo esegue.

### Dimensione dell'input e termine dominante

Nella notazione Big O la dimensione dell'input si indica di solito con la lettera **n**. Per esempio, se l'input è una lista, `n` indica il numero di elementi della lista.

Per determinare la complessità temporale di un algoritmo in base al numero di operazioni, **non si considerano i fattori costanti né i termini di ordine inferiore**. Man mano che `n` cresce, infatti, il loro peso sul totale delle operazioni diventa sempre più piccolo. Il termine che domina il comportamento complessivo dell'algoritmo è quello di ordine più alto in `n`.

- Se un algoritmo esegue `7n + 20` operazioni, l'influenza della costante `20` sul risultato finale diventa sempre minore al crescere di `n`. Il termine `7n` tende a dominare e definisce il comportamento e l'efficienza complessivi dell'algoritmo.
- Se un algoritmo esegue `20n² + 15n + 7` operazioni, il termine `20n²` tende a dominare al crescere di `n`: l'algoritmo ha quindi una complessità temporale **quadratica**, perché il termine dominante contiene `n²`.

## Complessità temporali più comuni

La complessità quadratica è solo una delle tante complessità temporali che si incontrano negli algoritmi. Vediamo le più comuni.

| Notazione | Nome | Idea |
|---|---|---|
| `O(1)` | Tempo costante | Stesso tempo, qualunque sia la dimensione dell'input |
| `O(log n)` | Tempo logaritmico | Il tempo cresce lentamente al crescere dell'input |
| `O(n)` | Tempo lineare | Il tempo cresce in proporzione all'input |
| `O(n log n)` | Tempo log-lineare | Tipico degli algoritmi di ordinamento efficienti |
| `O(n²)` | Tempo quadratico | Il tempo cresce quadraticamente rispetto all'input |
| `O(2^n)` | Tempo esponenziale | Inefficiente negli scenari reali |
| `O(n!)` | Tempo fattoriale | Inefficiente negli scenari reali |

### O(1): tempo costante

Quando un algoritmo ha complessità a tempo costante, impiega lo stesso tempo per essere eseguito, indipendentemente dalla dimensione dell'input. Per esempio, controllare se un numero è pari o dispari richiede sempre lo stesso tempo, qualunque sia il numero.

```js
function checkEvenOrOdd(number) {
  if (number % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}
```

### O(log n): tempo logaritmico

Il tempo richiesto dall'algoritmo cresce lentamente al crescere dell'input. È una complessità tipica dei problemi in cui la dimensione del problema viene ridotta ripetutamente di una frazione costante.

Per esempio, un noto algoritmo di ricerca, la **ricerca binaria** (*Binary Search*), ha complessità O(log n) nel caso peggiore, perché a ogni confronto elimina metà degli elementi rimanenti: questo la rende molto efficiente.

### O(n): tempo lineare

Il tempo di esecuzione degli algoritmi con questa complessità cresce in proporzione alla dimensione dell'input. Per esempio, un ciclo `for` che scorre tutti gli elementi di una lista esegue più iterazioni man mano che aumentano gli elementi: se la lista raddoppia, anche il numero di operazioni raddoppia circa.

```js
for (const grade of grades) { // grades is an array
  console.log(grade);
}
```

### O(n log n): tempo log-lineare

È la complessità temporale tipica degli algoritmi di ordinamento efficienti, come **Merge Sort** e **Quick Sort**.

### O(n²): tempo quadratico

Il tempo di esecuzione di questi algoritmi cresce in modo quadratico rispetto alla dimensione dell'input, cosa che in genere non è efficiente per i problemi reali. Un esempio comune sono i **cicli annidati**: il ciclo interno esegue `n` iterazioni per ciascuna delle `n` iterazioni del ciclo esterno, per un totale di `n` al quadrato iterazioni.

```js
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    console.log("Hello, World!");
  }
}
```

### Altre complessità

Esistono anche la complessità a **tempo esponenziale**, indicata come `O(2^n)`, e quella a **tempo fattoriale**, indicata come `O(n!)`. Entrambe sono inefficienti negli scenari reali.

## Confronto tra le complessità temporali

Un grafico permette di confrontare la crescita delle funzioni matematiche che rappresentano le complessità temporali più comuni. L'asse x (orizzontale) rappresenta la dimensione dell'input, l'asse y (verticale) il tempo di esecuzione dell'algoritmo. Si vede che la complessità quadratica `O(n²)` (gialla) cresce molto più velocemente delle altre, mentre quella costante `O(1)` (rossa) rimane costante anche quando l'input aumenta.

[GRAFICO / IMMAGINE: grafico di confronto della crescita delle complessità temporali O(1), O(log n), O(n), O(n log n), O(n²)]

## Complessità spaziale

Finora la Big O è stata descritta in termini di tempo, ma la stessa notazione si applica anche allo **spazio**. In questo contesto descrive come cresce lo spazio di memoria richiesto dall'algoritmo al crescere dell'input.

- **Spazio costante `O(1)`**: l'algoritmo richiede sempre la stessa quantità di memoria, anche quando l'input cresce. Un esempio è un algoritmo che crea e memorizza soltanto poche variabili.
- **Spazio lineare `O(n)`**: la memoria richiesta cresce in proporzione alla dimensione dell'input. Un esempio è un algoritmo che crea e memorizza una copia di una lista di lunghezza `n`.
- **Spazio quadratico `O(n²)`**: la memoria richiesta cresce in modo quadratico. Un esempio è la creazione di una matrice 2D, le cui dimensioni dipendono dall'input, che memorizza tutte le possibili coppie.

Gli algoritmi sono i mattoni dei programmi, mentre la notazione Big O è un potente strumento per analizzarne l'efficienza in base a come scalano, nel caso peggiore, i requisiti di tempo e di spazio al crescere dell'input. Comprenderne l'efficienza è fondamentale per sviluppare software che funzioni bene negli scenari reali.

## Tecniche di problem solving per le sfide algoritmiche

Durante il percorso di apprendimento è importante sviluppare solide capacità di *problem solving*, essenziali per affrontare i problemi reali del lavoro quotidiano. Risolvere sfide algoritmiche è un ottimo allenamento: richiede un modo di pensare analitico, la capacità di scomporre il problema nei suoi componenti fondamentali e di trovare una soluzione che generi l'output corretto in modo efficiente.

Ma da dove si comincia? Esistono diverse tecniche per affrontare queste sfide. Come esempio useremo l'inversione di una stringa in JavaScript. Questa è la sfida:

> "Data una stringa, scrivi un algoritmo che restituisca una nuova stringa con i caratteri in ordine inverso."

### Capire il problema

La prima cosa da fare davanti a un problema di questo tipo è **leggere la descrizione più volte** per assicurarsi di averla capita: saltando questo passaggio o leggendo troppo in fretta si rischia di perdere informazioni critiche. Una volta presa familiarità con il problema, si comincia a scomporlo nei suoi componenti fondamentali, chiedendosi:

- "Qual è l'input?"
- "Qual è l'output atteso?"
- "Come posso trasformare l'input nell'output atteso?"

In questo problema l'input è una stringa, perché la sfida inizia con "Data una stringa…". L'output è "una nuova stringa con i caratteri in ordine inverso". Bisogna dunque prendere la stringa originale e invertirla.

Questa analisi iniziale può sembrare ripetitiva, ma è molto utile per assicurarsi di aver compreso del tutto i requisiti. Poi si comincia a pensare a come l'algoritmo trasformerà l'input nell'output.

### Scrivere lo pseudocodice

Nella fase di pianificazione e analisi è comune usare lo **pseudocodice** per tracciare i passi necessari. Lo pseudocodice è una descrizione di alto livello della logica dell'algoritmo, di natura generale e non legata a nessun linguaggio di programmazione. Non è formale come il codice vero e proprio, perché è destinato solo alla lettura umana: dovrebbe essere comprensibile a colpo d'occhio. Il suo scopo principale è dare un'idea chiara della sequenza di passi che verranno eseguiti.

Di solito è un misto di linguaggio scritto comune (per esempio l'inglese) e costrutti di programmazione come `IF`, `ELSE`, `FOR` e `WHILE`. Ecco un esempio di pseudocodice per la sfida "invertire una stringa":

```
GET original_string

SET reversed_string = ""

FOR EACH character IN original_string:
  ADD character TO THE BEGINNING OF reversed_string

DISPLAY reversed_string
```

I passi sono delineati in modo facile da capire. Le parole e i costrutti usati possono variare in base agli standard che si seguono. Volendo, si possono implementare questi passi in JavaScript o in altri linguaggi seguendo la stessa logica, perché lo pseudocodice è indipendente dal linguaggio.

### Scegliere l'algoritmo giusto

A questo punto si sarà notato che il problema si può risolvere in molti modi: questo non è l'unico modo per invertire una stringa. Ma scegliere l'algoritmo giusto è importante. In una lezione precedente si è visto cosa sia la complessità algoritmica e perché sia importante scegliere algoritmi efficienti in termini di tempo e di spazio. Qui entra in gioco il ruolo dello sviluppatore: scegliere l'algoritmo più efficiente per risolvere la sfida.

Valutare i diversi algoritmi disponibili è una capacità fondamentale da allenare. Conviene chiedersi se la soluzione proposta nello pseudocodice sia davvero la migliore. Per esempio, esistono molti algoritmi per ordinare gli elementi, ma alcuni sono più efficienti di altri: il **bubble sort** è molto inefficiente per ordinare liste grandi, mentre il **Quick Sort** è di solito più efficiente.

Per la sfida "invertire una stringa", supponendo di implementare l'algoritmo in JavaScript, si può usare uno di questi approcci:

- usare i metodi built-in `.split("")`, `.reverse()` e `.join("")` per restituire una nuova stringa invertita;
- scorrere i caratteri da sinistra a destra aggiungendo ogni nuovo carattere all'inizio della nuova stringa;
- convertire la stringa in un array e invertirlo manualmente con un ciclo prima di riunirlo in una stringa.

Quale usare? La scelta spetta a chi programma. Decisioni di questo tipo, basate su conoscenze ed esperienza, possono fare una grande differenza nelle prestazioni finali dell'applicazione. Conviene considerare i diversi approcci, la loro efficienza, le implicazioni e l'implementazione, chiedendosi:

- "Come affronterò questo problema?"
- "Quali strutture dati userò?"
- "Le strutture dati scelte sono le più efficienti per il problema?"
- "Sto coprendo tutti i possibili casi limite?"

I **casi limite** (*edge cases*) sono input o condizioni specifici e validi che si trovano ai margini di ciò che l'algoritmo deve gestire. Nella sfida "invertire una stringa", per esempio, un caso limite è ricevere in input una **stringa vuota**. Viene gestito correttamente? In caso contrario, conviene decidere il modo migliore di gestirlo e aggiungerlo allo pseudocodice.

### Implementare la soluzione

Quando il piano è soddisfacente si passa alla fase di **implementazione**, in cui si realizza l'algoritmo in un linguaggio di programmazione. Nello strutturare il programma conviene scrivere **codice modulare**, facile da leggere e da capire. Conviene usare gli strumenti del linguaggio in base alle conoscenze attuali: alcuni linguaggi includono soluzioni integrate per problemi e compiti comuni, e se possibile conviene usarle. Per coerenza, vanno seguite le buone pratiche di JavaScript (o del linguaggio scelto).

Metti alla prova il codice mentre lo scrivi e assicurati di gestire correttamente i casi limite. Quando la soluzione è implementata, verifica che funzioni con tutti gli esempi ed eventualmente fai un *refactoring* per renderla più chiara o più semplice. Tornare sulla propria soluzione è molto importante: lo sviluppo non è necessariamente un processo lineare, passo dopo passo, e si può sempre rivedere il codice usando il pensiero critico per migliorarlo.

Queste sono alcune tecniche comuni per affrontare le sfide algoritmiche: con una pratica costante, le capacità di problem solving si sviluppano gradualmente.

## Array statici e array dinamici

Gli array sono una struttura dati fondamentale dell'informatica. Tutti gli array memorizzano raccolte ordinate di dati, ma, a seconda del tipo, il loro funzionamento "dietro le quinte" può essere diverso. Il comportamento sottostante influisce sull'efficienza del programma, quindi conviene conoscere array statici e dinamici e le loro differenze per scegliere il più efficiente.

### Array statici

Gli **array statici** hanno una **dimensione fissa** e memorizzano gli elementi in posizioni di memoria **adiacenti**.

La dimensione di un array statico viene stabilita quando l'array è inizializzato: una volta allocato quel blocco di memoria, resta fisso e non può cambiare mentre il programma è in esecuzione. È la caratteristica chiave degli array statici.

Memorizzare gli elementi in posizioni adiacenti rende il recupero dei dati più efficiente: il programma può conservare la posizione del primo elemento e usare gli indici per semplici calcoli che permettono di trovare gli altri elementi in memoria. Per questo l'accesso ai valori di un array statico richiede **tempo costante O(1)**, molto efficiente.

Si usa un array statico quando si conosce in anticipo il numero di elementi da memorizzare. È utile anche quando i valori saranno letti molto spesso, dato che l'accesso è molto efficiente. Poiché però questa struttura non può crescere né ridursi, se il numero di elementi può variare conviene un array dinamico. Aumentare la dimensione di un array statico richiederebbe di creare un nuovo array e copiarvi tutti gli elementi del vecchio, operazione inefficiente; un array dinamico gestisce invece questo processo automaticamente.

JavaScript non ha array statici di basso livello come C o Java, ma si può simulare un array a dimensione fissa con l'oggetto `Array` integrato:

```js
let numbers = new Array(3); // fixed size of 3
numbers[0] = 10;
numbers[1] = 20;
numbers[2] = 30;
```

Anche se JavaScript permette di ridimensionare l'array, concettualmente questo rappresenta un array a lunghezza fissa. In JavaScript gli array sono dinamici per impostazione predefinita.

### Array dinamici

Gli **array dinamici** sono più flessibili perché possono **crescere o ridursi automaticamente** mentre il programma è in esecuzione. Funzionano tramite un meccanismo di ridimensionamento automatico che copia gli elementi in un nuovo array quando quello originale è pieno. Il processo è efficiente perché la dimensione del nuovo array viene scelta in modo da rendere meno frequenti queste operazioni computazionalmente costose.

Le complessità delle operazioni principali sono:

| Operazione | Complessità |
|---|---|
| Accesso a un elemento | `O(1)` |
| Inserimento in mezzo all'array | `O(n)` (gli elementi successivi vanno spostati) |
| Inserimento in fondo (con spazio disponibile) | `O(1)` |
| Inserimento in fondo (array pieno, serve ridimensionare) | `O(n)` |

Gli array dinamici si usano quando non si conosce in anticipo il numero di valori da memorizzare, e sono utili anche quando si inseriscono e si eliminano spesso elementi.

### Array dinamici in JavaScript

Per creare un array in JavaScript si scrivono gli elementi tra parentesi quadre, separati da virgole. Questo crea un array dinamico con quattro elementi:

```js
let numbers = [3, 4, 5, 6];
```

Si accede a un elemento scrivendo il nome della variabile seguito dall'indice tra parentesi quadre. Gli indici partono da `0` per il primo elemento e aumentano di `1` per ogni elemento successivo:

```js
numbers[0]; // 3
numbers[1]; // 4
numbers[2]; // 5
numbers[3]; // 6
```

Per aggiornare un valore basta riassegnarlo; ora l'array diventa `[3, 4, 16, 6]`:

```js
numbers[2] = 16
```

Per aggiungere un elemento in fondo si usa il metodo `.push()`; ora l'array diventa `[3, 4, 16, 6, 7]`:

```js
numbers.push(7)
```

JavaScript non ha un metodo `.insert()` come Python, ma per inserire elementi in un indice specifico si può usare `.splice()`, con questa sintassi:

```js
array.splice(index, deleteCount, newElement)
```

Per esempio:

```js
numbers.splice(3, 0, 15);
```

Significa: parti dall'indice 3, rimuovi 0 elementi, inserisci `15`. Se l'array era `[3, 4, 16, 6, 7]`, ora diventa `[3, 4, 16, 15, 6, 7]`.

Con lo stesso metodo `.splice()` si può rimuovere un elemento a un indice specifico; qui si parte dall'indice 2 e si rimuove 1 elemento:

```js
numbers.splice(2, 1);
```

Per rimuovere l'ultimo elemento si usa il metodo `.pop()`:

```js
numbers.pop();
```

Esistono tantissimi altri metodi integrati per gli array, consultabili nella documentazione di JavaScript. Questo è il vantaggio degli array dinamici.

### Scegliere tra array statici e dinamici

In generale, si usano gli array statici quando il numero di elementi è noto in anticipo e serve accedervi di frequente; si usano gli array dinamici quando il numero di elementi è sconosciuto o varia nel tempo. Bisogna sempre valutare il compromesso tra la semplicità degli array statici e la flessibilità di quelli dinamici: entrambi sono utili in casi d'uso specifici. Saper scegliere il migliore per un dato problema fa parte delle capacità di problem solving che si sviluppano gradualmente con la pratica.

## Stack e queue

Gli **stack** (pile) e le **queue** (code) sono strutture dati molto usate in informatica. Sono **strutture dati lineari** che seguono regole specifiche per l'aggiunta e la rimozione degli elementi.

### Stack

Uno stack è una struttura dati **LIFO** (*Last-in, First-out*): l'ultimo elemento aggiunto allo stack è il primo a essere rimosso. Gli stack hanno due estremità, chiamate **cima** (*top*) e **fondo** (*bottom*). Gli elementi vengono aggiunti e rimossi dalla cima. Si può pensare a uno stack come a una pila di piatti, dove i piatti si possono appoggiare solo in cima alla pila e prelevare solo dalla cima.

[GRAFICO / IMMAGINE: visualizzazione della struttura dati stack, con cima e fondo]

Le operazioni di aggiunta e rimozione hanno nomi speciali:

- **push**: aggiungere un elemento in cima allo stack;
- **pop**: rimuovere l'elemento dalla cima dello stack.

[GRAFICO / IMMAGINE: operazione di push su uno stack]

[GRAFICO / IMMAGINE: operazione di pop su uno stack]

Non si eseguono operazioni sul fondo dello stack, che resta però lì come riferimento.

La complessità temporale di `push` e `pop` è tipicamente **O(1)**, costante: con `push` l'elemento viene semplicemente aggiunto in cima, con `pop` viene rimosso l'elemento in cima, quindi il tempo necessario non dipende dalla dimensione dello stack. Anche la complessità spaziale di queste operazioni è di solito costante, **O(1)**: la memoria richiesta non dipende dalla dimensione dello stack.

### Queue

Una queue è una struttura dati lineare **FIFO** (*First-in, First-out*): il primo elemento aggiunto alla coda è il primo a essere rimosso. Le code hanno due estremità, **fronte** (*front*) e **retro** (*back*). Gli elementi vengono aggiunti al retro e rimossi dal fronte. Si può pensare a una coda come alla fila di persone in attesa di pagare alla cassa del supermercato: la prima persona in fila è la prima ad andare alla cassa, mentre i nuovi arrivati si mettono in fondo.

[GRAFICO / IMMAGINE: visualizzazione della struttura dati queue, con fronte e retro]

Le operazioni hanno nomi speciali:

- **enqueue**: aggiungere un elemento al retro della coda; il nuovo elemento viene messo in fondo e diventa l'ultimo della fila;
- **dequeue**: rimuovere l'elemento dal fronte della coda; l'elemento successivo diventa il nuovo fronte.

[GRAFICO / IMMAGINE: operazione di enqueue su una queue]

[GRAFICO / IMMAGINE: operazione di dequeue su una queue]

La complessità temporale di `enqueue` e `dequeue` è **O(1)**, costante: il tempo non dipende dalla dimensione della coda. Anche la complessità spaziale è di solito **O(1)**.

Stack e queue sono strutture dati usate in informatica per organizzare e gestire gli elementi; comprenderle è essenziale per costruire algoritmi efficienti in molte applicazioni.

## Liste concatenate (linked list)

Una **linked list** (lista concatenata) è una struttura dati lineare in cui ogni **nodo** è collegato al nodo successivo della sequenza. Questi collegamenti creano una struttura simile a una catena di nodi, dove ogni nodo memorizza un dato e un **riferimento** al nodo successivo. Usando questi riferimenti si passa dal primo nodo al successivo, e così via.

[GRAFICO / IMMAGINE: struttura base di una linked list]

Le linked list sono usate di frequente per implementare altre strutture dati, come stack, queue e **deque**. Si possono usare anche per implementare algoritmi essenziali sui grafi, come la ricerca in profondità (DFS) e quella in ampiezza (BFS).

### Liste concatenate singole

In una **singly linked list** ogni nodo è collegato al successivo memorizzandone un riferimento. Questo unico riferimento per nodo permette di percorrere la lista in una sola direzione, dall'inizio alla fine: la ricerca può andare solo avanti, non indietro.

Nell'esempio di riferimento si parte dal nodo **head** (testa), il nodo A, cioè il primo nodo della lista. In una lista singola la testa è di solito l'unico nodo direttamente accessibile, ed è da qui che parte la ricerca di un nodo specifico. Il processo parte dal nodo A, passa al B, poi al C e infine al D, il nodo **tail** (coda), cioè l'ultimo nodo, che serve a capire quando si è arrivati alla fine della lista. Il percorso può anche fermarsi prima, se nel codice si implementa una logica specifica.

[GRAFICO / IMMAGINE: attraversamento di una singly linked list dalla testa (A) alla coda (D)]

#### Inserire nodi

Le linked list non hanno una dimensione fissa: possono espandersi o ridursi secondo necessità semplicemente aggiornando i collegamenti tra i nodi. Si può inserire un nodo all'inizio, nel mezzo o alla fine della lista. I nodi non devono necessariamente essere memorizzati in un ordine specifico: l'ordine è determinato dai collegamenti. Se per un caso d'uso serve mantenere un ordine, lo si implementa nel codice, e i criteri scelti determinano se il nodo va inserito all'inizio, nel mezzo o alla fine.

- **All'inizio**: basta creare un collegamento tra il nuovo nodo e il nodo che prima era la testa, e rendere il nuovo nodo la nuova testa. Nell'esempio si inserisce il nodo E all'inizio e lo si rende nuova testa. La complessità temporale è **O(1)**, perché serve solo aggiornare il riferimento alla testa e il collegamento tra la nuova testa e il nodo successivo. Questo inserimento funziona correttamente, ma se si volesse mantenere la lista in ordine alfabetico il nodo E andrebbe inserito alla fine.

  [GRAFICO / IMMAGINE: inserimento di un nodo all'inizio di una singly linked list]

- **Alla fine**: prima bisogna raggiungere la fine della lista, poi aggiungere un collegamento al nuovo nodo per renderlo la nuova coda. La complessità temporale è **lineare, O(n)**, dove `n` è il numero di nodi, perché per raggiungere la fine occorre passare da un nodo al successivo fino al termine.

  [GRAFICO / IMMAGINE: inserimento di un nodo alla fine di una singly linked list]

- **Nel mezzo**: bisogna aggiornare i collegamenti tra i nodi. Il nodo precedente della sequenza va collegato al nuovo nodo, e il nuovo nodo va collegato al nodo successivo.

  [GRAFICO / IMMAGINE: inserimento di un nodo nel mezzo di una singly linked list]

L'operazione di inserimento ha **complessità spaziale costante O(1)**, perché inserire un nuovo nodo richiede soltanto di crearlo e di aggiornare i collegamenti, senza dipendere dalla dimensione della lista.

#### Rimuovere nodi

Come si inseriscono, i nodi si possono rimuovere dall'inizio, dal mezzo o dalla fine della lista.

- **Dall'inizio**: bisogna aggiornare il riferimento alla testa, che deve diventare il nodo successivo della sequenza. Complessità temporale **O(1)**, perché basta aggiornare il riferimento alla testa.

  [GRAFICO / IMMAGINE: rimozione di un nodo dall'inizio di una singly linked list]

- **Dal mezzo**: bisogna aggiornare il riferimento del nodo precedente collegandolo al nodo successivo, formando una sorta di "ponte" tra i due. In questo modo il nodo da rimuovere (nell'esempio il nodo B) esce dalla sequenza dei collegamenti e non viene più raggiunto nel successivo attraversamento.

  [GRAFICO / IMMAGINE: rimozione di un nodo dal mezzo di una singly linked list]

- **Dalla fine**: bisogna eliminare il collegamento del nodo precedente e rendere quest'ultimo la nuova coda: la lista ora termina nella nuova coda. Complessità temporale **lineare O(n)**, perché prima bisogna raggiungere la fine della lista.

  [GRAFICO / IMMAGINE: rimozione di un nodo dalla fine di una singly linked list]

L'operazione di eliminazione ha **complessità spaziale costante O(1)**, perché per eliminare un nodo non serve memoria aggiuntiva.

### Liste concatenate doppie

In una **doubly linked list** ogni nodo memorizza **due riferimenti**: uno al nodo successivo e uno al nodo precedente della sequenza. Per questo la lista si può percorrere in entrambe le direzioni.

[GRAFICO / IMMAGINE: struttura di una doubly linked list]

In questo tipo di lista è anche comune conservare, nella lista stessa, un riferimento al nodo di coda, per poter iniziare l'attraversamento dalla fine quando serve. Le liste doppie sono quindi più flessibili delle liste singole, ma richiedono **più memoria**, perché ogni nodo memorizza due riferimenti invece di uno. È un compromesso (*tradeoff*) da tenere presente quando si sceglie la struttura dati giusta per un progetto.

Le operazioni di inserimento ed eliminazione funzionano esattamente allo stesso modo; l'unica differenza è che ora bisogna aggiornare **due riferimenti per nodo** e tenere traccia del riferimento al nodo di coda, per inserire elementi in fondo in modo molto efficiente e per poter partire dal fondo nell'attraversamento, se necessario.

Le liste concatenate singole e doppie sono strutture dati essenziali per memorizzare e manipolare elementi in ordine sequenziale; capirne le differenze è fondamentale per scegliere quella più adatta alla propria applicazione.
