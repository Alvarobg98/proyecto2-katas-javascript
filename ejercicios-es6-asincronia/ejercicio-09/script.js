const img = document.querySelector(".random-image");

window.onload = async () => {
    const pokemonId = Math.ceil(Math.random() * 151);
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
    const data = await response.json();

    img.setAttribute("src", data.sprites.front_default);
};