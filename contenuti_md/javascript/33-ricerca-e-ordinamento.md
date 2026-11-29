# Ricerca e ordinamento

## Ricerca lineare e ricerca binaria

Cercare un elemento in una lista è un'operazione molto comune in informatica. Due algoritmi di ricerca fondamentali da conoscere sono la **ricerca lineare** (*linear search*) e la **ricerca binaria** (*binary search*).

### Ricerca lineare

La ricerca lineare parte dall'inizio della lista e scorre ogni elemento finché non trova il **valore cercato** (*target*). Se il valore viene trovato, restituisce l'indice in cui si trova nella lista; se non viene trovato, restituisce `-1`, perché nella maggior parte dei linguaggi di programmazione `-1` non è un indice valido.

Ecco il codice della ricerca lineare:

```js
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}
```

Se la lista in cui cerchiamo è `[13, 4, 7, 9, 10]` e il valore cercato è `9`, la funzione restituisce `3`, perché `9` si trova all'indice 3. Se cambiassimo il valore cercato in `5`, la funzione restituirebbe `-1`, perché `5` non è nella lista.

#### Efficienza della ricerca lineare

Pur essendo un algoritmo relativamente semplice, non è il più efficiente: con una lista molto grande può richiedere parecchio tempo per trovare il valore cercato.

- **Complessità temporale: O(n)**, perché il tempo di ricerca cresce linearmente con la dimensione della lista.
- **Complessità spaziale: O(1)**, perché non richiede spazio aggiuntivo per cercare nella lista.



### Ricerca binaria

La ricerca binaria è un algoritmo più efficiente per cercare in una lista grande. La condizione è che **la lista sia ordinata in ordine crescente**.

La ricerca binaria divide la lista a metà e controlla se il valore cercato si trova al centro. Se è al centro, restituisce il suo indice; altrimenti controlla se il valore si trova nella metà sinistra o in quella destra. Continua a dividere a metà le parti rimanenti della lista finché non trova il valore. Se il valore non è nella lista, restituisce `-1`.

Ecco il codice della ricerca binaria:

```js
function binarySearch(arr, target) {
    let low = 0;
    let high = arr.length - 1;

    while (low <= high) {
        const mid = Math.floor((low + high) / 2);

        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }

    return -1;
}
```

#### Come funziona il codice

1. Si individuano gli indici `low` e `high`, che rappresentano l'intervallo della lista in cui si sta cercando.
2. Si controlla la condizione `low <= high`. Se `low` è maggiore di `high`, l'intera lista è stata esaminata e il valore non è stato trovato: la ricerca si interrompe e si restituisce `-1`.
3. Se `low` è minore o uguale a `high`, si calcola l'indice centrale `mid` e si controlla se il valore cercato si trova a quell'indice: in caso affermativo, si restituisce l'indice centrale.
4. Altrimenti si controlla se il valore a metà lista è minore del valore cercato. Se lo è, si aggiorna `low` a `mid + 1`: significa che si cercherà nella **metà destra** della lista.
5. Infine, se nessuna delle altre condizioni è vera, si aggiorna `high` a `mid - 1`: significa che si cercherà nella **metà sinistra** della lista.

Si ripete il processo finché non si trova il valore cercato o si stabilisce che non è nella lista.

#### Efficienza della ricerca binaria

- **Complessità temporale: O(log n)**, perché il tempo di ricerca cresce in modo logaritmico con la dimensione della lista.
- **Complessità spaziale: O(1)**, perché non richiede spazio aggiuntivo per cercare nella lista.

### Confronto

| | Ricerca lineare | Ricerca binaria |
|---|---|---|
| Requisito sulla lista | Nessuno | Lista ordinata in ordine crescente |
| Come funziona | Scorre gli elementi uno a uno dall'inizio | Divide ripetutamente a metà l'intervallo di ricerca |
| Complessità temporale | `O(n)` | `O(log n)` |
| Complessità spaziale | `O(1)` | `O(1)` |

Entrambi gli algoritmi si possono usare in molti problemi che si incontrano in informatica: è importante capirne le differenze e sapere quando usare l'uno o l'altro.

## Divide et impera e merge sort

Il paradigma **divide et impera** (*divide and conquer*) è una tecnica informatica che consiste nello scomporre ricorsivamente un problema in sotto-problemi più piccoli. Uno degli aspetti chiave di questa tecnica è la **ricorsione**, cioè il fatto che una funzione richiami sé stessa ripetutamente finché non si raggiunge un caso base. Per capire meglio come funziona il divide et impera, vediamo l'algoritmo di **merge sort**.

Supponiamo di avere questa lista di numeri:

```
42 37 53 17
```

L'obiettivo è ordinarla dal più piccolo al più grande con il merge sort.

1. **Dividere** la lista a metà:

   ```
   42 37 | 53 17
   ```

2. Considerare la parte sinistra, `42 37`, e dividere ancora a metà la sotto-lista finché ogni sotto-lista contiene un solo elemento:

   ```
   42 | 37
   ```

3. Una lista con un solo elemento è **già ordinata**. Si **uniscono** (*merge*) poi le sotto-liste di un elemento in una lista ordinata:

   ```
   37 42
   ```

4. Si ripete lo stesso processo per la parte destra della lista originale:

   ```
   // right side of original list
   53 17

   // divide the list in half
   53 | 17

   // merge the lists in sorted order
   17 53
   ```

5. Ora che entrambe le metà della lista originale sono ordinate, le si unisce ordinando gli elementi:

   ```
   17 37 42 53
   ```

[GRAFICO / IMMAGINE: schema ad albero del merge sort su `42 37 53 17`, con le divisioni successive e le fusioni ordinate]

Ecco l'algoritmo in codice:

```js
function mergeSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }

    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));

    const sorted = [];
    let i = 0;
    let j = 0;

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            sorted.push(left[i]);
            i += 1;
        } else {
            sorted.push(right[j]);
            j += 1;
        }
    }

    return sorted.concat(left.slice(i)).concat(right.slice(j));
}
```

Nel codice il **caso base** è una lista di lunghezza minore o uguale a 1 (già ordinata); la lista viene divisa a metà con `slice()`, ciascuna metà viene ordinata con una chiamata ricorsiva e le due metà ordinate vengono poi fuse confrontando i loro elementi uno alla volta.

### Efficienza del merge sort

- **Complessità temporale: O(n log n)**, perché la lista viene divisa continuamente a metà (`log n`) e poi riunita (`O(n)`).
- **Complessità spaziale: O(n)**: a differenza di altri algoritmi di ordinamento come il bubble sort, il merge sort **non è un algoritmo di ordinamento *in-place*** (non ordina "sul posto").
