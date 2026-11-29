async function caricaPartial(idContenitore, url) {
  const contenitore = document.getElementById(idContenitore);
  if (!contenitore) return;
  const risposta = await fetch(url);
  contenitore.innerHTML = await risposta.text();
}

function segnaPaginaCorrente() {
  document.querySelectorAll('.navbar-links a').forEach((link) => {
    if (link.pathname === location.pathname ||
        (location.pathname === '/' && link.pathname.endsWith('/index.html'))) {
      link.setAttribute('aria-current', 'page');
    }
  });
}

async function mostraUtente() {
  const box = document.getElementById('navbar-utente');
  if (!box) return;
  const risposta = await fetch('/api/sessione');
  const dati = await risposta.json();

  document.getElementById('voce-chat').classList.toggle('hidden', !dati.autenticato);
  document.getElementById('voce-humans').classList.toggle('hidden',
    !dati.autenticato || dati.utente.ruolo !== 'partner');

  if (dati.autenticato) {
    const avatar = document.createElement('img');
    avatar.className = 'avatar-mini';
    avatar.src = dati.utente.avatar;
    avatar.alt = '';

    const saluto = document.createElement('span');
    saluto.textContent = 'Ciao, ' + dati.utente.username;

    const esci = document.createElement('button');
    esci.type = 'button';
    esci.className = 'btn btn-primary';
    esci.textContent = 'Esci';
    esci.addEventListener('click', async () => {
      await fetch('/api/logout', { method: 'POST' });
      location.href = './index.html';
    });

    box.replaceChildren(avatar, saluto, esci);
  } else {
    const accedi = document.createElement('a');
    accedi.className = 'btn btn-primary';
    accedi.href = './registrazione.html';
    accedi.textContent = 'Accedi';
    box.replaceChildren(accedi);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    await Promise.all([
      caricaPartial('navbar', './partials/navbar.html'),
      caricaPartial('footer', './partials/footer.html'),
    ]);
    segnaPaginaCorrente();
    await mostraUtente();
  } catch (errore) {
    console.error('Errore nel caricamento del layout:', errore);
  }
});

(function caricaTutor() {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '/css/tutor.css';
  document.head.append(css);
  const script = document.createElement('script');
  script.src = '/js/tutor.js';
  script.defer = true;
  document.body.append(script);
})();
