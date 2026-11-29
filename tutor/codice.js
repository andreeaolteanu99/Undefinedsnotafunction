const vm = require(`vm`);
const config = require(`./config`);

const REGEX_RIGA_CODICE = /[{};]\s*$|^\s*[{}]|=>|\b(const|let|var|function|return)\b|^\s*(select|insert|update|delete|create|alter|drop)\s|^\s*[.#]?[a-z][\w-]*\s*\{|^\s*[a-z-]+\s*:\s*[^:]+;\s*$/i;

const REGEX_RIGA_FORTE = /;\s*$|[{}]|^\s*(select|insert|update|delete)\b.*\b(from|into|set)\b/i;

function estraiCodice(messaggio) {
    const recinti = [...messaggio.matchAll(/```([a-zA-Z]*)[^\n]*\n?([\s\S]*?)```/g)];
    if (recinti.length > 0) {
        return {
            codice: recinti.map((r) => r[2]).join(`\n`).trim(),
            prosa: messaggio.replace(/```[\s\S]*?```/g, ` `),
            dichiarato: recinti[0][1].toLowerCase(),
        };
    }
    const righe = messaggio.split(`\n`);
    const righeCodice = righe.filter((r) => REGEX_RIGA_CODICE.test(r.replace(/`[^`]*`/g, ``)));
    const basta = righeCodice.length >= 2 || righeCodice.some((r) => REGEX_RIGA_FORTE.test(r));
    if (!basta) return null;
    return {
        codice: righeCodice.join(`\n`).trim(),
        prosa: righe.filter((r) => !righeCodice.includes(r)).join(`\n`),
        dichiarato: ``,
    };
}

function linguaggio(codice, dichiarato) {
    const alias = { js: `javascript`, javascript: `javascript`, css: `css`, sql: `sql`, mysql: `sql`,
        bash: `bash`, sh: `bash`, shell: `bash`, html: `html` };
    if (alias[dichiarato]) return alias[dichiarato];
    if (/\b(const|let|var|function|return|require)\b|=>|console\.|document\.|window\./.test(codice)) return `javascript`;
    if (/\bselect\b[\s\S]*\bfrom\b|\binsert\s+into\b|\bupdate\s+\w+\s+set\b|\bdelete\s+from\b|\b(create|alter|drop)\s+(table|database|view)\b/i.test(codice)) return `sql`;
    if (/[^{}]*\{[^{}]*[a-z-]+\s*:\s*[^{}]+/i.test(codice)) return `css`;
    if (/^\s*(git|cd|ls|mkdir|sudo|chmod|nano|ssh|echo)\s/m.test(codice)) return `bash`;
    if (/<[a-z][^>]*>/i.test(codice)) return `html`;
    return null;
}

function rigaDi(codice, pezzo) {
    const pos = codice.indexOf(pezzo);
    return pos < 0 ? 1 : codice.slice(0, pos).split(`\n`).length;
}

function cercaRefusi(codice, elenco, maiuscole) {
    const errori = [];
    for (const [sbagliato, giusto] of Object.entries(elenco)) {
        const regex = new RegExp(`(^|[^\\w-])(${sbagliato})(?![\\w-])`, maiuscole ? `` : `i`);
        const trovato = codice.match(regex);
        if (trovato) {
            errori.push({ riga: rigaDi(codice, trovato[2]),
                messaggio: `hai scritto \`${trovato[2]}\`: si scrive \`${giusto}\`.` });
        }
    }
    return errori;
}

function spiegaErroreJs(messaggio) {
    if (/Unexpected end of input/.test(messaggio)) return `il codice finisce "a metà": manca una chiusura, di solito una \`}\` o una \`)\`.`;
    if (/missing \) after argument list/.test(messaggio)) return `manca una \`)\` dopo gli argomenti di una chiamata a funzione.`;
    if (/Invalid or unexpected token/.test(messaggio)) return `c'è un carattere non valido: spesso è una stringa con le virgolette non chiuse.`;
    if (/Unexpected identifier/.test(messaggio)) return `ci sono due nomi uno dopo l'altro senza niente in mezzo: manca una virgola, un punto o un operatore?`;
    if (/has already been declared/.test(messaggio)) return `stai dichiarando due volte la stessa variabile con \`let\` o \`const\`.`;
    if (/Unexpected token '(.+)'/.test(messaggio)) return `JavaScript non si aspettava \`${messaggio.match(/Unexpected token '(.+)'/)[1]}\` in quel punto: controlla le parentesi intorno.`;
    if (/Unexpected string/.test(messaggio)) return `c'è una stringa dove JavaScript non se l'aspetta: manca un \`+\` o una virgola?`;
    return `errore di sintassi: "${messaggio}".`;
}

function erroriJavascript(codice) {
    try {

        new vm.Script(`(async function () {\n${codice}\n})`, { filename: `codice-studente.js` });
    } catch (errore) {
        const riga = (String(errore.stack).match(/codice-studente\.js:(\d+)/) || [0, 2])[1] - 1;
        return [{ riga: Math.max(1, riga), messaggio: spiegaErroreJs(errore.message) }];
    }
    const errori = cercaRefusi(codice, config.refusi.javascript, true);
    const assegnazione = codice.match(/\bif\s*\(\s*[\w.[\]]+\s*=(?!=)[^)]*\)/);
    if (assegnazione) {
        errori.push({ riga: rigaDi(codice, assegnazione[0]),
            messaggio: `dentro l'\`if\` c'è \`=\` (assegnazione) invece di \`===\` (confronto): la condizione così cambia la variabile.` });
    }
    return errori;
}

function erroriCss(codice) {
    const pulito = codice.replace(/\/\*[\s\S]*?\*\//g, ``);
    const aperte = (pulito.match(/\{/g) || []).length;
    const chiuse = (pulito.match(/\}/g) || []).length;
    if (aperte !== chiuse) {
        return [{ riga: 1, messaggio: `le graffe non tornano: ${aperte} aperte \`{\` e ${chiuse} chiuse \`}\`.` }];
    }
    const errori = [];

    for (const blocco of pulito.matchAll(/\{([^{}]*)\}/g)) {
        for (const dichiarazione of blocco[1].split(`;`)) {
            const d = dichiarazione.replace(/url\([^)]*\)/g, `url()`).trim();
            if (!d) continue;
            const duePunti = (d.match(/:/g) || []).length;
            if (duePunti === 0) {
                errori.push({ riga: rigaDi(codice, d), messaggio: `in \`${d}\` mancano i due punti \`:\` tra proprietà e valore.` });
            } else if (duePunti > 1) {
                errori.push({ riga: rigaDi(codice, d.split(`\n`)[0]), messaggio: `manca un \`;\` alla fine della dichiarazione \`${d.split(`\n`)[0].trim()}\`: senza, la riga dopo viene ignorata.` });
            }
        }
    }
    errori.push(...cercaRefusi(pulito, config.refusi.css, false));
    if (/display\s*:\s*flexbox/i.test(pulito)) errori.push({ riga: rigaDi(codice, `flexbox`), messaggio: `il valore è \`display: flex\`, non \`flexbox\`.` });
    if (/:\s*centre\b/i.test(pulito)) errori.push({ riga: rigaDi(codice, `centre`), messaggio: `in CSS si scrive \`center\` (all'americana), non \`centre\`.` });
    return errori;
}

function erroriSql(codice) {
    const errori = [];
    const aperte = (codice.match(/\(/g) || []).length;
    const chiuse = (codice.match(/\)/g) || []).length;
    if (aperte !== chiuse) errori.push({ riga: 1, messaggio: `le parentesi non tornano: ${aperte} aperte e ${chiuse} chiuse.` });
    if ((codice.replace(/''/g, ``).match(/'/g) || []).length % 2 === 1) {
        errori.push({ riga: 1, messaggio: `c'è un apice \`'\` non chiuso: una stringa resta aperta.` });
    }
    const confrontoNull = codice.match(/(!=|<>|=)\s*null\b/i);
    if (confrontoNull) {
        const giusto = confrontoNull[1] === `=` ? `IS NULL` : `IS NOT NULL`;
        errori.push({ riga: rigaDi(codice, confrontoNull[0]), messaggio: `\`${confrontoNull[0]}\` non è mai vero: con NULL si usa \`${giusto}\`.` });
    }
    errori.push(...cercaRefusi(codice, config.refusi.sql, false));
    if (/\bselect\b[\s\S]*?\bform\b/i.test(codice)) errori.push({ riga: rigaDi(codice, codice.match(/\bform\b/i)[0]), messaggio: `hai scritto \`FORM\`: è \`FROM\`.` });
    for (const istruzione of codice.split(`;`)) {
        const s = istruzione.trim();
        if (/^delete\s+from\b/i.test(s) && !/\bwhere\b/i.test(s)) {
            errori.push({ riga: rigaDi(codice, s), messaggio: `\`DELETE\` senza \`WHERE\` cancella TUTTE le righe della tabella. Sicuro sicuro?` });
        }
        if (/^update\b[\s\S]*\bset\b/i.test(s) && !/\bwhere\b/i.test(s)) {
            errori.push({ riga: rigaDi(codice, s), messaggio: `\`UPDATE\` senza \`WHERE\` modifica TUTTE le righe della tabella.` });
        }
        if (/^select\b/i.test(s) && /\bwhere\b/i.test(s) && !/\bfrom\b/i.test(s) && !/\bform\b/i.test(s)) {
            errori.push({ riga: rigaDi(codice, s), messaggio: `c'è un \`WHERE\` ma manca il \`FROM\`: da quale tabella leggi?` });
        }
    }
    return errori;
}

function erroriBanali(codice, lingua) {
    if (lingua === `javascript`) return erroriJavascript(codice);
    if (lingua === `css`) return erroriCss(codice);
    if (lingua === `sql`) return erroriSql(codice);
    return [];
}

module.exports = { estraiCodice, linguaggio, erroriBanali };
