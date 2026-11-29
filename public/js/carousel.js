const riduciMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');

function creaCard(corso) {
  const card = document.createElement('article');
  card.className = 'card';

  const img = document.createElement('img');
  img.className = 'card-img';
  img.src = corso.immagine;
  img.srcset = corso.immagine.replace('.webp', '-400.webp') + ' 400w, ' + corso.immagine + ' 768w';
  img.sizes = '(min-width: 960px) 340px, (min-width: 640px) 45vw, 85vw';
  img.alt = '';
  img.width = 768;
  img.height = 1376;
  img.decoding = 'async';

  const corpo = document.createElement('div');
  corpo.className = 'card-body';

  const titolo = document.createElement('h3');
  titolo.textContent = corso.titolo;

  const descrizione = document.createElement('p');
  descrizione.textContent = corso.descrizione;

  const link = document.createElement('a');
  link.className = 'btn btn-primary';
  link.href = './registrazione.html?corso=' + encodeURIComponent(corso.slug);
  const nascosto = document.createElement('span');
  nascosto.className = 'visually-hidden';
  nascosto.textContent = ' di ' + corso.titolo;
  link.append('Inizia il corso', nascosto);

  corpo.append(titolo, descrizione, link);
  card.append(img, corpo);
  return card;
}

async function caricaCorsi() {
  const track = document.getElementById('carousel-track');
  if (!track) return;

  try {
    const risposta = await fetch('/api/corsi');
    if (!risposta.ok) throw new Error('Risposta non valida');
    const corsi = await risposta.json();
    track.replaceChildren(...corsi.map(creaCard));
  } catch (errore) {
    const messaggio = document.createElement('p');
    messaggio.className = 'messaggio-errore';
    messaggio.textContent = 'Impossibile caricare i corsi. Riprova più tardi.';
    track.replaceChildren(messaggio);
  } finally {
    track.setAttribute('aria-busy', 'false');
    aggiornaFrecce();
  }
}

function aggiornaFrecce() {
  const track = document.getElementById('carousel-track');
  const prev = document.getElementById('carousel-prev');
  const next = document.getElementById('carousel-next');
  if (!track || !prev || !next) return;
  prev.disabled = track.scrollLeft <= 1;
  next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
}

function attivaFrecce() {
  const track = document.getElementById('carousel-track');
  const prev = document.getElementById('carousel-prev');
  const next = document.getElementById('carousel-next');
  if (!track || !prev || !next) return;

  const scorri = (verso) => track.scrollBy({
    left: verso * track.clientWidth * 0.8,
    behavior: riduciMovimento.matches ? 'auto' : 'smooth',
  });
  prev.addEventListener('click', () => scorri(-1));
  next.addEventListener('click', () => scorri(1));
  track.addEventListener('scroll', aggiornaFrecce, { passive: true });
  window.addEventListener('resize', aggiornaFrecce);
}

attivaFrecce();
caricaCorsi();
