const numbers = [12, 21, 38, 5, 45, 37, 6];

function average(numberList) {
    let sum = 0;
    let promedio;

    numbers.forEach((elem) => {sum += elem});
    promedio = sum / numberList.length;

    return promedio;
}

console.log(average(numbers));