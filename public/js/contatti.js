const elenco = document.getElementById('elenco-messaggi');
const form = document.getElementById('form-messaggio');
const avviso = document.getElementById('avviso-login');
const msgForm = document.getElementById('msg-contatti');

const MAX_BYTE = 2 * 1024 * 1024;
const TIPI_AMMESSI = ['image/jpeg', 'image/png', 'image/webp'];

function mostraMessaggio(testo, classe, campo) {
  msgForm.textContent = testo;
  msgForm.className = classe;
  if (campo) {
    campo.setAttribute('aria-invalid', 'true');
    campo.focus();
  }
}

function creaCommento(m) {
  const commento = document.createElement('li');
  commento.className = 'commento';

  const avatar = document.createElement('img');
  avatar.className = 'commento-avatar';
  avatar.src = m.avatar;
  avatar.alt = '';
  avatar.width = 48;
  avatar.height = 48;

  const corpo = document.createElement('div');
  corpo.className = 'commento-corpo';

  const autore = document.createElement('span');
  autore.className = 'commento-autore';
  autore.textContent = m.username;

  const data = document.createElement('time');
  data.className = 'commento-data';
  data.dateTime = new Date(m.creato_il).toISOString();
  data.textContent = new Date(m.creato_il).toLocaleString('it-IT', { dateStyle: 'long', timeStyle: 'short' });

  const testo = document.createElement('p');
  testo.className = 'commento-testo';
  testo.textContent = m.testo;

  corpo.append(autore, data, testo);

  if (m.allegato) {
    const allegato = document.createElement('img');
    allegato.className = 'commento-allegato';
    allegato.src = m.allegato;
    allegato.alt = 'Immagine allegata da ' + m.username;
    allegato.loading = 'lazy';
    corpo.append(allegato);
  }

  commento.append(avatar, corpo);
  return commento;
}

function voceSemplice(testo, classe) {
  const voce = document.createElement('li');
  if (classe) voce.className = classe;
  voce.textContent = testo;
  return voce;
}

async function caricaMessaggi() {
  elenco.setAttribute('aria-busy', 'true');
  try {
    const risposta = await fetch('/api/messaggi');
    if (!risposta.ok) throw new Error('Risposta non valida');
    const messaggi = await risposta.json();

    if (messaggi.length === 0) {
      elenco.replaceChildren(voceSemplice('Ancora nessun commento: scrivi tu il primo!'));
      return;
    }
    elenco.replaceChildren(...messaggi.map(creaCommento));
  } catch (errore) {
    elenco.replaceChildren(voceSemplice('Impossibile caricare i commenti.', 'messaggio-errore'));
  } finally {
    elenco.setAttribute('aria-busy', 'false');
  }
}

async function preparaForm() {
  try {
    const risposta = await fetch('/api/sessione');
    const dati = await risposta.json();
    form.classList.toggle('hidden', !dati.autenticato);
    avviso.classList.toggle('hidden', dati.autenticato);
  } catch (errore) {
    console.error('Controllo sessione fallito:', errore);
  }
}

async function inviaMessaggio(evento) {
  evento.preventDefault();
  const dati = new FormData(form);
  const campoTesto = form.elements.testo;
  const campoAllegato = form.elements.allegato;

  const testo = dati.get('testo').trim();
  if (testo.length < 1 || testo.length > 1000) {
    return mostraMessaggio('Il commento deve avere da 1 a 1000 caratteri.', 'messaggio-errore', campoTesto);
  }

  const allegato = dati.get('allegato');
  if (allegato && allegato.size) {
    if (!TIPI_AMMESSI.includes(allegato.type)) {
      return mostraMessaggio('L\'allegato deve essere JPEG, PNG o WebP.', 'messaggio-errore', campoAllegato);
    }
    if (allegato.size > MAX_BYTE) {
      return mostraMessaggio('L\'allegato supera i 2 MB.', 'messaggio-errore', campoAllegato);
    }
  } else {
    dati.delete('allegato');
  }

  const pulsante = form.querySelector('button[type="submit"]');
  pulsante.disabled = true;

  try {
    const risposta = await fetch('/api/messaggi', { method: 'POST', body: dati });

    if (risposta.status === 401) {
      form.classList.add('hidden');
      avviso.classList.remove('hidden');
      return;
    }
    const esito = await risposta.json();
    if (!risposta.ok) {
      return mostraMessaggio(esito.error || 'Invio non riuscito.', 'messaggio-errore');
    }

    form.reset();
    mostraMessaggio('Commento pubblicato.', 'messaggio-ok');
    caricaMessaggi();
  } catch (errore) {
    mostraMessaggio('Server non raggiungibile.', 'messaggio-errore');
  } finally {
    pulsante.disabled = false;
  }
}

form.addEventListener('submit', inviaMessaggio);
form.addEventListener('input', (evento) => evento.target.removeAttribute('aria-invalid'));

caricaMessaggi();
preparaForm();
