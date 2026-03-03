let x: number = 17;
let y: number = 5;
console.log("сложение:", x + y); //22
console.log("вычитание:", x - y); //12
console.log("умножение:", x * y); //85
console.log("деление:", x / y); //3.4
console.log("остаток:", x % y); //2

let width: number = 12;
let height: number = 8;
let area: number = width * height;
console.log("площадь прямоугольника:", area); //96

let apples: number = 47;
let people: number = 8;
let applesPerPerson: number = Math.floor(apples / people);
let applesLeft: number = apples % people;
console.log("каждому достанется:", applesPerPerson); //5
console.log("останется яблок:", applesLeft); //7

let power: number = 5 ** 4;
console.log("5 в 4 степени:", power); //625

let result: number = (10 + 5) * 2 - 8 / 4;
console.log("результат выражения:", result); //28

let str: string = "123";
let num: number = 100;
let converted: number = Number(str);
let sum: number = converted + num;
console.log("123 + 100 =", sum); //223

let k: number = 3;
console.log("k++ =", k++); //сначала показывает старое значение (3)
console.log("после k++ значение k =", k); //потом новое (4)