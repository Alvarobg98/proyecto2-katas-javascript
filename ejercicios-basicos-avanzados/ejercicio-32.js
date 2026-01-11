const xMen = [
  { name: 'Wolverine', year: 1974 },
  { name: 'Cyclops', year: 1963 },
  { name: 'Storm', year: 1975 },
  { name: 'Phoenix', year: 1963 },
  { name: 'Beast', year: 1963 },
  { name: 'Gambit', year: 1990 },
  { name: 'Nightcrawler', year: 1975 },
  { name: 'Magneto', year: 1963 },
  { name: 'Professor X', year: 1963 },
  { name: 'Mystique', year: 1978 }
];

function findOldestXMen(mutants) {
    let oldestMember, oldestApearance = mutants[0].year;

    for(mutant of mutants) {
        if(mutant.year < oldestApearance) {
            oldestApearance = mutant.year;
            oldestMember = mutant.name;
        }
    }

    return oldestMember;
}

console.log(findOldestXMen(xMen));