const numbers1 = [2, 5, 8, 11, 14];
const multipliedNumbers = numbers1.map(num => num * 3);
const strings1 = ['привет', 'мир', 'typescript'];
const upperCaseStrings = strings1.map(str => str.toUpperCase());

const numbers2 = [15, 22, 8, 31, 12, 47, 19];
const evenNumbers = numbers2.filter(num => num % 2 === 0);
const animals = ['кот', 'собака', 'хомяк', 'слон', 'тигр'];
const longAnimals = animals.filter(animal => animal.length > 3);
const fruits = ['яблоко', 'банан', 'апельсин', 'киви', 'груша'];
const fruitsWithA = fruits.filter(fruit => fruit.includes('а'));


const numbers3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const evenMultiplied = numbers3.filter(num => num % 2 === 0).map(num => num * 10);
const fruitsEng = ['apple', 'banana', 'cherry', 'date', 'elderberry'];
const longUpperFruits = fruitsEng.filter(fruit => fruit.length > 5).map(fruit => fruit.toUpperCase());


const sumArray = [23, 45, 12, 67, 34];
const sum = sumArray.reduce((acc, num) => acc + num, 0);
const productArray = [1, 2, 3, 4, 5];
const product = productArray.reduce((acc, num) => acc * num, 1);
const maxArray = [42, 17, 85, 23, 91, 36];
const max = maxArray.reduce((acc, num) => Math.max(acc, num), 0);
const minArray = [42, 17, 85, 23, 91, 36];
const min = minArray.reduce((acc, num) => Math.min(acc, num), Infinity);
const evenOddArray = [42, 17, 85, 23, 91, 36];
const evenOddCount = evenOddArray.reduce((acc, num) => {
    acc[num % 2 === 0 ? 'even' : 'odd'] += 1;
    return acc;
}, { even: 0, odd: 0 });


const chainArray = [5, 12, 8, 130, 44, 67, 23, 9];
const chainResult = chainArray
    .filter(num => num > 10)
    .map(num => num * 2)
    .filter(num => num > 50)
    .map(num => `Результат: ${num}`);
const avgArray = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const average = avgArray.reduce((acc, num) => acc + num, 0) / avgArray.length;

const words = ['кот', 'собака', 'хомяк', 'попугай', 'рыбка'];
const totalLetters = words.reduce((acc, word) => acc + word.length, 0);
const longestWord = words.reduce((acc, word) => word.length > acc.length ? word : acc, '');
const wordsWithLength = words.map(word => `${word} (${word.length})`);
