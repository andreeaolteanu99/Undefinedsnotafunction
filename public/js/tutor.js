(function () {
  const parametri = new URLSearchParams(location.search);
  const lezioneAperta = location.pathname.endsWith('/lezione.html') ? parametri.get('lezione') : null;

  const el = (tag, classe, testo) => {
    const nodo = document.createElement(tag);
    if (classe) nodo.className = classe;
    if (testo) nodo.textContent = testo;
    return nodo;
  };

  function inline(testo, genitore) {
    const regex = /`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\((\/[^)\s]*)\)/g;
    let fine = 0;
    let m;
    while ((m = regex.exec(testo))) {
      if (m.index > fine) genitore.append(testo.slice(fine, m.index));
      if (m[1] !== undefined) genitore.append(el('code', null, m[1]));
      else if (m[2] !== undefined) genitore.append(el('strong', null, m[2]));
      else if (m[3] !== undefined) genitore.append(el('em', null, m[3]));
      else {
        const a = el('a', null, m[4]);
        a.href = m[5];
        genitore.append(a);
      }
      fine = regex.lastIndex;
    }
    if (fine < testo.length) genitore.append(testo.slice(fine));
  }

  function renderMarkdown(markdown, contenitore) {
    contenitore.replaceChildren();
    const righe = markdown.split('\n');
    let paragrafo = [];
    let lista = null;
    const chiudiParagrafo = () => {
      if (!paragrafo.length) return;
      const p = el('p');
      inline(paragrafo.join(' '), p);
      contenitore.append(p);
      paragrafo = [];
    };
    for (let i = 0; i < righe.length; i++) {
      const riga = righe[i];
      const apertura = riga.match(/^```(\w*)/);
      if (apertura) {
        chiudiParagrafo(); lista = null;
        const codice = [];
        i++;
        while (i < righe.length && !righe[i].startsWith('```')) codice.push(righe[i++]);
        const pre = el('pre');
        const c = el('code', null, codice.join('\n'));
        if (apertura[1]) pre.dataset.lingua = apertura[1];
        pre.append(c);
        contenitore.append(pre);
        continue;
      }
      const titolo = riga.match(/^#{1,6}\s+(.*)/);
      const voce = riga.match(/^\s*(?:[-*]|\d+\.)\s+(.*)/);
      if (titolo) {
        chiudiParagrafo(); lista = null;
        const h = el('p', 'tutor-titolo');
        inline(titolo[1], h);
        contenitore.append(h);
      } else if (voce) {
        chiudiParagrafo();
        if (!lista) { lista = el('ul'); contenitore.append(lista); }
        const li = el('li');
        inline(voce[1], li);
        lista.append(li);
      } else if (!riga.trim()) {
        chiudiParagrafo(); lista = null;
      } else {
        paragrafo.push(riga.trim());
      }
    }
    chiudiParagrafo();
  }

  const pulsante = el('button', 'tutor-pulsante');
  pulsante.type = 'button';
  pulsante.setAttribute('aria-label', 'Apri il Tutor AI');
  pulsante.setAttribute('aria-expanded', 'false');
  pulsante.setAttribute('aria-controls', 'tutor-pannello');
  const icona = el('img');
  icona.src = '/assets/AI.webp';
  icona.alt = '';
  icona.width = 56;
  icona.height = 56;
  pulsante.append(icona);

  const pannello = el('section', 'tutor-pannello hidden');
  pannello.id = 'tutor-pannello';
  pannello.setAttribute('aria-label', 'Tutor AI');

  const intestazione = el('header', 'tutor-intestazione');
  const titolo = el('h2', 'tutor-intestazione-titolo', 'Tutor AI');
  const nuova = el('button', 'tutor-icona-btn', '↺');
  nuova.type = 'button';
  nuova.title = nuova.ariaLabel = 'Nuova conversazione';
  const chiudi = el('button', 'tutor-icona-btn', '✕');
  chiudi.type = 'button';
  chiudi.title = chiudi.ariaLabel = 'Chiudi il tutor';
  intestazione.append(titolo, nuova, chiudi);

  const messaggi = el('div', 'tutor-messaggi');
  messaggi.setAttribute('role', 'log');
  messaggi.setAttribute('aria-live', 'polite');

  const stato = el('p', 'tutor-stato hidden');
  stato.setAttribute('role', 'status');

  const modulo = el('form', 'tutor-modulo');
  const campo = el('textarea');
  campo.rows = 2;
  campo.maxLength = 2000;
  campo.placeholder = 'Scrivi una domanda sul corso…';
  campo.setAttribute('aria-label', 'La tua domanda');
  const invia = el('button', 'btn btn-primary', 'Invia');
  invia.type = 'submit';
  modulo.append(campo, invia);

  pannello.append(intestazione, messaggi, stato, modulo);
  document.body.append(pulsante, pannello);

  let corso = null;
  let caricato = false;
  let occupato = false;

  function mostraStato(testo) {
    stato.textContent = testo || '';
    stato.classList.toggle('hidden', !testo);
  }

  function aggiungiMessaggio(ruolo, markdown) {
    const box = el('div', 'tutor-msg tutor-msg-' + (ruolo === 'utente' ? 'utente' : 'tutor'));
    if (ruolo === 'utente') box.textContent = markdown;
    else renderMarkdown(markdown, box);
    messaggi.append(box);
    messaggi.scrollTop = messaggi.scrollHeight;
    return box;
  }

  function blocca(messaggio, link) {
    modulo.classList.add('hidden');
    nuova.classList.add('hidden');
    messaggi.replaceChildren();
    const box = el('div', 'tutor-msg tutor-msg-tutor');
    box.append(messaggio + ' ');
    if (link) {
      const a = el('a', null, link.testo);
      a.href = link.href;
      box.append(a);
    }
    messaggi.append(box);
  }

  async function trovaCorso() {
    const richiesto = location.pathname.endsWith('/corso.html') || location.pathname.endsWith('/lezione.html')
      ? parametri.get('corso') : null;
    if (richiesto) {
      const r = await fetch('/api/corsi');
      const elenco = await r.json();
      const trovato = elenco.find((c) => c.slug === richiesto);
      if (trovato) return { slug: trovato.slug, titolo: trovato.titolo };
    }
    const r = await fetch('/api/ai-tutor');
    return (await r.json()).corso;
  }

  async function prepara() {
    mostraStato('');
    const sessione = await (await fetch('/api/sessione')).json();
    if (!sessione.autenticato) {
      return blocca('Accedi per usare il tutor.', { testo: 'Vai all’accesso', href: '/registrazione.html' });
    }
    corso = await trovaCorso();
    if (!corso) {
      return blocca('Il tutor risponde solo agli iscritti a un corso: iscriviti a uno per iniziare.', { testo: 'Scegli un corso', href: '/index.html' });
    }
    titolo.textContent = 'Tutor AI — Corso: ' + corso.titolo;
    const r = await fetch('/api/ai-tutor/' + encodeURIComponent(corso.slug) + '/storico');
    if (r.status === 403) {
      return blocca('Non risulti iscritto a «' + corso.titolo + '». Apri il corso per iscriverti.', { testo: 'Vai al corso', href: '/corso.html?corso=' + encodeURIComponent(corso.slug) });
    }
    if (!r.ok) throw new Error('storico');
    const dati = await r.json();
    messaggi.replaceChildren();
    aggiungiMessaggio('tutor', dati.presentazione);
    for (const m of dati.storico) aggiungiMessaggio(m.ruolo, m.testo);
    caricato = true;
    campo.focus();
  }

  async function apri() {
    pannello.classList.remove('hidden');
    pulsante.setAttribute('aria-expanded', 'true');
    if (caricato) return campo.focus();
    try {
      await prepara();
    } catch (e) {
      mostraStato('Impossibile contattare il tutor. Riprova tra poco.');
    }
  }

  function chiudiPannello() {
    pannello.classList.add('hidden');
    pulsante.setAttribute('aria-expanded', 'false');
    pulsante.focus();
  }

  pulsante.addEventListener('click', () => (pannello.classList.contains('hidden') ? apri() : chiudiPannello()));
  chiudi.addEventListener('click', chiudiPannello);
  pannello.addEventListener('keydown', (e) => { if (e.key === 'Escape') chiudiPannello(); });

  nuova.addEventListener('click', async () => {
    if (occupato || !corso) return;
    const r = await fetch('/api/ai-tutor/' + encodeURIComponent(corso.slug) + '/storico', { method: 'DELETE' });
    if (!r.ok) return mostraStato('Non sono riuscito ad azzerare la conversazione.');
    caricato = false;
    await apri();
  });

  campo.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); modulo.requestSubmit(); }
  });

  modulo.addEventListener('submit', async (e) => {
    e.preventDefault();
    const domanda = campo.value.trim();
    if (!domanda || occupato || !corso) return;
    occupato = true;
    invia.disabled = true;
    mostraStato('');
    campo.value = '';
    aggiungiMessaggio('utente', domanda);
    const box = aggiungiMessaggio('tutor', '');
    box.classList.add('tutor-scrive');
    box.textContent = '…';
    let testo = '';
    try {
      const r = await fetch('/api/ai-tutor/' + encodeURIComponent(corso.slug), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domanda, lezione: lezioneAperta }),
      });
      if (!r.ok) {
        let errore = 'Qualcosa è andato storto.';
        try { errore = (await r.json()).error || errore; } catch (_) {}
        box.remove();
        mostraStato(errore);
        if (r.status !== 429) campo.value = domanda;
        return;
      }
      const lettore = r.body.getReader();
      const decodifica = new TextDecoder();
      let buffer = '';
      for (;;) {
        const { done, value } = await lettore.read();
        if (done) break;
        buffer += decodifica.decode(value, { stream: true });
        let fine;
        while ((fine = buffer.indexOf('\n\n')) !== -1) {
          const evento = buffer.slice(0, fine);
          buffer = buffer.slice(fine + 2);
          const nome = (evento.match(/^event: (.*)$/m) || [])[1];
          const dato = (evento.match(/^data: (.*)$/m) || [])[1];
          if (nome === 'parte' && dato) {
            testo += JSON.parse(dato);
            renderMarkdown(testo, box);
            messaggi.scrollTop = messaggi.scrollHeight;
          }
        }
      }
      box.classList.remove('tutor-scrive');
      if (!testo) { box.remove(); mostraStato('Il tutor non ha risposto. Riprova.'); }
    } catch (err) {
      box.classList.remove('tutor-scrive');
      if (!testo) box.remove();
      mostraStato('Connessione interrotta. Riprova.');
    } finally {
      occupato = false;
      invia.disabled = false;
      campo.focus();
    }
  });
})();
