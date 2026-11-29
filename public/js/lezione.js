const parametri = new URLSearchParams(location.search);
const slug = parametri.get('corso');
const idLezione = parametri.get('lezione');

const contenuto = document.getElementById('lezione-contenuto');
const linkIndice = document.getElementById('link-indice');
const linkPrecedente = document.getElementById('lezione-precedente');
const linkSuccessiva = document.getElementById('lezione-successiva');

const NOME_SITO = 'Undefinedsnotafunction';

function urlLezione(id) {
  return './lezione.html?corso=' + encodeURIComponent(slug) + '&lezione=' + encodeURIComponent(id);
}

function impostaLink(link, id) {
  if (id) {
    link.href = urlLezione(id);
    link.classList.remove('hidden');
  } else {
    link.classList.add('hidden');
  }
}

function mostraErrore(testo) {
  const titolo = document.createElement('h1');
  titolo.textContent = 'Lezione non disponibile';
  const messaggio = document.createElement('p');
  messaggio.className = 'messaggio-errore';
  messaggio.setAttribute('role', 'alert');
  messaggio.textContent = testo;
  contenuto.replaceChildren(titolo, messaggio);
}

function rendiScorribiliDaTastiera() {
  contenuto.querySelectorAll('pre, table').forEach((elemento) => {
    elemento.tabIndex = 0;
    elemento.setAttribute('role', 'region');
    elemento.setAttribute('aria-label', elemento.tagName === 'PRE' ? 'Esempio di codice' : 'Tabella');
  });
}

async function caricaLezione() {
  if (!slug || !idLezione) {
    location.replace('./index.html');
    return;
  }
  linkIndice.href = './corso.html?corso=' + encodeURIComponent(slug);

  try {
    const risposta = await fetch(
      '/api/corsi/' + encodeURIComponent(slug) + '/lezioni/' + encodeURIComponent(idLezione)
    );

    if (risposta.status === 401) {
      location.replace('./registrazione.html?corso=' + encodeURIComponent(slug));
      return;
    }
    if (!risposta.ok) {
      const esito = await risposta.json();
      return mostraErrore(esito.error || 'Lezione non trovata.');
    }

    const dati = await risposta.json();
    document.title = dati.lezione.titolo + ' — ' + dati.corso.titolo + ' — ' + NOME_SITO;
    contenuto.innerHTML = dati.lezione.html;
    rendiScorribiliDaTastiera();
    impostaLink(linkPrecedente, dati.precedente);
    impostaLink(linkSuccessiva, dati.successiva);
    window.scrollTo(0, 0);
  } catch (errore) {
    mostraErrore('Server non raggiungibile.');
  } finally {
    contenuto.setAttribute('aria-busy', 'false');
  }
}

caricaLezione();
