
let secretNumber: number = 7;
let guess: number = 5; 

if (guess === secretNumber) {
    console.log("ты победил");
} else {
    console.log("попробуй еще");
}


let purchaseAmount: number = 6000; 
let finalAmount: number;

if (purchaseAmount > 5000) {
    finalAmount = purchaseAmount * 0.9; 
} else {
    finalAmount = purchaseAmount; 
}
console.log(`Итоговая сумма: ${finalAmount} руб.`);


let age: number = 25; 
if (age < 12) {
    console.log("Ребенок");
} else if (age >= 12 && age <= 17) {
    console.log("Подросток");
} else if (age >= 18 && age <= 60) {
    console.log("Взрослый");
} else {
    console.log("Пенсионер");
}


let correctLogin: string = "admin";
let correctPassword: string = "12345";
let userLogin: string = "admin"; 
let userPassword: string = "12345"; 
if (userLogin !== correctLogin) {
    console.log("Пользователь не найден");
} else if (userPassword !== correctPassword) {
    console.log("Неверный пароль");
} else {
    console.log("Добро пожаловать!");
}


let number: number = 17;
let parity: string = (number % 2 === 0) ? "четное" : "нечетное";
console.log(`Число ${number} — ${parity}`);
let dayNumber: number = 3; 
switch (dayNumber) {
    case 1:
        console.log("Понедельник");
        break;
    case 2:
        console.log("Вторник");
        break;
    case 3:
        console.log("Среда");
        break;
    case 4:
        console.log("Четверг");
        break;
    case 5:
        console.log("Пятница");
        break;
    case 6:
    case 7:
        console.log("Выходной");
        break;
    default:
        console.log("Некорректный номер дня");
        break;
}
