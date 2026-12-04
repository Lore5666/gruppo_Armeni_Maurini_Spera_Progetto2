# MediaHub - Catalogo Film e Serie TV gruppo_Armeni_Maurini_Spera_Progetto2

Progetto per la creazione di una web app che permette di cercare, filtrare e consultare informazioni su film e serie TV tramite API


## 1. Obiettivo del progetto
1)Offrire agli utenti un sistema intuitivo per ricercare qualsiasi film o serie TV, consultandone le schede informative dettagliate e navigando attraverso contenuti organizzati per categorie tematiche. 

2)Garantire una piattaforma aperta a ogni fascia d'età, integrando una sezione dedicata esclusivamente ai bambini con una selezione filtrata di contenuti idonei e sicuri. 



## 2. Analisi dei dati e dell'API
 edoardo

## 3. Funzionalità, architettura e flusso delle pagine

### Funzionalità previste
- **Catalogo iniziale:** appena si apre il sito compare subito una lista di film e serie TV popolari/di tendenza, così la pagina non parte vuota.
- **Barra di ricerca:** permette di cercare un film o una serie TV scrivendo il titolo.
- **Filtri:** possibilità di filtrare i risultati per tipologia (*Tutti*, *Film*, *Serie TV*) e per genere, anche insieme alla ricerca.
- **Lista dei risultati:** mostra i titoli trovati sotto forma di schede (card) con locandina, titolo, tipologia (film o serie), anno di uscita e generi principali.
- **Scheda di dettaglio:** cliccando su un film o una serie si apre la sua pagina/vista completa con locandina, titolo, trama, cast principale, genere e anno di uscita.
- **Gestione caricamento, risultati vuoti ed errori:** mentre carica i dati dall'API si vede un avviso/spinner di caricamento; se non trova nulla esce un messaggio che avvisa l'utente e permette di resettare i filtri; se salta la rete o l'API dà errore compare un messaggio chiaro con il tasto per riprovare.
- **Navigazione chiara:** passaggio semplice tra la schermata principale (ricerca + filtri + risultati) e la scheda di dettaglio, con un tasto per tornare indietro mantenendo i filtri già selezionati.

### Architettura e schemi ad albero
Per tenere ordinato il progetto abbiamo deciso di strutturarlo come Single Page Application (SPA) divisa in componenti, separando la parte grafica dalla logica che fa le chiamate `fetch` all'API.

**Albero dei componenti e delle sezioni del sito:**
```text
MediaHub (App)
├── Header
│   ├── Logo / Titolo "MediaHub" (clic per tornare alla home)
│   └── Link / indicatore vista corrente
│
├── Corpo principale (gestisce gli stati: caricamento, errore, nessun risultato, dati pronti)
│   ├── Schermata Catalogo
│   │   ├── Barra di ricerca (input testo + tasto cerca/svuota)
│   │   ├── Sezione Filtri
│   │   │   ├── Filtro Tipologia (Tutti / Film / Serie TV)
│   │   │   ├── Filtro Genere
│   │   │   └── Tasto Reset filtri
│   │   ├── Messaggio Caricamento / Errore / Nessun risultato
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



gruppo_Cognome1_Cognome2_Progetto2/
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

