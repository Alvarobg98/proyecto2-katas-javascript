const names = [
  'Peter',
  'Steve',
  'Tony',
  'Natasha',
  'Clint',
  'Logan',
  'Xabier',
  'Bruce',
  'Peggy',
  'Jessica',
  'Marc'
];
function nameFinder(nameList, name) {
    let indice = nameList.indexOf(name);

    for(const elem of nameList) {
        if(indice != -1) {
            return {encontrado: true, pos: indice};
        } else {
            return false;
        }
    }
}

console.log(nameFinder(names, "Clint"));
console.log(nameFinder(names, "Alberto"));