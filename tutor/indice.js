const path = require(`path`);
const fs = require(`fs/promises`);
const { termini } = require(`./testo`);

function dividiInSezioni(markdown, titoloLezione) {
    const sezioni = [{ titolo: titoloLezione, righe: [] }];
    let dentroCodice = false;
    for (const riga of markdown.split(`\n`)) {
        if (riga.startsWith(`\`\`\``)) dentroCodice = !dentroCodice;
        if (!dentroCodice && /^#\s/.test(riga)) continue;
        if (!dentroCodice && /^##\s/.test(riga)) {
            sezioni.push({ titolo: riga.replace(/^##\s+/, ``).replace(/`/g, ``).trim(), righe: [] });
        } else {
            sezioni[sezioni.length - 1].righe.push(riga);
        }
    }
    return sezioni
        .map((s) => ({ titolo: s.titolo, corpo: s.righe.join(`\n`).trim() }))
        .filter((s) => s.corpo.length > 20);
}

const BONUS_TITOLO = 0.25;

function conta(elenco, pesi = new Map(), peso = 1) {
    for (const t of elenco) pesi.set(t, (pesi.get(t) || 0) + peso);
    return pesi;
}

function vettore(conteggi, idf) {
    const v = new Map();
    let norma = 0;
    for (const [t, n] of conteggi) {
        if (!idf.has(t)) continue;
        const peso = (1 + Math.log(n)) * idf.get(t);
        v.set(t, peso);
        norma += peso * peso;
    }
    norma = Math.sqrt(norma) || 1;
    for (const [t, peso] of v) v.set(t, peso / norma);
    return v;
}

async function creaIndice(cartellaMd, corsi) {
    const sezioni = [];
    const lezioni = {};

    for (const corso of corsi) {
        const cartella = path.join(cartellaMd, corso.cartella_md);
        const nomiFile = (await fs.readdir(cartella)).filter((n) => /^[a-z0-9-]+\.md$/.test(n)).sort();
        lezioni[corso.slug] = [];
        for (const nomeFile of nomiFile) {
            const markdown = await fs.readFile(path.join(cartella, nomeFile), `utf8`);
            const id = nomeFile.slice(0, -3);
            const trovato = markdown.match(/^#\s+(.+)$/m);
            const titoloLezione = trovato ? trovato[1].trim() : id;
            lezioni[corso.slug].push({ id, titolo: titoloLezione });

            for (const s of dividiInSezioni(markdown, titoloLezione)) {

                const conteggi = conta(termini(s.corpo));
                conta(termini(s.titolo), conteggi, 3);
                if (s.titolo !== titoloLezione) conta(termini(titoloLezione), conteggi, 1);
                sezioni.push({ corso: corso.slug, lezioneId: id, lezioneTitolo: titoloLezione,
                    titolo: s.titolo, corpo: s.corpo, conteggi, introduzione: s.titolo === titoloLezione, terminiTitolo: new Set(termini(s.titolo)) });
            }
        }
    }

    const df = new Map();
    for (const s of sezioni) for (const t of s.conteggi.keys()) df.set(t, (df.get(t) || 0) + 1);
    const idf = new Map();
    for (const [t, n] of df) idf.set(t, Math.log(sezioni.length / n));

    sezioni.forEach((s, i) => {
        s.indice = i;
        s.vettore = vettore(s.conteggi, idf);
        delete s.conteggi;
    });

    const idfMassimo = Math.log(sezioni.length);

    function cerca(testo) {
        const conteggi = conta(termini(testo));
        const q = vettore(conteggi, idf);
        if (q.size === 0) return [];
        let pesoTotale = 0;
        for (const t of conteggi.keys()) pesoTotale += idf.get(t) ?? idfMassimo;
        const risultati = [];
        for (const s of sezioni) {
            let coseno = 0;
            let pesoTrovato = 0;
            let pesoTitolo = 0;
            let paroleTitolo = 0;
            for (const [t, peso] of q) {
                if (!s.vettore.has(t)) continue;
                coseno += peso * s.vettore.get(t);
                pesoTrovato += idf.get(t);
                if (s.terminiTitolo.has(t)) { pesoTitolo += idf.get(t); paroleTitolo++; }
            }
            const precisioneTitolo = s.terminiTitolo.size ? paroleTitolo / s.terminiTitolo.size : 0;

            const punteggio = (coseno * (pesoTrovato / pesoTotale)
                + BONUS_TITOLO * (pesoTitolo / pesoTotale) * precisioneTitolo) * (s.introduzione ? 0.85 : 1);
            if (punteggio > 0) risultati.push({ sezione: s, punteggio });
        }
        return risultati.sort((a, b) => b.punteggio - a.punteggio);
    }

    return { sezioni, lezioni, cerca };
}

module.exports = { creaIndice };
