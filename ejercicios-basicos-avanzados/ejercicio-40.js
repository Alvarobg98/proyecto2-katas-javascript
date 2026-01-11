function findArrayIndex(array, text) {
    for(let i = 0; i < array.length; i++) {
        if(array[i] === text)
            return i;
    }
    return -1;
}

function removeItem(array, texto) {
    let pos = findArrayIndex(array, texto);

    if(pos >= 0) {
        array.splice(pos, 1);
    } else {
        console.log("Elemento no encontrado");
    }
}

const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

console.log(findArrayIndex(mainCharacters, "Luke"));
console.log(findArrayIndex(mainCharacters, "Rey"));
console.log(findArrayIndex(mainCharacters, "Darth Vader"));

removeItem(mainCharacters, "Han Solo");
console.log(mainCharacters);