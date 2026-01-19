const select = document.querySelector("#character-list");
const img = document.querySelector(".character-image");

const charactersData = window.onload = async () => {
    try {
        const response = await fetch("https://thronesapi.com/api/v2/Characters");
        const data = await response.json();

        for (const element of data) {
            const option = document.createElement("option");
            option.value = element.id;
            option.textContent = element.fullName;

            select.add(option);
        }

        select.addEventListener("change", (event) => {
            const charIndex = event.currentTarget.value;
            const character = data.find(elem => elem.id == charIndex);
            img.setAttribute("src", character.imageUrl);
        });
    } catch (error) {
        console.error(error);
    }
};