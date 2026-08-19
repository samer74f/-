const petsContainer = document.getElementById("pets-container");
const adoptButton = document.getElementById("adopt-btn");
const formContainer = document.getElementById("form-container");
const petForm = document.getElementById("pet-form");

const API_URL = "https://6a7a102b674f43f4db12242f.mockapi.io/magicalzoo";

async function getPets() {
    try {
        const response = await fetch("https://6a7a102b674f43f4db12242f.mockapi.io/magicalzoo");
        const pets = await response.json();

        petsContainer.innerHTML = "";

        pets.forEach(pet => {
            createPetCard(pet);
        });
    } catch (error) {
        console.log(error);
    }
}
function createPetCard(pet) {
    const card = document.createElement("div");
    card.innerHTML = `
        <h2>${pet.name}</h2>
        <p>Type: ${pet.type}</p>
        <p>Color: ${pet.color}</p>
        <p>${pet.description}</p>
        <button onclick="releasePet("${pet.id}")">Release</button>
    `;
    petsContainer.appendChild(card);
}
adoptButton.addEventListener("click", function () {
    formContainer.style.display = "block";
});
petForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const newPet = {
        name: document.getElementById("pet-name").value,
        type: document.getElementById("pet-type").value,
        color: document.getElementById("pet-color").value,
        description: document.getElementById("pet-description").value
    };
    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPet)
        });
        const pet = await response.json();
        createPetCard(pet);
        petForm.reset();
        formContainer.style.display = "none";
    } catch (error) {
        console.log(error);
    }
});
async function releasePet(id) {
    const confirmRelease = confirm("Are you sure you want to release this pet?");
    if (!confirmRelease) {
        return;
    }
    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        getPets();
    } catch (error) {
        console.log(error);
    }
}
getPets();