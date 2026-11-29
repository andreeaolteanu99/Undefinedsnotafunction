# Undefinedsnotafunction

Sito didattico in italiano con corsi di **JavaScript**, **CSS** e **Database relazionali**: registrazione con avatar, login, lezioni in Markdown, chat in tempo reale e un **Tutor AI** per ogni corso.

## Funzionalità

- Registrazione e login (password con bcrypt, sessioni con `express-session`)
- Corsi e lezioni renderizzate da file Markdown (`contenuti_md/`)
- Chat in tempo reale (Socket.IO) con allegati immagine
- Tutor AI per corso, con storico delle conversazioni
- Ruolo `partner` con area dedicata (codice di accesso in `.env`)

## Stack

Node.js · Express · MySQL (`mysql2`) · Socket.IO · HTML/CSS/JS vanilla

## Struttura

```
config/          connessione al database
contenuti_md/    lezioni (javascript, css, database-relazionali)
database/        schema.sql
public/          frontend statico (pagine, css, js, asset, uploads)
tutor/           logica e configurazione del Tutor AI
server.js        server Express + Socket.IO
```

## Avvio

Requisiti: Node.js 18+ e MySQL 8+.

```bash
git clone https://github.com/<tuo-utente>/Undefinedsnotafunction.git
cd Undefinedsnotafunction
npm install
cp .env.example .env        # poi modifica i valori
mysql -u root -p < database/schema.sql
npm start
```

Il sito sarà su http://localhost:3000.

> `schema.sql` esegue `DROP TABLE`: non lanciarlo su un database con dati da conservare.

## Variabili d'ambiente

| Variabile | Descrizione |
|---|---|
| `PORT` | porta del server (default 3000) |
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | connessione MySQL |
| `SESSION_SECRET` | segreto per firmare i cookie di sessione |
| `CODICE_PARTNER` | codice per ottenere il ruolo partner (vuoto = disabilitato) |

## Licenza

[MIT](LICENSE)
