# MediaHub - Catalogo Film e Serie TV gruppo_Armeni_Maurini_Spera_Progetto2

Progetto per la creazione di una web app che permette di cercare, filtrare e consultare informazioni su film e serie TV tramite API


## 1. Obiettivo del progetto (Spera)
1)Offrire agli utenti un sistema intuitivo per ricercare qualsiasi film o serie TV, consultandone le schede informative dettagliate e navigando attraverso contenuti organizzati per categorie tematiche. 

2)Garantire una piattaforma aperta a ogni fascia d'età, integrando una sezione dedicata esclusivamente ai bambini con una selezione filtrata di contenuti idonei e sicuri. 







## 2. Analisi dei dati e dell'API (Maurini)

Per il progetto MediaHub abbiamo scelto TMDB API (The Movie Database API), un servizio web dedicato a film e serie TV. La documentazione ufficiale è disponibile all’indirizzo: https://developer.themoviedb.org/

Modalità di accesso e piano gratuito
L’accesso all’API avviene tramite registrazione gratuita di un account sul portale TMDB e successiva richiesta delle credenziali. In fase di registrazione abbiamo compilato i campi previsti per il progetto scolastico MediaHub, indicando il nome dell’applicazione, l’URL del repository GitHub https://github.com/Lore5666/gruppo_Armeni_Maurini_Spera_Progetto2, la tipologia di utilizzo (Website) e una breve descrizione del catalogo.

Una volta completata la procedura, TMDB rilascia una API Key e un API Read Access Token, necessari per autenticare le chiamate di lettura. Per tutelare la sicurezza del progetto, tali credenziali non vengono pubblicate in chiaro. Il piano gratuito è idoneo a un utilizzo didattico e non commerciale, purché vengano rispettati i limiti di traffico e le condizioni d’uso stabilite dalla piattaforma.

Dati restituiti dall’API
L’API risponde in formato JSON e consente di ottenere i dati principali per popolare il catalogo e le schede informative:

Titolo: presente in title per i film e in name per le serie TV.

Locandina: ricavabile dal percorso relativo poster_path, da combinare con l’indirizzo base delle immagini di TMDB e la dimensione richiesta.

Trama: disponibile nel campo overview.

Anno di uscita: estraibile da release_date per i film e da first_air_date per le serie TV.

Genere: restituito tramite identificativi numerici nelle liste o tramite i dettagli completi del titolo, da associare ai relativi nomi di genere.

Cast: recuperabile tramite una chiamata dedicata ai crediti del film o della serie TV selezionata.

Chiamate API e collegamento con le funzioni del sito
Nel sito MediaHub le richieste verranno gestite in JavaScript tramite fetch, associando ciascun endpoint a una precisa funzionalità:

Ricerca: utilizzo di /search/movie per i film, /search/tv per le serie TV e /search/multi per ricerche trasversali su più tipologie di contenuti.

Catalogo, categorie e filtri: utilizzo di /discover/movie e /discover/tv per filtrare i titoli in base a genere, tipologia e criteri di esplorazione.

Dettaglio e cast: richiamo degli endpoint di dettaglio e crediti al momento della selezione di un titolo, per mostrare informazioni approfondite e cast.

Modalità di visualizzazione dei dati
I risultati di ricerca, esplorazione e categorie saranno presentati sotto forma di card contenenti locandina, titolo, anno di uscita e genere. Se un titolo non dispone di una locandina, l’interfaccia mostrerà un’immagine sostitutiva predefinita. Selezionando una card, l’utente accederà alla vista di dettaglio con trama completa, genere, anno di uscita e cast principale.

Gestione di caricamento, risultati vuoti ed errori
L’applicazione gestirà in modo esplicito gli stati principali della richiesta:

Caricamento: visualizzazione di un avviso o indicatore durante l’attesa della risposta dall’API.

Nessun risultato: messaggio chiaro che invita l’utente a modificare la chiave di ricerca o i filtri attivi quando l’elenco restituito è vuoto.

Errori: intercettazione di problemi di rete, risposte non valide o errori del servizio con un messaggio comprensibile all’utente, mantenendo il resto della pagina funzionante.

Condizioni di attribuzione, limiti e vincoli tecnici
L’utilizzo di TMDB richiede di indicare esplicitamente la fonte dei dati all’interno dell’applicazione web e nel file README.md, seguendo le linee guida ufficiali. Restano fermi il vincolo di utilizzo non commerciale legato al progetto scolastico, il rispetto dei limiti di richieste previsti dal piano gratuito e la corretta gestione delle credenziali affinché non siano esposte impropriamente.

Per rispettare le condizioni d'uso di TMDB, nel footer del sito mostreremo il logo ufficiale e la scritta obbligatoria: “This product uses the TMDB API but is not endorsed or certified by TMDB.”

Fonti consultate
Documentazione ufficiale TMDB API: https://developer.themoviedb.org/docs/getting-started

Portale ufficiale TMDB: https://www.themoviedb.org






## 3. Funzionalità, architettura e flusso delle pagine (Armeni)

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





## 4. Mockup e wireframe (Spera)
aggiunte come file 


## 5. Tecnologie previste (Armeni)
- **React:** per costruire l'interfaccia a componenti (header, ricerca/filtri, griglia, card, dettaglio, footer) e gestire gli stati dell'app (ricerca, tipologia, genere, titolo selezionato, caricamento, assenza risultati ed errori).
- **JavaScript (ES6+):** per la logica applicativa, le richieste asincrone con `fetch` all'API e la gestione/filtraggio dei dati (locandina, trama, cast, genere, anno).
- **HTML5:** per la struttura semantica dell'applicazione e i controlli di ricerca e navigazione.
- **CSS3:** per la grafica, la leggibilità e il layout responsive su desktop e mobile.
- **Git e GitHub:** per il controllo versione, i commit di gruppo e la documentazione del progetto.












## 6. Chat e prompt AI usati nella progettazione (Maurini)
maurini
*(Inserire qui i riferimenti e allegare nella cartella `progettazione/chat-ai/` le chat complete in formato leggibile)*













## Informazioni per lo sviluppo (Consegna 2)
- **Istruzioni per l'avvio:** *(da completare durante lo sviluppo del progetto)*
- **API scelta, documentazione e condizioni d'uso:** *(da completare con link ufficiale e citazione/attribuzione dell'API)*
