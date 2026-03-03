const numbers = [4.3, 4.8, -2.3, -2.8];
numbers.forEach(num => {
    console.log(`Число: ${num}`);
    console.log(`floor: ${Math.floor(num)}`);
    console.log(`ceil: ${Math.ceil(num)}`);
    console.log(`round: ${Math.round(num)}`);
    console.log('---');
});

console.log("2 в степени 10:", Math.pow(2, 10));
console.log("3 в степени 5:", Math.pow(3, 5));
console.log("Корень из 144:", Math.sqrt(144));
console.log("Корень из 50:", Math.sqrt(50));

const numbersArray = [34, 67, 12, 89, 45, 23];
const min = Math.min(...numbersArray);
const max = Math.max(...numbersArray);
console.log("Массив:", numbersArray);
console.log("Минимальное значение:", min);
console.log("Максимальное значение:", max);

const random1to100 = Math.floor(Math.random() * 100) + 1;
console.log("Случайное число от 1 до 100:", random1to100);
const random50to60 = Math.floor(Math.random() * (60 - 50 + 1)) + 50;
console.log("Случайное число от 50 до 60:", random50to60);
const random0to1 = Math.random();
console.log("Случайное дробное число от 0 до 1:", random0to1);

const diff1 = Math.abs(10 - 7);
const diff2 = Math.abs(5 - 12);
console.log("Абсолютная разница между 10 и 7:", diff1);
console.log("Абсолютная разница между 5 и 12:", diff2);


function rollDice(sides: number) {
    return Math.floor(Math.random() * sides) + 1;
}
console.log("Броски 6-гранного кубика:");
for (let i = 0; i < 5; i++) {
    console.log(`Бросок ${i + 1}:`, rollDice(6));
}
console.log("Броски 20-гранного кубика:");
for (let i = 0; i < 5; i++) {
    console.log(`Бросок ${i + 1}:`, rollDice(20));
}

const pi = Math.PI;
const roundedPi = Math.round(pi * 100) / 100;

console.log("Число Пи:", pi);
console.log("Округлённое до 2 знаков после запятой:", roundedPi);