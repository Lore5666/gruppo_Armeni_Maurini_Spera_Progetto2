# MediaHub – Catalogo Film e Serie TV

**Gruppo:** Armeni, Maurini, Spera  
**Progetto:** `gruppo_Armeni_Maurini_Spera_Progetto2`  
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

- Documentazione: https://developer.themoviedb.org/
- Guida introduttiva: https://developer.themoviedb.org/docs/getting-started
- Sito ufficiale: https://www.themoviedb.org

### Accesso e piano gratuito

Per utilizzare l'API bisogna:

1. Registrare gratuitamente un account sul portale TMDB.
2. Richiedere le credenziali per il progetto.
3. Inserire le informazioni richieste: nome dell'applicazione, repository GitHub, tipo di utilizzo (*Website*) e descrizione del catalogo.

Repository del progetto: https://github.com/Lore5666/gruppo_Armeni_Maurini_Spera_Progetto2

Al termine della procedura TMDB fornisce:
- **API Key**
- **API Read Access Token**

Queste credenziali servono per autenticare le richieste di lettura e non devono essere pubblicate in chiaro.

Il piano gratuito è adatto a un progetto scolastico non commerciale, rispettando i limiti di traffico e le condizioni d'uso della piattaforma.

### Quali dati possiamo ottenere

L'API restituisce i dati in formato **JSON**. I principali campi utilizzabili sono:

- **Titolo:** `title` per i film, `name` per le serie TV.
- **Locandina:** `poster_path`, da combinare con l'indirizzo base delle immagini TMDB e la dimensione richiesta.
- **Trama:** `overview`.
- **Anno di uscita:** `release_date` per i film, `first_air_date` per le serie TV.
- **Genere:** identificativi numerici da associare ai nomi dei generi.
- **Cast:** ottenibile con una richiesta dedicata ai crediti del film o della serie TV.

### Come useremo le API nel sito

Le richieste sono gestite in JavaScript tramite `fetch` all'interno del modulo `sito/src/services/api.js`.

| Funzione del sito | Endpoint TMDB |
|---|---|
| Ricerca film | `/search/movie` |
| Ricerca serie TV | `/search/tv` |
| Ricerca generale | `/search/multi` |
| Catalogo e filtri film | `/discover/movie` |
| Catalogo e filtri serie TV | `/discover/tv` |
| Elenco generi | `/genre/movie/list` e `/genre/tv/list` |
| Dettagli, cast e trailer | Endpoint dedicati al dettaglio, ai crediti e ai video del titolo |

### Come verranno mostrati i dati

- I risultati sono mostrati in **card** con locandina, titolo, anno di uscita e genere.
- Se manca una locandina, viene mostrata un'immagine sostitutiva.
- Selezionando una card si apre la scheda del titolo, con trama completa, genere, anno di uscita, cast principale, trailer (quando disponibile) e pulsante per i preferiti.

### Caricamento ed errori

Il sito gestisce tre situazioni:

- **Caricamento:** viene mostrato un avviso o indicatore mentre si attende la risposta dell'API.
- **Nessun risultato:** appare un messaggio che invita a modificare la ricerca o i filtri.
- **Errore:** in caso di problemi di rete, risposte non valide o errori del servizio, viene mostrato un messaggio comprensibile. Il resto della pagina continua a funzionare.

### Condizioni d'uso

Per utilizzare TMDB bisogna:

- Indicare la fonte dei dati nel sito e nel file `README.md`.
- Utilizzare il servizio per il progetto scolastico non commerciale.
- Rispettare i limiti di richieste del piano gratuito.
- Non esporre le credenziali API.

Nel footer del sito mostriamo la dicitura richiesta:

> This product uses the TMDB API but is not endorsed or certified by TMDB.

---

## 3. Funzionalità, architettura e flusso delle pagine
**Responsabile: Armeni**

### Funzionalità previste

- **Catalogo iniziale e Hero Banner:** appena si apre il sito compaiono un banner in primo piano con i titoli del momento e caroselli tematici, così la pagina non parte vuota.
- **Barra di ricerca e funzione "Sorprendimi":** permette di cercare un film o una serie TV scrivendo il titolo, oppure di aprire rapidamente un contenuto consigliato.
- **Filtri:** possibilità di filtrare i risultati per tipologia (*Tutti*, *Film*, *Serie TV*, *Bambini*) e per genere, anche insieme alla ricerca.
- **Lista dei risultati:** mostra i titoli sotto forma di schede (card) con locandina, titolo, tipologia (film o serie), anno di uscita e generi principali.
- **Scheda di dettaglio:** cliccando su un film o una serie si apre la sua vista completa con locandina, titolo, trama, cast principale, genere, anno di uscita, trailer e salvataggio nei preferiti (`localStorage`).
- **Gestione caricamento, risultati vuoti ed errori:** mentre carica i dati dall'API si vede un avviso/spinner di caricamento; se non trova nulla esce un messaggio che avvisa l'utente e permette di resettare i filtri; se salta la rete o l'API dà errore compare un messaggio chiaro con il tasto per riprovare.
- **Navigazione chiara:** passaggio semplice tra la schermata principale (ricerca + filtri + risultati) e la scheda di dettaglio, con un tasto per tornare indietro mantenendo i filtri già selezionati.

### Architettura

Per tenere ordinato il progetto abbiamo deciso di strutturarlo come **Single Page Application (SPA)** divisa in componenti React, separando la parte grafica dalla logica che fa le chiamate `fetch` all'API (`sito/src/services/api.js`) e dalla gestione dei preferiti (`sito/src/services/favorites.js`).

### Albero dei componenti e delle sezioni del sito

```text
MediaHub (App.jsx)
├── Header (Header.jsx)
│   ├── Logo / Titolo "MediaHub" (clic per tornare alla home)
│   ├── Barra di ricerca
│   ├── Pulsante "Sorprendimi"
│   └── Contatore Preferiti
│
├── Corpo principale (gestione stati: caricamento, errore, nessun risultato, dati pronti)
│   ├── Vista Home (HomeView.jsx)
│   │   ├── Hero Banner in primo piano (Hero.jsx)
│   │   └── Caroselli orizzontali ("I titoli del momento", ecc. — Carousel.jsx)
│   │
│   ├── Schermata Catalogo
│   │   ├── Filtri Tipologia (Tutti / Film / Serie TV / Bambini), Genere e Reset (SearchFilters.jsx)
│   │   └── Griglia Risultati (CatalogGrid.jsx)
│   │       └── Card singolo titolo (MediaCard.jsx)
│   │
│   └── Schermata Dettaglio (MediaDetail.jsx)
│       ├── Tasto "Torna ai risultati"
│       ├── Locandina, titolo, tipologia, anno di uscita, generi, valutazione
│       ├── Trama e griglia dati tecnici (.facts)
│       ├── Pulsanti "Guarda trailer" e Preferiti
│       └── Cast principale (attori e ruoli)
│
└── Footer (Footer.jsx)
    └── Crediti progetto e attribuzione obbligatoria TMDB API
```

### Struttura reale delle cartelle del repository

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
│   └── Software Design Document - MediaHub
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

1. **Apertura del sito:** l'utente entra nella vista Home e vede header, barra di ricerca, Hero Banner in primo piano e i primi titoli caricati tramite API (oppure stato di caricamento / avviso di errore con riprova).
2. **Ricerca diretta:** l'utente scrive un titolo nella barra di ricerca e la lista si aggiorna; se non ci sono corrispondenze compare l'avviso "Nessun risultato trovato" con reset.
3. **Filtraggio per tipologia e genere:** l'utente sceglie tipologia (*Tutti*, *Film*, *Serie TV*, *Bambini*) e/o genere per filtrare la griglia, con aggiornamento dei risultati o avviso se vuoto.
4. **Apertura dettaglio:** cliccando su una card si apre la scheda del titolo con locandina, trama, cast, genere, anno di uscita, trailer e salvataggio nei preferiti.
5. **Ritorno ai risultati:** cliccando su "Torna ai risultati" (o sul logo) si rientra nella vista precedente mantenendo ricerca e filtri attivi.

---

## 4. Mockup e wireframe
**Responsabile: Spera**

Presenti nella directory `progettazione/mockup/`:
- `Mockup_del_sito.jpeg`
- `Mockup_visto da telefono.jpeg`

---

## 5. Tecnologie previste
**Responsabile: Armeni**

- **React (con Vite):** per costruire l'interfaccia a componenti e gestire gli stati dell'app (ricerca, tipologia, genere, titolo selezionato, caricamento, assenza risultati, errori e preferiti).
- **JavaScript (ES6+):** per la logica applicativa, le richieste asincrone con `fetch` all'API TMDB, la normalizzazione dei dati e la persistenza in `localStorage`.
- **HTML5:** per la struttura semantica dell'applicazione e i controlli di ricerca e navigazione.
- **CSS3:** per il design system *"Midnight Cinema"* (tema scuro, variabili `:root`, tipografia `Fraunces` e `Inter`), la leggibilità e il layout responsive su desktop e mobile.
- **Git, GitHub e GitHub Pages (GitHub Actions):** per il controllo versione, i commit di gruppo, la documentazione del progetto e la pubblicazione online automatizzata.

---

## 6. Chat e prompt AI usati nella progettazione
**Responsabile: Maurini**

Presenti nella directory `progettazione/chat ai/`.

---

## 7. Informazioni per lo sviluppo – Consegna 2

### Sito pubblicato online
Il progetto **MediaHub** è compilato e pubblicato automaticamente tramite **GitHub Actions** e **GitHub Pages**:
- **URL pubblico:** https://lore5666.github.io/gruppo_Armeni_Maurini_Spera_Progetto2/
- **Workflow di deploy:** `.github/workflows/deploy.yml` (ad ogni `push` sul branch `main`, GitHub esegue `npm ci`, `npm run build` dentro `sito/` e aggiorna automaticamente la pagina online).

---

### Istruzioni per l'avvio in locale

Il codice sorgente dell'applicazione React (creata con **Vite**) si trova all'interno della sottocartella **`sito/`**.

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
   Creare un file chiamato `.env` direttamente dentro la cartella `sito/` (escluso da Git tramite `.gitignore`) e inserire la propria chiave API gratuita di TMDB:
   ```env
   VITE_TMDB_API_KEY=afae8bc45cccd20deb0123a8828f7f14
   ```
   *(Senza questo file, l'interfaccia si avvia ma le chiamate verso l'API TMDB non potranno essere autenticate).*

4. **Avviare il server di sviluppo locale:**
   ```bash
   npm run dev
   ```

5. **Aprire l'applicazione nel browser:**
   Aprire l'indirizzo locale mostrato nel terminale: `http://localhost:5173/gruppo_Armeni_Maurini_Spera_Progetto2/`.

---

### Comandi disponibili (`sito/package.json`)
- **`npm run dev`:** avvia il server di sviluppo Vite con *Hot Module Replacement* (aggiornamento istantaneo al salvataggio dei file).
- **`npm run build`:** compila il progetto per la produzione generando i file statici ottimizzati nella cartella `sito/dist/`.
- **`npm run preview`:** avvia un server locale per verificare in anteprima la build di produzione contenuta in `sito/dist/`.

---

### Configurazione per GitHub Pages (`sito/vite.config.js`)
Poiché il sito è pubblicato come *project site* su un sottopercorso di GitHub Pages, nel file `sito/vite.config.js` è stata impostata la proprietà `base` sul nome esatto del repository, così da garantire il corretto caricamento degli asset JavaScript e CSS:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/gruppo_Armeni_Maurini_Spera_Progetto2/',
});
```

---

### API scelta, documentazione e condizioni d'uso
- **Servizio utilizzato:** The Movie Database (**TMDB**) API v3
- **Documentazione ufficiale:** https://developer.themoviedb.org/
- **Guida introduttiva:** https://developer.themoviedb.org/docs/getting-started
- **Portale ufficiale:** https://www.themoviedb.org
- **Condizioni d'uso e sicurezza:** utilizzo didattico non commerciale; le credenziali API non sono pubblicate nel codice sorgente ma gestite in locale tramite `.env` e in produzione tramite **GitHub Repository Secrets** (`VITE_TMDB_API_KEY`).
- **Attribuzione obbligatoria:**
  > *This product uses the TMDB API but is not endorsed or certified by TMDB.*

---

### Documentazione aggiuntiva della Consegna 2
- **Diario del processo di sviluppo:** [`sviluppo/sviluppo.md`](sviluppo/sviluppo.md) (cronologia degli incontri e delle sessioni, suddivisione ruoli, problemi risolti, screenshot intermedi e adattamenti ai mockup).
- **Documentazione tecnica (SDD):** presente nella cartella `progettazione/`.
- **Mockup e wireframe:** cartella `progettazione/mockup/` (`Mockup_del_sito.jpeg`, `Mockup_visto da telefono.jpeg`).
- **Archivio chat e prompt AI:** cartella `progettazione/chat ai/`.
