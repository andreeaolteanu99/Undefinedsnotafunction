# Programmazione dinamica

## Cos'è la programmazione dinamica

La **programmazione dinamica** (*dynamic programming*, DP) è una tecnica algoritmica che risolve problemi complessi scomponendoli in sotto-problemi più semplici e **memorizzandone i risultati** per evitare calcoli ridondanti. Questo approccio può trasformare alcuni problemi che altrimenti richiederebbero tempo esponenziale in problemi risolvibili in tempo polinomiale.

## Principi fondamentali

La programmazione dinamica funziona quando in un problema sono presenti due condizioni chiave:

- **Sotto-problemi sovrapposti** (*overlapping subproblems*): gli stessi problemi più piccoli compaiono più volte durante la risoluzione del problema più grande. Invece di ricalcolarli ripetutamente, se ne memorizzano le soluzioni.
- **Sottostruttura ottima** (*optimal substructure*): la soluzione ottima del problema contiene le soluzioni ottime dei suoi sotto-problemi. Questo significa che si può costruire la soluzione migliore combinando le soluzioni migliori delle parti più piccole.

Vediamo questi concetti sul classico problema delle **scale da salire** (*climbing stairs*).

## Il problema della ricorsione ingenua

Si sale una scala di `n` gradini e a ogni mossa si possono salire **1 o 2 gradini**. In quanti modi distinti si può raggiungere la cima?

```js
function climbStairsRecursive(n) {
  // Base cases: 1 way for 1 step, 2 ways for 2 steps
  if (n <= 2) {
    return n;
  }

  // Recursive rule: to reach step n, you can come from step (n-1) or step (n-2)
  return climbStairsRecursive(n - 1) + climbStairsRecursive(n - 2);
}
```

Questa implementazione ha **complessità temporale esponenziale** a causa dell'enorme quantità di calcoli ridondanti. Calcolando `climbStairsRecursive(5)` succede questo:

- `climbStairsRecursive(5)` chiama `climbStairsRecursive(4)` e `climbStairsRecursive(3)`;
- `climbStairsRecursive(4)` chiama `climbStairsRecursive(3)` e `climbStairsRecursive(2)`;
- ora `climbStairsRecursive(3)` viene calcolata **due volte**;
- `climbStairsRecursive(3)` chiama `climbStairsRecursive(2)` e `climbStairsRecursive(1)`;
- `climbStairsRecursive(2)` viene calcolata **3 volte** in totale.

Già con `n = 5` si fanno **9 chiamate di funzione**, quando i calcoli distinti necessari sono solo 5. Al crescere di `n` la ridondanza esplode in modo esponenziale: `climbStairsRecursive(30)` richiederebbe oltre qualche milione di chiamate. La complessità temporale diventa **O(2^n)**, inefficiente e impraticabile per valori di `n` più grandi.

[GRAFICO / IMMAGINE: albero delle chiamate ricorsive di `climbStairsRecursive(5)` con i sotto-problemi ripetuti]

## Le soluzioni di programmazione dinamica

La programmazione dinamica elimina il calcolo ridondante con due approcci principali: la **memoization** (dall'alto verso il basso) e la **tabulation** (dal basso verso l'alto).

### Memoization (approccio top-down)

La **memoization** memorizza i risultati delle chiamate di funzione costose e restituisce il risultato già calcolato (*cached*, in cache) quando gli stessi input si ripresentano:

```js
function climbStairsMemo(n, memo = {}) {
  // If already calculated, return cached value
  if (memo[n] !== undefined) {
    return memo[n];
  }

  // Base cases: 1 way for 1 step, 2 ways for 2 steps
  if (n <= 2) {
    return n;
  }

  // Calculate once and store in memo for future use
  memo[n] =
    climbStairsMemo(n - 1, memo) +
    climbStairsMemo(n - 2, memo);

  return memo[n];
}
```

La memoization è molto più efficiente perché ogni valore distinto da 1 a `n` viene calcolato **esattamente una volta**. Quando serve di nuovo `climbStairsMemo(3)`, invece di ricalcolarla (il che innescherebbe altre chiamate ricorsive) la si legge semplicemente dall'oggetto `memo` in tempo O(1).

Ecco la traccia dell'esecuzione di `climbStairsMemo(5)` con l'approccio top-down, per vedere come la memoization elimini il lavoro ridondante:

```
Call: climbStairsMemo(5)
  memo = {} (empty)

  Call: climbStairsMemo(4)
    memo = {} (empty)

    Call: climbStairsMemo(3)
      memo = {} (empty)

      Call: climbStairsMemo(2) → returns 2 (base case)
      Call: climbStairsMemo(1) → returns 1 (base case)

      Result: 2 + 1 = 3
      memo = {3: 3} (stored!)

    Call: climbStairsMemo(2) → returns 2 (base case)

    Result: 3 + 2 = 5
    memo = {3: 3, 4: 5} (stored!)

  Call: climbStairsMemo(3) → returns 3 (FROM MEMO - no recursion!)

  Result: 5 + 3 = 8
  memo = {3: 3, 4: 5, 5: 8}
```

> **Nota editoriale:** nella traccia originale `memo = {} (empty)` compare all'inizio di ogni livello di chiamata; poiché l'oggetto `memo` viene passato per riferimento a tutte le chiamate, è lo stesso oggetto per l'intera esecuzione e si riempie man mano. La traccia va quindi letta come lo stato iniziale di ciascuna chiamata, non come un nuovo oggetto vuoto.

#### Confronto di efficienza

- **Ricorsione ingenua**: 9 chiamate di funzione con calcoli ripetuti.
- **Memoization**: solo 5 calcoli distinti, poi si riutilizzano i risultati memorizzati.
- **Complessità temporale**: ridotta da `O(2^n)` a `O(n)`, perché si eseguono solo `n` calcoli distinti.
- **Complessità spaziale**: `O(n)` per la memoria dell'oggetto `memo` e per lo stack delle chiamate.
- **Impatto reale**: `climbStairsMemo(30)` passa da milioni di chiamate a circa 30 calcoli distinti.

### Tabulation (approccio bottom-up)

La **tabulation** costruisce la soluzione "dal basso", riempiendo una tabella con le soluzioni dei sotto-problemi:

```js
function climbStairsTabulation(n) {
  if (n <= 2) {
    return n;
  }

  // Create an array to store solutions from 0 to n
  const dp = new Array(n + 1).fill(0);

  // Base cases
  dp[1] = 1; // 1 way to reach step 1
  dp[2] = 2; // 2 ways to reach step 2

  // Build up the solution iteratively
  for (let i = 3; i <= n; i++) {
    // Ways to reach step i = ways to reach (i-1) + ways to reach (i-2)
    dp[i] = dp[i - 1] + dp[i - 2];
  }

  return dp[n];
}
```

La tabulation elimina del tutto la ricorsione, costruendo la soluzione in modo iterativo dai sotto-problemi più piccoli fino all'obiettivo.

Ecco la costruzione iterativa per `climbStairsTabulation(5)`:

```
Initial state:
dp = [0, 1, 2, 0, 0, 0]
     [0, 1, 2, 3, 4, 5] ← indices (step numbers)

Step by step construction:

i = 3:
  dp[3] = dp[2] + dp[1] = 2 + 1 = 3
  dp = [0, 1, 2, 3, 0, 0]

i = 4:
  dp[4] = dp[3] + dp[2] = 3 + 2 = 5
  dp = [0, 1, 2, 3, 5, 0]

i = 5:
  dp[5] = dp[4] + dp[3] = 5 + 3 = 8
  dp = [0, 1, 2, 3, 5, 8]

Final result: dp[5] = 8
```

#### Vantaggi principali della tabulation

- **Nessun overhead di ricorsione**: a differenza della memoization, non c'è uno stack di chiamate ricorsive.
- **Esecuzione prevedibile**: i valori sono calcolati in un ordine predeterminato (1, 2, 3, 4, 5…).
- **Adatta alla cache**: l'accesso sequenziale all'array ottimizza l'uso della memoria.
- **Facile da ottimizzare**: si può ridurre la complessità spaziale a `O(1)`, perché servono solo gli ultimi due valori.

```js
function climbStairsOptimized(n) {
  if (n <= 2) {
    return n;
  }

  // Store only the last two results to save space
  let prev2 = 1; // ways to reach step 1
  let prev1 = 2; // ways to reach step 2

  for (let i = 3; i <= n; i++) {
    const current = prev1 + prev2;

    // Shift values forward
    prev2 = prev1;
    prev1 = current;
  }

  return prev1;
}
```

#### Confronto di efficienza

- **Ricorsione ingenua**: 9 chiamate di funzione per `n = 5`, crescita esponenziale.
- **Tabulation**: 3 semplici addizioni per `n = 5`, crescita lineare.
- **Complessità temporale**: `O(n)` invece di `O(2^n)`.
- **Complessità spaziale**: `O(n)` per l'array, oppure `O(1)` con l'ottimizzazione.
- **Prestazioni prevedibili**: nessun rischio di *stack overflow* per input grandi.

Entrambi gli approcci riducono la complessità temporale da esponenziale `O(2^n)` a lineare `O(n)`: un miglioramento enorme, che per valori di `n` grandi fa la differenza tra risolvere il problema in millisecondi e dover attendere anni.

### Memoization e tabulation a confronto

| | Memoization | Tabulation |
|---|---|---|
| Direzione | Top-down (dall'alto verso il basso) | Bottom-up (dal basso verso l'alto) |
| Implementazione | Ricorsiva, con una cache (`memo`) | Iterativa, con una tabella (`dp`) |
| Tempo | `O(n)` | `O(n)` |
| Spazio | `O(n)` (memo + stack delle chiamate) | `O(n)`, ottimizzabile a `O(1)` |
| Stack delle chiamate | Sì | No |

## Applicazioni nel mondo reale

La programmazione dinamica ha applicazioni diffuse in informatica e non solo:

- **Ottimizzazione dei percorsi**: i sistemi GPS usano algoritmi di programmazione dinamica per trovare i percorsi più brevi tra i luoghi.
- **Elaborazione del testo**: i correttori ortografici e le funzioni di autocompletamento si basano spesso sulla programmazione dinamica per calcolare le **distanze di modifica** (*edit distance*) tra le parole.
- **Modellazione finanziaria**: le strategie di investimento e l'ottimizzazione del portafoglio impiegano spesso tecniche di programmazione dinamica.
- **Allocazione delle risorse**: il **problema dello zaino** (*knapsack problem*) e le sue varianti compaiono nella pianificazione, nel budgeting e nella gestione delle risorse.

## Esempio pratico: il problema del resto (coin change)

Il **coin change problem** è una classica sfida di programmazione che, risolta con la programmazione dinamica, mostra entrambi i principi chiave: sottostruttura ottima e sotto-problemi sovrapposti. Il problema chiede: "Qual è il **numero minimo di monete** necessario per ottenere un importo obiettivo?"

Ecco una soluzione con la programmazione dinamica:

```js
function minCoins(amount, coins) {
  // Create dp array from 0 to amount, filled with Infinity
  const dp = new Array(amount + 1).fill(Infinity);

  // Base case: 0 coins needed to make amount 0
  dp[0] = 0;

  // Build up from 1 to target amount
  for (let i = 1; i <= amount; i++) {
    // Try each coin denomination
    for (let coin of coins) {
      // Only use coin if it is not larger than current amount
      if (coin <= i) {
        // Choose the minimum: current value OR solution for remaining amount + 1 coin
        dp[i] = Math.min(dp[i], dp[i - coin] + 1);
      }
    }
  }

  // Return result if possible, -1 if impossible (infinity)
  return dp[amount] === Infinity ? -1 : dp[amount];
}

/*
 Example usage:
coins = [1, 3, 4], amount = 6

dp[0] = 0
dp[1] = dp[0] + 1 = 1
dp[2] = dp[1] + 1 = 2
dp[3] = min(dp[2]+1, dp[0]+1) = min(2+1, 0+1) = 1
dp[4] = min(dp[3]+1, dp[1]+1, dp[0]+1) = min(1+1, 1+1, 0+1) = 1
dp[5] = min(dp[4]+1, dp[2]+1, dp[1]+1) = min(1+1, 2+1, 1+1) = 2
dp[6] = min(dp[5]+1, dp[3]+1, dp[2]+1) = min(2+1, 1+1, 2+1) = 2

Result: 2 coins (3 + 3)
*/
```

Ecco il funzionamento passo passo dell'algoritmo per `coins = [1, 3, 4]` e `amount = 6`:

```
Initial state:
dp = [0, ∞, ∞, ∞, ∞, ∞, ∞]
     [0, 1, 2, 3, 4, 5, 6] ← amounts

Building up the solution:

For amount = 1:
  Try coin 1: dp[1] = min(∞, dp[0] + 1) = min(∞, 0 + 1) = 1
  dp = [0, 1, ∞, ∞, ∞, ∞, ∞]

For amount = 2:
  Try coin 1: dp[2] = min(∞, dp[1] + 1) = min(∞, 1 + 1) = 2
  dp = [0, 1, 2, ∞, ∞, ∞, ∞]

For amount = 3:
  Try coin 1: dp[3] = min(∞, dp[2] + 1) = min(∞, 2 + 1) = 3
  Try coin 3: dp[3] = min(3, dp[0] + 1) = min(3, 0 + 1) = 1
  dp = [0, 1, 2, 1, ∞, ∞, ∞]

For amount = 4:
  Try coin 1: dp[4] = min(∞, dp[3] + 1) = min(∞, 1 + 1) = 2
  Try coin 3: dp[4] = min(2, dp[1] + 1) = min(2, 1 + 1) = 2
  Try coin 4: dp[4] = min(2, dp[0] + 1) = min(2, 0 + 1) = 1
  dp = [0, 1, 2, 1, 1, ∞, ∞]

For amount = 5:
  Try coin 1: dp[5] = min(∞, dp[4] + 1) = min(∞, 1 + 1) = 2
  Try coin 3: dp[5] = min(2, dp[2] + 1) = min(2, 2 + 1) = 2
  Try coin 4: dp[5] = min(2, dp[1] + 1) = min(2, 1 + 1) = 2
  dp = [0, 1, 2, 1, 1, 2, ∞]

For amount = 6:
  Try coin 1: dp[6] = min(∞, dp[5] + 1) = min(∞, 2 + 1) = 3
  Try coin 3: dp[6] = min(3, dp[3] + 1) = min(3, 1 + 1) = 2
  Try coin 4: dp[6] = min(2, dp[2] + 1) = min(2, 2 + 1) = 2
  dp = [0, 1, 2, 1, 1, 2, 2]

Final result: dp[6] = 2 (achieved with coins 3 + 3)
```

Questa soluzione mostra entrambi i principi chiave della programmazione dinamica:

- ha **sotto-problemi sovrapposti**, perché trovare il numero minimo di monete per l'importo 6 richiede di conoscere le soluzioni per gli importi 5, 3 e 2, e gli stessi sotto-problemi ricompaiono nel calcolo di altri importi;
- ha **sottostruttura ottima**, perché la soluzione ottima per un importo qualsiasi incorpora soluzioni ottime per importi più piccoli: se si sa che il numero minimo di monete per l'importo 3 è 1, un modo per ottenere l'importo 6 è usare quella soluzione più un'altra moneta da 3.

Senza la DP bisognerebbe provare ogni possibile combinazione di monete, cioè un numero esponenziale di possibilità. Con la DP la soluzione si costruisce sistematicamente:

- **complessità temporale**: `O(importo × numero di monete)` invece che esponenziale;
- **complessità spaziale**: `O(importo)` per l'array `dp`;
- **nessun lavoro ridondante**: ogni sotto-problema (trovare il minimo di monete per ciascun importo) viene risolto esattamente una volta;
- **risultati riutilizzabili**: una volta noto il numero minimo di monete per l'importo 3, questa conoscenza viene usata per tutti gli importi più grandi che ne possono beneficiare.

## Quando usare la programmazione dinamica

La programmazione dinamica è efficace quando:

- il problema si può scomporre in **sotto-problemi sovrapposti**;
- il problema presenta **sottostruttura ottima**;
- una soluzione ricorsiva ingenua comporterebbe **calcoli ripetuti**;
- si vuole ottimizzare la complessità temporale **a costo di maggiore complessità spaziale**.

I pattern comuni di programmazione dinamica comprendono i **problemi di ottimizzazione** (trovare valori minimi o massimi), i **problemi di conteggio** (numero di modi per ottenere qualcosa) e i **problemi decisionali** che si possono scomporre in decisioni più piccole.

La programmazione dinamica trasforma problemi complessi in problemi gestibili, memorizzando e riutilizzando sistematicamente le soluzioni dei sotto-problemi. Comprendere questa tecnica apre la strada alla risoluzione efficiente di un'ampia gamma di sfide computazionali.
