const words = [
  'code',
  'repeat',
  'eat',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code',
  'enjoy',
  'sleep',
  'code'
];
function repeatCounter(list) {
    let wordsCount = {};

    for(const elem of list) {
        if(wordsCount[elem]) {
            wordsCount[elem] += 1;
        } else {
            wordsCount[elem] = 1;
        }
    }

    return wordsCount;
}

console.log(repeatCounter(words));