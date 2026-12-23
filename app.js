const nome = "Maurizio";
const adesso = new Date();
const ora = adesso.getHours();
const anno = adesso.getFullYear();

let saluto;

if (ora < 12) {
    saluto = "Buongiorno";
} else if (ora < 18) {
    saluto = "Buon pomeriggio";
} else {
    saluto = "Buonasera";
}

const elementoSaluto = document.getElementById("greeting");
const elementoAnno = document.getElementById("year");

if (elementoSaluto) {
    elementoSaluto.textContent = `${saluto} ${nome}, benvenuto nel mio sito web!`;
}

if (elementoAnno) {
    elementoAnno.textContent = anno;
}

const creaSaluto = (nome, ora = 12) => {
    let saluto;

    if (ora < 12) {
        saluto = "Buongiorno";
    } else if (ora < 18) {
        saluto = "Buon pomeriggio";
    } else {
        saluto = "Buonasera";
    }

    return `${saluto} ${nome}, benvenuto nel mio sito web!`;
};

console.log(creaSaluto("Maurizio"));       // Buon pomeriggio Maurizio...
console.log(creaSaluto("Maurizio", 9));   // Buongiorno Maurizio...
console.log(creaSaluto("Maurizio", 20));  // Buonasera Maurizio...

const progetti = [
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
    if (categoria === "tutti" || categoria === "Tutti") {
        return lista;
    }

    return lista.filter(progetto => progetto.categoria === categoria);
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

const renderizzaProgetti = (lista) => {
    if (listaProgetti) {
        listaProgetti.innerHTML = lista.map(creaCardHTML).join("");
    }
};

renderizzaProgetti(progetti);

pulsantiCategoria.forEach((pulsante) => {
    pulsante.addEventListener("click", () => {
        const categoria = pulsante.dataset.categoria;
        const progettiFiltrati = filtraPerCategoria(progetti, categoria);

        renderizzaProgetti(progettiFiltrati);

        pulsantiCategoria.forEach((elemento) => {
            const selezionato = elemento === pulsante;
            elemento.setAttribute("aria-pressed", selezionato);
            elemento.classList.toggle("bg-slate-950", selezionato);
            elemento.classList.toggle("text-white", selezionato);
            elemento.classList.toggle("bg-white", !selezionato);
            elemento.classList.toggle("text-slate-900", !selezionato);
        });
    });
});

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

