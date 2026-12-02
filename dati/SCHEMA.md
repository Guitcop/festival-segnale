
# Schema dei dati — Segnale

## 1. Entità

Il database Supabase contiene due entità:

- Evento: rappresenta un appuntamento del festival.
- Sede: rappresenta un luogo che ospita gli eventi.

## 2. Campi e tipi

### Evento

| Campo | Tipo | Esempio |
|---|---|---|
| id | int8 | 1 |
| titolo | text | Lettere in movimento |
| data | text | 2026-06-12 |
| orario | text | 10:00 |
| categoria | text | Incontro |
| descrizione | text | Un incontro sulla tipografia |
| immagine | text | assets/lettere-in-movimento.svg |
| immagine_alt | text | Lettere geometriche |
| sede_id | int8 | 1 |

### Sede

| Campo | Tipo | Esempio |
|---|---|---|
| id | int8 | 1 |
| nome | text | Officina Nord — Sede centrale |
| luogo | text | Sede centrale |
| indirizzo | text | Corso Duca degli Abruzzi 24, Torino |
| immagine | text | assets/luoghi/sede-centrale.jpg |
| immagine_alt | text | Facciata della sede centrale |
| latitudine | float8 | 45.063 |
| longitudine | float8 | 7.663 |

## 3. Chiavi

- Evento.id: chiave primaria.
- Sede.id: chiave primaria.
- Evento.sede_id: chiave esterna che fa riferimento a Sede.id.

La chiave esterna impedisce di associare un evento a una sede inesistente.

## 4. Relazione

Una sede può ospitare zero o più eventi.
Ogni evento si svolge in una sola sede.

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita

    SEDE {
        int id PK
        string nome
        string luogo
        string indirizzo
        string immagine
        string immagine_alt
        float latitudine
        float longitudine
    }

    EVENTO {
        int id PK
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine_alt
        int sede_id FK
    }
```

## 5. Quantità

- 6 eventi nella tabella eventi.
- 3 sedi nella tabella sedi.

## 6. Gestione e sicurezza dei dati

I dati sono archiviati in un database PostgreSQL
gestito attraverso Supabase.

Il responsabile del progetto può modificare i dati
direttamente nel Table Editor, senza effettuare
nuovi commit Git.

La Row Level Security (RLS) è attiva su entrambe
le tabelle.

Le policy SELECT e i permessi concessi al ruolo
anon permettono la lettura pubblica dei dati,
senza autorizzare la modifica da parte dei visitatori.

## 7. Visualizzazione nel sito

Il sito utilizza la libreria Supabase JavaScript
per recuperare i dati dal database.

### Programma

La pagina programma.html genera automaticamente
le sei schede degli eventi, mostrando titoli,
date, orari, descrizioni, immagini e sedi.

### Info e luoghi

La pagina info.html utilizza gli stessi dati
per generare la galleria fotografica e le schede
delle tre sedi, con indirizzi, indicazioni
ed eventi ospitati.

La mappa uMap e il meteo Open-Meteo restano indipendenti.

## 8. Gestione degli errori

Il sito prevede messaggi per:

- Caricamento dei dati.
- Tabelle senza risultati.
- Errori di connessione o autorizzazione.

Le modifiche ai dati vengono visualizzate
aggiornando le pagine del sito.
