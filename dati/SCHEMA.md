
# Schema dei dati — Segnale

## 1. Entità

- Evento: rappresenta un appuntamento del festival Segnale.
- Sede: rappresenta il luogo in cui si svolgono gli eventi.

## 2. Campi, tipi ed esempi

### Evento

| Campo | Tipo | Esempio |
|---|---|---|
| id | Numero intero | 1 |
| titolo | Testo | Lettere in movimento |
| data | Testo (AAAA-MM-GG) | 2026-06-12 |
| orario | Testo (HH:MM) | 10:00 |
| categoria | Testo | Incontro |
| descrizione | Testo | Un incontro sulla tipografia |
| immagine | Testo | assets/lettere-in-movimento.svg |
| immagine_alt | Testo | Lettere geometriche disposte su una griglia |
| sede_id | Numero intero | 1 |

### Sede

| Campo | Tipo | Esempio |
|---|---|---|
| id | Numero intero | 1 |
| nome | Testo | Officina Nord — Sede centrale |
| indirizzo | Testo | Corso Duca degli Abruzzi 24, Torino |

## 3. Chiavi

- Chiave primaria di Evento: id.
- Chiave primaria di Sede: id.
- Chiave esterna di Evento: sede_id, che fa riferimento all'id della sede.

## 4. Relazione

Una sede può ospitare zero o più eventi; ogni evento si svolge in una sola sede.

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita

    SEDE {
        int id PK
        string nome
        string indirizzo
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

- 6 eventi nel file dati/eventi.json.
- 3 sedi nel file dati/sedi.json.


## 6. Aggiornamento dei dati

I dati del festival sono gestiti attraverso un documento Google Sheets chiamato "Segnale — Dati del festival".

Il documento contiene tre schede:
- eventi: contiene i sei eventi del festival.
- sedi: contiene le tre sedi del festival.
- notizie: contiene le notizie del Piemonte recuperate tramite un feed RSS di ANSA.

Ogni scheda è pubblicata sul web in formato CSV.

Il responsabile del progetto può modificare direttamente le celle del foglio Google Sheets senza dover modificare il codice del sito o effettuare nuovi commit Git.

Il sito recupera i dati pubblicati tramite JavaScript e la funzione fetch.

I file JSON originali sono conservati nella repository come riferimento.

## 7. Visualizzazione nella pagina

La pagina programma.html mostra sei schede di eventi generate automaticamente tramite JavaScript.

Il file programma.js recupera i dati CSV pubblicati da Google Sheets e li converte in oggetti JavaScript utilizzando la libreria Papa Parse.

Ogni scheda presenta:
- Data e orario.
- Categoria.
- Titolo e descrizione.
- Immagine e testo alternativo.
- Nome della sede corrispondente.

La relazione tra gli eventi e le sedi viene mantenuta attraverso il campo sede_id.

Se una sede non viene trovata, il programma mostra "Sede da definire".

Se i dati non sono disponibili, viene visualizzato un messaggio di errore.

Le modifiche effettuate nel foglio Google Sheets vengono visualizzate sul sito dopo l'aggiornamento dei dati pubblicati.
