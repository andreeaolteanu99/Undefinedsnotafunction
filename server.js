require('dotenv').config();
const http = require('http');
const path = require('path');
const fs = require('fs/promises');
const crypto = require('crypto');
const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const multer = require('multer');
const { marked } = require('marked');
const { Server } = require('socket.io');
const pool = require('./config/db');
const { creaIndice } = require('./tutor/indice');
const { creaTutor } = require('./tutor/motore');

if(!process.env.SESSION_SECRET) {
    console.error(`Manca SESSION_SECRET nel file .env`);
    process.exit(1)
}

const app = express();

const server = http.createServer(app);
const io = new Server(server);
const PORT = process.env.PORT || 3000;
const CODICE_PARTNER = process.env.CODICE_PARTNER || ``;
const CARTELLA_MD = path.join(__dirname, `contenuti_md`);
const CARTELLA_UPLOADS = path.join(__dirname, `public`, `uploads`);

let tutor = null;
const MAX_STORICO = 40;
const PAUSA_TUTOR_MS = 1500;
const tutorInCorso = new Set();

const REGEX_SLUG = /^[a-z0-9-]+$/;
const REGEX_USERNAME = /^[a-zA-Z0-9_]{3,30}$/;
const REGEX_EMAIL =   /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SELECT_MESSAGGI =
`SELECT m.id, m.testo, m.allegato, m.data_creazione AS creato_il, u.username, u.avatar ` +
`FROM messaggi m JOIN utenti u ON u.id = m.utente_id`;

const SELECT_CHAT =
`SELECT c.id, c.testo, c.data_creazione AS creato_il, u.username, u.avatar, u.ruolo ` +
`FROM chat_messaggi c JOIN utenti u ON u.id = c.utente_id`;

const middlewareSessione = session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {httpOnly: true, sameSite: `lax`, maxAge: 2 * 60 * 60 * 1000 },
});

app.disable(`x-powered-by`);
app.use(express.static(path.join(__dirname, `public`)));
app.use(express.json({ limit: `10kb`}));
app.use(middlewareSessione);
const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024, files: 1},
});

const asincrono = (fn) =>(req, res, next) => fn(req, res, next).catch(next);
const pulisci = (valore) => (typeof valore === `string` ? valore.trim() : ``);
function tipoImmagine(buffer) {
    if(buffer.length < 12) return null;
    if(buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'jpg';
    if(buffer.toString(`hex`, 0, 8) === `89504e470d0a1a0a`) return `png`;
    if(buffer.toString(`ascii`, 0, 4) === `RIFF` && buffer.toString(`ascii`, 8, 12) === `WEBP`) return `webp`;
    return null;
}

async function salvaImmagine(file, sottocartella) {
    const nomeFile = crypto.randomUUID() + `.` + tipoImmagine(file.buffer);
    await fs.writeFile(path.join(CARTELLA_UPLOADS, sottocartella, nomeFile), file.buffer);
    return `/uploads/` + sottocartella + `/` + nomeFile;
}

async function trovaCorso(slug) {
    if ( !REGEX_SLUG.test(slug)) return null;
    const [righe] = await pool.execute(
        `SELECT slug, titolo, descrizione, immagine, cartella_md FROM corsi WHERE slug = ?`,
        [slug]
    );
    return righe[0] || null;
}

async function elencoLezioni(corso) {
    const cartella = path.join(CARTELLA_MD, corso.cartella_md);
    const nomiFile = (await fs.readdir(cartella))
         .filter((nome) => /^[a-z0-9-]+\.md$/.test(nome))
         .sort();
    const lezioni = [];
    for (const nomeFile of nomiFile) {
        const testo = await fs.readFile(path.join(cartella, nomeFile), `utf8`);
        const id = nomeFile.slice(0, -3);
        const titolo = testo.match(/^#\s+(.+)$/m);
        lezioni.push({ id, titolo: titolo ? titolo[1].trim() : id });
    }
    return lezioni;
}

function indirizzoCorso(slug){
    return slug ? `/corso.html?corso=` + encodeURIComponent(slug) : `/index.html`;
}

function avviaSessione(req, utente) {
    return new Promise((resolve, reject) => {
        req.session.regenerate((err) => {
            if(err) return reject(err);
            req.session.utente = utente;
            resolve();
        });
    });
}

function richiediAutenticazione(req, res, next) {
    if(!req.session.utente) {
        return res.status(401).json({ error: `Accesso richiesto`});
    }
    next();
}

function richiediRuolo(ruolo) {
    return asincrono(async(req, res, next) => {
        if(!req.session.utente) {
            return res.status(401).json({ error: `Accesso richiesto`});
        }
        const [righe] = await pool.execute(`SELECT ruolo FROM utenti WHERE id = ?`, [req.session.utente.id]);
        if(!righe[0] || righe[0].ruolo !== ruolo) {
            return res.status(403).json({ error: `Area riservata ai partner`});
        }
        next();
    });
}

async function segnaIscrizione(utenteId, corsoSlug) {
    await pool.execute(
        `INSERT IGNORE INTO iscrizioni (utente_id, corso_slug) VALUES (?, ?)`,
        [utenteId, corsoSlug]
    );
}

function codicePartnerValido(codice) {
    if(!CODICE_PARTNER) return false;
    const a = crypto.createHash(`sha256`).update(codice).digest();
    const b = crypto.createHash(`sha256`).update(CODICE_PARTNER).digest();
    return crypto.timingSafeEqual(a, b);
}

app.get(`/api/corsi`, asincrono(async(req, res) => {
    const [corsi] = await pool.execute(
        `SELECT slug, titolo, descrizione, immagine FROM corsi ORDER BY ordine`
    );
    res.json(corsi);
}));

app.post(`/api/registrazione`, upload.single(`avatar`), asincrono(async(req, res) => {
    const nome = pulisci(req.body.nome);
    const username = pulisci(req.body.username);
    const email = pulisci(req.body.email).toLowerCase();
    const password = typeof req.body.password === `string` ? req.body.password : ``;
    const slug = pulisci(req.body.corso);
    const codice = pulisci(req.body.codice_partner);
if(nome.length < 2 || nome.length > 100) {
    return res.status(400).json({ error: `il nome deve avere da 2 a 100 caratteri`});
}
if(!REGEX_USERNAME.test(username)) {
    return res.status(400).json({ error: `Username: da 3 a 30 caratteri tra lettere, numeti e _`});
}
if(email.length > 255 || !REGEX_EMAIL.test(email)) {
    return res.status(400).json({ error: `Email non valida`});
}
if(password.length < 8 || password.length > 72) {
    return res.status(400).json({ error: `La password deve avere da 8 a 72 caratteri`});
}
if(!req.file) {
    return res.status(400).json({ error: `La foto è obbligatoria`});
}
if(!tipoImmagine(req.file.buffer)) {
    return res.status(400).json({ error: `La foto deve essere JPEG, PNG o WebP`});
}
const corso = slug ? await trovaCorso(slug) : null;
if(slug && !corso) {
return res.status(400).json({ error: `Corso non Valido`});
}

if(codice && !codicePartnerValido(codice)) {
    return res.status(403).json({ error: `Codice partner non valido`});
}
const ruolo = codice ? `partner` : `utente`;
const [esistenti] = await pool.execute(
    `SELECT email FROM utenti WHERE email = ? OR username = ?`,
    [email, username]
);
if(esistenti.some((u) => u.email === email)) {
    return res.status(409).json({ error: `Email già registarata`})
}
if(esistenti.length > 0) {
    return res.status(409).json({ error: `Username già in uso`});
}

const passwordHash = await bcrypt.hash(password, 12);
const avatar = await salvaImmagine(req.file, `avatar`);
const [risultato] = await pool.execute(
    `INSERT INTO utenti (nome, username, avatar, email, password_hash, ruolo, corso_slug) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [nome, username, avatar, email, passwordHash, ruolo, corso ? corso.slug : null]
);
if(corso) {
    await segnaIscrizione(risultato.insertId, corso.slug);
}
await avviaSessione(req, { id: risultato.insertId, nome, username, avatar, email, ruolo});
res.status(201).json({ redirectTo: indirizzoCorso(corso ? corso.slug : null) });
}));
app.post(`/api/login`, asincrono(async(req, res) => {
    const email = pulisci(req.body.email).toLowerCase();
    const password = typeof req.body.password === `string` ? req.body.password : ``;
    if(!email || !password) {
        return res.status(400).json({ error: `Inserisci email e password`});
    }
    const [righe] = await pool.execute(
        `SELECT id, nome, username,avatar, email, password_hash, ruolo, corso_slug FROM utenti WHERE email = ?`,
        [email]
    );
    const utente = righe[0];
    if(!utente || !(await bcrypt.compare(password, utente.password_hash))) {
        return res.status(401).json({ error: `Email o password errate`});
    }
    const slug = pulisci(req.body.corso);
    const corso = slug ? await trovaCorso(slug) : null;
    await avviaSessione(req, {
        id: utente.id,
        nome: utente.nome,
        username: utente.username,
        avatar: utente.avatar,
        email: utente.email,
        ruolo: utente.ruolo,
    });
    res.json({ redirectTo: indirizzoCorso(corso ? corso.slug : utente.corso_slug) });
}));
app.get(`/api/sessione`, (req, res) => {
    if(req.session.utente) {
        return res.json({ autenticato: true, utente: req.session.utente});
    }
    res.json({autenticato: false});
});
app.post(`/api/logout`, (req, res, next) => {

    io.in(req.session.id).disconnectSockets(true);
    req.session.destroy((err) => {
        if(err) return next(err);
        res.clearCookie(`connect.sid`);
        res.json({ ok: true});
    });
});
app.get(`/api/messaggi`, asincrono(async(req, res) => {
    const [messaggi] = await pool.execute(
        SELECT_MESSAGGI + ` ORDER BY m.data_creazione DESC, m.id DESC LIMIT 100`
    );
    res.json(messaggi);
}));

app.get(`/api/corsi/:slug/lezioni`, richiediAutenticazione, asincrono(async(req, res) => {
    const corso = await trovaCorso(req.params.slug);
    if(!corso) {
        return res.status(404).json({ error: `Corso non trovato`});
    }
    await segnaIscrizione(req.session.utente.id, corso.slug);
    res.json({
        corso: {slug: corso.slug, titolo: corso.titolo, descrizione: corso.descrizione, immagine: corso.immagine},
        lezioni: await elencoLezioni(corso),
    });
}));
app.get(`/api/corsi/:slug/lezioni/:id`, richiediAutenticazione, asincrono(async(req, res) =>{
    const corso = await trovaCorso(req.params.slug);
    if (!corso) {
        return res.status(404).json({ error: `Corso non trovato`});
    }
    const id = req.params.id;
    if(!REGEX_SLUG.test(id)) {
        return res.status(400).json({ error: `Lezione non valida`});
    }
    const lezioni = await elencoLezioni(corso);
    const posizione = lezioni.findIndex((lezione) => lezione.id === id);
    if(posizione === -1) {
        return res.status(404).json({ error: `Lezione non trovata`});
    }
    const markdown = await fs.readFile(path.join(CARTELLA_MD, corso.cartella_md, id + `.md`), `utf8`);
    res.json({
        corso: {slug: corso.slug, titolo: corso.titolo },
        lezione: {id, titolo: lezioni[posizione].titolo, html: marked.parse(markdown) },
        precedente: posizione > 0 ? lezioni [posizione -1].id : null,
        successiva: posizione < lezioni.length - 1 ? lezioni[posizione + 1].id : null,
    });
}));
app.post(`/api/messaggi`, richiediAutenticazione, upload.single(`allegato`), asincrono(async(req, res) => {
    const testo = pulisci(req.body.testo);
    if(testo.length < 1 || testo.length > 1000) {
        return res.status(400).json({ error: `Il messaggio deve avere da 1 a 1000 caratteri`});
    }
    if(req.file && !tipoImmagine(req.file.buffer)) {
        return res.status(400).json({ error: `L'allegato deve essere un'immagine JPEG, PNG o WebP`});
    }
    const allegato = req.file ? await salvaImmagine(req.file, `allegati`) : null;
    const [risultato] = await pool.execute(
        `INSERT INTO messaggi (utente_id, testo, allegato) VALUES (?, ?, ?)`,
        [req.session.utente.id, testo, allegato]
    );
    const [righe] = await pool.execute(
        SELECT_MESSAGGI + ` WHERE m.id = ?`, [risultato.insertId]);
        res.status(201).json({ ok: true, messaggio: righe[0] });
}));

app.get(`/api/partner/utenti`, richiediRuolo(`partner`), asincrono(async(req, res) => {
    const [utenti] = await pool.execute(
        `SELECT u.id, u.nome, u.email, u.ruolo, u.data_creazione AS creato_il, ` +
        `GROUP_CONCAT(c.titolo ORDER BY c.ordine SEPARATOR ', ') AS corsi ` +
        `FROM utenti u ` +
        `LEFT JOIN iscrizioni i ON i.utente_id = u.id ` +
        `LEFT JOIN corsi c ON c.slug = i.corso_slug ` +
        `GROUP BY u.id ` +
        `ORDER BY u.data_creazione DESC, u.id DESC`
    );
    res.set(`Cache-Control`, `no-store`);
    res.json(utenti);
}));

const verificaTutor = asincrono(async(req, res, next) => {
    if(!req.session.utente) {
        return res.status(401).json({ error: `Accesso richiesto`});
    }
    const corso = await trovaCorso(req.params.slug);
    if(!corso) {
        return res.status(404).json({ error: `Corso non trovato`});
    }
    const [iscritto] = await pool.execute(
        `SELECT 1 FROM iscrizioni WHERE utente_id = ? AND corso_slug = ?`,
        [req.session.utente.id, corso.slug]
    );
    if(iscritto.length === 0) {
        return res.status(403).json({ error: `Il tutor è riservato agli iscritti al corso`});
    }
    req.corso = corso;
    next();
});

function datiTutor(req, slug) {
    if(!req.session.tutor) req.session.tutor = {};
    if(!req.session.tutor[slug]) req.session.tutor[slug] = { stato: {}, storico: [] };
    return req.session.tutor[slug];
}

const salvaSessione = (req) => new Promise((resolve, reject) => {
    req.session.save((err) => (err ? reject(err) : resolve()));
});

app.get(`/api/ai-tutor`, richiediAutenticazione, asincrono(async(req, res) => {
    const [righe] = await pool.execute(
        `SELECT c.slug, c.titolo FROM iscrizioni i ` +
        `JOIN corsi c ON c.slug = i.corso_slug ` +
        `LEFT JOIN utenti u ON u.id = i.utente_id AND u.corso_slug = i.corso_slug ` +
        `WHERE i.utente_id = ? ORDER BY (u.id IS NULL), i.data_iscrizione LIMIT 1`,
        [req.session.utente.id]
    );
    res.set(`Cache-Control`, `no-store`);
    res.json({ corso: righe[0] || null });
}));

app.get(`/api/ai-tutor/:slug/storico`, verificaTutor, asincrono(async(req, res) => {
    res.set(`Cache-Control`, `no-store`);
    res.json({
        corso: { slug: req.corso.slug, titolo: req.corso.titolo },
        presentazione: tutor.presentazione(req.corso.slug),
        storico: datiTutor(req, req.corso.slug).storico,
    });
}));

app.delete(`/api/ai-tutor/:slug/storico`, verificaTutor, asincrono(async(req, res) => {
    delete req.session.tutor[req.corso.slug];
    await salvaSessione(req);
    res.json({ ok: true });
}));

app.post(`/api/ai-tutor/:slug`, verificaTutor, asincrono(async(req, res) => {
    const domanda = pulisci(req.body.domanda);
    if(domanda.length < 1 || domanda.length > 2000) {
        return res.status(400).json({ error: `La domanda deve avere da 1 a 2000 caratteri`});
    }
    const lezione = pulisci(req.body.lezione);
    const lezioneId = REGEX_SLUG.test(lezione) ? lezione : null;
    const utenteId = req.session.utente.id;

    const adesso = Date.now();
    if(tutorInCorso.has(utenteId) || adesso - (req.session.tutorUltima || 0) < PAUSA_TUTOR_MS) {
        return res.status(429).json({ error: `Calma: una domanda alla volta`});
    }
    req.session.tutorUltima = adesso;

    const dati = datiTutor(req, req.corso.slug);
    const risposta = tutor.rispondi({
        corsoSlug: req.corso.slug, domanda, lezioneId, stato: dati.stato,
    });
    dati.stato = risposta.stato;
    dati.storico.push({ ruolo: `utente`, testo: domanda }, { ruolo: `tutor`, testo: risposta.testo, tipo: risposta.tipo });
    if(dati.storico.length > MAX_STORICO) dati.storico.splice(0, dati.storico.length - MAX_STORICO);

    await salvaSessione(req);

    res.set({
        'Content-Type': `text/event-stream; charset=utf-8`,
        'Cache-Control': `no-store`,
        'Connection': `keep-alive`,
        'X-Accel-Buffering': `no`,
    });
    res.flushHeaders();

    tutorInCorso.add(utenteId);
    let chiuso = false;
    res.on(`close`, () => { chiuso = true; });
    const invia = (evento, dato) => res.write(`event: ` + evento + `\ndata: ` + JSON.stringify(dato) + `\n\n`);

    const pezzi = risposta.testo.match(/[\s\S]{1,24}(?:\s|$)|[\s\S]+/g) || [];
    try {
        for(const pezzo of pezzi) {
            if(chiuso) break;
            invia(`parte`, pezzo);
            await new Promise((ok) => setTimeout(ok, 15));
        }
        if(!chiuso) {
            invia(`fine`, { tipo: risposta.tipo, corsoSuggerito: risposta.corsoSuggerito || null });
        }
    } finally {
        tutorInCorso.delete(utenteId);
        res.end();
    }
}));

app.use(`/api`, (req, res) => {
    res.status(404).json({ error: `Risorsa non trovata`});
});
app.use((err, req, res, next) => {
    if(err instanceof multer.MulterError) {
        const messaggio = err.code === `LIMIT_FILE_SIZE`
        ? "L'immagine super i 2MB"
        : `Caricamento del file non valido`;
        return res.status(400).json({ error: messaggio});
    }
    if(err.type === `entity.parse.failed`) {
        return res.status(400).json({ error: `Dati JSON non validi`});
    }
    if(err.code === `ER_DUP_ENTRY`) {
        return res.status(409).json({ error: `Email o username già registrati`});
    }
    console.error(err);
    res.status(500).json({ error: `Errore interno del server`});
});

io.engine.use(middlewareSessione);

io.use((socket, next) => {
    if(!socket.request.session.utente) {
        return next(new Error(`Accesso richiesto`));
    }
    next();
});

io.on(`connection`, async(socket) => {
    const sessione = socket.request.session;
    socket.join(sessione.id);
    let ultimoInvio = 0;

    socket.on(`messaggio`, async(testoRicevuto, rispondi) => {
        if(typeof rispondi !== `function`) return;
        const testo = pulisci(testoRicevuto);
        if(testo.length < 1 || testo.length > 500) {
            return rispondi({ error: `Il messaggio deve avere da 1 a 500 caratteri`});
        }
        if(Date.now() - ultimoInvio < 1000) {
            return rispondi({ error: `Aspetta un secondo tra un messaggio e l'altro`});
        }
        ultimoInvio = Date.now();
        try {

            const [risultato] = await pool.execute(
                `INSERT INTO chat_messaggi (utente_id, testo) VALUES (?, ?)`,
                [sessione.utente.id, testo]
            );
            const [righe] = await pool.execute(SELECT_CHAT + ` WHERE c.id = ?`, [risultato.insertId]);
            io.emit(`messaggio`, righe[0]);
            rispondi({ ok: true });
        } catch(err) {
            console.error(err);
            rispondi({ error: `Errore interno del server`});
        }
    });

    try {
        const [ultimi] = await pool.execute(SELECT_CHAT + ` ORDER BY c.id DESC LIMIT 5`);
        socket.emit(`storico`, ultimi.reverse());
    } catch(err) {
        console.error(err);
    }
});

(async() => {
    const [corsi] = await pool.execute(`SELECT slug, titolo, descrizione, cartella_md FROM corsi ORDER BY ordine`);
    tutor = creaTutor({ indice: await creaIndice(CARTELLA_MD, corsi), corsi });
    server.listen(PORT, () => {
        console.log(`Server avviato su http://localhost:` + PORT);
    });
})().catch((err) => {
    console.error(`Avvio non riuscito:`, err);
    process.exit(1);
});
