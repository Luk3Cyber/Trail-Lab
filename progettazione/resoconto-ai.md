# Resoconto del Lavoro con l'AI

## Sessione 1 — Scelta del tema, architettura del sito e progettazione del database

### Che cosa è stato chiesto
* Analisi e Confronto delle diverse proposte progettuali e scelta dell'API esterna più coerente con il tema selezionato.
* Definizione dell'architettura a 3 pagine, dello schema relazionale del database su Supabase (`zone` e `sentieri`), dello script SQL di creazione/popolamento e del file di documentazione `dati/SCHEMA.md`.

### Che cosa è stato usato, modificato o scartato
* **Usato:**
  * Tema: catalogo e mappa dei sentieri MTB nella Collina di Torino.
  * Stack e servizi: Supabase (PostgreSQL con API REST pubblica), Leaflet.js da CDN per le mappe interattive, Overpass API (OpenStreetMap) per il recupero dei punti d'acqua vicino ai percorsi.
  * Struttura del sito: 3 pagine (`index.html`, `sentieri.html`, `dettaglio.html`) con menu di navigazione condiviso.
  * Output generati: script SQL per creare le tabelle `zone` (3 record) e `sentieri` (8 record reali) con policy RLS in sola lettura, e documentazione completa in `dati/SCHEMA.md` corredata di diagramma Entità-Relazione in Mermaid.
* **Modificato:**
  * L'architettura inizialmente ipotizzata su 4 pagine è stata snellita in 3 pagine esatte, accorpando la mappa generale della collina direttamente nella pagina *Esplora Sentieri* (`sentieri.html`).
  * Alla struttura base dei sentieri è stata affiancata una seconda tabella `zone` collegata tramite chiave esterna (`zona_id`), così da valorizzare la componente relazionale richiesta in `SCHEMA.md`.
* **Scartato:**
  * Proposta alternativa di un portfolio fotografico.
  * Utilizzo di un file JSON statico nella repository come sorgente dati principale.
  * Utilizzo di *Open-Meteo* (scartato per puntare a un'API più specifica rispetto al tema).

### Come è stato verificato
* Verifica preliminare dei requisiti tecnici dell'API esterna (assenza di API key, supporto nativo CORS per GitHub Pages e licenza ODbL citabile).
* Esecuzione dello script SQL nell'*SQL Editor* di Supabase e controllo diretto nel *Table Editor* della corretta creazione delle tabelle, dei vincoli (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`), delle policy RLS e dell'inserimento degli 8 sentieri.

### Quali problemi sono stati risolti
* **Navigazione diretta alla pagina di dettaglio:** essendo `dettaglio.html` presente nel menu principale di tutte le pagine, è stato previsto in fase di progettazione il caricamento automatico di un sentiero predefinito (più un selettore per cambiare percorso) per evitare pagine vuote in assenza di parametri nella query string.


## Sessione 2 — Identità visiva, moodboard e css

### Che cosa è stato chiesto
* Generazione del foglio di stile condiviso `css/style.css` con variabili CSS centralizzate, a partire dalla moddboard fornita.

### Che cosa è stato usato, modificato o scartato
* **Usato:**
  * Palette a 5 colori definita tramite variabili `:root` in `css/style.css`: sfondo verde acqua scuro (`#162423`), superfici glass semitrasparenti (`rgba(34, 54, 52, 0.68)` con `backdrop-filter: blur(12px)`), testo principale bianco caldo (`#F2F5F3`), testo secondario salvia chiaro (`#B5C9C3`) e colore d'accento arancione (`#F26430`).
  * Coppia tipografica da Google Fonts: `Space Grotesk` per titoli e metriche tecniche, `Plus Jakarta Sans` per testi e descrizioni.
  * Pattern topografico a curve di livello integrato direttamente nel CSS come SVG inline leggero ripetuto sullo sfondo.
  * Stile `:focus-visible` ad alto contrasto per la navigazione da tastiera tramite tasto Tab.
* **Modificato:**
  * L'abbinamento cromatico sui pulsanti arancioni (`#F26430`) è stato adattato utilizzando testo scuro (`#162423`) anziché bianco puro per garantire un rapporto di contrasto superiore alla soglia minima WCAG AA.
  * La tonalità di verde petrolio delle ispirazioni è stata leggermente scurita per assicurare piena leggibilità dei testi al di sotto dei pannelli semitrasparenti.
* **Scartato:**
  * Immagini raster esterne per lo sfondo topografico (sostituite da un pattern SVG inline nel CSS per ridurre il peso della pagina ed evitare dipendenze da asset esterni).


## Sessione 3 — Struttura HTML, restyling tecnico e interazioni UI

### Che cosa è stato chiesto
* Creazione delle tre pagine HTML del sito (`index.html`, `sentieri.html`, `dettaglio.html`) e completamento del layout responsive (375, 768 e 1280 px).
* Revisione stilistica per superare l'impostazione iniziale troppo standard.
* Aggiunta di funzionalità extra: switch tema Chiaro/Scuro, switch lingua IT/EN, logo personale in navbar e favicon, foto dei settori in bianco e nero con passaggio al colore e zoom in hover, cursore rotondo decorativo e link Instagram monocromatico nel footer.

### Che cosa è stato usato, modificato o scartato
* **Usato:**
  * Pagine `index.html`, `sentieri.html`, `dettaglio.html` con struttura semantica, skip-link, `aria-current="page"`, gerarchia `h1-h3` e predisposizione per Leaflet.js (CDN).
  * `js/ui.js` per gestire il cambio tema (`localStorage` + attributo `data-theme="light"`), il dizionario bilingue IT/EN (`data-i18n` e aggiornamento dinamico di `lang`) e il cursore circolare decorativo.
* **Modificato:**
  * Sostituiti tutti i bordi arrotondati con angoli netti a `0px` e introdotto il font monospace `JetBrains Mono` per metriche e controlli.
* **Scartato:**
  * Il primo layout con bordi arrotondati.

### Come è stato verificato
* Test diretto nel browser delle tre pagine sulle risoluzioni 375, 768 e 1280 px, verificando l'assenza di scorrimento orizzontale e l'allineamento delle griglie.
* Verifica manuale degli switch tema chiaro/scuro, della traduzione IT/EN su tutti gli elementi statici e della navigazione da tastiera tramite tasto Tab.

### Quali problemi sono stati risolti
* **Aspetto grafico generico:** risolto passando a una griglia editoriale squadrata ispirata alla cartografia tecnica.
* **Allineamento e dettagli UI:** corretti il disallineamento verticale della terza scheda settore in Home.


## Sessione 4 — Collegamento database Supabase, mappe interattive e API esterna

### Che cosa è stato chiesto
* Implementazione della logica JavaScript del sito (`js/config.js`, `js/home.js`, `js/sentieri.js`, `js/dettaglio.js`) per caricare i dati reali da Supabase, gestire i quattro stati previsti dalla consegna (caricamento, dati, nessun dato, errore) e visualizzare le mappe interattive tramite Leaflet.js.
* Integrazione di un'API esterna pubblica senza chiave nella scheda di dettaglio per recuperare i punti di interesse vicini al punto di partenza del sentiero, con gestione isolata degli eventuali errori di rete.

### Che cosa è stato usato, modificato o scartato
* **Usato:**
  * `js/config.js` per centralizzare le chiamate REST verso Supabase (`fetchTable`), il rendering delle card sentiero e la creazione dei marker squadrati su Leaflet.
  * `js/home.js` per popolare i tre sentieri in evidenza in Home e `js/sentieri.js` per sincronizzare mappa generale e filtri per settore e difficoltà.
  * `js/dettaglio.js` collegato alle **Wikipedia Geosearch API** (`it.wikipedia.org/w/api.php` con parametro `origin=*`, licenza CC BY-SA 4.0) per mostrare i luoghi di interesse nel raggio di 3 km e posizionarli sulla mappa locale.
* **Modificato:**
  * Aggiornati i permessi SQL (`GRANT SELECT` e policy RLS per il ruolo `anon`) su Supabase e resa compatibile l'autenticazione in `js/config.js` con entrambi i formati di chiave pubblica.
  * Normalizzato il filtro della difficoltà in `js/sentieri.js` per gestire correttamente la corrispondenza *Medio/Media* e supportare il cambio lingua dinamico IT/EN.
* **Scartato:**
  * **Overpass API (OpenStreetMap):** inizialmente scelta per la ricerca delle fontanelle, è stata sostituita con Wikipedia Geosearch API a causa di continui errori `406 (Not Acceptable)` e `504 (Gateway Time-out)` sui server pubblici.

### Come è stato verificato
* Test completo delle tre pagine tramite `Live Server`, verificando il caricamento dei record da Supabase, il funzionamento dei filtri e dei marker Leaflet, la risposta rapida delle API Wikipedia nella scheda dettaglio e il cambio lingua in tempo reale.

### Quali problemi sono stati risolti
* **Errore 401 / permesso negato su Supabase:** risolto assegnando esplicitamente i privilegi `GRANT SELECT` al ruolo `anon` e riallineando le policy RLS.
* **Mancata corrispondenza nel filtro difficoltà:** risolto normalizzando le stringhe confrontate (`trim().toLowerCase()`).
* **Instabilità dell'API esterna (errori 406 e 504):** risolto sostituendo Overpass API con le API ufficiali di Wikipedia Geosearch, stabili e compatibili CORS senza chiave.


## Sessione 5 — Rifiniture UI, ottimizzazione prestazioni
- **Richiesto:** allineare altezze e spaziature nella barra dei filtri e nella scheda tecnica; risolvere gli scatti allo scroll e il blocco nel cambio tema.
- **Usato/modificato:**
  - `css/style.css`: riordinate ed eliminate regole duplicate.
  - `js/ui.js`: applicato il cambio tema senza scatti intermedi, ottimizzato il cursore personalizzato con `requestAnimationFrame`.
  - `js/dettaglio.js`: aggiornata `mostraStatoInizialeVuoto()` per ripulire marker sulla mappa e punti di interesse quando si torna su "Seleziona un tracciato...".
  - `index.html`, `sentieri.html`, `dettaglio.html`: spostati i Google Fonts in `<link>` con snippet anti-flash nel `<head>` e allineati i testi residui relativi ai punti di interesse.
  - Database Supabase e `js/config.js`: eseguita query transazionale (`BEGIN ... COMMIT` con `TRUNCATE ... RESTART IDENTITY`) per inserire 15 itinerari realistici (5 per macro-area) e aggiornato il dizionario `SENTIERI_EN` con le traduzioni inglesi.
- **Verificato:** testati scroll fluido e switch tema scuro/chiaro su Live Preview e GitHub Pages; verificate l'altezza uniforme dei controlli e la pulizia dello stato in `dettaglio.html`; controllato il popolamento dei 15 tracciati e la distribuzione sulla mappa in `sentieri.html`.
- **Problemi risolti:**
  - eliminati gli scatti allo scroll e il freeze di 1–2 secondi al cambio tema;