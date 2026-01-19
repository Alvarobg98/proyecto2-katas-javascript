// 6.1 Dado el siguiente array, haz una suma de todos las notas de los examenes de
// los alumnos usando la función .reduce().

const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

function sum(total, exam) {
    return total + exam.score;
}
const examsSum = exams.reduce(sum, 0);

console.log("Suma de todas las notas: ", examsSum);

// 6.2 Dado el mismo array, haz una suma de todos las notas de los examenes de los
// alumnos que esten aprobados usando la función .reduce().
function sumAprov(total, exam) {
    if (exam.score >= 5) {
        return total + exam.score;
    }

    return total;    
}

const examsAprovSum = exams.reduce(sumAprov, 0);
console.log("Suma de notas aprobadas: ", examsAprovSum);

// 6.3 Dado el mismo array, haz la media de las notas de todos los examenes .reduce().
const notaMedia = exams.reduce((total, exam) => total + exam.score, 0) / exams.length;

console.log("Nota media: ", notaMedia);