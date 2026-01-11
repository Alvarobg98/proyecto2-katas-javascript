const mutants = [
  { name: 'Wolverine', power: 'regeneration' },
  { name: 'Magneto', power: 'magnetism' },
  { name: 'Professor X', power: 'telepathy' },
  { name: 'Jean Grey', power: 'telekinesis' },
  { name: 'Rogue', power: 'power absorption' },
  { name: 'Storm', power: 'weather manipulation' },
  { name: 'Mystique', power: 'shape-shifting' },
  { name: 'Beast', power: 'superhuman strength' },
  { name: 'Colossus', power: 'steel skin' },
  { name: 'Nightcrawler', power: 'teleportation' }
];

function findMutantByPower(mutants, power) {
    let groupByPower = [];

    for(mutant of mutants) {
        if(mutant.power === power) {
            groupByPower.push(mutant.name);
        }
    }

    if(groupByPower.length === 0) {
        return "Poder no encontrado";
    }

    return groupByPower;
}

console.log(findMutantByPower(mutants, "teleportation"));
console.log(findMutantByPower(mutants, "fire control"));
