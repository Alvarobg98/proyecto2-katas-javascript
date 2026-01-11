const capitals = {
  Spain: 'Madrid',
  France: 'Paris',
  Italy: 'Rome',
  Germany: 'Berlin',
  Portugal: 'Lisbon',
  Poland: 'Warsaw',
  Greece: 'Athens',
  Austria: 'Vienna',
  Hungary: 'Budapest',
  Ireland: 'Dublin'
};

function getCapital(country, capitalsList) {
    if(capitalsList[country]) {
        return capitalsList[country];
    }

    return "El pais no esta en la lista";
}

console.log(getCapital("Germany", capitals));
console.log(getCapital("Norway", capitals));