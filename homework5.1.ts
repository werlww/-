const numbers = [4, 17, 8, 22, 9, 35, 12, 6];
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log("Сумма всех чисел:", sum); 
const average = sum / numbers.length;
console.log("Среднее арифметическое:", average); 
const min = Math.min(...numbers);
const max = Math.max(...numbers);
console.log("Минимальное число:", min); 
console.log("Максимальное число:", max); 
const countLessThan15 = numbers.filter(num => num < 15).length;
console.log("Чисел меньше 15:", countLessThan15); 
const multipliedBy3 = numbers.map(num => num * 3);
console.log("Числа, умноженные на 3:", multipliedBy3); 

const animals = ['кот', 'собака', 'хомяк', 'попугай', 'рыбка', 'крыса'];
const longestWord = animals.reduce((a, b) => a.length > b.length ? a : b);
console.log("Самое длинное слово:", longestWord); 
const longWordsCount = animals.filter(word => word.length > 5).length;
console.log("Слов длиннее 5 букв:", longWordsCount); 
const upperCaseAnimals = animals.map(word => word.toUpperCase());
console.log("Слова в верхнем регистре:", upperCaseAnimals); 
const wordsStartingWithK = animals.filter(word => word[0] === 'к');
console.log("Слова, начинающиеся на 'к':", wordsStartingWithK); 

const prices = [350, 1200, 85, 430, 2100, 560, 75];
const cheapPrices = prices.filter(price => price < 500);
console.log("Цены ниже 500:", cheapPrices); 
const priceStrings = prices.map(price => `Цена: ${price} руб.`);
console.log("Строки с ценами:", priceStrings); 

const students = ['Анна', 'Иван', 'Мария', 'Петр'];
const grades = [5, 4, 3, 5];
students.forEach((student, index) => {
    console.log(`Студент ${student} получил оценку ${grades[index]}`);
});
const averageGrade = grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
console.log("Средний балл:", averageGrade); 

const fruitString = "яблоко,груша,банан,апельсин,киви";
const fruits = fruitString.split(',');
console.log("Массив фруктов:", fruits); 
const fruitsWithExclamation = fruits.map(fruit => fruit + '!');
console.log("Фрукты с восклицательным знаком:", fruitsWithExclamation); 
const resultString = fruitsWithExclamation.join(' | ');
console.log("Итоговая строка:", resultString); 

