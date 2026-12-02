
# Resoconto del lavoro con l'AI

## Sessione 1 · 18 novembre 2026

### Recupero del progetto precedente

Ho chiesto all'AI di aiutarmi a ritrovare la cartella
del progetto collegata a GitHub. Attraverso i comandi
del terminale, abbiamo identificato la repository
corretta e verificato lo stato del progetto.

### Completamento dei file JSON

Ho fornito all'AI il contenuto dei file programma.html,
info.html e dei due file JSON iniziali.

L'AI mi ha aiutato a completare i sei eventi e le tre
sedi, mantenendo i contenuti originali del sito e gli
identificativi già assegnati.

### Schema dei dati

Ho chiesto all'AI di preparare il file SCHEMA.md
con la descrizione delle entità, dei campi, delle
chiavi e della relazione tra Evento e Sede.

Ho utilizzato lo schema Mermaid proposto e verificato
la sua visualizzazione nell'anteprima di VS Code.

### Programma dinamico

L'AI mi ha proposto il codice JavaScript per generare
automaticamente le schede degli eventi a partire
dai file JSON.

Ho utilizzato il codice e modificato programma.html,
mantenendo l'identità visiva del sito precedente.

Ho verificato la visualizzazione dei sei eventi e
il caricamento dei due file JSON nella scheda Rete
del browser.

Abbiamo inoltre previsto i quattro stati del programma:
caricamento, successo, vuoto ed errore.

### Integrazione del meteo

Ho chiesto all'AI di aiutarmi a integrare l'API
Open-Meteo nella pagina Info e luoghi.

Ho utilizzato il codice JavaScript proposto e aggiunto
un riquadro HTML, mantenendo lo stile grafico del sito.

Ho verificato la visualizzazione della temperatura,
della velocità del vento, dell'orario di aggiornamento
e della fonte dei dati.

### Problemi e verifiche

- Difficoltà nel ritrovare la repository locale:
  risolta attraverso i comandi Git nel terminale.
- Codice 304 nella scheda Rete: risolto disattivando
  la cache del browser per verificare il codice 200.
- Verifica della modifica del nome di una sede.
- Verifica dello stato senza eventi.
- Verifica di un identificativo di sede inesistente.
- Verifica dell'errore dell'API meteo.
- Verifica della visualizzazione su computer
  e in modalità responsive.

Dopo i test ho ripristinato i dati e l'indirizzo
originale dell'API.

Ho salvato progressivamente il lavoro attraverso
diversi commit Git.

### Verifiche finali e correzioni

Ho fornito all'AI i documenti guida-iniziale.md
e requisiti-nuova-consegna.md per verificare il rispetto
di tutte le richieste del docente.

- Ho verificato il messaggio di errore rinominando
  temporaneamente il file sedi.json.
- Ho verificato nuovamente il funzionamento dell'API meteo.
- Ho aggiunto una frase per chiarire che i dati meteo
  riguardano il giorno attuale e non le date del festival.
- Ho ripristinato i dati originali dopo i test.
- Ho organizzato la cartella progettazione con i file
  moodboard.pdf e resoconto-ai.md.

## Sessione 2 · 25 novembre 2026

### Preparazione dei dati CSV

Ho chiesto all'AI di aiutarmi a continuare il progetto
Segnale a partire dall'esercitazione precedente.

L'AI mi ha guidato nella conversione dei file JSON
in CSV, mantenendo i sei eventi, le tre sedi e
la relazione attraverso il campo sede_id.

Ho utilizzato i file CSV proposti e li ho inseriti
nella cartella dati della repository.

### Creazione del foglio Google Sheets

Ho importato i file CSV in Google Sheets,
creando le schede eventi e sedi.

Ho aggiunto una terza scheda, notizie, utilizzando
la formula IMPORTFEED proposta per recuperare
le notizie dal feed RSS di ANSA Piemonte.

Ho pubblicato le tre schede in formato CSV e
recuperato i rispettivi collegamenti pubblici.

### Collegamento del sito a Google Sheets

Ho chiesto all'AI come modificare il programma
per leggere i dati pubblicati su Google Sheets.

L'AI mi ha proposto di utilizzare la libreria
Papa Parse per convertire i CSV in oggetti JavaScript.

Ho utilizzato il codice proposto, modificando
programma.html e programma.js, e mantenendo
lo stile grafico originale del sito.

Ho verificato il caricamento delle richieste
nella scheda Rete del browser.

### Test e verifiche

Ho effettuato diversi test per verificare
il funzionamento del programma:

- Modifica del nome di una sede direttamente
  in Google Sheets, senza un nuovo commit Git.
- Modifica di sede_id con un valore inesistente
  e verifica del messaggio "Sede da definire".
- Eliminazione temporanea dei dati di tre eventi
  e verifica dell'aggiornamento delle schede.
- Modifica dell'indirizzo CSV degli eventi
  e verifica del messaggio di errore.

Dopo ogni test ho ripristinato i dati originali.

### Problemi incontrati e soluzioni

Durante le verifiche, alcuni nomi delle sedi
non corrispondevano agli eventi previsti.

Con l'aiuto dell'AI ho controllato gli identificativi
nei fogli eventi e sedi e corretto le associazioni.

Gli aggiornamenti del foglio non erano sempre
immediati a causa della cache dei CSV pubblicati.
Ho verificato nuovamente il sito dopo
l'aggiornamento dei dati.

### Documentazione

Ho aggiornato il file SCHEMA.md per descrivere
il nuovo sistema di gestione dei dati attraverso
Google Sheets, mantenendo lo schema Evento-Sede.

L'AI mi ha fornito istruzioni passo dopo passo,
che ho applicato e verificato durante il lavoro.

## Esercizio 10 — Integrazione Supabase

### Utilizzo dell'intelligenza artificiale

Ho utilizzato ChatGPT come supporto per integrare
Supabase nel sito del festival Segnale.

L'IA mi ha aiutato a:
- Configurare le tabelle `eventi` e `sedi`.
- Comprendere le chiavi primarie ed esterne.
- Configurare le policy RLS per la lettura pubblica.
- Collegare il database al sito tramite JavaScript.
- Generare dinamicamente gli eventi e le sedi.
- Gestire i messaggi di caricamento e di errore.

### Problemi e soluzioni

Durante il lavoro ho verificato il caricamento
dei dati e il funzionamento della galleria Swiper.

Ho inoltre testato la modifica di una sede,
le autorizzazioni RLS e il comportamento del
sito con una chiave API non valida.

Il test della chiave esterna non è stato completato.

### Verifica finale

Ho controllato che il programma mostri sei eventi,
che la galleria contenga tre sedi e che le schede
dei luoghi mostrino gli eventi associati.

La mappa interattiva e il meteo continuano
a funzionare indipendentemente da Supabase.
