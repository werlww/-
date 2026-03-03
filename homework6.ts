function sum(a: number, b: number): number {
    return a + b;
}
function isPositive(num: number): boolean {
    return num > 0;
}
function getLength(str: string): number {
    return str.length;
}

function max(a: number, b: number): number {
    return a > b ? a : b;
}
function canVote(age: number): boolean {
    return age >= 18;
}

function sumArray(arr: number[]): number {
    return arr.reduce(function(sum, num) {
        return sum + num;
    }, 0);
}
function getLongWords(words: string[]): string[] {
    return words.filter(function(word) {
        return word.length > 5;
    });
}
function doubleNumbers(numbers: number[]): number[] {
    return numbers.map(function(num) {
        return num * 2;
    });
}

function greet(name: string, title?: string): string {
    if (title) {
        return `Привет, ${title} ${name}!`;
    } else {
        return `Привет, ${name}!`;
    }
}

function calculatePrice(price: number, discount: number = 0): number {
    return price - (price * discount / 100);
}

const numbers: number[] = [1, 2, 3, 4, 5];
numbers.forEach((num: number) => {
    console.log(num);
});
const multiplyByThree: (num: number) => number = (num: number): number => num * 3;


function analyzeArray(arr: number[]): string {
    if (arr.length === 0) return "Массив пуст";
    const sum: number = arr.reduce((a, b) => a + b, 0);
    const average: number = sum / arr.length;
    const min: number = Math.min(...arr);
    const max: number = Math.max(...arr);
    return `Сумма: ${sum}, Среднее: ${average.toFixed(2)}, Минимум: ${min}, Максимум: ${max}`;
}