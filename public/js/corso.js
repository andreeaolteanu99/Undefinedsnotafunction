const slug = new URLSearchParams(location.search).get('corso');
const titoloCorso = document.getElementById('corso-titolo');
const descrizioneCorso = document.getElementById('corso-descrizione');
const listaLezioni = document.getElementById('lista-lezioni');

const NOME_SITO = 'Undefinedsnotafunction';

function mostraErrore(testo) {
  const voce = document.createElement('li');
  voce.className = 'messaggio-errore';
  voce.setAttribute('role', 'alert');
  voce.textContent = testo;
  listaLezioni.replaceChildren(voce);
}

async function caricaCorso() {
  if (!slug) {
    location.replace('./index.html');
    return;
  }

  try {
    const risposta = await fetch('/api/corsi/' + encodeURIComponent(slug) + '/lezioni');

    if (risposta.status === 401) {
      location.replace('./registrazione.html?corso=' + encodeURIComponent(slug));
      return;
    }
    if (!risposta.ok) {
      const esito = await risposta.json();
      return mostraErrore(esito.error || 'Corso non trovato.');
    }

    const dati = await risposta.json();
    document.title = dati.corso.titolo + ' — ' + NOME_SITO;
    titoloCorso.textContent = dati.corso.titolo;
    descrizioneCorso.textContent = dati.corso.descrizione;

    const voci = dati.lezioni.map((lezione) => {
      const voce = document.createElement('li');
      const link = document.createElement('a');
      link.href = './lezione.html?corso=' + encodeURIComponent(slug) +
                  '&lezione=' + encodeURIComponent(lezione.id);
      link.textContent = lezione.titolo;
      voce.append(link);
      return voce;
    });
    listaLezioni.replaceChildren(...voci);
  } catch (errore) {
    mostraErrore('Server non raggiungibile.');
  } finally {
    listaLezioni.setAttribute('aria-busy', 'false');
  }
}

caricaCorso();
