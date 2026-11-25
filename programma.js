
const griglia = document.querySelector(".event-grid");

// Link CSV pubblicati da Google Sheets
const indirizzoEventi = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSE02_dbBHEq_uwr8SxnOp2wv_44OclEF9EY-tb1YossIU0jzD6TWYVmZYN--s8N6fIc9RALp6t5mze/pub?gid=483477551&single=true&output=csv";

const indirizzoSedi = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSE02_dbBHEq_uwr8SxnOp2wv_44OclEF9EY-tb1YossIU0jzD6TWYVmZYN--s8N6fIc9RALp6t5mze/pub?gid=811902472&single=true&output=csv";

// Messaggi di stato
function mostraMessaggio(testo) {
  const messaggio = document.createElement("p");
  messaggio.textContent = testo;
  griglia.replaceChildren(messaggio);
}

// Lettura e conversione dei CSV
async function leggiCSV(indirizzo, campi) {
  const risposta = await fetch(indirizzo);

  if (!risposta.ok) {
    throw new Error("Errore nel caricamento del CSV");
  }

  const testo = await risposta.text();

  const risultato = Papa.parse(testo, {
    header: true,
    skipEmptyLines: "greedy",
    transformHeader: nome => nome.trim()
  });

  if (risultato.errors.length > 0) {
    throw new Error("Errore nella lettura del CSV");
  }

  const intestazioni = risultato.meta.fields || [];

  if (!campi.every(campo => intestazioni.includes(campo))) {
    throw new Error("Colonne CSV mancanti o non valide");
  }

  return risultato.data;
}

// Caricamento del programma
async function caricaProgramma() {
  mostraMessaggio("Caricamento del programma…");

  try {
    const [eventi, sedi] = await Promise.all([
      leggiCSV(indirizzoEventi, [
        "id", "titolo", "data", "orario", "categoria",
        "descrizione", "immagine", "immagine_alt", "sede_id"
      ]),
      leggiCSV(indirizzoSedi, ["id", "nome", "indirizzo"])
    ]);

    if (eventi.length === 0) {
      mostraMessaggio("Nessun evento in programma.");
      return;
    }

    griglia.replaceChildren();

    eventi.forEach(evento => {

      // Nel CSV gli identificativi sono stringhe
      const sede = sedi.find(
        s => Number(s.id) === Number(evento.sede_id)
      );

      const nomeSede = sede ? sede.nome : "Sede da definire";

      const data = new Date(evento.data + "T00:00:00");

      const dataFormattata = data.toLocaleDateString("it-IT", {
        weekday: "long",
        day: "numeric",
        month: "long"
      });

      const dataFinale =
        dataFormattata.charAt(0).toUpperCase() +
        dataFormattata.slice(1);

      // Creazione della scheda
      const scheda = document.createElement("article");
      scheda.className = "event-card";

      const immagine = document.createElement("img");
      immagine.src = evento.immagine;
      immagine.alt = evento.immagine_alt;
      immagine.width = 900;
      immagine.height = 600;

      const corpo = document.createElement("div");
      corpo.className = "event-body";

      const meta = document.createElement("p");
      meta.className = "event-meta";
      meta.textContent =
        `${dataFinale} · ${evento.orario} · ${evento.categoria}`;

      const titolo = document.createElement("h3");
      titolo.textContent = evento.titolo;

      const descrizione = document.createElement("p");
      descrizione.textContent = evento.descrizione;

      const luogo = document.createElement("p");
      luogo.className = "event-place";

      const etichetta = document.createElement("strong");
      etichetta.textContent = "Sede:";

      luogo.append(etichetta, " " + nomeSede);

      corpo.append(meta, titolo, descrizione, luogo);
      scheda.append(immagine, corpo);
      griglia.append(scheda);
    });

  } catch (errore) {
    console.error(errore);
    mostraMessaggio(
      "Il programma non è disponibile. Riprova più tardi."
    );
  }
}

caricaProgramma();
