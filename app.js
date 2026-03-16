const matchs = [
    { id: 1, equipe1: "FC VOID", equipe2: "Raja Club", date: "15/03/2025", heure: "20:00", stade: "Stade Mohammed V", prix: { tribune: 200, virage: 100, pelouse: 50 } },
    { id: 2, equipe1: "FC VOID", equipe2: "Wydad AC", date: "22/03/2025", heure: "18:00", stade: "Stade Mohammed V", prix: { tribune: 250, virage: 120, pelouse: 60 } },
    { id: 3, equipe1: "FC VOID", equipe2: "AS FAR", date: "05/04/2025", heure: "21:00", stade: "Stade Mohammed V", prix: { tribune: 300, virage: 150, pelouse: 80 } }
];

const section = document.getElementById("prochain_match");
const selectMatch = document.getElementById("match");
const form = document.querySelector("form");
const compteur = document.getElementById("compteur");









let totalReservations = 0;

matchs.forEach(match => {

    const card = document.createElement("div");

    card.innerHTML = `
<div class="flex justify-between items-center border-b-black border-2 p-3">

<div class="flex space-x-4 font-semibold">
<h4>${match.equipe1}</h4>
<h4>vs</h4>
<h4>${match.equipe2}</h4>
</div>

<div class="text-gray-600">
<p>Date : ${match.date}</p>
<p>Heure : ${match.heure}</p>
<p>Stade : ${match.stade}</p>
<p>Tribune : ${match.prix.tribune} DH</p>
<p>Virage : ${match.prix.virage} DH</p>
<p>Pelouse : ${match.prix.pelouse} DH</p>

<button class="bg-black p-2 mt-1 text-white">Réserver</button>

</div>

</div>
`;

    const btn = card.querySelector("button");

    btn.addEventListener("click", () => {
        selectMatch.value = match.id;

    });

    section.appendChild(card);

});









form.addEventListener("submit", function (e) {

    e.preventDefault();

    totalReservations++;

    compteur.textContent = totalReservations;

});

function getMatchById(id) {
    return matchs.find(match => match.id === id);
}


function formatMatchInfo(match) {
    return `${match.equipe1} vs ${match.equipe2} — ${match.date} à ${match.heure} — ${match.stade}`;
}