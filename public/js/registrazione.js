const parametri = new URLSearchParams(location.search);
const corso = parametri.get('corso');

const formRegistrazione = document.getElementById('form-registrazione');
const formLogin = document.getElementById('form-login');
const btnMostraRegistrazione = document.getElementById('btn-mostra-registrazione');
const btnMostraLogin = document.getElementById('btn-mostra-login');
const msgRegistrazione = document.getElementById('msg-registrazione');
const msgLogin = document.getElementById('msg-login');

const TIPI_AMMESSI = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTE = 2 * 1024 * 1024;

function mostraMessaggio(elemento, testo, classe, campo) {
  elemento.textContent = testo;
  elemento.className = classe;
  if (campo) {
    campo.setAttribute('aria-invalid', 'true');
    campo.focus();
  }
}

function campoDaErrore(form, testo) {
  const t = testo.toLowerCase();
  if (t.includes('codice')) return form.elements.codice_partner;
  if (t.includes('email')) return form.elements.email;
  if (t.includes('username')) return form.elements.username;
  if (t.includes('password')) return form.elements.password;
  if (t.includes('foto') || t.includes('immagine')) return form.elements.avatar;
  if (t.includes('nome')) return form.elements.nome;
  return null;
}

function pulisciErrori(form) {
  form.addEventListener('input', (evento) => evento.target.removeAttribute('aria-invalid'));
}

function mostraForm(quale, spostaFocus) {
  const registrazione = quale === 'registrazione';
  formRegistrazione.classList.toggle('hidden', !registrazione);
  formLogin.classList.toggle('hidden', registrazione);
  btnMostraRegistrazione.classList.toggle('attivo', registrazione);
  btnMostraLogin.classList.toggle('attivo', !registrazione);
  btnMostraRegistrazione.setAttribute('aria-pressed', String(registrazione));
  btnMostraLogin.setAttribute('aria-pressed', String(!registrazione));
  if (spostaFocus) {
    (registrazione ? formRegistrazione : formLogin).elements[0].focus();
  }
}

async function controllaSessione() {
  try {
    const risposta = await fetch('/api/sessione');
    const dati = await risposta.json();
    if (dati.autenticato) {
      location.replace(corso ? './corso.html?corso=' + encodeURIComponent(corso) : './index.html');
    }
  } catch (errore) {
    console.error('Controllo sessione fallito:', errore);
  }
}

async function inviaRegistrazione(evento) {
  evento.preventDefault();
  const dati = new FormData(formRegistrazione);
  const campoFoto = formRegistrazione.elements.avatar;

  const foto = dati.get('avatar');
  if (!foto || !foto.size) {
    return mostraMessaggio(msgRegistrazione, 'Scegli una foto profilo.', 'messaggio-errore', campoFoto);
  }
  if (!TIPI_AMMESSI.includes(foto.type)) {
    return mostraMessaggio(msgRegistrazione, 'La foto deve essere JPEG, PNG o WebP.', 'messaggio-errore', campoFoto);
  }
  if (foto.size > MAX_BYTE) {
    return mostraMessaggio(msgRegistrazione, 'La foto supera i 2 MB.', 'messaggio-errore', campoFoto);
  }
  if (dati.get('password').length < 8) {
    return mostraMessaggio(msgRegistrazione, 'La password deve avere almeno 8 caratteri.', 'messaggio-errore',
      formRegistrazione.elements.password);
  }

  if (corso) dati.append('corso', corso);

  try {
    const risposta = await fetch('/api/registrazione', { method: 'POST', body: dati });
    const esito = await risposta.json();
    if (!risposta.ok) {
      const testo = esito.error || 'Registrazione non riuscita.';
      return mostraMessaggio(msgRegistrazione, testo, 'messaggio-errore', campoDaErrore(formRegistrazione, testo));
    }
    location.href = esito.redirectTo;
  } catch (errore) {
    mostraMessaggio(msgRegistrazione, 'Server non raggiungibile.', 'messaggio-errore');
  }
}

async function inviaLogin(evento) {
  evento.preventDefault();
  const corpo = {
    email: formLogin.elements.email.value,
    password: formLogin.elements.password.value,
    corso: corso || undefined
  };

  try {
    const risposta = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo)
    });
    const esito = await risposta.json();
    if (!risposta.ok) {
      return mostraMessaggio(msgLogin, esito.error || 'Accesso non riuscito.', 'messaggio-errore',
        formLogin.elements.email);
    }
    location.href = esito.redirectTo;
  } catch (errore) {
    mostraMessaggio(msgLogin, 'Server non raggiungibile.', 'messaggio-errore');
  }
}

btnMostraRegistrazione.addEventListener('click', () => mostraForm('registrazione', true));
btnMostraLogin.addEventListener('click', () => mostraForm('login', true));
formRegistrazione.addEventListener('submit', inviaRegistrazione);
formLogin.addEventListener('submit', inviaLogin);
pulisciErrori(formRegistrazione);
pulisciErrori(formLogin);

controllaSessione();
mostraForm('registrazione', false);
