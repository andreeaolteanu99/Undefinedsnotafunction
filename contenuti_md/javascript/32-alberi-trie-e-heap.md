# Alberi, trie e heap

## Alberi

Gli **alberi** (*trees*) sono molto importanti in informatica. Un albero è un tipo specifico di grafo. Perché un grafo sia classificato come albero deve:

- non avere **cicli** né anelli (percorsi in cui il nodo di partenza e quello di arrivo coincidono);
- essere **connesso** (ogni nodo può essere raggiunto da ogni altro nodo).

Gli alberi sono strutture dati **non lineari** che organizzano i nodi in una **gerarchia**, dove i nodi possono avere figli, fratelli e genitori.

Il **nodo radice** (*root*) è la parte più alta di un albero ed è l'unico nodo senza un nodo genitore. Da qui si parte per attraversare l'intera struttura dati, di solito con algoritmi come BFS o DFS.

[GRAFICO / IMMAGINE: albero con il nodo A come radice; B e C sono figli di A; D ed E sono figli di C; B è una foglia]

Poiché i nodi sono organizzati in una gerarchia, tra loro esistono delle relazioni:

- un **nodo genitore** (*parent*) è un nodo collegato direttamente ad altri nodi sottostanti: nel diagramma, il nodo A è il genitore dei nodi B e C;
- un **nodo figlio** (*child*) è un nodo collegato direttamente a un nodo sopra di lui: nel diagramma, D ed E sono i figli del nodo C;
- una **foglia** (*leaf*) è un nodo senza figli, cioè la fine dei "rami" dell'albero: D ed E sono foglie.

I nodi di un albero hanno anche alcune proprietà importanti:

- **profondità** (*depth*): la lunghezza del percorso dalla radice a quel nodo. Per esempio, nel diagramma il nodo D ha profondità 2, perché partendo dalla radice bisogna attraversare due archi per raggiungerlo;
- **altezza** (*height*): la lunghezza del percorso da quel nodo fino a una foglia. Per esempio, il nodo C ha altezza 1 perché si trova un livello sopra le foglie;
- **grado** (*degree*): il numero di nodi figli di ciascun nodo. Nel diagramma il nodo B ha grado 0, perché è una foglia e non ha figli; il nodo C ha grado 2, perché ha due figli.

Anche gli alberi hanno un'altezza: l'**altezza dell'albero** è l'altezza del suo nodo radice.

Esistono molti tipi di alberi, tra cui alberi binari, alberi binari di ricerca, alberi AVL, alberi rosso-neri e B-tree.

### Alberi binari e alberi binari di ricerca

Sono due dei tipi di albero più usati.

Un **albero binario** (*binary tree*) è un albero in cui ogni nodo può avere **al massimo due nodi figli**: un figlio sinistro e un figlio destro. Questo significa che l'albero d'esempio visto finora è un albero binario.

[GRAFICO / IMMAGINE: lo stesso albero, evidenziato come albero binario, con ogni nodo che ha al massimo due figli]

Un **albero binario di ricerca** (*binary search tree*, **BST**) è una versione più specifica dell'albero binario, con una particolare proprietà di ordinamento. Per capirla bisogna prima capire i sottoalberi: un **sottoalbero** (*subtree*) è una porzione di un albero che è a sua volta un albero. Nell'albero d'esempio i nodi C, D ed E formano un albero a sé stante, quindi costituiscono un sottoalbero.

[GRAFICO / IMMAGINE: sottoalbero evidenziato all'interno dell'albero principale, formato dai nodi C, D ed E]

La proprietà di ordinamento dei BST stabilisce che, per ogni nodo, **tutti i valori del suo sottoalbero sinistro sono minori del valore del nodo**, e **tutti i valori del suo sottoalbero destro sono maggiori del valore del nodo**. Anche i sottoalberi sinistro e destro devono a loro volta essere alberi binari di ricerca.

Questo ordinamento rende molto efficienti le operazioni di ricerca, inserimento ed eliminazione, **se l'albero è bilanciato**. Un **albero bilanciato** (*balanced tree*) è un albero in cui le altezze dei sottoalberi sinistro e destro di ogni nodo sono molto simili, per garantire che le operazioni restino efficienti.

## Trie

Dopo aver visto alberi e alberi binari di ricerca, passiamo ai **trie**. I trie sono strutture dati ad albero usate per memorizzare un insieme di **stringhe**. Sono detti anche **alberi dei prefissi** (*prefix trees*) perché sono molto efficienti nelle operazioni che richiedono di trovare stringhe in base ai loro prefissi.

Ogni nodo del trie rappresenta un **singolo carattere** di una stringa. Il nodo radice non rappresenta nessun carattere in particolare: lo si può pensare come la stringa vuota. Scendendo nel trie dalla radice, il percorso fino a un nodo definisce un prefisso specifico. Per trovare una parola si segue quel prefisso fino al nodo che contiene la parola cercata. I nodi che rappresentano parole complete vengono contrassegnati con un **marcatore di fine parola** (*end-of-word marker*).

Ecco un esempio di trie con le parole "top", "tea" e "ten". Le parole "tea" e "ten" condividono lo stesso prefisso "te", quindi la struttura segue lo stesso percorso fino all'ultimo carattere, che è contrassegnato come carattere di fine parola. Nel diagramma questo è rappresentato da un bordo rosso attorno al nodo.

[GRAFICO / IMMAGINE: trie con le parole "top", "tea" e "ten": la radice si ramifica in "t", che a sua volta si ramifica in "o" (verso "top") ed "e" (verso "tea" e "ten"); i nodi di fine parola hanno il bordo rosso]

- La complessità temporale nel caso peggiore dell'operazione di **ricerca** è **O(L)**, dove `L` è la lunghezza della stringa cercata.
- Anche l'**inserimento** è efficiente: richiede solo di creare nuovi nodi per i caratteri che non esistono ancora nel trie.

Il grande vantaggio di questa struttura è che, quando più stringhe condividono lo stesso prefisso, i loro percorsi si sovrappongono e il prefisso viene memorizzato **una sola volta**. Questa efficienza rende i trie ideali per funzionalità come l'**autocompletamento** e i **correttori ortografici**.

I trie però non sono efficienti per qualsiasi insieme di stringhe: possono essere inefficienti se l'insieme contiene molti caratteri diversi, perché occorrerebbe memorizzare molti caratteri unici come singoli nodi, che andrebbero attraversati per trovare le parole, con prestazioni non ottimali.

Ora che si conoscono i diversi tipi di albero e i loro usi, si possono impiegare negli scenari reali: saper scegliere quello giusto è una competenza preziosa per affrontare le sfide del lavoro quotidiano.

## Priority queue e heap

Una **priority queue** (coda con priorità) è un **tipo di dato astratto** (*abstract data type*, ADT) che funziona in modo simile a una queue o a uno stack, ma con una differenza fondamentale.

- Le queue standard seguono un approccio **FIFO** (*First-in, First-out*): il primo elemento aggiunto è il primo a essere rimosso.
- Gli stack seguono un approccio **LIFO** (*Last-in, First-out*): l'ultimo elemento aggiunto è il primo a essere rimosso.

Queue e stack considerano soltanto l'ordine di inserimento degli elementi. Le priority queue tengono invece conto della **priorità** degli elementi, che serve a determinare quale elemento rimuovere per primo. Di solito viene rimosso per primo l'elemento con la priorità più alta, ma alcune implementazioni possono scegliere di rimuovere per primo quello con la priorità più bassa: dipende dai requisiti del programma.

Le priority queue sono molto utili per applicazioni pratiche come trovare il percorso più breve tra due luoghi, pianificare i processi nei sistemi operativi, simulare il traffico, comprimere dati e gestire reti.

### Cos'è un heap

Nella pratica le priority queue si implementano di solito con una struttura dati **heap**. Un heap è una struttura dati ad albero con una proprietà specifica, la **proprietà dell'heap** (*heap property*), che determina la relazione tra ogni nodo e i suoi figli in base al tipo di heap.

### Max-heap e min-heap

Esistono due tipi principali di heap:

- **max-heap**: il valore di ogni nodo è **maggiore o uguale** a quello dei suoi figli;
- **min-heap**: il valore di ogni nodo è **minore o uguale** a quello dei suoi figli.

Esempio di max-heap: un albero con i nodi 8, 7, 5, 2 e 1, dove 8 è la radice, 7 e 5 sono figli di 8, 2 e 1 sono figli di 7. Il nodo 7 è maggiore dei nodi 2 e 1, come richiede la proprietà dell'heap, e lo stesso vale per tutti gli altri nodi.

[GRAFICO / IMMAGINE: max-heap con radice 8, figli 7 e 5, e 2 e 1 come figli di 7]

Esempio di min-heap: un albero con i nodi 4, 7, 9, 12 e 15, dove 4 è la radice, 7 e 9 sono figli di 4, 12 e 15 sono figli di 7. Il nodo 7 è minore dei nodi 12 e 15, e lo stesso vale per gli altri nodi.

[GRAFICO / IMMAGINE: min-heap con radice 4, figli 7 e 9, e 12 e 15 come figli di 7]

La proprietà dell'heap è fondamentale perché garantisce che l'elemento massimo (o minimo, a seconda del tipo di heap) stia sempre **in cima**, e quindi sia molto facile da rimuovere.

### Implementare un heap in JavaScript

Nella pratica gli heap si implementano di solito con **array**, per accedere in modo efficiente ai nodi genitori e figli. Gli array semplificano la logica di accesso ai valori (i "nodi"): se l'heap mantiene la struttura di un **albero binario completo**, l'implementazione ad array richiede solo semplici operazioni matematiche sugli indici per trovare dove si trovano gli elementi in memoria.

JavaScript non ha un modulo heap integrato, ma si può implementare un min-heap con un array. Ecco un'implementazione di base. I metodi con prefisso `#` (`#bubbleUp`, `#bubbleDown`) sono **metodi privati** di classe (*Integrazione editoriale.*): il prefisso `#` li rende accessibili solo dall'interno della classe; chiamarli dall'esterno (per esempio `heap.#bubbleUp()`) provoca un errore di sintassi:

```js
class MinHeap {
  constructor(compare = (a, b) => a - b) {
    this.data = [];
    this.compare = compare;
  }

  peek() {
    return this.data[0];
  }

  push(value) {
    this.data.push(value);
    this.#bubbleUp(this.data.length - 1);
  }

  pop() {
    if (this.data.length === 0) return undefined;

    const top = this.data[0];
    const last = this.data.pop();

    if (this.data.length > 0) {
      this.data[0] = last;
      this.#bubbleDown(0);
    }

    return top;
  }

  pushPop(value) {
    if (this.data.length === 0) return value;

    if (this.compare(this.data[0], value) < 0) {
      const top = this.data[0];
      this.data[0] = value;
      this.#bubbleDown(0);
      return top;
    }

    return value;
  }

  heapify(arr) {
    this.data = arr.slice();
    for (let i = Math.floor(this.data.length / 2) - 1; i >= 0; i--) {
      this.#bubbleDown(i);
    }
  }

  #bubbleUp(i) {
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (this.compare(this.data[i], this.data[p]) >= 0) break;
      [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
      i = p;
    }
  }

  #bubbleDown(i) {
    const n = this.data.length;

    while (true) {
      let smallest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;

      if (l < n && this.compare(this.data[l], this.data[smallest]) < 0) smallest = l;
      if (r < n && this.compare(this.data[r], this.data[smallest]) < 0) smallest = r;

      if (smallest === i) break;

      [this.data[i], this.data[smallest]] = [this.data[smallest], this.data[i]];
      i = smallest;
    }
  }
}
```

### Usare l'heap

Per usare questo heap si crea un heap vuoto, che sarà la struttura dati sottostante:

```js
const myHeap = new MinHeap();
```

Per aggiungere elementi si chiama `push()`, che inserisce automaticamente l'elemento nella posizione corretta per preservare la proprietà dell'heap:

```js
myHeap.push(9);
```

Per ottenere (e rimuovere) l'elemento con la priorità più alta, che in questo caso è il valore più piccolo, si chiama `pop()`:

```js
myHeap.pop();
```

`pushPop()` combina le due operazioni in una sola chiamata. È più efficiente che chiamarle separatamente in sequenza, soprattutto se l'heap è grande, perché esegue un solo riordinamento:

```js
myHeap.pushPop(15);
```

Se si ha già un array e lo si vuole trasformare in un heap, si può chiamare `heapify()`:

```js
myHeap.heapify([9, 2, 7, 1]);
```

### Ordinare per priorità

Finora gli elementi sono ordinati in base ai loro valori. E se volessimo ordinarli in base alla **priorità**? Si possono memorizzare array con questa struttura: `[priority, element]`.

In JavaScript gli array non vengono confrontati automaticamente elemento per elemento ai fini dell'ordinamento, quindi si passa all'heap una **funzione di confronto** che confronta prima le priorità. In questo caso **i valori più bassi rappresentano priorità più alte**: un elemento con priorità 1 ha una priorità più alta di uno con priorità 3.

```js
const myHeap = new MinHeap((a, b) => a[0] - b[0]);

myHeap.push([3, "A"]);
myHeap.push([2, "B"]);
myHeap.push([1, "C"]);
```

Se gli elementi con la stessa priorità devono essere rimossi nell'ordine in cui sono stati inseriti, si può includere un **contatore univoco** come secondo elemento, per risolvere i pareggi: `[priority, counter, element]`. Per esempio, si confronta prima la priorità e poi il contatore:

```js
let counter = 0;
const myHeap = new MinHeap((a, b) => (a[0] - b[0]) || (a[1] - b[1]));

myHeap.push([3, counter++, "A"]);
myHeap.push([2, counter++, "B"]);
myHeap.push([2, counter++, "C"]);
```

### Efficienza degli heap

| Operazione | Complessità temporale (caso medio e peggiore) |
|---|---|
| Inserimento (`push`) | `O(log n)` |
| Estrazione del minimo/massimo (`pop`) | `O(log n)` |
| `peek` (leggere il minimo/massimo senza rimuoverlo) | `O(1)` |
| `heapify` (costruire l'heap da una lista non ordinata) | `O(n)` |
| Ricerca o eliminazione di un elemento arbitrario | `O(n)` (può richiedere di attraversare l'intero heap) |

L'inserimento e l'estrazione sono logaritmici, `O(log n)`, perché il numero di scambi necessari è di solito proporzionale all'altezza dell'heap, che è `log(n)`.

Per quanto riguarda lo spazio, la complessità dell'heap è lineare, **O(n)**, dove `n` è il numero di elementi che contiene: servono solo gli elementi e un piccolo overhead aggiuntivo per l'oggetto array.

Le priority queue e gli heap sono molto importanti in informatica: permettono di trovare e usare rapidamente gli elementi più importanti di una lista. Questa efficienza è fondamentale per molti programmi che svolgono compiti critici nel mondo reale, come trovare il percorso più veloce su una mappa.
