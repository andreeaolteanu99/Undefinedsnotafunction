const config = require(`./config`);
const { normalizza, parole, termini, compila, scegli } = require(`./testo`);
const { estraiCodice, linguaggio, erroriBanali } = require(`./codice`);

const { soglie, frasi } = config;

function blocchi(corpo) {
    const risultato = [];
    let codice = null;
    let testo = [];
    const chiudiTesto = () => {
        if (testo.join(``).trim()) risultato.push({ tipo: `testo`, testo: testo.join(`\n`).trim() });
        testo = [];
    };
    for (const riga of corpo.split(`\n`)) {
        if (codice) {
            if (riga.startsWith(`\`\`\``)) { risultato.push(codice); codice = null; } else codice.righe.push(riga);
        } else if (riga.startsWith(`\`\`\``)) {
            chiudiTesto();
            codice = { tipo: `codice`, lingua: riga.slice(3).trim(), righe: [] };
        } else if (riga.trim() === ``) {
            chiudiTesto();
        } else if (!/^\[GRAFICO \/ IMMAGINE/.test(riga)) {
            testo.push(riga.replace(/^###+\s+(.+)$/, `**$1**`));
        }
    }
    chiudiTesto();
    return risultato;
}

function formattaBlocco(b) {
    if (b.tipo === `testo`) return b.testo;
    let righe = b.righe;
    if (righe.length > soglie.righeCodice) righe = [...righe.slice(0, soglie.righeCodice), `// …`];
    return `\`\`\`${b.lingua}\n${righe.join(`\n`)}\n\`\`\``;
}

function creaTutor({ indice, corsi }) {
    const perSlug = new Map(corsi.map((c) => [c.slug, c]));

    const link = (s) => `/lezione.html?corso=${encodeURIComponent(s.corso)}&lezione=${encodeURIComponent(s.lezioneId)}`;

    function datiCorso(slug, seme) {
        const titoli = indice.lezioni[slug].map((l) => l.titolo);
        const esempi = [0, 1, 2].map((i) => scegli(titoli, seme + i));
        return {
            NOME_CORSO: perSlug.get(slug).titolo,
            ARGOMENTI_CORSO: titoli.join(`, `),
            ESEMPI: [...new Set(esempi)].map((t) => `*${t}*`).join(`, `),
        };
    }

    const systemPrompt = (slug) => compila(config.systemPrompt, datiCorso(slug, slug));
    const presentazione = (slug) => compila(config.presentazione, datiCorso(slug, Date.now()));

    function bonusCorsi(paroleDomanda) {
        const bonus = {};
        for (const [slug, chiavi] of Object.entries(config.paroleChiave)) {
            const trovate = chiavi.filter((k) => paroleDomanda.includes(k)).length;
            bonus[slug] = Math.min(trovate * soglie.bonusParolaChiave, soglie.bonusMassimo);
        }
        return bonus;
    }

    function decidi(testoRicerca, corsoSlug, lezioneId, bonus) {
        const migliori = {};
        for (const r of indice.cerca(testoRicerca)) {
            const s = r.sezione;
            const p = r.punteggio + (s.corso === corsoSlug && s.lezioneId === lezioneId ? soglie.bonusLezioneAperta : 0);
            if (!migliori[s.corso] || p > migliori[s.corso].punteggio) migliori[s.corso] = { sezione: s, punteggio: p };
        }
        const totale = (slug) => (migliori[slug] ? migliori[slug].punteggio + (bonus[slug] || 0) : 0);
        let altro = null;
        for (const slug of Object.keys(migliori)) {
            if (slug !== corsoSlug && (!altro || totale(slug) > totale(altro))) altro = slug;
        }
        const attuale = totale(corsoSlug);
        const punteggioAltro = altro ? totale(altro) : 0;
        if (altro && punteggioAltro >= soglie.minima && punteggioAltro > attuale * soglie.rapportoAltroCorso) {
            return { tipo: `altro`, corso: altro, sezione: migliori[altro].sezione, punteggio: punteggioAltro };
        }
        if (attuale >= soglie.minima) return { tipo: `attuale`, sezione: migliori[corsoSlug].sezione, punteggio: attuale };
        return { tipo: `nessuno` };
    }

    function spiega(sezione, inizio) {
        const tutti = blocchi(sezione.corpo);
        const scelti = [];
        let caratteri = 0;
        let i = inizio;
        let codiceMostrato = false;
        while (i < tutti.length && caratteri < soglie.caratteriEstratto) {
            if (tutti[i].tipo === `codice`) {
                if (codiceMostrato) break;
                codiceMostrato = true;
            }
            scelti.push(formattaBlocco(tutti[i]));
            caratteri += tutti[i].tipo === `testo` ? tutti[i].testo.length : 200;
            i++;
            if (codiceMostrato && caratteri > 300) break;
        }

        while (scelti.length > 1 && /^\*\*[^*]+\*\*$|:$/.test(scelti[scelti.length - 1])) {
            scelti.pop();
            i--;
        }
        return { testo: scelti.join(`\n\n`), prossimo: i, finita: i >= tutti.length };
    }

    function rispondi({ corsoSlug, domanda, lezioneId = null, stato = {} }) {
        if (!perSlug.has(corsoSlug)) throw new Error(`Corso sconosciuto: ` + corsoSlug);
        const nuovoStato = { contatore: (stato.contatore || 0) + 1, ultimo: null };

        const vecchio = stato.ultimo;
        const ultimo = vecchio && Number.isInteger(vecchio.sezione) && Number.isInteger(vecchio.blocco)
            && indice.sezioni[vecchio.sezione] && indice.sezioni[vecchio.sezione].corso === corsoSlug ? vecchio : null;
        nuovoStato.ultimo = ultimo;

        const seme = domanda + nuovoStato.contatore;
        const dati = datiCorso(corsoSlug, seme);
        const testoDi = (modello, extra = {}) => compila(modello, { ...dati, ...extra });
        const risposta = (tipo, parti, extra = {}) =>
            ({ tipo, testo: parti.filter(Boolean).join(`\n\n`), stato: nuovoStato, ...extra });
        const datiSezione = (s) => ({ SEZIONE: s.titolo, LEZIONE: s.lezioneTitolo, LINK: link(s) });

        const didattica = (tipo, sezione, inizio = 0) => {
            const parte = spiega(sezione, inizio);
            nuovoStato.ultimo = { sezione: sezione.indice, blocco: parte.prossimo };
            let chiusura = testoDi(scegli(frasi.socratiche, seme), datiSezione(sezione));
            if (parte.finita) {
                const dopo = indice.sezioni[sezione.indice + 1];
                if (dopo && dopo.lezioneId === sezione.lezioneId) chiusura += `\n\n` + testoDi(frasi.fineSezione, datiSezione(dopo));
            }
            return risposta(tipo, [`### ${sezione.titolo}`, parte.testo, chiusura, testoDi(frasi.linkLezione, datiSezione(sezione))],
                { fonte: { corso: sezione.corso, lezione: sezione.lezioneId } });
        };
        const altroCorso = (slug, sezione, apertura) => {
            const extra = { ALTRO_CORSO: perSlug.get(slug).titolo, ...datiSezione(sezione) };
            return risposta(`altro-corso`, [apertura || testoDi(scegli(frasi.altroCorso, seme), extra), testoDi(frasi.altroCorsoLink, extra)],
                { corsoSuggerito: slug });
        };
        const esercizio = (sezione) => {
            nuovoStato.ultimo = { sezione: sezione.indice, blocco: 0 };
            return risposta(`esercizio`, [testoDi(scegli(frasi.esercizi, seme), datiSezione(sezione)), testoDi(frasi.linkLezione, datiSezione(sezione))]);
        };
        const approfondisci = () => {
            const sezione = indice.sezioni[ultimo.sezione];
            if (ultimo.blocco < blocchi(sezione.corpo).length) return didattica(`approfondimento`, sezione, ultimo.blocco);
            const dopo = indice.sezioni[sezione.indice + 1];
            if (dopo && dopo.lezioneId === sezione.lezioneId) return didattica(`approfondimento`, dopo, 0);
            return risposta(`approfondimento`, [testoDi(frasi.fineLezione)]);
        };
        const fuoriProgramma = () => risposta(`fuori-programma`, [testoDi(scegli(frasi.fuoriProgramma, seme)), testoDi(frasi.fuoriProgrammaCoda)]);

        const testoNorm = normalizza(domanda);
        const estratto = estraiCodice(domanda);
        const prosa = estratto ? estratto.prosa : domanda;
        const terminiProsa = termini(prosa);
        const bonus = bonusCorsi(parole(domanda));
        const pigra = config.regexPigre.some((r) => r.test(testoNorm));
        const vuoleEsercizio = config.regexEsercizio.test(testoNorm);

        if (!estratto && terminiProsa.length <= 1 && (config.regexSaluto.test(testoNorm) || config.regexGrazie.test(testoNorm)) && !pigra) {
            return risposta(`saluto`, [testoDi(config.regexGrazie.test(testoNorm) ? frasi.grazie : frasi.saluto)]);
        }
        if (!estratto && terminiProsa.length === 0) {
            if (pigra) return risposta(`pigrizia`, [testoDi(scegli(frasi.pigrizia, seme)), testoDi(frasi.pigriziaSenzaArgomento)]);
            if (vuoleEsercizio) return ultimo ? esercizio(indice.sezioni[ultimo.sezione]) : risposta(`vago`, [testoDi(frasi.seguitoSenzaArgomento)]);
            if (config.regexSeguito.test(testoNorm)) return ultimo ? approfondisci() : risposta(`vago`, [testoDi(frasi.seguitoSenzaArgomento)]);
            return risposta(`vago`, [testoDi(frasi.vago)]);
        }

        if (estratto) {
            const lingua = linguaggio(estratto.codice, estratto.dichiarato);
            const corsoLingua = config.linguaggi[lingua];
            if (corsoLingua && corsoLingua !== corsoSlug && perSlug.has(corsoLingua)) {
                const extra = { ALTRO_CORSO: perSlug.get(corsoLingua).titolo, LINGUAGGIO: config.nomiLinguaggi[lingua] };
                const trovata = indice.cerca(domanda).find((r) => r.sezione.corso === corsoLingua);
                const sezione = trovata ? trovata.sezione : indice.sezioni.find((s) => s.corso === corsoLingua);
                return altroCorso(corsoLingua, sezione, testoDi(frasi.altroCorsoCodice, extra));
            }
            const errori = erroriBanali(estratto.codice, lingua);
            if (errori.length > 0) {
                const righeCodice = estratto.codice.split(`\n`);
                const elenco = errori.slice(0, 2).map((e) => {
                    const riga = (righeCodice[e.riga - 1] || ``).trim().replace(/`/g, `'`);
                    return `- **Riga ${e.riga}**${riga ? ` (\`${riga}\`)` : ``}: ${e.messaggio}`;
                });
                const idDebug = config.lezioneDebug[corsoSlug];
                const lezioneDebug = idDebug && indice.sezioni.find((s) => s.corso === corsoSlug && s.lezioneId === idDebug);
                return risposta(`errore-banale`, [
                    testoDi(scegli(frasi.erroreBanale, seme)),
                    elenco.join(`\n`),
                    testoDi(frasi.erroreBanaleCoda),
                    lezioneDebug ? testoDi(frasi.linkLezione, datiSezione(lezioneDebug)) : ``,
                ]);
            }
            const decisione = decidi(domanda, corsoSlug, lezioneId, bonus);
            const nota = lingua === `javascript` ? frasi.notaEsecuzioneJs : ``;
            const parti = [testoDi(frasi.debug, { NOTA_ESECUZIONE: nota })];
            if (decisione.tipo === `attuale`) {
                nuovoStato.ultimo = { sezione: decisione.sezione.indice, blocco: 0 };
                parti.push(`Argomento da ripassare: **${decisione.sezione.titolo}**.`, testoDi(frasi.linkLezione, datiSezione(decisione.sezione)));
            }
            return risposta(`debug`, parti);
        }

        const decisione = decidi(prosa, corsoSlug, lezioneId, bonus);
        if (decisione.tipo === `altro`) return { ...altroCorso(decisione.corso, decisione.sezione), punteggio: decisione.punteggio };
        if (pigra) {
            const parti = [testoDi(scegli(frasi.pigrizia, seme))];
            if (decisione.tipo === `attuale`) {
                nuovoStato.ultimo = { sezione: decisione.sezione.indice, blocco: 0 };
                parti.push(testoDi(frasi.pigriziaConArgomento, datiSezione(decisione.sezione)),
                    testoDi(scegli(frasi.socratiche, seme), datiSezione(decisione.sezione)));
            } else {
                parti.push(testoDi(frasi.pigriziaSenzaArgomento));
            }
            return risposta(`pigrizia`, parti);
        }
        if (decisione.tipo === `nessuno`) return fuoriProgramma();
        if (vuoleEsercizio) return esercizio(decisione.sezione);
        return { ...didattica(`didattica`, decisione.sezione), punteggio: decisione.punteggio };
    }

    return { rispondi, systemPrompt, presentazione };
}

module.exports = { creaTutor };
