# Schema dei Dati — Sentieri MTB Collina di Torino

## Panoramica
Il database gestisce i percorsi mountain bike della Collina di Torino suddivisi per macro-aree geografiche. I dati sono ospitati su **Supabase** (PostgreSQL) e interrogati dal frontend tramite API REST pubblica con Row Level Security (RLS) in sola lettura.

---

## Entità e Campi

### 1. Entità: `zone`
Rappresenta le macro-aree geografiche della Collina di Torino in cui si sviluppano i percorsi.

| Campo | Tipo | Chiave / Vincoli | Descrizione | Esempio |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | **PK**, Auto-increment | Identificativo univoco della zona | `1` |
| `nome` | `text` | `NOT NULL` | Nome dell'area collinare | `Collina di Superga` |
| `descrizione` | `text` | `NOT NULL` | Breve descrizione morfologica dell'area | `Versante nord-orientale caratterizzato da boschi fitti...` |

### 2. Entità: `sentieri`
Rappresenta i singoli itinerari MTB catalogati, ciascuno associato a una zona di appartenenza.

| Campo | Tipo | Chiave / Vincoli | Descrizione | Esempio |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `bigint` | **PK**, Auto-increment | Identificativo univoco del sentiero | `1` |
| `zona_id` | `bigint` | **FK** -> `zone(id)`, `NOT NULL` | Riferimento alla zona geografica | `1` |
| `nome` | `text` | `NOT NULL` | Denominazione del sentiero | `Sentiero 29 - Discesa del Parco` |
| `difficolta` | `text` | `NOT NULL`, Check (`Facile`, `Medio`, `Difficile`) | Livello di impegno tecnico | `Difficile` |
| `lunghezza_km` | `numeric(4,1)` | `NOT NULL` | Lunghezza totale del percorso in km | `4.2` |
| `dislivello_m` | `integer` | `NOT NULL` | Dislivello positivo/negativo in metri | `340` |
| `latitudine` | `numeric(9,6)` | `NOT NULL` | Latitudine WGS84 del punto di partenza | `45.080620` |
| `longitudine` | `numeric(9,6)` | `NOT NULL` | Longitudine WGS84 del punto di partenza | `7.767450` |
| `descrizione` | `text` | `NOT NULL` | Descrizione tecnica del fondo e del tracciato | `Classico trail enduro che scende dalla Basilica...` |

---

## Relazioni e Quantità
* **Relazione:** Uno-a-molti (`1:N`) tra `zone` e `sentieri`. Una singola zona della collina può ospitare più sentieri; ogni sentiero appartiene a una sola zona tramite la chiave esterna `zona_id`.
* **Quantità attuale:** 3 record nella tabella `zone` e 8 record nella tabella `sentieri`.

---

## Gestione e Visualizzazione
* **Chi aggiorna i dati e come:** I dati vengono inseriti e aggiornati direttamente dall'autore del progetto tramite l'interfaccia web di gestione tabelle (*Table Editor*) o query SQL su Supabase, senza necessità di modificare il codice sorgente del sito.
* **Cosa mostrano le pagine:**
  * **Home (`index.html`):** Riepilogo numerico dei percorsi e selezione dei sentieri in evidenza.
  * **Esplora Sentieri (`sentieri.html`):** Mappa interattiva generale (Leaflet) con tutti i punti di partenza e griglia completa dei sentieri filtrabile per difficoltà e zona.
  * **Dettaglio Sentiero (`dettaglio.html`):** Scheda tecnica completa del singolo trail, descrizione della zona collegata e mappa locale integrata con i punti d'acqua vicini recuperati dall'API esterna Overpass (OpenStreetMap).

---

## Diagramma Entità-Relazione (Mermaid)

```mermaid
erDiagram
    ZONE ||--o{ SENTIERI : "ospita"
    ZONE {
        bigint id PK
        text nome
        text descrizione
    }
    SENTIERI {
        bigint id PK
        bigint zona_id FK
        text nome
        text difficolta
        numeric lunghezza_km
        integer dislivello_m
        numeric latitudine
        numeric longitudine
        text descrizione
    }