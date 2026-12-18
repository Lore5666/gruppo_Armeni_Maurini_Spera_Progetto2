# Diario del Processo di Sviluppo — MediaHub
**Repository:** `gruppo_Armeni_Maurini_Spera_Progetto2`  
**Componenti del gruppo:** Lorenzo Armeni, Edoardo Maurini, Michele Spera  
**Sito pubblicato online (GitHub Pages):** https://lore5666.github.io/gruppo_Armeni_Maurini_Spera_Progetto2/

---

## 1. Organizzazione del gruppo e suddivisione dei ruoli

L'organizzazione del gruppo è iniziata in classe, dove abbiamo concordato di incontrarci in biblioteca il **4 dicembre 2026** per avviare i lavori. Durante questo primo incontro abbiamo definito la suddivisione dei compiti, assegnando i ruoli in base alle competenze e alle disponibilità di ciascun membro:

* **Lorenzo Armeni (`Lore5666`):**
  * Definizione delle funzionalità, dell'architettura e del flusso delle pagine.
  * Selezione delle tecnologie per lo sviluppo (React, Vite, HTML5, CSS3, JavaScript).
  * Realizzazione del front-end (HTML, CSS con design system *"Midnight Cinema"* e componenti React).
  * Configurazione del repository, risoluzione dei problemi di build/deploy e pubblicazione del sito online tramite **GitHub Pages** e **GitHub Actions**.

* **Edoardo Maurini:**
  * Analisi e gestione delle **API di TMDB** (`src/services/api.js`).
  * Sviluppo della logica in **JavaScript** (normalizzazione dei dati, recupero e unione dei generi, gestione preferiti in `src/services/favorites.js`).
  * Gestione e raccolta delle **chat AI** relative alla prima parte di progettazione.

* **Michele Spera (`michelespera`):**
  * Definizione dell'obiettivo del progetto.
  * Progettazione grafica iniziale e revisione dei **mockup e wireframe**.
  * Controllo finale della completezza del `README.md`.
  * Stesura della guida all'avvio del sito (in locale tramite React/Vite e online tramite GitHub Pages).
  * Redazione e aggiornamento del diario di sviluppo (`sviluppo.md`) con attività giornaliere, problemi riscontrati e screenshot.

---

## 2. Cronologia delle fasi e delle sessioni di sviluppo

### Fase iniziale — 4 dicembre 2026 (Incontro in biblioteca e ore scolastiche)
* **Attività svolte:**
  * Avvio dell'organizzazione del progetto **MediaHub** in classe e primo incontro pomeridiano in biblioteca il **4 dicembre 2026**.
  * Ripartizione definitiva dei compiti tra Armeni, Maurini e Spera per la Consegna 1 (Progettazione) e impostazione delle basi per la Consegna 2.
  * Creazione del repository `gruppo_Armeni_Maurini_Spera_Progetto2`, caricamento dei mockup in `progettazione/mockup/` e delle chat AI in `progettazione/chat-ai/`.

### Seconda fase — 8 dicembre 2026 (Pianificazione Consegna 2 in biblioteca)
* **Attività svolte:**
  * Secondo incontro in biblioteca l'**8 dicembre 2026** per pianificare nel dettaglio la seconda consegna del progetto e confermare la ripartizione dei ruoli per dare continuità al lavoro.
  * Oltre agli incontri pomeridiani, il gruppo ha dedicato molto tempo allo sviluppo direttamente durante le **ore scolastiche**.
  * Definizione della struttura del progetto nella sottocartella `/sito` (`src/components/`, `src/services/`, `src/styles/`), separando il codice sorgente React dalla documentazione (`README.md`, `sviluppo.md`, `progettazione/`).

### Sviluppo del codice e delle logiche applicative — 16 dicembre 2026
* **Sviluppo API e logica JavaScript (Maurini):**
  * Scrittura del servizio `sito/src/services/api.js` per interrogare gli endpoint TMDB tramite `fetch`:
    * Funzione di normalizzazione `norm(r, type)` per uniformare film e serie TV in un unico formato dati (`title`, `year`, `poster`, `genreIds`, `popularity`, `vote`, `backdrop`, `overview`).
    * Funzione `isMedia(r)` per filtrare solo contenuti di tipo `movie` o `tv`.
    * Funzione asincrona `getGenres()` che utilizza `Promise.all` su `/genre/movie/list` e `/genre/tv/list` per recuperare i generi di film e serie TV, unirli ed eliminare eventuali duplicati.
  * Scrittura del modulo `sito/src/services/favorites.js` con l'hook `useFavorites()` per salvare e gestire i preferiti in locale (`has(i)` per verificare la presenza e `toggle(i)` per aggiungere/rimuovere un titolo).
* **Sviluppo front-end e configurazione GitHub Pages (Armeni):**
  * Impostazione di **Vite + React** in `sito/` e configurazione del foglio di stile `sito/src/styles/style.css`.
  * Prima configurazione del workflow di pubblicazione automatica `.github/workflows/deploy.yml` (*"github pages, fix css sito web"*).
  * **Sicurezza credenziali:** rimozione immediata del file `sito/.env` dal repository (`Delete sito/.env`) e passaggio della chiave API `VITE_TMDB_API_KEY` tramite **GitHub Repository Secrets**, per evitare l'esposizione di chiavi private nel codice sorgente pubblico.

### Rifinitura CSS, documentazione e fix deploy — 17 e 18 dicembre 2026
* **Attività svolte:**
  * **17 dicembre 2026:**
    * Riordino e chiarimento della documentazione nel repository (`riordine dell'intero testo e chiarimento di alcune cose`).
    * Sviluppo e rifinitura del design system **"Midnight Cinema"** in `sito/src/styles/style.css` con tema scuro (`--bg: #0a0c11`, `--surface: #141822`, `--surface2: #1b2030`), accenti cromatici (`--amber: #ffb454`, `--ember: #ff6a3d`, `--violet: #8b8bff`), gradienti e tipografia curata (`Fraunces` per i titoli serif e `Inter` per il testo sans-serif).
    * Risoluzione di conflitti di merge su `main` tra i commit di Armeni e Maurini (`fix`, verifica su GitHub Actions).
  * **18 dicembre 2026:**
    * Prima stesura e aggiornamento di `sviluppo.md` e spiegazione con screenshot da parte di Spera (`Update sviluppo.md`, `spiegazione con i screenshot`).
    * Fix del file HTML e creazione pulita (`fix html e creazione da 0`), aggiunta di commenti esplicativi nel codice (`aggiunta commenti vari`) e CSS definitivo (`css definitivo`, con layout a griglia `.facts` per i dati tecnici del film/serie, pulsanti `.actions` e `.btn`).
    * Verifica finale del deploy automatico su GitHub Actions (run **#43** completata con successo in **44s**, sito online funzionante).

---

## 3. Criticità riscontrate e soluzioni adottate

Nel corso delle fasi di lavoro abbiamo affrontato e risolto diversi ostacoli sia organizzativi sia tecnici:

1. **Indisposizione temporanea di Spera (criticità organizzativa):**
   * *Problema:* Nel corso di entrambe le fasi il principale ostacolo è stato un'indisposizione di Spera, che a causa di problemi di salute ha dovuto assentarsi temporaneamente. Questo ha causato lievi rallentamenti e qualche ritardo nella consegna di alcune parti iniziali.
   * *Soluzione:* Il gruppo ha riorganizzato temporaneamente le attività durante le ore scolastiche e online per recuperare il lavoro mancante e integrare successivamente mockup, controlli e documentazione.

2. **Gestione sicura del file `.env` e della chiave API:**
   * *Problema:* Nella fase iniziale il file `sito/.env` era stato caricato sul repository GitHub.
   * *Soluzione:* Eliminato subito tramite commit dedicato (`Delete sito/.env`), aggiunto a `.gitignore` e configurata la chiave API nei **Repository Secrets** di GitHub per la build automatica su GitHub Actions.

3. **Errori durante il deploy locale su Windows (`ENAMETOOLONG` / `node_modules`):**
   * *Problema:* I primi tentativi di pubblicazione manuale da PC tramite il pacchetto `gh-pages` fallivano per limiti di lunghezza dei percorsi su Windows e per il tracciamento accidentale di `node_modules`.
   * *Soluzione:* Pulito il repository escludendo `node_modules/` e `dist/` tramite `.gitignore` e adottato il workflow ufficiale su **GitHub Actions** (`.github/workflows/deploy.yml`) eseguito su server Linux (`ubuntu-latest`).

4. **Conflitti di merge su GitHub Actions (17 dicembre 2026):**
   * *Problema:* Alcuni push ravvicinati su `main` (`Merge branch 'main' of ...`) hanno generato due run fallite consecutive in GitHub Actions (run #5 e #6).
   * *Soluzione:* Risolti i conflitti nei file sorgente, verificata la compilazione e riallineato il branch `main`, riportando il workflow al verde nelle build successive.

5. **Allineamento stili CSS e percorsi asset su GitHub Pages:**
   * *Problema:* Al primo avvio online il sito non caricava correttamente fogli di stile e script a causa della sottocartella del repository.
   * *Soluzione:* Impostato `base: '/gruppo_Armeni_Maurini_Spera_Progetto2/'` in `sito/vite.config.js` e completato il CSS responsive definitivo.
