
const contenitore = document.querySelector(".venue-swiper .swiper-wrapper");

function mostraStato(testo) {
  const messaggio = document.createElement("p");
  messaggio.textContent = testo;
  contenitore.replaceChildren(messaggio);
}

async function caricaGalleria() {
  mostraStato("Caricamento delle sedi…");

  try {
    const { data: sedi, error } = await database
      .from("sedi")
      .select("*")
      .order("id");

    if (error) throw error;

    if (sedi.length === 0) {
      mostraStato("Nessuna sede disponibile.");
      return;
    }

    contenitore.replaceChildren();

    sedi.forEach(sede => {
      const slide = document.createElement("div");
      slide.className = "swiper-slide";

      const figura = document.createElement("figure");
      figura.className = "venue-slide";

      const immagine = document.createElement("img");
      immagine.src = sede.immagine;
      immagine.alt = sede.immagine_alt;
      immagine.width = 1200;
      immagine.height = 675;

      const didascalia = document.createElement("figcaption");

      const titolo = document.createElement("h3");
      titolo.textContent = sede.luogo;

      const descrizione = document.createElement("p");
      descrizione.textContent =
        `${sede.indirizzo} · ${sede.nome} nel festival immaginario.`;

      didascalia.append(titolo, descrizione);
      figura.append(immagine, didascalia);
      slide.append(figura);
      contenitore.append(slide);
    });

    new Swiper(".venue-swiper", {
      slidesPerView: 1,
      spaceBetween: 24,
      rewind: true,
      autoplay: false,
      navigation: {
        prevEl: ".gallery-prev",
        nextEl: ".gallery-next"
      },
      pagination: {
        el: ".gallery-count",
        type: "fraction"
      },
      a11y: {
        prevSlideMessage: "Fotografia precedente",
        nextSlideMessage: "Fotografia successiva"
      }
    });

  } catch (errore) {
    console.error("Errore Supabase:", errore);
    mostraStato("Le sedi non sono disponibili.");
  }
}

caricaGalleria();
