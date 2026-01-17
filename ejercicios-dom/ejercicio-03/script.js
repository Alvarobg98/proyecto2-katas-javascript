// 1.1 Basandote en el array siguiente, crea una lista ul > li
// dinámicamente en el html que imprima cada uno de los paises.
const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];
const ul = document.createElement("ul");
document.body.appendChild(ul);

for (const country of countries) {
    const li = document.createElement("li");
    li.innerHTML = country;
    ul.appendChild(li);
}

// 1.2 Elimina el elemento que tenga la clase .fn-remove-me.
const removeItem = document.querySelector(".fn-remove-me");
removeItem.remove();

// 1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos
// en el div de html con el atributo data-function="printHere".
const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const divPrint = document.querySelector("div[data-function='printHere']");
const ulCars = document.createElement("ul");

for (const car of cars) {
    const li = document.createElement("li");
    li.innerHTML = car;
    ulCars.appendChild(li);
}

document.body.appendChild(ulCars);

// 1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento
// h4 para el titulo y otro elemento img para la imagen.
const images = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

for (const image of images) {
    const div = document.createElement("div");
    const h4 = document.createElement("h4");
    const img = document.createElement("img");

    h4.innerHTML = image.title;
    img.src = image.imgUrl;

    div.appendChild(h4);
    div.appendChild(img);
    document.body.appendChild(div);
}

// 1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último
// elemento de la serie de divs.
const button = document.createElement("button");

button.innerHTML = "Delete last div";
button.onclick = function () {
    const lastDiv = document.querySelector("div:last-of-type");
    lastDiv.remove();
}

document.body.appendChild(button);

// 1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los
// divs que elimine ese mismo elemento del html.
const allDiv = document.querySelectorAll("div");

for (const div of allDiv) {
    const divButton = document.createElement("button");
    divButton.innerHTML = "Delete me";
    divButton.onclick = function () {
        div.remove();
    }

    div.appendChild(divButton);
}