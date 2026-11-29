# Audio e video

## Il costruttore `Audio` e i suoi metodi

Il costruttore `Audio`, come gli altri costruttori, è una funzione speciale che si chiama con la parola chiave `new`. Restituisce un `HTMLAudioElement`, che si può usare per riprodurre audio per l'utente oppure aggiungere al DOM perché sia l'utente a controllarlo.

Alla chiamata si può passare, facoltativamente, un URL come (unico) argomento: deve puntare alla sorgente del file audio da riprodurre. Se la sorgente va cambiata dinamicamente, si può assegnare l'URL alla proprietà `src` dell'elemento restituito.

L'elemento restituito offre vari metodi per controllare l'audio:

| Metodo | Funzione |
|---|---|
| `play()` | Avvia la riproduzione. |
| `pause()` | Mette in pausa la riproduzione conservando la posizione corrente nella traccia, così `play()` riprende da quel punto. |
| `canPlayType()` | Stabilisce se il browser è probabilmente in grado di riprodurre un dato formato audio. |

Non esiste un metodo `stop()` (che metterebbe in pausa e riporterebbe la traccia all'inizio): bisogna invece chiamare `pause()` e impostare direttamente la proprietà `currentTime`.

```js
const audio = new Audio("song.mp3");
audio.play();
audio.pause();
audio.currentTime = 0; // equivalente di "stop"
```

> **Nota editoriale.** Il sorgente non include esempi di codice per questa sezione: il blocco sopra è solo un'illustrazione di quanto descritto nel testo (`play()`, `pause()` e `currentTime`) e il nome file è inventato.

## Formati audio e video

Termini come MP3, MP4, MOV o WebM indicano diversi **formati** per video e audio, e ne esistono molti altri.

### I tipi MIME

Un **tipo MIME** (*Multipurpose Internet Mail Extensions*) è un modo standardizzato per indicare in modo programmatico il tipo di un file. Quasi ogni formato ha un tipo MIME:

| Formato | Tipo MIME |
|---|---|
| HTML | `text/html` |
| Oggetto JSON | `application/json` |
| Installer Windows `.exe` | `application/vnd.microsoft.portable-executable` |
| MP3 | `audio/mpeg` |
| MP4 (solo audio) | `audio/mp4` |
| MP4 (video) | `video/mp4` |

Il tipo MIME indica a un'applicazione, come il browser, come gestire un determinato file. Per audio e video indica che si tratta di un formato multimediale incorporabile nella pagina web. Per l'MP4 la distinzione tra `audio/mp4` e `video/mp4` (file video o solo audio) dice al browser come trattare il file.

Altri formati: WAV (*waveform*), OGG (multiuso), WMV (per Windows Media Player), MKV (open source) e molti altri.

### L'elemento `source`

Conoscere le differenze tra i formati aiuta a offrire la migliore esperienza, ma a volte non si può sapere quale formato supporti il computer dell'utente. Per questo sia `video` sia `audio` supportano l'elemento `source`: permette di specificare tipo e sorgente di un file, e se ne possono includere più di uno con più elementi `source`. Il browser sceglie il formato migliore per l'ambiente dell'utente, sollevando lo sviluppatore dall'indovinare.

## Codec

Un **codec** (da *encoder/decoder*) è un algoritmo o un software che converte audio e video tra formati analogici e digitali.

I codec si possono specificare nel tipo MIME: dopo il tipo di media si aggiunge un punto e virgola, poi `codecs=` e il codec.

- File OGG audio con codec Vorbis: `audio/ogg; codecs=vorbis`.
- Se un file supporta più codec, vanno separati da virgole e racchiusi tra virgolette: `video/webm; codecs="vp8, vorbis"`.
- Alcuni formati hanno sintassi più complessa: un MP4 può avere `codecs="avc1.4d002a"`, che indica una codifica H.264.

Quando si usano? In due modi:

1. Nell'attributo `type` di un elemento `source`, per indicare codec diversi per lo stesso formato e dare al browser opzioni più granulari.
2. Nel tipo MIME passato al metodo globale `MediaSource.isTypeSupported()`, che restituisce `true` se l'ambiente probabilmente lo supporta (più precisamente restituisce `false` se non riesce a istanziare un buffer per quel tipo di file). Questo permette di scegliere la sorgente da codice, invece di affidarsi a ciò che il browser considera "migliore".

## L'API `HTMLMediaElement`

`HTMLMediaElement` è uno strumento potente per controllare il comportamento degli elementi `audio` e `video` della pagina. Estende l'interfaccia base `HTMLElement`, quindi si hanno le proprietà di base più questi metodi. `play()` e `pause()` sono disponibili anche sugli elementi `video`.

Altri metodi utili:

- `addTextTrack()`: associa una traccia di testo all'elemento multimediale; utile in particolare per aggiungere i sottotitoli a un video.
- `fastSeek()`: sposta la posizione di riproduzione a un istante preciso del file.

L'API fornisce anche **eventi** che un elemento standard non ha:

| Evento | Quando scatta |
|---|---|
| `play` / `pause` | Quando la riproduzione inizia / si ferma. |
| `ended` | Quando si raggiunge la fine del contenuto. |
| `waiting` | Quando la riproduzione si ferma automaticamente per il caricamento (*buffering*) dei dati. |
| `canplay` / `canplaythrough` | Quando il contenuto può essere riprodotto parzialmente / per intero. |

Questa API offre molto controllo sui contenuti interattivi, e il sorgente ne mostra solo la superficie: conviene esplorarla e sperimentare.

## Acquisire video e audio da un dispositivo locale

Per **catturare** audio o video (invece di riprodurli) si usa la **Media Capture and Streams API** (API `MediaStream`). Serve un oggetto `MediaStream`: si potrebbe creare con il costruttore, ma non sarebbe legato all'hardware dell'utente. Si usa quindi il metodo `getUserMedia()` della proprietà `mediaDevices` dell'oggetto globale `navigator`.

`getUserMedia()` accetta un solo oggetto di **vincoli** (*constraints*) che definisce il tipo di media desiderato, con le proprietà `audio` e `video`. Ciascuna può valere `false` (non si vuole quel flusso), `true` (lo si vuole) o essere un oggetto con vincoli aggiuntivi. Per esempio, per richiedere una risoluzione video specifica:

```js
window.navigator.mediaDevices.getUserMedia({
  audio: true,
  video: {
    width: {
      min: 1280,
      ideal: 1920,
      max: 3840
    },
    height: {
      min: 720,
      ideal: 1080,
      max: 2160
    }
  }
});
```

L'oggetto specifica risoluzioni minima e massima per il flusso video. `ideal` indica la risoluzione preferita: il flusso fornirà quella più vicina all'ideale.

Una volta creato il `MediaStream` (se l'utente approva la richiesta automatica di accesso all'hardware), i dati del flusso si possono usare come serve. `getUserMedia()` restituisce una **Promise**: per consumare il flusso serve quindi una funzione di callback oppure la sintassi `async/await`.

Esempio base che mostra nella pagina il flusso della webcam:

```js
const video = document.querySelector("video");
const stream =
  await window.navigator.mediaDevices.getUserMedia({ video: true });
video.srcObject = stream;
await video.play();
```

Questa API **non** consente di catturare lo schermo: se ne occupa un'altra API (sezione seguente).

## Altre API per audio e video

| API | Descrizione |
|---|---|
| **Screen Capture API** | Permette di registrare lo schermo dell'utente. Si usa chiamando `getDisplayMedia()` dell'oggetto `mediaDevices` e consumando il flusso restituito. |
| **MediaStream Recording API** | Lavora insieme alle API `MediaStream` e permette di registrare un `MediaStream` (o direttamente un `HTMLMediaElement`). Emette eventi `dataavailable` con payload `Blob` che si possono scrivere nell'archiviazione locale. |
| **Media Source Extensions API** | È alla base di tutta questa tecnologia: per esempio permette di passare direttamente il flusso della webcam a un elemento `video` tramite la proprietà `srcObject`. |
| **Web Audio API** | Alimenta tutto ciò che è udibile sul web. Include oggetti importanti come `AudioBuffer` (un `Buffer` che contiene specificamente dati audio) e `AudioContext`. |
