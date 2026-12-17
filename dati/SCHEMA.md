# Schema Dati — Trail Lab

I dati strutturati del sito sono ospitati su **Supabase** (PostgreSQL) ed esposti in sola lettura tramite REST API (`/rest/v1/`).

## Entità

### 1. `zone`
Rappresenta le 3 macro-aree geografiche della Collina di Torino.

| Campo | Tipo | Chiave / Vincoli | Esempio | Descrizione |
| --- | --- | --- | --- | --- |
| `id` | `bigint` / `int` | **PK** | `1` | Identificativo univoco della zona |
| `nome` | `text` | `NOT NULL` | `Collina di Superga` | Nome del settore collinare |
| `descrizione` | `text` | | `Versante nord-orientale...` | Descrizione morfologica del settore |

**Quantità attuale:** 3 record (`Collina di Superga`, `Parco della Maddalena`, `Eremo e Pino Torinese`).

### 2. `sentieri`
Rappresenta gli itinerari MTB associati a una zona.

| Campo | Tipo | Chiave / Vincoli | Esempio | Descrizione |
| --- | --- | --- | --- | --- |
| `id` | `bigint` / `int` | **PK** | `1` | Identificativo univoco del sentiero |
| `zona_id` | `bigint` / `int` | **FK** → `zone.id` | `1` | Settore di appartenenza |
| `nome` | `text` | `NOT NULL` | `Salita Sassi - Superga (Sentiero della Dentiera)` | Nome del tracciato |
| `difficolta` | `text` | `CHECK` (`Facile`, `Media`, `Difficile`) | `Media` | Livello di difficoltà tecnica |
| `lunghezza_km` | `numeric` | | `4.8` | Lunghezza stimata in chilometri |
| `dislivello_m` | `integer` | | `440` | Dislivello positivo stimato in metri |
| `latitudine` | `numeric` | | `45.08060` | Latitudine del punto di partenza |
| `longitudine` | `numeric` | | `7.73470` | Longitudine del punto di partenza |
| `descrizione` | `text` | | `Classica risalita da Piazza Gustavo Modena...` | Note tecniche e fondo del percorso |

**Quantità attuale:** 15 record (5 per macro-area).

## Relazioni
- **Uno a molti (1:N):** una riga di `zone` può avere molti `sentieri` collegati tramite `sentieri.zona_id → zone.id`.

## Chi aggiorna i dati e come
- I dati vengono aggiornati dal curatore del progetto (autore del sito) tramite la dashboard **Supabase** (Table Editor oppure SQL Editor).
- Il frontend legge i dati dinamicamente via `fetch` in `js/config.js` senza richiedere modifiche all'HTML o un nuovo deploy su GitHub Pages.

## Che cosa mostrano le pagine
- **`index.html`:** primi 3 record di `sentieri` con join sul nome della zona (`sentieri?select=*,zone(nome)&order=id.asc&limit=3`).
- **`sentieri.html`:** tutti i record di `zone` (per il filtro settore) e tutti i record di `sentieri` con nome zona (griglia schede + marker sulla mappa Leaflet).
- **`dettaglio.html`:** tutti i `sentieri` con `nome` e `descrizione` della zona associata (`sentieri?select=*,zone(nome,descrizione)&order=id.asc`), più chiamata esterna a Wikipedia Geosearch API usando `latitudine` e `longitudine` del sentiero selezionato.

## Diagramma ER (Mermaid)

```mermaid
erDiagram
    ZONE ||--o{ SENTIERI : contiene
    ZONE {
        int id PK
        text nome
        text descrizione
    }
    SENTIERI {
        int id PK
        int zona_id FK
        text nome
        text difficolta
        numeric lunghezza_km
        int dislivello_m
        numeric latitudine
        numeric longitudine
        text descrizione
    }