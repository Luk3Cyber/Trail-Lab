# Trail Lab — Sentieri MTB Collina di Torino

Sito web statico pubblicato su GitHub Pages per l'esame di *Ipermedia e AI*.

## Tema e a chi si rivolge
**Trail Lab** è una guida tecnica agli itinerari MTB della Collina di Torino (Collina di Superga, Parco della Maddalena, Eremo e Pino Torinese). Si rivolge a ciclisti e appassionati che vogliono:
- individuare i settori collinari e i punti di partenza dei tracciati;
- filtrare i percorsi per settore e difficoltà tecnica;
- consultare i dati principali del sentiero (distanza, dislivello, coordinate, note tecniche) insieme ai punti di interesse storici/geografici nel raggio di 3 km.

Il sito è bilingue (**IT / EN**) e supporta **tema scuro e tema chiaro**.

## Pagine del sito
- `index.html`: presentazione editoriale del progetto, macro-aree della collina e anteprima dei sentieri in evidenza.
- `sentieri.html`: archivio completo con filtri per settore e difficoltà, conteggio risultati e mappa interattiva dei punti di partenza.
- `dettaglio.html`: scheda tecnica del singolo sentiero selezionabile da menu a tendina o via query string (`?id=...`), mappa locale e punti di interesse vicini.

## Sorgente dati e aggiornamento
I dati di settori e itinerari provengono da **Supabase** (PostgreSQL REST API):
- tabelle: `zone` (3 macro-aree) e `sentieri` (15 itinerari, 5 per settore);
- accesso in sola lettura dal frontend tramite chiave pubblica `publishable` in `js/config.js`.

Per aggiornare o aggiungere sentieri si modificano direttamente le righe nella dashboard di Supabase (Table Editor o SQL Editor) senza toccare il codice HTML/JS. Le eventuali traduzioni EN dei nomi/descrizioni dei sentieri risiedono in `js/config.js`.

> **Nota sui dati:** i toponimi, le aree e i percorsi elencati fanno riferimento a luoghi reali della Collina di Torino; lunghezze, dislivelli e coordinate sono stime realistiche a scopo progettuale e non sostituiscono cartografia ufficiale o rilievi GPS certificati.

## API esterna
- **Wikipedia Geosearch API** (`https://it.wikipedia.org/w/api.php`): interrogata in `dettaglio.html` con `origin=*` (CORS attivo, nessuna API key richiesta) per trovare fino a 5 punti di interesse nel raggio di 3 km dal punto di partenza.
- In caso di errore o mancata risposta del servizio, viene mostrato un messaggio dedicato solo nel riquadro dei POI lasciando consultabili scheda tecnica e mappa.

## Libreria da CDN
- **Leaflet 1.9.4** (CSS + JS da `unpkg.com`): scelta per renderizzare le mappe interattive dei punti di partenza e dei punti di interesse con tile OpenStreetMap e marker personalizzati.

## Strumenti e modelli AI usati
- **Gemini** per supporto alla progettazione dell'architettura HTML/CSS/JS, integrazione Supabase e Wikipedia Geosearch API, refactoring delle prestazioni CSS/JS e traduzioni IT/EN.

## Fonti e licenze
- **Cartografia:** © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) — licenza ODbL.
- **Punti di interesse (POI):** © [Wikipedia contributors](https://creativecommons.org/licenses/by-sa/4.0/) — licenza CC BY-SA 4.0.
- **Font web:** Space Grotesk, Plus Jakarta Sans, JetBrains Mono — Google Fonts.
- **Libreria mappe:** Leaflet 1.9.4 — licenza BSD-2-Clause.
- **Immagini e logo:** `img/settore-superga.jpg`, `img/settore-maddalena.jpg`, `img/settore-eremo.jpg` — (https://www.komoot.com/), `img/curva-livello.svg` — (https://igr.piemonte.it/) — licenza CC BY 4.0., `img/logo.png` — file personale.

## Documentazione di progetto
- `progettazione/moodboard.pdf` — scelte visive, palette, tipografia e riferimenti.
- `dati/SCHEMA.md` — struttura delle tabelle Supabase e diagramma relazionale.
- `progettazione/resoconto-ai.md` — resoconto delle sessioni di lavoro con l'AI.