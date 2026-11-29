const elenco = document.getElementById('chat-elenco');
const stato = document.getElementById('chat-stato');
const form = document.getElementById('form-chat');
const campoTesto = document.getElementById('chat-testo');
const pulsante = form.querySelector('button');
const msgChat = document.getElementById('msg-chat');

let mioUsername = null;

function mostraErrore(testo) {
  msgChat.textContent = testo;
  msgChat.className = 'messaggio-errore';
}

function abilitaForm(attivo) {
  campoTesto.disabled = !attivo;
  pulsante.disabled = !attivo;
}

function creaMessaggio(m) {
  const voce = document.createElement('li');
  voce.className = 'chat-messaggio' + (m.username === mioUsername ? ' chat-mio' : '');

  const avatar = document.createElement('img');
  avatar.className = 'commento-avatar';
  avatar.src = m.avatar;
  avatar.alt = '';
  avatar.width = 40;
  avatar.height = 40;

  const corpo = document.createElement('div');
  corpo.className = 'chat-corpo';

  const intestazione = document.createElement('p');
  intestazione.className = 'chat-intestazione';

  const autore = document.createElement('span');
  autore.className = 'commento-autore';
  autore.textContent = m.username;

  const ruolo = document.createElement('span');
  ruolo.className = 'badge-ruolo' + (m.ruolo === 'partner' ? ' badge-partner' : '');
  ruolo.textContent = m.ruolo;

  const orario = document.createElement('time');
  orario.className = 'commento-data';
  orario.dateTime = new Date(m.creato_il).toISOString();
  orario.textContent = new Date(m.creato_il).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });

  intestazione.append(autore, ' ', ruolo, ' ', orario);

  const testo = document.createElement('p');
  testo.className = 'commento-testo';
  testo.textContent = m.testo;

  corpo.append(intestazione, testo);
  voce.append(avatar, corpo);
  return voce;
}

function scorriInFondo() {
  elenco.scrollTop = elenco.scrollHeight;
}

function avviaChat() {

  const socket = io();

  socket.on('connect', () => {
    stato.textContent = 'Connesso: i messaggi arrivano in tempo reale.';
    abilitaForm(true);
  });

  socket.on('disconnect', () => {
    stato.textContent = 'Connessione persa, riprovo…';
    abilitaForm(false);
  });

  socket.on('connect_error', (errore) => {
    if (errore.message === 'Accesso richiesto') {
      location.replace('./registrazione.html');
      return;
    }
    stato.textContent = 'Server non raggiungibile, riprovo…';
  });

  socket.on('storico', (messaggi) => {
    if (messaggi.length === 0) {
      const vuoto = document.createElement('li');
      vuoto.className = 'chat-vuota';
      vuoto.textContent = 'Nessun dramma per ora: scrivi tu il primo messaggio!';
      elenco.replaceChildren(vuoto);
      return;
    }
    elenco.replaceChildren(...messaggi.map(creaMessaggio));
    scorriInFondo();
  });

  socket.on('messaggio', (m) => {
    elenco.querySelector('.chat-vuota')?.remove();
    elenco.append(creaMessaggio(m));
    scorriInFondo();
  });

  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const testo = campoTesto.value.trim();
    if (testo.length < 1 || testo.length > 500) {
      return mostraErrore('Il messaggio deve avere da 1 a 500 caratteri.');
    }

    socket.emit('messaggio', testo, (esito) => {
      if (esito.error) return mostraErrore(esito.error);
      msgChat.className = 'hidden';
      form.reset();
      campoTesto.focus();
    });
  });
}

async function controllaSessione() {
  try {
    const risposta = await fetch('/api/sessione');
    const dati = await risposta.json();
    if (!dati.autenticato) {
      location.replace('./registrazione.html');
      return;
    }
    mioUsername = dati.utente.username;
    avviaChat();
  } catch (errore) {
    stato.textContent = 'Server non raggiungibile.';
  }
}

controllaSessione();
