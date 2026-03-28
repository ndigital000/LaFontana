let datiTotali = []; // Variabile globale per salvare i dati

async function caricaMenu() {
    try {
        const response = await fetch('menu.json');
        const data = await response.json();
        datiTotali = data.categorie; // Salviamo le categorie
        mostraMenu(datiTotali);      // Mostriamo tutto all'inizio
    } catch (error) {
        console.error("Errore nel caricamento:", error);
    }
}

function mostraMenu(categorie) {
    const container = document.getElementById('menu-container');
    container.innerHTML = "";

    categorie.forEach(categoria => {
        const section = document.createElement('section');
        section.className = 'category';

        // Titolo della categoria (es. I Grandi Classici)
        let piattiHTML = `<h2>${categoria.nome}</h2>`;

        categoria.piatti.forEach(piatto => {
            const imgHTML = piatto.foto ? `<img src="${piatto.foto}" alt="${piatto.nome}" class="food-img">` : "";
            const tagsHTML = piatto.tags ? piatto.tags.map(tag => `<span class="tag">${tag}</span>`).join('') : "";

            // STRUTTURA BLINDATA: h3 e span sono fratelli dentro title-row
            piattiHTML += `
                <div class="menu-item">
                    ${imgHTML}
                    <div class="details">
                        <div class="title-row">
                            <h3>${piatto.nome}</h3>
                            <span class="price">€${piatto.prezzo}</span>
                        </div>
                        <p>${piatto.desc}</p>
                        <div class="tags-container">${tagsHTML}</div>
                    </div>
                </div>
            `;
        });

        section.innerHTML = piattiHTML;
        container.appendChild(section);
    });
}

// FUNZIONE PER IL FILTRO (Da aggiungere assolutamente)
function filtra(tipo) {
    // Gestione visuale bottoni
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (tipo === 'tutti') {
        mostraMenu(datiTotali);
    } else {
        // Filtra le categorie il cui nome contiene la parola del bottone
        const filtrati = datiTotali.filter(cat =>
            cat.nome.toLowerCase().includes(tipo.toLowerCase())
        );
        mostraMenu(filtrati);
    }
}

document.addEventListener('DOMContentLoaded', caricaMenu);