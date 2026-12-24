const nome = "Maurizio";
const adesso = new Date();
const ora = adesso.getHours();
const anno = adesso.getFullYear();

const creaSaluto = (nomeUtente, oraSaluto = 12) => {
    let saluto;

    if (oraSaluto < 12) {
        saluto = "Buongiorno";
    } else if (oraSaluto < 18) {
        saluto = "Buon pomeriggio";
    } else {
        saluto = "Buonasera";
    }

    return `${saluto} ${nomeUtente}, benvenuto nel mio sito web!`;
};

const elementoSaluto = document.getElementById("greeting");
const elementoAnno = document.getElementById("year");

if (elementoSaluto) {
    elementoSaluto.textContent = creaSaluto(nome, ora);
}

if (elementoAnno) {
    elementoAnno.textContent = anno;
}

console.log(creaSaluto(nome));
console.log(creaSaluto(nome, 9));
console.log(creaSaluto(nome, 20));

let progetti = [
    {
        id: 1,
        titolo: "Portfolio Web & AI",
        categoria: "HTML",
        descrizione: "Pagina semantica realizzata con HTML5 e Tailwind CSS.",
        url: "https://mauriziocozzetto.github.io/modulo1-web-ai/",
        evidenza: true
    },
    {
        id: 2,
        titolo: "Analisi Token LLM",
        categoria: "AI",
        descrizione: "Esperimento comparativo sulla tokenizzazione IT vs EN.",
        url: "https://github.com/mauriziocozzetto",
        evidenza: true
    },
    {
        id: 3,
        titolo: "Checklist Accessibilità",
        categoria: "HTML",
        descrizione: "Guida rapida ai tag semantici e ai form accessibili.",
        url: "https://github.com/mauriziocozzetto",
        evidenza: false
    }
];

const filtraPerCategoria = (lista, categoria) => {
    const categoriaNormalizzata = categoria.trim().toLowerCase();

    if (categoriaNormalizzata === "tutti") {
        return lista;
    }

    return lista.filter((progetto) =>
        progetto.categoria.trim().toLowerCase() === categoriaNormalizzata
    );
};

const filtraPerRicerca = (lista, testo) => {
    const query = testo.trim().toLowerCase();

    if (!query) {
        return lista;
    }

    return lista.filter(({ titolo, descrizione }) =>
        titolo.toLowerCase().includes(query) ||
        descrizione.toLowerCase().includes(query)
    );
};

console.log(filtraPerCategoria(progetti, "Tutti"));
console.log(filtraPerCategoria(progetti, "HTML"));
console.log(filtraPerCategoria(progetti, "AI"));

const soloInEvidenza = progetti.filter(progetto => progetto.evidenza === true);

console.log(soloInEvidenza);

const titoliProgetti = soloInEvidenza.map(progetto => progetto.titolo);

console.log(titoliProgetti);

const creaCardHTML = (progetto) => {
    const { titolo, categoria, descrizione, url } = progetto;

    return `
        <article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
            <p class="text-sm font-semibold text-sky-700">${categoria}</p>
            <h3 class="mt-2 text-xl font-semibold text-slate-950">${titolo}</h3>
            <p class="mt-3 leading-7 text-slate-600">${descrizione}</p>
            <a class="mt-5 inline-block rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-500 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
                href="${url}" target="_blank" rel="noopener noreferrer">
                Visita il progetto
            </a>
        </article>
    `;
};

console.log(creaCardHTML(progetti[0]));

const nuoviProgetti = [
    ...progetti,
    { id: 4, titolo: "App JS Interattiva", categoria: "JS", descrizione: "Questa è un'applicazione JavaScript interattiva.", url: "#", evidenza: true }
];

console.log(nuoviProgetti);

const listaProgetti = document.querySelector("#lista-progetti");
const pulsantiCategoria = document.querySelectorAll("[data-categoria]");
const campoRicerca = document.querySelector("#cerca-progetti");

let categoriaAttiva = "Tutti";
let testoRicerca = campoRicerca ? campoRicerca.value : "";

const renderizzaProgetti = (lista) => {
    if (!listaProgetti) {
        return;
    }

    if (lista.length === 0) {
        listaProgetti.innerHTML = `
            <p class="col-span-full rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-600">
                Nessun progetto trovato per i filtri selezionati.
            </p>
        `;
        return;
    }

    listaProgetti.innerHTML = lista.map(creaCardHTML).join("");
};

const aggiornaProgetti = () => {
    const filtratiPerCategoria = filtraPerCategoria(progetti, categoriaAttiva);
    const progettiFiltrati = filtraPerRicerca(filtratiPerCategoria, testoRicerca);

    renderizzaProgetti(progettiFiltrati);
};

aggiornaProgetti();

pulsantiCategoria.forEach((pulsante) => {
    pulsante.addEventListener("click", () => {
        categoriaAttiva = pulsante.dataset.categoria;
        aggiornaProgetti();

        pulsantiCategoria.forEach((elemento) => {
            const selezionato = elemento === pulsante;
            elemento.setAttribute("aria-pressed", String(selezionato));
            elemento.classList.toggle("bg-slate-950", selezionato);
            elemento.classList.toggle("text-white", selezionato);
            elemento.classList.toggle("hover:bg-slate-800", selezionato);
            elemento.classList.toggle("bg-white", !selezionato);
            elemento.classList.toggle("text-slate-900", !selezionato);
            elemento.classList.toggle("hover:bg-slate-100", !selezionato);
        });
    });
});

if (campoRicerca) {
    campoRicerca.addEventListener("input", (evento) => {
        testoRicerca = evento.target.value;
        aggiornaProgetti();
    });
}

const aggiungiProgettiDaJSON = (stringaJSON) => {
    try {
        const nuovi = JSON.parse(stringaJSON);

        if (!Array.isArray(nuovi)) {
            console.error("JSON non valido: è atteso un array di progetti.");
            return progetti;
        }

        progetti = [...progetti, ...nuovi];
        const progettiFiltrati = filtraPerRicerca(
            filtraPerCategoria(progetti, categoriaAttiva),
            testoRicerca
        );
        renderizzaProgetti(progettiFiltrati);

        return progetti;
    } catch (errore) {
        console.error("Errore nel parsing del JSON dei progetti:", errore.message);
        return progetti;
    }
};

if (typeof window !== "undefined") {
    window.aggiungiProgettiDaJSON = aggiungiProgettiDaJSON;
}

async function caricaRepoGitHub() {
    const listaRepository = document.querySelector("#lista-repository");

    if (!listaRepository) {
        return;
    }

    try {
        const risposta = await fetch("https://api.github.com/users/mauriziocozzetto/repos?sort=updated&per_page=3");

        if (!risposta.ok) {
            throw new Error(`Errore API GitHub: ${risposta.status}`);
        }

        const dati = await risposta.json();

        listaRepository.replaceChildren();

        dati.forEach((repo) => {
            const elementoLista = document.createElement("li");
            const link = document.createElement("a");

            link.textContent = repo.name;
            link.href = repo.html_url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.className = "font-semibold text-sky-700 underline underline-offset-4 transition-colors hover:text-sky-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2";

            elementoLista.append(link);
            listaRepository.append(elementoLista);
        });
    } catch (errore) {
        console.error("Impossibile caricare i repository:", errore);
        listaRepository.innerHTML = '<li class="text-red-700">Impossibile caricare i repository GitHub.</li>';
    }
}

caricaRepoGitHub();

const formChat = document.querySelector("#form-chat");
const inputChat = document.querySelector("#domanda-chat");
const pulsanteInviaChat = document.querySelector("#invia-chat");
const storicoChat = document.querySelector("#storico-chat");
const statoCaricamentoChat = document.querySelector("#stato-caricamento-chat");

let chatInCaricamento = false;

const storicoMessaggi = [
    {
        ruolo: "assistente",
        testo: "Ciao! Chiedimi informazioni sui miei progetti (HTML o AI), su chi sono o su come contattarmi."
    }
];

const renderizzaStoricoChat = () => {
    if (!storicoChat) {
        return;
    }

    storicoChat.replaceChildren();

    storicoMessaggi.forEach(({ ruolo, testo }) => {
        const elemento = document.createElement("li");
        const bolla = document.createElement("div");
        const etichetta = document.createElement("p");
        const contenuto = document.createElement("p");

        const eUtente = ruolo === "utente";
        const eErrore = ruolo === "errore";

        elemento.className = eUtente ? "flex justify-end" : "flex justify-start";

        if (eUtente) {
            bolla.className = "max-w-[85%] rounded-xl bg-slate-950 px-4 py-3 text-sm leading-6 text-white";
            etichetta.className = "mb-1 text-xs font-semibold text-sky-300";
            etichetta.textContent = "Tu";
        } else if (eErrore) {
            bolla.className = "max-w-[85%] rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700";
            etichetta.className = "mb-1 text-xs font-semibold text-red-700";
            etichetta.textContent = "Errore";
        } else {
            bolla.className = "max-w-[85%] rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-800";
            etichetta.className = "mb-1 text-xs font-semibold text-sky-700";
            etichetta.textContent = "Portfolio";
        }

        contenuto.className = "whitespace-pre-line";
        contenuto.textContent = testo;

        bolla.append(etichetta, contenuto);
        elemento.append(bolla);
        storicoChat.append(elemento);
    });

    storicoChat.scrollTop = storicoChat.scrollHeight;
};

const impostaCaricamentoChat = (attivo) => {
    chatInCaricamento = attivo;

    if (storicoChat) {
        storicoChat.setAttribute("aria-busy", String(attivo));
    }

    if (statoCaricamentoChat) {
        statoCaricamentoChat.classList.toggle("hidden", !attivo);
        statoCaricamentoChat.classList.toggle("flex", attivo);
    }

    if (inputChat) {
        inputChat.disabled = attivo;
    }

    if (pulsanteInviaChat) {
        pulsanteInviaChat.disabled = attivo;
        pulsanteInviaChat.textContent = attivo ? "Invio..." : "Invia";
    }
};

const formattaElencoProgetti = (lista) =>
    lista
        .map(({ titolo, categoria, descrizione }) => `- ${titolo} (${categoria}): ${descrizione}`)
        .join("\n");

const generaRispostaPortfolio = (domanda) => {
    const testo = domanda.trim().toLowerCase();

    if (/\b(ai|llm|token|intelligenza artificiale)\b/.test(testo)) {
        const progettiAI = filtraPerCategoria(progetti, "AI");
        return `Ecco i miei progetti in ambito AI:\n${formattaElencoProgetti(progettiAI)}`;
    }

    if (/\b(html|html5|tailwind|css|accessibilit[aà]|semantic[oi]?)\b/.test(testo)) {
        const progettiHTML = filtraPerCategoria(progetti, "HTML");
        return `Ecco i miei progetti HTML e accessibilità:\n${formattaElencoProgetti(progettiHTML)}`;
    }

    if (/(progett|lavor|portfolio|github|repo)/.test(testo)) {
        return `Nel mio portfolio trovi ${progetti.length} progetti:\n${formattaElencoProgetti(progetti)}`;
    }

    if (/(chi sei|chi sono|maurizio|presenta|sviluppatore|competenze|tecnologi)/.test(testo)) {
        return "Sono Maurizio, sviluppatore web in apprendimento e appassionato di intelligenza artificiale. Realizzo siti web accessibili e utili usando HTML5 semantico, Tailwind CSS e JavaScript ES6.";
    }

    if (/(contatt|email|scriv|messaggio)/.test(testo)) {
        return "Puoi contattarmi compilando il form nella sezione Contatti qui sotto oppure visitando il mio profilo GitHub dal footer.";
    }

    const corrispondenze = filtraPerRicerca(progetti, domanda);
    if (corrispondenze.length > 0) {
        return `Ho trovato questi progetti collegati alla tua domanda:\n${formattaElencoProgetti(corrispondenze)}`;
    }

    return "Non ho trovato una risposta precisa a questa domanda. Prova a chiedermi dei miei progetti (HTML o AI), di chi sono o di come contattarmi.";
};

const ottieniRispostaPortfolio = async (domanda, ritardoMs = 450) => {
    await new Promise((resolve) => setTimeout(resolve, ritardoMs));
    return generaRispostaPortfolio(domanda);
};

renderizzaStoricoChat();

if (formChat && inputChat) {
    formChat.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        if (chatInCaricamento) {
            return;
        }

        const domanda = inputChat.value.trim();

        if (!domanda) {
            return;
        }

        storicoMessaggi.push({ ruolo: "utente", testo: domanda });
        renderizzaStoricoChat();
        inputChat.value = "";

        impostaCaricamentoChat(true);

        try {
            const risposta = await ottieniRispostaPortfolio(domanda);
            storicoMessaggi.push({ ruolo: "assistente", testo: risposta });
            renderizzaStoricoChat();
        } catch (errore) {
            console.error("Errore nella chat del portfolio:", errore);
            storicoMessaggi.push({
                ruolo: "errore",
                testo: "Si è verificato un errore durante la generazione della risposta. Riprova tra poco."
            });
            renderizzaStoricoChat();
        } finally {
            impostaCaricamentoChat(false);
            inputChat.focus();
        }
    });
}

