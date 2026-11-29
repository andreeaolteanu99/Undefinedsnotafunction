const corpoTabella = document.getElementById('corpo-tabella');
const totaleUtenti = document.getElementById('totale-utenti');
const msgHumans = document.getElementById('msg-humans');

function mostraErrore(testo) {
  msgHumans.textContent = testo;
  msgHumans.className = 'messaggio-errore';
  totaleUtenti.textContent = '0';
}

function creaCella(testo) {
  const cella = document.createElement('td');
  cella.textContent = testo;
  return cella;
}

function creaRiga(utente) {
  const riga = document.createElement('tr');
  const data = new Date(utente.creato_il).toLocaleString('it-IT', { dateStyle: 'short', timeStyle: 'short' });

  const cellaRuolo = document.createElement('td');
  const badge = document.createElement('span');
  badge.className = 'badge-ruolo' + (utente.ruolo === 'partner' ? ' badge-partner' : '');
  badge.textContent = utente.ruolo;
  cellaRuolo.append(badge);

  riga.append(
    creaCella(data),
    creaCella(utente.nome),
    creaCella(utente.email),
    cellaRuolo,
    creaCella(utente.corsi || '—')
  );
  return riga;
}

async function caricaUtenti() {
  try {
    const risposta = await fetch('/api/partner/utenti');

    if (risposta.status === 401) {
      location.replace('./registrazione.html');
      return;
    }
    if (risposta.status === 403) {
      return mostraErrore('Questa pagina è riservata ai partner.');
    }
    if (!risposta.ok) {
      return mostraErrore('Impossibile caricare gli utenti.');
    }

    const utenti = await risposta.json();
    totaleUtenti.textContent = String(utenti.length);
    corpoTabella.replaceChildren(...utenti.map(creaRiga));
  } catch (errore) {
    mostraErrore('Server non raggiungibile.');
  } finally {
    corpoTabella.setAttribute('aria-busy', 'false');
  }
}

caricaUtenti();
