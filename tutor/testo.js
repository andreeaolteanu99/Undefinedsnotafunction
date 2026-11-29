const config = require(`./config`);

const STOPWORDS = new Set(config.stopwords);

function normalizza(testo) {
    return testo.toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g, ``);
}

function parole(testo) {
    return normalizza(testo)
        .split(/[^a-z0-9_-]+/)
        .map((p) => p.replace(/^-+|-+$/g, ``))
        .filter((p) => p.length >= 2);
}

const SUFFISSI = [`amento`, `azione`, `azioni`, `mente`, `ando`, `endo`, `are`, `ere`, `ire`,
    `ato`, `ata`, `ati`, `ate`, `ito`, `ita`, `iti`, `ite`];

function radice(parola) {
    if (parola.length <= 5 || !/^[a-z]+$/.test(parola)) return parola;
    for (const suffisso of SUFFISSI) {
        if (parola.endsWith(suffisso) && parola.length - suffisso.length >= 4) {
            return parola.slice(0, -suffisso.length).replace(/[aeiou]+$/, ``);
        }
    }
    return parola.replace(/[aeiou]+$/, ``);
}

function termini(testo) {
    const risultato = [];
    for (const p of parole(testo)) {
        if (STOPWORDS.has(p)) continue;
        risultato.push(radice(p));
        if (p.includes(`-`)) {
            for (const pezzo of p.split(`-`)) {
                if (pezzo.length >= 2 && !STOPWORDS.has(pezzo)) risultato.push(radice(pezzo));
            }
        }
    }
    return risultato;
}

function compila(modello, dati) {
    return modello.replace(/\{\{([A-Z_]+)\}\}/g, (tutto, nome) => (nome in dati ? dati[nome] : tutto));
}

function scegli(elenco, seme) {
    let h = 0;
    for (const c of String(seme)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return elenco[h % elenco.length];
}

module.exports = { normalizza, parole, radice, termini, compila, scegli };
