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

Le richieste saranno gestite in JavaScript tramite `fetch`.

| Funzione del sito | Endpoint TMDB |
|---|---|
| Ricerca film | `/search/movie` |
| Ricerca serie TV | `/search/tv` |
| Ricerca generale | `/search/multi` |
| Catalogo e filtri film | `/discover/movie` |
| Catalogo e filtri serie TV | `/discover/tv` |
| Dettagli e cast | Endpoint dedicati al dettaglio e ai crediti del titolo |

### Come verranno mostrati i dati

- I risultati saranno mostrati in **card** con locandina, titolo, anno di uscita e genere.
- Se manca una locandina, verrà mostrata un'immagine sostitutiva.
- Selezionando una card si aprirà la scheda del titolo, con trama completa, genere, anno di uscita e cast principale.

### Caricamento ed errori

Il sito gestirà tre situazioni:

- **Caricamento:** verrà mostrato un avviso o indicatore mentre si attende la risposta dell'API.
- **Nessun risultato:** apparirà un messaggio che invita a modificare la ricerca o i filtri.
- **Errore:** in caso di problemi di rete, risposte non valide o errori del servizio, verrà mostrato un messaggio comprensibile. Il resto della pagina dovrà continuare a funzionare.

### Condizioni d'uso

Per utilizzare TMDB bisogna:

- Indicare la fonte dei dati nel sito e nel file `README.md`.
- Utilizzare il servizio per il progetto scolastico non commerciale.
- Rispettare i limiti di richieste del piano gratuito.
- Non esporre le credenziali API.

Nel footer del sito mostreremo il logo ufficiale e la dicitura richiesta:

> This product uses the TMDB API but is not endorsed or certified by TMDB.

---

## 3. Funzionalità, architettura e flusso delle pagine
**Responsabile: Armeni**

### Funzionalità previste

- **Catalogo iniziale:** appena si apre il sito compare una lista di film e serie TV popolari/di tendenza, così la pagina non parte vuota.
- **Barra di ricerca:** permette di cercare un film o una serie TV scrivendo il titolo.
- **Filtri:** possibilità di filtrare i risultati per tipologia (*Tutti*, *Film*, *Serie TV*) e per genere, anche insieme alla ricerca.
- **Lista dei risultati:** mostra i titoli sotto forma di schede (card) con locandina, titolo, tipologia (film o serie), anno di uscita e generi principali.
- **Scheda di dettaglio:** cliccando su un film o una serie si apre la sua pagina/vista completa con locandina, titolo, trama, cast principale, genere e anno di uscita.
- **Gestione caricamento, risultati vuoti ed errori:** mentre carica i dati dall'API si vede un avviso/spinner di caricamento; se non trova nulla esce un messaggio che avvisa l'utente e permette di resettare i filtri; se salta la rete o l'API dà errore compare un messaggio chiaro con il tasto per riprovare.
- **Navigazione chiara:** passaggio semplice tra la schermata principale (ricerca + filtri + risultati) e la scheda di dettaglio, con un tasto per tornare indietro mantenendo i filtri già selezionati.

### Architettura

Per tenere ordinato il progetto abbiamo deciso di strutturarlo come **Single Page Application (SPA)** divisa in componenti, separando la parte grafica dalla logica che fa le chiamate `fetch` all'API.

### Albero dei componenti e delle sezioni del sito

```text
MediaHub (App)
├── Header
│   ├── Logo / Titolo "MediaHub" (clic per tornare alla home)
│   └── Link / indicatore vista corrente
│
├── Corpo principale
│   ├── Gestione stati
│   │   ├── Caricamento
│   │   ├── Errore
│   │   ├── Nessun risultato
│   │   └── Dati pronti
│   │
│   ├── Schermata Catalogo
│   │   ├── Barra di ricerca (input testo + tasto cerca/svuota)
│   │   ├── Sezione Filtri
│   │   │   ├── Filtro Tipologia (Tutti / Film / Serie TV)
│   │   │   ├── Filtro Genere
│   │   │   └── Tasto Reset filtri
│   │   └── Griglia Risultati
│   │       └── Card singolo titolo (locandina, titolo, film/serie, anno, genere)
│   │
│   └── Schermata Dettaglio
│       ├── Tasto "Torna ai risultati"
│       ├── Locandina grande
│       ├── Dati principali (titolo, film/serie, anno di uscita, generi)
│       ├── Trama
│       └── Cast principale (attori e ruoli)
│
└── Footer
    └── Crediti progetto e fonte API
```

### Struttura delle cartelle

```text
gruppo_Armeni_Maurini_Spera_Progetto2/
├── README.md
├── sviluppo.md
├── progettazione/
│   └── chat-ai/
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── SearchFilters.jsx
│   │   ├── CatalogGrid.jsx
│   │   ├── MediaCard.jsx
│   │   ├── MediaDetail.jsx
│   │   └── Footer.jsx
│   ├── services/
│   │   └── api.js
│   └── styles/
│       └── style.css
├── index.html
└── package.json
```

### Flusso delle pagine e percorsi utente

1. **Apertura del sito:** l'utente entra nella vista catalogo e vede header, barra di ricerca, filtri e i primi titoli caricati tramite API (oppure stato di caricamento / avviso di errore con riprova).
2. **Ricerca diretta:** l'utente scrive un titolo nella barra di ricerca e la lista si aggiorna; se non ci sono corrispondenze compare l'avviso "Nessun risultato trovato" con reset.
3. **Filtraggio per tipologia e genere:** l'utente sceglie tipologia (*Tutti*, *Film*, *Serie TV*) e/o genere per filtrare la griglia, con aggiornamento dei risultati o avviso se vuoto.
4. **Apertura dettaglio:** cliccando su una card si apre la scheda del titolo con locandina, trama, cast, genere e anno di uscita.
5. **Ritorno ai risultati:** cliccando su "Torna ai risultati" (o sul logo) si rientra nella griglia mantenendo ricerca e filtri attivi.

---

## 4. Mockup e wireframe
**Responsabile: Spera**

Presenti nella directory `progettazione/mockup/`.

---

## 5. Tecnologie previste
**Responsabile: Armeni**

- **React:** per costruire l'interfaccia a componenti (header, ricerca/filtri, griglia, card, dettaglio, footer) e gestire gli stati dell'app (ricerca, tipologia, genere, titolo selezionato, caricamento, assenza risultati ed errori).
- **JavaScript (ES6+):** per la logica applicativa, le richieste asincrone con `fetch` all'API e la gestione/filtraggio dei dati (locandina, trama, cast, genere, anno).
- **HTML5:** per la struttura semantica dell'applicazione e i controlli di ricerca e navigazione.
- **CSS3:** per la grafica, la leggibilità e il layout responsive su desktop e mobile.
- **Git e GitHub:** per il controllo versione, i commit di gruppo e la documentazione del progetto.

---

## 6. Chat e prompt AI usati nella progettazione
**Responsabile: Maurini**

Presenti nella directory `progettazione/chat-ai/`.

---

## 7. Informazioni per lo sviluppo – Consegna 2

- Per avviare un progetto **React con Vite** dal terminale (o dal terminale integrato di VS Code), i passaggi cambiano a seconda che tu stia **creando un nuovo progetto** o **avviando un repository già esistente**.

---

### 1. Se il progetto è già clonato (es. dal repo del gruppo)

1. Entra nella cartella che contiene `package.json` (se nel repo è sotto `sito/`, ad esempio `cd sito`).
2. Installa le dipendenze (la prima volta o dopo modifiche a `package.json`):
```bash
npm install

```


3. Avvia il server di sviluppo Vite:
```bash
npm run dev

```


4. Apri nel browser l'indirizzo mostrato nel terminale (di solito `http://localhost:5173`).

---

### 2. Se devi creare un nuovo progetto React + Vite da zero

```bash
npm create vite@latest mio-sito -- --template react
cd mio-sito
npm install
npm run dev

```

*(Se usate TypeScript, sostituisci `--template react` con `--template react-ts`.)*

---

### 3. Comandi utili di Vite

* **`npm run dev`**: avvia il server locale con Hot Module Replacement (aggiornamento istantaneo al salvataggio).
* **`npm run build`**: genera la versione di produzione nella cartella `dist/`.
* **`npm run preview`**: avvia in locale un server che mostra esattamente il risultato di `dist/` (utile per controllare la build prima di pubblicare su GitHub Pages).

---

### Dettaglio importante per GitHub Pages

Se il progetto è un *project site* su GitHub Pages (come un repository di gruppo con un sottopercorso), controlla `vite.config.js` (o `vite.config.ts`) e imposta `base` sul nome del repository, ad esempio:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/gruppo_Armeni_Maurini_Spera_Progetto2/',
})

```

Senza `base` allineato al percorso, dopo `npm run build` le risorse JS/CSS su GitHub Pages possono fallire il caricamento.
- **API scelta, documentazione e condizioni d'uso:** *(da completare con link ufficiale e citazione/attribuzione dell'API)*
