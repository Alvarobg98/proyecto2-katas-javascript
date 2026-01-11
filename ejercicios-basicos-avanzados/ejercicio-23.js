const small = [], medium = [], large = [];

const movies = [
  { name: "Titan A.E.", durationInMinutes: 130 },
  { name: "Nightmare before Christmas", durationInMinutes: 225 },
  { name: "Inception", durationInMinutes: 165 },
  { name: "The Lord of the Rings", durationInMinutes: 967 },
  { name: "Star Wars: A New Hope", durationInMinutes: 214 },
  { name: "Terminator", durationInMinutes: 140 },
  { name: "Spirited Away", durationInMinutes: 80 },
  { name: "The Matrix", durationInMinutes: 136 },
  { name: "Amélie", durationInMinutes: 110 },
  { name: "Eternal Sunshine of the Spotless Mind", durationInMinutes: 108 },
];

for(movie of movies) {
    if(movie.durationInMinutes <= 100) {
        small.push(movie.name);
    } else if(movie.durationInMinutes > 100 && movie.durationInMinutes <= 200) {
        medium.push(movie.name);
    } else {
        large.push(movie.name);
    }
}

console.log(`Peliculas pequeñas: ${small}`);
console.log(`Peliculas medianas: ${medium}`);
console.log(`Peliculas grandes: ${large}`);