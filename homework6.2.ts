function parseJSON(jsonString: string): object | null {
    try {
        const result = JSON.parse(jsonString);
        return result;
    } catch (error) {
        if (error instanceof Error) {
            console.log(`Ошибка парсинга JSON: ${error.message}`);
        }
        return null;
    }
}

function checkAge(age: number): boolean {
    if (age < 0) {
        throw new Error('Возраст не может быть отрицательным');
    }
    if (age > 150) {
        throw new Error('Некорректный возраст');
    }
    return true;
}

console.log('Тестирование checkAge:');
try {
    console.log(checkAge(25));
} catch (error) {
    if (error instanceof Error) console.error(error.message);
}

try {
    console.log(checkAge(-5));
} catch (error) {
    if (error instanceof Error) console.error(error.message);
}

try {
    console.log(checkAge(200));
} catch (error) {
    if (error instanceof Error) console.error(error.message);
}

function divideWithLog(a: number, b: number): number | null {
    try {
        if (b === 0) {
            throw new Error('Деление на ноль');
        }
        const result = a / b;
        console.log(`Результат деления: ${result}`);
        return result;
    } catch (error) {
        if (error instanceof Error) {
            console.error(`Ошибка: ${error.message}`);
        }
        return null;
    } finally {
        console.log('Операция завершена');
    }
}

console.log('\nТестирование divideWithLog:');
divideWithLog(10, 2);
divideWithLog(10, 0);

function randomSuccess(): Promise<string> {
    return new Promise((resolve, reject) => {
        const success = Math.random() < 0.7;
        setTimeout(() => {
            if (success) {
                resolve('Успех');
            } else {
                reject(new Error('Неудача'));
            }
        }, 100);
    });
}

async function testRandomSuccess() {
    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < 5; i++) {
        try {
            const result = await randomSuccess();
            console.log(result);
            successCount++;
        } catch (error) {
            if (error instanceof Error) {
                console.error(error.message);
            }
            errorCount++;
        }
    }

    console.log(`\nИтого: успехов — ${successCount}, ошибок — ${errorCount}`);
}

console.log('\nТестирование randomSuccess:');
testRandomSuccess();

function step1(): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(5), 1000);
    });
}

function step2(num: number): Promise<number> {
    return new Promise((resolve) => {
        setTimeout(() => resolve(num * 2), 1000);
    });
}

function step3(num: number): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (num > 10) {
                resolve(`Число ${num} больше 10 — успех!`);
            } else {
                reject(new Error('Слишком мало'));
            }
        }, 1000);
    });
}

async function executeSteps() {
    try {
        const step1Result = await step1();
        const step2Result = await step2(step1Result);
        console.log(`Шаг 2: умножили на 2, получили ${step2Result}`);
        const step3Result = await step3(step2Result);
        console.log(`Шаг 3: ${step3Result}`);
    } catch (error) {
        if (error instanceof Error) {
            console.error(`Ошибка на одном из шагов: ${error.message}`);
        }
    }
}

console.log('\nВыполнение последовательных шагов:');
executeSteps();

async function executeStepsWithMultipleTryCatch(): Promise<string | number | null> {
    let step1Result: number;
    let step2Result: number;

    try {
        step1Result = await step1();
        console.log(`Шаг 1: получено число ${step1Result}`);
    } catch (error) {
        if (error instanceof Error) {
            console.error(`Ошибка в шаге 1: ${error.message}`);
        }
        return null;
    }

    try {
        step2Result = await step2(step1Result);
    } catch (error) {
        if (error instanceof Error) {
            console.

error(`Ошибка в шаге 2: ${error.message}`);
        }
        return step1Result;
    }

    try {
        const step3Result = await step3(step2Result);
        console.log(`Шаг 3: ${step3Result}`);
        return step3Result;
    } catch (error) {
        if (error instanceof Error) {
            console.error(`Ошибка в шаге 3: ${error.message}`);
        }
        return step2Result;
    }
}

console.log('\nВыполнение шагов с отдельными try/catch:');
executeStepsWithMultipleTryCatch().then(result => {
    console.log('Финальный результат:', result);
});