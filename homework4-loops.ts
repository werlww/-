for (let i = 1; i <= 30; i++) {
    if (i % 3 === 0) {
        console.log(i);
    }
}

let factorial = 1;
let i = 1;
while (i <= 10) {
    factorial *= i;
    i++;
}
console.log("факториал 10:", factorial);

let randomNum;
let attempts = 0;
do {
    randomNum = Math.floor(Math.random() * 10) + 1;
    attempts++;
    console.log(`попытка ${attempts}: выпало ${randomNum}`);
} while (randomNum !== 7);
console.log(`число 7 выпало на ${attempts}-й попытке`);

let sum = 0;
let number = 1;
for (; number <= 50; number++) {
    sum += number;
    if (sum > 100) {
        break;
    }
}
console.log(`сумма превысила 100 на числе: ${number}`);
console.log(`итоговая сумма: ${sum}`);

for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) {
        continue;
    }
    console.log(i);
}

for (let i = 3; i <= 6; i++) {
    for (let j = 3; j <= 6; j++) {
        console.log(`${i} × ${j} = ${i * j}`);
    }
    console.log('---'); 
}

for (let i = 5; i >= 1; i--) {
    let line = '';
    for (let j = 0; j < i; j++) {
        line += '*';
    }
    console.log(line);
}
