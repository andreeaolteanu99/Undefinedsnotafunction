# Nano

## Modificare file nel terminale

Lavorando nel terminale non sempre sono disponibili i normali editor di testo grafici, ma esistono programmi pensati per modificare i file direttamente dal terminale.

Gli ambienti Linux includono in genere un editor di testo: **Vi** o **Vim** sono i più comuni. **Emacs** e **Nano** potrebbero richiedere un'installazione manuale, ma sono facilmente reperibili per quasi tutte le distribuzioni.

Il problema di Vim è la curva di apprendimento ripida: chi non lo conosce potrebbe non sapere nemmeno come chiudere l'applicazione. Emacs è probabilmente un po' più intuitivo, ma ha comunque un enorme insieme di scorciatoie da tastiera.

## Cos'è Nano

**Nano** è molto più semplice e adatto ai principianti. Si può iniziare a modificare un file molto più rapidamente, e l'applicazione mostra a schermo una guida per le scorciatoie di base.

Il compromesso è la scarsa estensibilità: a differenza di Vim ed Emacs, che con i plugin possono diventare veri ambienti di sviluppo, Nano è piuttosto essenziale.

## L'interfaccia di Nano

Per aprire un file si scrive nel terminale `nano <filename>`.

A file aperto, in alto compaiono la versione di Nano in uso e il nome del file; sotto c'è il contenuto del file. Con le <kbd>frecce</kbd> si sposta il cursore, e con la tastiera si inserisce o cancella testo; il file scorre quando necessario.

In basso compare l'elenco delle scorciatoie disponibili, simile a questo:

```bash
^G Help   ^O Write Out    ^F Where Is   ^K Cut      ^T Execute  ^C Location     M-U Undo    M-A Set Mark    M-] To Bracket    M-B Previous
^X Exit   ^R Read File    ^\ Replace    ^U Paste    ^J Justify  ^/ Go To Line   M-E Redo    M-6 Copy        ^B Where Was      M-F Next
```

Le scorciatoie che iniziano con il simbolo caret (`^`) richiedono di tenere premuto <kbd>Ctrl</kbd> e premere la lettera indicata. Quelle che iniziano con `M-` richiedono il «tasto meta», che nella maggior parte delle configurazioni è <kbd>Alt</kbd>, insieme alla lettera.

## Salvare un file

Per modificare un file bastano poche scorciatoie. Dopo le modifiche si preme <kbd>Ctrl</kbd> + <kbd>O</kbd> per «scrivere» (*Write Out*), cioè salvare, il file. Dopo il comando il menu in basso cambia così:

```bash
File Name to write : <filename>
^G Get Help                 ^T  To Files
^C Cancel                   TAB Complete
```

<kbd>Invio</kbd> salva il file e riporta alla modifica; <kbd>Ctrl</kbd> + <kbd>C</kbd> annulla e riporta alla modifica.

## Uscire da Nano

Dall'editor si preme <kbd>Ctrl</kbd> + <kbd>X</kbd> per uscire da Nano e tornare al terminale. Se ci sono modifiche non salvate, il menu in basso mostra:

```bash
Save modified buffer (ANSWERING "No" WILL DESTROY CHANGES) ?
                            Y Yes
^C Cancel                   N No
```

<kbd>Y</kbd> salva le modifiche non salvate, <kbd>N</kbd> le scarta.

## Riepilogo delle scorciatoie

| Azione | Scorciatoia |
|---|---|
| Salvare il file | <kbd>Ctrl</kbd> + <kbd>O</kbd> |
| Annullare la richiesta corrente | <kbd>Ctrl</kbd> + <kbd>C</kbd> |
| Uscire da Nano | <kbd>Ctrl</kbd> + <kbd>X</kbd> |

Queste conoscenze sono utili quando serve modificare rapidamente un file su un server remoto, dove spesso non è disponibile un ambiente grafico completo.
