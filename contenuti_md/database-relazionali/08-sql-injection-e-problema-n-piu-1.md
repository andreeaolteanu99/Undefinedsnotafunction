# SQL injection e problema N+1

## SQL injection

### Cos'è

La **SQL injection** è una vulnerabilità di sicurezza delle applicazioni web in cui gli aggressori modificano o sfruttano le query che l'applicazione esegue sul database. Per esempio, possono inserire nella query codice SQL malevolo per farlo eseguire sul back-end.

Può accadere quando si permette agli utenti di inserire dati tramite form di login, barre di ricerca o parametri dell'URL e poi si usa l'input dell'utente in un'interpolazione o concatenazione di stringhe per costruire il comando SQL finale.

A seconda dell'obiettivo dell'aggressore, il codice SQL malevolo può causare gravi danni al database e all'applicazione web: aggirare l'autenticazione, rubare dati dal database, modificare o rimuovere record. Per questo la minaccia va presa molto sul serio.

### Aggirare l'autenticazione

Si supponga che un'applicazione web usi una query come questa per autenticare gli utenti, inserendo direttamente nome utente e password digitati dall'utente:

```sql
'SELECT * FROM users WHERE username = ' + username_input + ' AND password = ' + password_input + ';'
```

Se un aggressore inserisce nel campo `username` qualcosa come:

```sql
'" " OR "1"="1" --'
```

e qualsiasi cosa nel campo `password`, poiché `"1"="1"` è sempre `true` e `--` commenta il resto della query, la clausola `WHERE` diventa:

```sql
WHERE username = " " OR TRUE
```

che è sempre vera. A seconda dell'implementazione del database, la query può restituire i dati del primo utente o di un utente qualsiasi e permettere all'aggressore di accedere senza credenziali valide.

### Come prevenirla

Esistono due modi principali per prevenire la SQL injection:

- non scrivere query dinamiche con la concatenazione di stringhe;
- impedire che input SQL malevolo venga incluso nelle query eseguite sul back-end.

In pratica si possono usare le **istruzioni parametrizzate** (*parameterized statements*, dette anche *parameterized queries*), che separano la struttura SQL dai dati inseriti dall'utente, impedendo al database di interpretare i dati di input come codice eseguibile.

Un'altra tecnica importante è la **validazione dell'input**. È consigliata in ogni caso come misura di sicurezza secondaria, ma è particolarmente importante per le parti di una query SQL relative a nomi di tabelle, nomi di colonne e ordinamento. Se possibile, conviene assegnare nomi di tabelle e di colonne direttamente nel codice e non ricavarli dall'input dell'utente.

### Limitare i permessi del database

Se, nonostante tutte le misure preventive, si subisce un attacco di SQL injection, se ne può ridurre l'impatto sul database limitando i permessi di ogni account. A ogni utente del database vanno concessi solo i permessi necessari per le sue attività e nulla di più: se un account deve solo leggere i dati, gli si concede solo l'accesso in lettura. Come misura preventiva non si assegnano mai permessi di amministratore agli account dell'applicazione, perché sarebbe molto pericoloso: un aggressore otterrebbe accesso completo e pieno controllo del database.

La SQL injection è un attacco molto comune, di cui chi sviluppa deve essere consapevole e che va prevenuto nell'implementazione dell'applicazione web. Con queste tecniche si protegge il database e si mantengono al sicuro i dati degli utenti.

## Il problema N+1

Il **problema N+1** è un comune collo di bottiglia delle prestazioni nelle applicazioni basate su database. Tempi di caricamento molto lunghi in un'applicazione sono con ogni probabilità legati a questo problema, che si verifica quando molte piccole query vengono eseguite in sequenza per ottenere i dati richiesti.

### Perché evitare query in sequenza

Si eseguono più query in sequenza, per esempio, per interrogare un elenco di record e le informazioni aggiuntive su quei record: una query iniziale restituisce l'elenco e poi si esegue una query ulteriore per ciascun record, per ottenere altre informazioni.

Anche se può sembrare intuitivo che molte query piccole e semplici siano più efficienti di una sola query grande e complessa, di solito non è così. Più query si eseguono, più tempo richiede l'intero processo, perché ogni query va inviata al server, i dati vanno cercati nel database e la risposta del server va ricevuta. L'impatto sulle prestazioni dell'applicazione può essere molto significativo.

### Il problema nella pratica

Si supponga di sviluppare un'applicazione per un servizio di consegna di cibo a domicilio e di eseguire una query per ottenere i primi 50 ordini del database. Si ottiene prima un elenco di questi ordini da una tabella `orders`, come questa:

```sql
order_id | product   | quantity | customer_id
1        | pizza     | 2        | 3422
2        | salad     | 1        | 1255
3        | ice cream | 4        | 2344
4        | donuts    | 10       | 3455
.        | .         | .        | .
.        | .         | .        | .
.        | .         | .        | .
```

Se servono anche i dati dei clienti che hanno effettuato questi ordini, che sono in un'altra tabella `customers`, un approccio è ottenere prima l'elenco degli ordini e poi eseguire una query per ogni ordine per recuperare le informazioni sul cliente. L'elenco degli ordini si ottiene con una query come questa, che restituisce i primi 50 record della tabella `orders`:

```sql
SELECT * FROM orders LIMIT 50;
```

Da qui deriva **l'«1» di N+1**: è la query iniziale che fornisce l'elenco dei record. Poi serve un'altra query per ciascuno di questi record, per ottenere le informazioni del cliente che ha effettuato l'ordine. Si potrebbe scrivere un ciclo in una funzione asincrona che elabora ordini e clienti: la funzione `getCustomerData()` esegue una query SQL per ottenere i dati del cliente che ha effettuato un determinato ordine, e lo fa in sequenza per ogni ordine:

```js
for (const order of orders) {
  const customerId = order.customer_id;
  const customerData = await getCustomerData(customerId);
  // Process the customer's data.
}
```

Da qui deriva **la «N» di N+1**: N rappresenta il numero di query eseguite per ottenere dati aggiuntivi per ciascun record.

Questo approccio può sembrare semplice e intuitivo, ma è esattamente ciò che **non** si deve fare: vanno evitate le query in un ciclo, perché molte query piccole richiedono molto più tempo di un'unica query più grande che ottenga tutti i dati.

### Ridurre il numero di query

Bisogna usare gli strumenti offerti da SQL per ridurre il più possibile il numero di query. In questo caso si può usare un'operazione `JOIN` per unire le tabelle `orders` e `customers`:

```sql
SELECT 
  orders.order_id,
  orders.product,
  orders.quantity,
  customers.customer_id,
  customers.name AS customer_name,
  customers.email AS customer_email,
  customers.address AS customer_address
FROM orders
JOIN customers ON orders.customer_id = customers.customer_id
WHERE orders.order_id IN (SELECT order_id FROM orders LIMIT 50)
```

Con il `JOIN` si recuperano, con una sola query, i dati dei primi 50 ordini del database, compresi quelli dei clienti: nome, e-mail e indirizzo. La query può sembrare più complessa, ma in realtà è più efficiente. Riconoscere il problema N+1 permette di individuarlo e prevenirlo, interagendo con il database in modo efficiente.
