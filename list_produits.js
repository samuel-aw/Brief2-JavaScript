//alert("bonjour");

const produits = [
    { id: 1, nom: "Thé vert",           prix: 12.99 },
    { id: 2, nom: "Café Arabica",       prix: 8.99  },
    { id: 3, nom: "Infusion Camomille", prix: 5.49  },
    { id: 4, nom: "Café Robusta",       prix: 9.99  },
    { id: 5, nom: "Thé Earl Grey",      prix: 11.49 },
    { id: 6, nom: "Thé Vanille",    prix: 6.99  },
];

let listeCourante = [...produits];

const tbody      = document.getElementById('corps-tableau');
const inputRecherche = document.getElementById('recherche');
const totalEl    = document.getElementById('total-prix');
const compteurEl = document.getElementById('compteur');
const btnReset   = document.getElementById('btnReset');

// Affiche les produits dans le tableau
function afficherProduits(liste) {
    tbody.innerHTML = liste.map(p => `
      <tr>
        <td>${p.id}</td>
        <td>${p.nom}</td>
        <td>${p.prix.toFixed(2)} €</td>
        <td><button class="btn-sup" data-id="${p.id}">Supprimer</button></td>
      </tr>
    `).join('');

    // Calcule le total avec reduce
    const total = liste.reduce((acc, p) => acc + p.prix, 0);
    totalEl.textContent = total.toFixed(2) + ' €';

    // Met à jour le compteur
    compteurEl.textContent = liste.length + ' produit(s) affiché(s)';
}

// Filtre les produits selon le mot saisi
function filtrer() {
    const motCle = inputRecherche.value.trim().toLowerCase();
    const filtres = listeCourante.filter(p =>
        p.nom.toLowerCase().includes(motCle)
    );
    afficherProduits(filtres);
}

// Recherche en temps réel
inputRecherche.addEventListener('keyup', filtrer);

// Suppression d'un produit
tbody.addEventListener('click', e => {
    if (!e.target.classList.contains('btn-sup')) return;
    const id = Number(e.target.dataset.id);
    listeCourante = listeCourante.filter(p => p.id !== id);
    filtrer();
});

// Réinitialiser la liste
btnReset.addEventListener('click', () => {
    listeCourante = [...produits];
    inputRecherche.value = '';
    afficherProduits(listeCourante);
});

// Initialisation
afficherProduits(listeCourante);