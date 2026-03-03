const text = "Создай строку с любым текстом. Выведи ее длину, версию в верхнем регистре и в нижнем регистре";
console.log("Длина строки:", text.length);
console.log("В верхнем регистре:", text.toUpperCase());
console.log("В нижнем регистре:", text.toLowerCase());

const textt = "JavaScript — это круто! Я учу JavaScript."
console.log("Есть ли 'JavaScript'?", textt.includes("JavaScript"));
console.log("Индекс первого вхождения:", textt.indexOf("JavaScript"));
console.log("Индекс последнего вхождения:", textt.lastIndexOf("JavaScript"));

const filename = "photo.jpg";
console.log("Начинается с 'photo'?", filename.startsWith("photo"));
console.log("Заканчивается на '.jpg'?", filename.endsWith(".jpg"));
console.log("Заканчивается на '.png'?", filename.endsWith(".png"));

const word = "TypeScript";
const substring = word.slice(4); 
console.log("Подстрока 'Script':", substring);
const date = "2024-03-15";
const [year, month, day] = date.split('-');
console.log("Год:", year);
console.log("Месяц:", month);
console.log("День:", day);

const sentence = "я люблю яблоки, яблоки вкусные";
const newSentence = sentence.replaceAll("яблоки", "бананы");
console.log("После замены:", newSentence); // продаю людей, бананы. шучу.. не бананы..

const userInput = " admin ";
const trimmed = userInput.trim();
console.log("До удаления пробелов:", `"${userInput}"`);
console.log("После удаления пробелов:", `"${trimmed}"`);

const str1 = "apple";
const str2 = "banana";
console.log(`"${str1}" < "${str2}":`, str1 < str2);
console.log(`"${str1}" > "${str2}":`, str1 > str2);


const stars = "*".repeat(10);
console.log("10 звёздочек:", stars);


const wordd = "typescript";
const capitalized = wordd.charAt(0).toUpperCase() + wordd.slice(1);
console.log("Слово с заглавной буквы:", capitalized);