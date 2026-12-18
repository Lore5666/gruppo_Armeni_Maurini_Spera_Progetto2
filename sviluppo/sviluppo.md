# Diario del Processo di Sviluppo — MediaHub

**Repository:** `gruppo_Armeni_Maurini_Spera_Progetto2`  
**Componenti del gruppo:** Lorenzo Armeni (`Lore5666`), Edoardo Maurini, Michele Spera (`michelespera`)  
**Sito pubblicato online (GitHub Pages):** https://lore5666.github.io/gruppo_Armeni_Maurini_Spera_Progetto2/

---

## 1. Organizzazione del gruppo e suddivisione dei ruoli

L'organizzazione del gruppo è iniziata in classe, dove abbiamo concordato di incontrarci in biblioteca il **4 dicembre 2026** per avviare i lavori e definire la ripartizione dei compiti:

* **Lorenzo Armeni (`Lore5666`):** funzionalità, architettura e flusso delle pagine; scelta delle tecnologie; realizzazione del front-end (HTML, CSS con design system *"Midnight Cinema"*, componenti React); configurazione di GitHub Pages e GitHub Actions.
* **Edoardo Maurini (`boomboomontopfrfr`):** analisi e integrazione delle API TMDB (`sito/src/services/api.js`), sviluppo della logica JavaScript (`sito/src/services/favorites.js`) e raccolta delle chat AI della prima parte di progettazione.
* **Michele Spera (`michelespera`):** obiettivo del progetto, progettazione grafica e revisione mockup (`Mockup_del_sito.jpeg`, `Mockup_visto da telefono.jpeg`), controllo finale del `README.md`, guida all'avvio del sito e stesura di `sviluppo.md`.

---

## 2. Cronologia delle fasi e delle sessioni di sviluppo

### Fase iniziale — 4 dicembre 2026 (Incontro in biblioteca)
* Primo incontro in biblioteca e suddivisione ufficiale dei ruoli tra i membri del gruppo.
* Creazione del repository `gruppo_Armeni_Maurini_Spera_Progetto2`, caricamento dei mockup in `progettazione/mockup/` e delle chat AI in `progettazione/chat ai/`.

### Seconda fase — 8 dicembre 2026 (Pianificazione Consegna 2)
* Secondo incontro in biblioteca per pianificare lo sviluppo della Consegna 2 e confermare i ruoli.
* Lavoro continuativo in classe durante le ore scolastiche e definizione della struttura del progetto nella sottocartella `sito/` (`src/components/`, `src/services/`, `src/styles/`), separata dalla documentazione.

### Sviluppo codice, API e deploy — 16 dicembre 2026
* **API e logica JS (Maurini):**
  * Creazione di `sito/src/services/api.js` con funzione di normalizzazione `norm(r, type)`, filtro `isMedia(r)` per soli contenuti `movie`/`tv` e funzione `getGenres()` che utilizza `Promise.all` su `/genre/movie/list` e `/genre/tv/list` unendo i risultati senza duplicati.
  * Creazione di `sito/src/services/favorites.js` con l'hook `useFavorites()` (`has(i)` e `toggle(i)`) per gestire i preferiti in `localStorage`.
* **Front-end e GitHub Pages (Armeni):**
  * Impostazione di Vite + React in `sito/`, creazione del foglio di stile `sito/src/styles/style.css` e del workflow `.github/workflows/deploy.yml`.
  * Rimozione del file `sito/.env` dal repository (`Delete sito/.env`), esclusione tramite `.gitignore` e passaggio della chiave `VITE_TMDB_API_KEY` nei **GitHub Repository Secrets**.

### Rifinitura CSS, documentazione e fix deploy — 17 e 18 dicembre 2026
* **17 dicembre 2026:** riordino dei testi e della documentazione, rifinitura del design system **"Midnight Cinema"** (`--bg: #0a0c11`, `--surface: #141822`, `--surface2: #1b2030`, `--amber: #ffb454`, `--ember: #ff6a3d`, `--violet: #8b8bff`, font `Fraunces` e `Inter`) e risoluzione dei conflitti di merge su `main`.
* **18 dicembre 2026:** aggiornamento di `sviluppo.md` con screenshot e spiegazioni dettagliate da parte di Spera (`Update sviluppo.md`, `spiegazione con i screenshot`), fix HTML e commenti nel codice (`aggiunta commenti vari`), CSS definitivo (`css definitivo`, griglia `.facts`, pulsanti `.actions` e `.btn`) e verifica finale di GitHub Actions (**run #43** verde in **44s**).

---

## 3. Criticità riscontrate e soluzioni adottate

1. **Indisposizione temporanea di Spera (criticità organizzativa):**
   * *Problema:* L'assenza temporanea di Spera per motivi di salute ha causato lievi rallentamenti e qualche ritardo iniziale.
   * *Soluzione:* Riorganizzazione dei compiti tra i membri durante le ore scolastiche per recuperare il lavoro mancante e integrare successivamente mockup e documentazione.
2. **Esposizione iniziale del file `.env`:**
   * *Problema:* Il file `sito/.env` era stato caricato sul repository nelle prime fasi.
   * *Soluzione:* Eliminato con commit dedicato (`Delete sito/.env`), inserito in `.gitignore` e sostituito con il secret `VITE_TMDB_API_KEY` in GitHub Actions.
3. **Errori di deploy locale su Windows (`ENAMETOOLONG` / `node_modules`):**
   * *Problema:* Il deploy manuale con `gh-pages` falliva per il tracciamento accidentale di `node_modules` e i limiti di lunghezza dei percorsi su Windows.
   * *Soluzione:* Rimossa `node_modules` da Git (aggiunta a `.gitignore`) e adottato il workflow ufficiale su **GitHub Actions** (`.github/workflows/deploy.yml`) su ambiente Linux (`ubuntu-latest`).
4. **Conflitti di merge su `main` (17 dicembre 2026):**
   * *Problema:* Alcuni push ravvicinati hanno causato due run fallite consecutive in GitHub Actions (run #5 e #6).
   * *Soluzione:* Risolti i conflitti, riallineato `main` e verificato il ritorno al verde del workflow.
5. **Percorsi asset su GitHub Pages:**
   * *Problema:* Al primo avvio online JS e CSS non venivano caricati correttamente a causa del sottopercorso del repository.
   * *Soluzione:* Aggiunto `base: '/gruppo_Armeni_Maurini_Spera_Progetto2/'` in `sito/vite.config.js`.

---

## 4. Screenshot intermedi dello sviluppo
*(Inserire qui i file immagine effettivi caricati dentro `sviluppo/` o in una cartella `screenshots/` dedicata, verificando che i nomi corrispondano)*

* **Home e Hero Banner MediaHub:** schermata funzionante con barra di ricerca, pulsanti **"Sorprendimi"** e **Preferiti**, hero banner (*Avengers: Doomsday*, `2026`, voto `6.8`, pulsanti **"Guarda trailer"** e **"Altre info"**) e sezione **"I titoli del momento"**.
* **Sviluppo API e logica JS (`api.js`, `favorites.js`):** normalizzazione dati, recupero unificato generi con `Promise.all` e hook `useFavorites()`.
* **Sviluppo CSS *"Midnight Cinema"* (`style.css`):** variabili `:root`, griglia `.facts` e stili pulsanti `.actions`/`.btn`.
* **Workflow GitHub Actions (`.github/workflows/deploy.yml`) e storico build:** passaggio dalle prime run fallite al deploy finale verde (run #43).

---

## 5. Modifiche ai mockup e decisioni cambiate durante lo sviluppo
* **Design system *"Midnight Cinema"*:** rispetto ai wireframe iniziali, aggiunti tema scuro cinematografico, Hero Section con titolo in evidenza, pulsanti rapidi **"Guarda trailer"** / **"Altre info"** e funzione **"Sorprendimi"**.
* **Preferiti in `localStorage`:** implementati tramite `useFavorites()` senza richiedere login o database esterno.
* **Deploy CI/CD su GitHub Pages:** sostituzione del deploy locale manuale con GitHub Actions per aggiornare automaticamente il sito ad ogni push su `main` mantenendo sicura la chiave API nei Secrets.
