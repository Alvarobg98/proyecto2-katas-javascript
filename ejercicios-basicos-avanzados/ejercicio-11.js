const mixedElements = [
  6,
  1,
  "Marvel",
  1,
  "hamburguesa",
  "10",
  "Prometeo",
  8,
  "Hola mundo",
];
function averageWord(list) {
    let sum = 0;
    let promedio;

    list.forEach((elem) => {
        
        if(typeof elem == "number") {
            sum += elem;
        } else if(typeof elem == "string") {
            sum += elem.length;
        }
    });
    promedio = sum / list.length;

    return promedio;
}

console.log(averageWord(mixedElements));