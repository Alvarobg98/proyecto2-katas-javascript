// 1.1 En base al siguiente javascript, crea variables en base a las propiedades
// del objeto usando object destructuring e imprimelas por consola. Cuidado,
// no hace falta hacer destructuring del array, solo del objeto.

const game = {title: 'The Last of Us 2', gender: ['action', 'zombie', 'survival'], year: 2020}
const {title, gender, year} = game;

console.log("Titulo: ", title);
console.log("Genero: ", gender);
console.log("Año: ", year);

// 1.2 En base al siguiente javascript, usa destructuring para crear 3 variables
// llamadas fruit1, fruit2 y fruit3, con los valores del array. Posteriormente
// imprimelo por consola.

const fruits = ['Banana', 'Strawberry', 'Orange'];
const [fruit1, fruit2, fruit3] = fruits;

console.log("Fruta1: ", fruit1);
console.log("Fruta2: ", fruit2);
console.log("Fruta3: ", fruit3);

// 1.3 En base al siguiente javascript, usa destructuring para crear 2
// variables igualandolo a la función e imprimiendolo por consola.

const animalFunction = () => {
    return {name: 'Bengal Tiger', race: 'Tiger'} 
};
const {name: nombre, race} = animalFunction();

console.log("Nombre: ", nombre);
console.log("Raza: ", race);

// 1.4 En base al siguiente javascript, usa destructuring para crear las
// variables name y itv con sus respectivos valores. Posteriormente crea
// 3 variables usando igualmente el destructuring para cada uno de los años
// y comprueba que todo esta bien imprimiendolo.

const car = {name: 'Mazda 6', itv: [2015, 2011, 2020] }
const {name: carName, itv} = car;
const [itv1, itv2, itv3] = itv;

console.log("Nombre: ", carName);
console.log("Primera itv: ", itv1);
console.log("Segunda itv: ", itv2);
console.log("Tercera itv: ", itv3);