# MediaHub – Catalogo Film e Serie TV

**Gruppo:** Armeni, Maurini, Spera  
**Repository:** `gruppo_Armeni_Maurini_Spera_Progetto2`  
**Sito pubblicato online (GitHub Pages):** https://lore5666.github.io/gruppo_Armeni_Maurini_Spera_Progetto2/

Progetto per la creazione di una web app che permette di cercare, filtrare e consultare informazioni su film e serie TV tramite API.

---

## 1. Obiettivo del progetto
**Responsabile: Spera**

1. Offrire agli utenti un sistema intuitivo per ricercare qualsiasi film o serie TV, consultandone le schede informative dettagliate e navigando attraverso contenuti organizzati per categorie tematiche.
2. Garantire una piattaforma aperta a ogni fascia d'età, integrando una sezione dedicata esclusivamente ai bambini con una selezione filtrata di contenuti idonei e sicuri.

---

## 2. Analisi dei dati e dell'API
**Responsabile: Maurini**

### API scelta
Per il progetto MediaHub abbiamo scelto **TMDB API (The Movie Database API)**, un servizio web dedicato a film e serie TV.
* **Documentazione ufficiale:** https://developer.themoviedb.org/
* **Guida introduttiva:** https://developer.themoviedb.org/docs/getting-started
* **Sito ufficiale:** https://www.themoviedb.org

### Accesso e piano gratuito
Per utilizzare l'API è necessario:
1. Registrare gratuitamente un account sul portale TMDB.
2. Richiedere le credenziali indicando nome dell'applicazione (`MediaHub`), repository GitHub (https://github.com/Lore5666/gruppo_Armeni_Maurini_Spera_Progetto2), tipo di utilizzo (*Website*) e descrizione del catalogo.

Al termine della procedura TMDB fornisce una **API Key** e un **API Read Access Token** per autenticare le richieste di lettura. Per sicurezza le credenziali non vengono pubblicate in chiaro. Il piano gratuito è adatto al progetto scolastico non commerciale, rispettando i limiti di traffico e le condizioni d'uso della piattaforma.

### Dati restituiti dall'API (JSON)
* **Titolo:** `title` per i film, `name` per le serie TV.
* **Locandina:** `poster_path`, combinato con l'indirizzo base delle immagini TMDB e la dimensione richiesta.
* **Trama:** `overview`.
* **Anno di uscita:** `release_date` per i film, `first_air_date` per le serie TV.
* **Genere:** identificativi numerici da associare ai nomi dei generi tramite `/genre/movie/list` e `/genre/tv/list`.
* **Cast:** ottenibile tramite una chiamata dedicata ai crediti del titolo selezionato.

### Chiamate API e collegamento con le funzioni del sito
Le richieste sono gestite in JavaScript tramite `fetch` (`sito/src/services/api.js`):

| Funzione del sito | Endpoint TMDB |
|---|---|
| Ricerca film | `/search/movie` |
| Ricerca serie TV | `/search/tv` |
| Ricerca generale | `/search/multi` |
| Catalogo e filtri film | `/discover/movie` |
| Catalogo e filtri serie TV | `/discover/tv` |
| Generi film e serie TV | `/genre/movie/list` e `/genre/tv/list` |
| Dettagli, cast e trailer | Endpoint dedicati al dettaglio, ai crediti e ai video del titolo |

### Visualizzazione dati, caricamento ed errori
* **Card catalogo:** locandina (con immagine sostitutiva se mancante), titolo, tipologia, anno di uscita e genere.
* **Scheda dettaglio:** trama completa, genere, anno di uscita, valutazione, cast principale, trailer (se disponibile) e salvataggio nei preferiti.
* **Stati gestiti:**
  * *Caricamento:* indicatore visibile durante l'attesa della risposta API.
  * *Nessun risultato:* messaggio chiaro che invita a modificare ricerca o filtri (con reset).
  * *Errore:* intercettazione di errori di rete o risposte non valide con messaggio leggibile e possibilità di riprovare.

### Condizioni d'uso e attribuzione
L'utilizzo di TMDB richiede di citare la fonte dei dati nel sito e nel `README.md`, rispettare l'uso non commerciale, i limiti del piano gratuito e non esporre le credenziali API.

Nel footer del sito è presente la dicitura obbligatoria:
> *This product uses the TMDB API but is not endorsed or certified by TMDB.*

---

## 3. Funzionalità, architettura e flusso delle pagine
**Responsabile: Armeni**

### Funzionalità previste e implementate
* **Catalogo iniziale e Home:** sezione *Hero* in primo piano (*I titoli del momento*, carosello) e pulsante **"Sorprendimi"** nella barra di navigazione.
* **Barra di ricerca:** ricerca per titolo di film e serie TV.
* **Filtri:** filtraggio per tipologia (*Tutti*, *Film*, *Serie TV*, *Bambini*) e per genere, combinabili con la ricerca.
* **Lista dei risultati:** griglia di card con locandina, titolo, tipologia, anno di uscita e generi principali.
* **Scheda di dettaglio:** vista completa con locandina, titolo, dati tecnici (`.facts`), trama, cast principale, trailer e gestione **Preferiti** in `localStorage`.
* **Gestione stati ed errori:** caricamento, nessun risultato ed errore di rete con reset/riprova.
* **Navigazione chiara:** passaggio fluido tra catalogo e dettaglio mantenendo filtri e ricerca attivi.

### Architettura e struttura reale del repository
Il progetto è strutturato come **Single Page Application (SPA)** React + Vite all'interno della cartella `sito/`, separando presentazione grafica (`components/`, `styles/`) e logica API/dati (`services/`).

```text
gruppo_Armeni_Maurini_Spera_Progetto2/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── progettazione/
│   ├── chat ai/
│   │   └── chat-ai
│   ├── mockup/
│   │   ├── Mockup_del_sito.jpeg
│   │   └── Mockup_visto da telefono.jpeg
│   └── Software Design Document (SDD)
├── sito/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Carousel.jsx
│   │   │   ├── CatalogGrid.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── HomeView.jsx
│   │   │   ├── MediaCard.jsx
│   │   │   ├── MediaDetail.jsx
│   │   │   └── SearchFilters.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── favorites.js
│   │   ├── styles/
│   │   │   └── style.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── sviluppo/
│   ├── spiegazioni dettagliate della rea...
│   └── sviluppo.md
└── README.md
```

### Flusso delle pagine e percorsi utente
1. **Apertura del sito:** vista catalogo con header, barra di ricerca, hero banner, carosello dei titoli popolari e griglia iniziale.
2. **Ricerca e filtri:** l'utente cerca un titolo o applica filtri per tipologia (*Tutti*, *Film*, *Serie TV*, *Bambini*) e genere; se non ci sono risultati compare l'avviso dedicato con reset.
3. **Apertura dettaglio:** cliccando su una card si apre la scheda completa con trama, cast, genere, anno, trailer e preferiti.
4. **Ritorno ai risultati:** cliccando su *"Torna indietro"* (o sul logo) si rientra nella griglia mantenendo ricerca e filtri attivi.

---

## 4. Mockup e wireframe
**Responsabile: Spera**

Presenti nella cartella `progettazione/mockup/`:
* `Mockup_del_sito.jpeg`
* `Mockup_visto da telefono.jpeg`

---

## 5. Tecnologie utilizzate
**Responsabile: Armeni**

* **React + Vite:** costruzione dell'interfaccia a componenti e gestione degli stati dell'app.
* **JavaScript (ES6+):** logica applicativa, chiamate asincrone `fetch` verso TMDB, normalizzazione dati e preferiti in `localStorage`.
* **HTML5:** struttura semantica dell'applicazione.
* **CSS3:** design system *"Midnight Cinema"* (tema scuro con variabili `:root`), leggibilità e layout responsive desktop/mobile.
* **Git, GitHub e GitHub Actions / Pages:** controllo versione, collaborazione di gruppo, CI/CD automatico e pubblicazione online.

---

## 6. Chat e prompt AI usati nella progettazione
**Responsabile: Maurini**

Presenti nella cartella `progettazione/chat ai/` (conversazioni complete in formato leggibile).

---

## 7. Informazioni per lo sviluppo – Consegna 2

### Sito pubblicato online
* **URL pubblico (GitHub Pages):** https://lore5666.github.io/gruppo_Armeni_Maurini_Spera_Progetto2/
* **Workflow automatico:** `.github/workflows/deploy.yml` (ad ogni `push` su `main`, GitHub esegue `npm ci` e `npm run build` dentro `sito/` e aggiorna automaticamente la pagina online).

### Istruzioni per l'avvio in locale
1. **Clonare il repository ed entrare nella cartella del progetto web:**
   ```bash
   git clone https://github.com/Lore5666/gruppo_Armeni_Maurini_Spera_Progetto2.git
   cd gruppo_Armeni_Maurini_Spera_Progetto2/sito
   ```
2. **Installare le dipendenze:**
   ```bash
   npm install
   ```
3. **Configurare la chiave API di TMDB (file `.env`):**
   Creare un file `.env` dentro `sito/` (escluso da Git tramite `.gitignore`) e inserire la propria chiave:
   ```env
   VITE_TMDB_API_KEY=afae8bc45cccd20deb0123a8828f7f14
   ```
4. **Avviare il server di sviluppo:**
   ```bash
   npm run dev
   ```
5. **Aprire il browser** all'indirizzo mostrato nel terminale (`http://localhost:5173/gruppo_Armeni_Maurini_Spera_Progetto2/`).

### Comandi disponibili (`sito/package.json`)
* **`npm run dev`:** avvia il server locale Vite con *Hot Module Replacement*.
* **`npm run build`:** genera la build di produzione nella cartella `sito/dist/`.
* **`npm run preview`:** avvia in locale un'anteprima statica della build di produzione.

### Configurazione per GitHub Pages (`sito/vite.config.js`)
Per consentire il caricamento corretto degli asset JS/CSS sul sottopercorso di GitHub Pages:
```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/gruppo_Armeni_Maurini_Spera_Progetto2/',
});
```

### API, sicurezza e attribuzione
* **API:** TMDB API v3 — https://developer.themoviedb.org/
* **Sicurezza:** chiave `VITE_TMDB_API_KEY` mai committata nel codice; gestita in locale con `.env` e in produzione tramite **GitHub Repository Secrets**.
* **Attribuzione obbligatoria:** *This product uses the TMDB API but is not endorsed or certified by TMDB.*

### Documentazione aggiuntiva
* **Diario di sviluppo:** [`sviluppo/sviluppo.md`](sviluppo/sviluppo.md)
* **Documentazione tecnica (SDD):** presente in `progettazione/`
* **Mockup:** `progettazione/mockup/` (`Mockup_del_sito.jpeg`, `Mockup_visto da telefono.jpeg`)
* **Chat AI:** `progettazione/chat ai/`
