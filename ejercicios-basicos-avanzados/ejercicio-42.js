function swap(array, i, j) {
    let aux = array[i];
    array[i] = array[j];
    array[j] = aux;
}

const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

swap(fantasticFour, 0, 2);
console.log(fantasticFour);