const avengers = [
  "Hulk",
  "Thor",
  "Iron Man",
  "Captain A.",
  "Spiderman",
  "Captain M.",
];

function findLongestWord(stringList) {
    let longestWord = "";
    
    for(const avenger of avengers) {
        if(avenger.length > longestWord.length) {
            longestWord = avenger;
        }
    }

    return longestWord;
}

console.log(findLongestWord(avengers));