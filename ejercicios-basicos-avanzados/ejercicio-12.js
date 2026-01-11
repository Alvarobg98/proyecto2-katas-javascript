const duplicates = [
  'sushi',
  'pizza',
  'burger',
  'potatoe',
  'pasta',
  'ice-cream',
  'pizza',
  'chicken',
  'onion rings',
  'pasta',
  'soda'
];
function removeDuplicates(list) {
    let newList = [];

    for(const elem of list) {
        if(!(newList.includes(elem))) {
            newList.push(elem);
        }
    }

    return newList;
}

console.log(removeDuplicates(duplicates));