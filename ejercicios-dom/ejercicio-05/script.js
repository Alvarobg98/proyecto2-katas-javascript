// Creacion de los elementos html
const h1 = document.createElement("h1");
const ul = document.createElement("ul");

// Albumes que se van a mostrar en la lista
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

// Añadiendo contenido al h1
h1Text = document.createTextNode("Lista de albums");
h1.appendChild(h1Text);

// Añadiendo contenido al ul
for (const album of albums) {
    const li = document.createElement("li");
    li.innerHTML = album;
    ul.appendChild(li);
}

// Enlazando los elementos al html
document.body.appendChild(h1);
document.body.appendChild(ul);

// Añadiendo estilos al html
document.body.style.backgroundColor = "lightgrey";
document.body.style.textAlign = "center";

ul.style.display = "inline-block";
ul.style.textAlign = "left";
ul.style.listStyleType = "square";

document.querySelectorAll("li").forEach(li => {
    li.addEventListener("mouseenter", () => {li.style.color = "green"});
    li.addEventListener("mouseleave", () => {li.style.color = "black"});
});