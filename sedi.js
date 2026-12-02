
const elencoSedi = document.querySelector("#elenco-sedi");

async function caricaSchedeSedi() {
  elencoSedi.textContent = "Caricamento delle sedi…";

  try {
    const [risultatoSedi, risultatoEventi] = await Promise.all([
      database.from("sedi").select("*").order("id"),
      database.from("eventi").select("*").order("id")
    ]);

    if (risultatoSedi.error) throw risultatoSedi.error;
    if (risultatoEventi.error) throw risultatoEventi.error;

    const sedi = risultatoSedi.data;
    const eventi = risultatoEventi.data;

    if (sedi.length === 0) {
      elencoSedi.textContent = "Nessuna sede disponibile.";
      return;
    }

    elencoSedi.replaceChildren();

    sedi.forEach(sede => {
      const scheda = document.createElement("article");
      scheda.className = "venue-address";

      const titolo = document.createElement("h3");
      titolo.textContent = sede.luogo;

      const nome = document.createElement("p");
      nome.className = "event-meta";
      nome.textContent = sede.nome;

      const indirizzo = document.createElement("p");
      indirizzo.textContent = sede.indirizzo;

      const indicazioni = document.createElement("p");
      const link = document.createElement("a");
      link.href = "https://www.google.com/maps/dir/?api=1&destination=" +
        encodeURIComponent(sede.indirizzo);
      link.textContent = "Indicazioni per la sede";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      indicazioni.append(link);

      const eventiTitolo = document.createElement("p");
      const etichetta = document.createElement("strong");
      etichetta.textContent = "Eventi ospitati:";
      eventiTitolo.append(etichetta);

      const eventiSede = eventi.filter(
        evento => evento.sede_id === sede.id
      );

      const lista = document.createElement("ul");

      if (eventiSede.length === 0) {
        const elemento = document.createElement("li");
        elemento.textContent = "Nessun evento";
        lista.append(elemento);
      } else {
        eventiSede.forEach(evento => {
          const elemento = document.createElement("li");
          elemento.textContent =
            `${evento.titolo} — ${evento.orario}`;
          lista.append(elemento);
        });
      }

      scheda.append(
        titolo,
        nome,
        indirizzo,
        indicazioni,
        eventiTitolo,
        lista
      );

      elencoSedi.append(scheda);
    });

  } catch (errore) {
    console.error("Errore nel caricamento delle sedi:", errore);
    elencoSedi.textContent = "Le sedi non sono disponibili.";
  }
}

caricaSchedeSedi();
