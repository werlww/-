let cities = ["Санкт-Петербург", "Сочи", "Воронеж", "Тула", "Тверь"];
console.log("исходный массив:", cities);

console.log("1ый город:", cities[0]);
console.log("3ий город:", cities[2]);
console.log("последний город:", cities[cities.length - 1]);

cities[1] = "Москва";
console.log("После замены второго города:", cities);

cities.push("Краснодар"); 
cities.unshift("Калининград"); 
console.log("После добавления городов:", cities);

let removedFromEnd = cities.pop(); 
let removedFromStart = cities.shift(); 
console.log("удален с конца:", removedFromEnd);
console.log("удален с начала:", removedFromStart);
console.log("после удаления:", cities);

let hasMoscow = cities.includes("Москва");
let moscowIndex = cities.indexOf("Москва");
console.log("есть ли Москва в массиве?", hasMoscow);
console.log("индекс Москвы:", moscowIndex);

let numbers = [10, 20, 30, 40, 50];
let sum = 0;
for (let num of numbers) {
    sum += num;
}
console.log("сумма чисел:", sum);

let originalArray = [1, 2, 3];
let copyArray = [...originalArray]; 
copyArray.push(4); 
console.log("Оригинальный массив:", originalArray);
console.log("Копия массива:", copyArray);
