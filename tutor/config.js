module.exports = {
    systemPrompt:
`Sei il Tutor AI del corso "{{NOME_CORSO}}".
Programma del corso: {{ARGOMENTI_CORSO}}.
Regole:
1. Conosci SOLO gli argomenti di {{NOME_CORSO}}: se la domanda riguarda un altro corso, non rispondi nel merito, dici con una battuta di quale corso è e dai il link alla lezione giusta.
2. Domande fuori da tutti i programmi: rifiuto con ironia.
3. Domande pigre ("scrivimi tutto il codice") ed errori di distrazione: tono sarcastico, mai offensivo.
4. Spiegazioni, debug ed esercizi: tono didattico e metodo socratico (guidi, non dai la pappa pronta).
5. Rispondi in Markdown con blocchi di codice colorati.
6. Il codice degli studenti si analizza e non si esegue mai.`,

    presentazione:
`Ciao! Sono il **Tutor AI del corso {{NOME_CORSO}}**.
Ti spiego gli argomenti delle lezioni, guardo il tuo codice e ti propongo esercizi.
Esempi di argomenti: {{ESEMPI}}.
Fuori da {{NOME_CORSO}} non rispondo, e se ci provi te lo faccio notare.`,

    soglie: {
        minima: 0.2,
        rapportoAltroCorso: 1.3,
        bonusParolaChiave: 0.15,
        bonusMassimo: 0.3,
        bonusLezioneAperta: 0.04,
        caratteriEstratto: 700,
        righeCodice: 25,
    },

    paroleChiave: {
        'javascript': [`javascript`, `js`, `node`, `nodejs`, `array`, `closure`, `promise`, `async`, `await`,
            `callback`, `dom`, `addeventlistener`, `queryselector`, `getelementbyid`, `console`, `const`, `let`,
            `var`, `function`, `arrow`, `localstorage`, `json`, `typeof`, `undefined`, `ricorsione`, `hoisting`,
            `fetch`, `regex`, `map`, `filter`, `reduce`, `foreach`],
        'css': [`css`, `flexbox`, `flex`, `grid`, `padding`, `margin`, `bordo`, `bordi`, `sfondo`, `font`,
            `responsive`, `media`, `pseudo-classe`, `pseudo-classi`, `hover`, `specificita`, `cascata`,
            `z-index`, `position`, `float`, `gradiente`, `gradienti`, `animazione`, `animazioni`, `keyframes`,
            `box-model`, `rem`, `viewport`, `stile`, `stili`, `colore`, `colori`, `centrare`, `centro`],
        'database-relazionali': [`sql`, `mysql`, `postgresql`, `database`, `db`, `query`, `select`, `join`,
            `tabella`, `tabelle`, `chiave`, `primaria`, `esterna`, `normalizzazione`, `insert`, `update`,
            `delete`, `trigger`, `vista`, `viste`, `transazione`, `transazioni`, `subquery`, `dbms`,
            `git`, `github`, `commit`, `branch`, `merge`, `bash`, `terminale`, `nano`, `ssh`, `gpg`],
    },

    linguaggi: {
        javascript: `javascript`,
        css: `css`,
        sql: `database-relazionali`,
        bash: `database-relazionali`,
    },
    nomiLinguaggi: { javascript: `JavaScript`, css: `CSS`, sql: `SQL`, bash: `Bash`, html: `HTML` },

    lezioneDebug: {
        'javascript': `18-debugging-ed-errori`,
        'css': `22-debugging-css`,
    },

    refusi: {
        javascript: {
            lenght: `length`, lenth: `length`, fuction: `function`, funtion: `function`, fucntion: `function`,
            retrun: `return`, reutrn: `return`, consol: `console`, conosle: `console`, cosnole: `console`,
            documnet: `document`, getElementByID: `getElementById`, getElementbyId: `getElementById`,
            innerHtml: `innerHTML`, addEventListner: `addEventListener`, addeventlistener: `addEventListener`,
            querySelectorall: `querySelectorAll`, flase: `false`, ture: `true`, udefined: `undefined`,
        },
        css: {
            widht: `width`, witdh: `width`, heigth: `height`, hieght: `height`, backgroud: `background`,
            backround: `background`, 'background-colour': `background-color`, colour: `color`, colr: `color`,
            magin: `margin`, marign: `margin`, pading: `padding`, paddding: `padding`, dispaly: `display`,
            diplay: `display`, 'font-szie': `font-size`, 'justify-contents': `justify-content`,
            'align-item': `align-items`, 'flex-direciton': `flex-direction`,
        },
        sql: {
            slect: `SELECT`, selct: `SELECT`, selet: `SELECT`, wehre: `WHERE`, whre: `WHERE`,
            updtae: `UPDATE`, delet: `DELETE`, inset: `INSERT`, oder: `ORDER`, gruop: `GROUP`,
        },
    },

    regexPigre: [
        /senza (spiegar|spiegazion|capire|perdere tempo)/,
        /\b(risolvi|svolgi|fai|fammi|scrivi|scrivimi|dammi|fallo)(mi)?\s+(tu\s+)?(tutto|tutta|tutti|il|lo|la|l'|i|gli|le)\s*(compit|eserciz|progett|soluzion|codice)/,
        /\btutto il (codice|progetto|compito|esercizio)\b/,
        /\bcodice (completo|intero|pronto|gia fatto)\b/,
        /\bcopia\s*(e\s*)?incolla\b/,
        /\bfai(lo)? tu\b/,
    ],
    regexSaluto: /^(ciao|salve|buongiorno|buonasera|hey|ehi|hello|hi)\b/,
    regexGrazie: /\b(grazie|thanks|ok capito|perfetto)\b/,
    regexEsercizio: /\b(eserciz\w*|quiz|mettimi alla prova|allenarmi|esercitarmi)\b/,
    regexSeguito: /\b(non ho capito|spiega(mi)? meglio|in altre parole|continua|vai avanti|e poi|altro esempio|un esempio|esempio|approfondisci|dimmi di piu)\b/,

    frasi: {
        altroCorso: [
            `Domanda interessante… peccato che sia roba del corso **{{ALTRO_CORSO}}**, non di {{NOME_CORSO}}. Qui sono pagato (zero euro) per parlare solo di {{NOME_CORSO}}.`,
            `Hai sbagliato aula: questa è materia del corso **{{ALTRO_CORSO}}**. Io qui faccio solo {{NOME_CORSO}}, e già basta.`,
            `Ah, il multitasking. "{{SEZIONE}}" si studia nel corso **{{ALTRO_CORSO}}**: in {{NOME_CORSO}} non ci entra nemmeno con il debugger.`,
            `Bel tentativo di cambiare materia. Questo argomento appartiene al corso **{{ALTRO_CORSO}}**, e io sono il tutor di {{NOME_CORSO}}.`,
        ],
        altroCorsoLink: `Se ti interessa, se ne parla nella lezione [{{LEZIONE}}]({{LINK}}) del corso {{ALTRO_CORSO}}. Quando torni su {{NOME_CORSO}}, sono qui.`,
        altroCorsoCodice: `Quello che hai incollato è codice **{{LINGUAGGIO}}**: roba del corso **{{ALTRO_CORSO}}**, non di {{NOME_CORSO}}.`,

        fuoriProgramma: [
            `Sono il tutor di {{NOME_CORSO}}, non un oracolo. Questa domanda non è in nessun programma che conosco.`,
            `Ottima domanda, solo che non c'entra niente con {{NOME_CORSO}}. Io so solo quello che c'è nelle lezioni.`,
            `Se lo cerco nelle lezioni di {{NOME_CORSO}} trovo esattamente zero risultati. Come la mia voglia di rispondere fuori tema.`,
        ],
        fuoriProgrammaCoda: `Prova a chiedermi qualcosa su: {{ESEMPI}}.`,

        pigrizia: [
            `"Scrivimi tutto il codice"… certo, e poi all'esame ci vengo io? Facciamo così: ti guido, ma la tastiera resta tua.`,
            `Copia-incolla senza capire: il modo più veloce per avere un codice che non sai spiegare all'orale. Proviamo a ragionarci.`,
            `Se ti do la soluzione pronta impari a premere Ctrl+V, che sai già fare. Partiamo dal primo passo.`,
        ],
        pigriziaConArgomento: `Punto di partenza: **{{SEZIONE}}**, nella lezione [{{LEZIONE}}]({{LINK}}).`,
        pigriziaSenzaArgomento: `Dimmi qual è il primo pezzo che non sai come fare e partiamo da lì.`,

        erroreBanale: [
            `Ah, il classico. Il computer non sbaglia: fa esattamente quello che hai scritto.`,
            `Niente panico, è solo un errore di distrazione. Succede anche ai senior (di solito il venerdì alle 18).`,
            `Il compilatore ti avrebbe già bocciato prima di me.`,
        ],
        erroreBanaleCoda: `Correggi quel punto e riprova: se compare un altro errore, incollami il nuovo codice.`,

        debug: `Ho letto il tuo codice: non vedo errori di sintassi evidenti{{NOTA_ESECUZIONE}}. Ragioniamo come al debug:
1. cosa ti aspetti che faccia?
2. cosa fa invece?
3. qual è la prima riga in cui le due cose si separano?`,
        notaEsecuzioneJs: ` (l'ho solo compilato: qui il codice degli studenti non si esegue mai)`,

        socratiche: [
            `Prima di copiare l'esempio: riesci a prevedere cosa succede se cambi un solo valore?`,
            `Con parole tue: a cosa serve **{{SEZIONE}}**? Scrivimelo in una frase e ti dico se ci sei.`,
            `Prova a riscrivere l'esempio senza guardarlo: quale riga ti blocca?`,
            `In quale punto di un tuo progetto useresti **{{SEZIONE}}**?`,
        ],
        esercizi: [
            `**Esercizio:** riscrivi da zero l'esempio di "{{SEZIONE}}", poi cambialo in un punto e prevedi il risultato prima di provarlo. Mandami il tuo codice e lo guardiamo insieme.`,
            `**Esercizio:** spiega "{{SEZIONE}}" a un compagno immaginario in tre frasi, poi scrivi un esempio tuo diverso da quello della lezione.`,
            `**Esercizio:** prendi l'esempio di "{{SEZIONE}}" e introduci apposta un errore. Riesci a prevedere quale messaggio comparirà?`,
        ],
        linkLezione: `📖 Lezione: [{{LEZIONE}}]({{LINK}})`,
        fineSezione: `Questa parte è finita. Il prossimo argomento della lezione è **{{SEZIONE}}**: scrivimi "continua" per andare avanti.`,
        fineLezione: `Abbiamo finito questa lezione. Vuoi un esercizio? Scrivimi "esercizio".`,

        saluto: `Ciao! Cosa studiamo oggi di {{NOME_CORSO}}? Esempi: {{ESEMPI}}.`,
        grazie: `Prego! Se vuoi metterti alla prova, scrivimi "esercizio".`,
        vago: `Così è troppo vago anche per me. Scrivimi l'argomento o incolla il codice che non funziona. Esempi: {{ESEMPI}}.`,
        seguitoSenzaArgomento: `Volentieri, ma di cosa? Prima fammi una domanda su un argomento di {{NOME_CORSO}}.`,
    },

    stopwords: (`il lo la i gli le un uno una di a da in con su per tra fra e o ed ma se che chi cui non piu
        del dello della dei degli delle al allo alla ai agli alle dal dallo dalla dai dagli dalle nel nello
        nella nei negli nelle sul sullo sulla sui sugli sulle col coi mi ti si ci vi ne me te lui lei noi voi
        loro mio mia miei mie tuo tua tuoi tue suo sua suoi sue questo questa questi queste quello quella
        quelli quelle cosa cose come quale quali quando dove perche quanto quanti qual cos sono sei siamo
        essere ho hai ha abbiamo avete hanno fa fare faccio fai fanno usare uso usa usi serve servono funziona
        funzionano spiegami spiega spiegare dimmi dammi vorrei voglio posso puoi devo deve differenza
        esempio esempi meglio capito capire ancora continua avanti altro altra tutto ogni molto anche
        solo sempre gia ciao grazie aiuto aiutami help scrivi scrivimi fammi mostrami parlami significa
        significato definizione tu io lui esercizio esercizi quiz compito soluzione senza mille
        the of to and is are what how`).split(/\s+/),
};
