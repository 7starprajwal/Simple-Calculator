const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");
const roleInput = document.getElementById("role");
const countryInput = document.getElementById("country");
const teamContainer = document.getElementById("teamContainer");
const addBtn = document.getElementById("addBtn");

let team = [];

// Add Player
addBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const role = roleInput.value.trim();
    const country = countryInput.value.trim();

    if (!name || !age || !role || !country) {
        alert("Please fill all fields");
        return;
    }

    const player = {
        id: Date.now(),
        name,
        age,
        role,
        country
    };
    team.push(player);

    displayPlayers();

    // Clear inputs
    nameInput.value = "";
    ageInput.value = "";
    roleInput.value = "";
    countryInput.value = "";
});

// Display Players
function displayPlayers() {
    teamContainer.innerHTML = "";

    team.forEach(player => {
        const card = document.createElement("div");
        card.className = "player-card";

        card.innerHTML = `
            <div>
                <span><strong>${player.name}</strong></span>
                <span>Age: ${player.age}</span>
                <span>Role: ${player.role}</span>
                <span>Country: ${player.country}</span>
            </div>
            <button class="removeBtn" onclick="removePlayer(${player.id})">Remove</button>
        `;

        teamContainer.appendChild(card);
    });
}

// Remove Player
function removePlayer(id) {
    team = team.filter(player => player.id !== id);
    displayPlayers();
}