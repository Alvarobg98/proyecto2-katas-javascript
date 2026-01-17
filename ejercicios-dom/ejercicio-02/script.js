// 2.1 Inserta dinamicamente en un html un div vacio con javascript.
let nuevoDiv = document.createElement("div");
document.body.appendChild(nuevoDiv);

// 2.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
let nuevoDivP = document.createElement("div");
let nuevoP = document.createElement("p");

nuevoDivP.appendChild(nuevoP);
document.body.appendChild(nuevoDivP);

// 2.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un
// loop con javascript.
let divLoop = document.createElement("div");
document.body.appendChild(divLoop);

for(let i = 0; i < 6; i++) {
    divLoop.appendChild(document.createElement("p"));
}

// 2.4 Inserta dinamicamente con javascript en un html una p con el
// texto 'Soy dinámico!'.
let p = document.createElement("p");
p.innerHTML = "Soy dinamico!";
document.body.appendChild(p);

// 2.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
const h2 = document.querySelector("h2.fn-insert-here");
h2.innerHTML = "Wubba Lubba dub dub";

// 2.6 Basandote en el siguiente array crea una lista ul > li con
// los textos del array.
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

let ul = document.createElement("ul");
document.body.appendChild(ul);

for (const app of apps) {
    let li = document.createElement("li");

    li.innerHTML = app;
    ul.appendChild(li);
}

// 2.7 Elimina todos los nodos que tengan la clase .fn-remove-me
let nodes = document.querySelectorAll(".fn-remove-me");

for (const node of nodes) {
    node.remove();
}

// 2.8 Inserta una p con el texto 'Voy en medio!' entre los dos div.
// Recuerda que no solo puedes insertar elementos con .appendChild.
const firstDiv = document.querySelector("div");

firstDiv.insertAdjacentHTML("afterend", "<p>Voy en medio!</p>");

// 2.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase
// .fn-insert-here
const divInsertClass = document.querySelectorAll("div.fn-insert-here");

for (const div of divInsertClass) {
    let text = document.createTextNode("Voy dentro!");
    div.appendChild(text);
}