console.log("старт");
setTimeout(() => {
  console.log("прошло 2 секунды");
  setTimeout(() => {
    console.log("и еще одна");
  }, 1000);
}, 2000);

function delayedMessage(message: string, delay: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(message);
    }, delay);
  });
}

async function testDelayedMessage() {
  const result = await delayedMessage("какой-то текст из Promise", 2000);
  console.log(result);
}
testDelayedMessage();

function stepA() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("StepA завершен"), 1000);
  });
}
function stepB() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("StepB завершен"), 1000);
  });
}
function stepC() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("StepC завершен"), 1000);
  });
}
async function executeSteps() {
  const resultA = await stepA();
  console.log(resultA); 
  const resultB = await stepB();
  console.log(resultB);
  const resultC = await stepC();
  console.log(resultC);
}
executeSteps();

function task1() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("задача 1 завершена"), 1000);
  });
}
function task2() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("задача 2 завершена"), 2000);
  });
}
function task3() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("задача 3 завершена"), 3000);
  });
}
async function runParallelTasks() {
  console.time("время выполнения Promise.all");
  const results = await Promise.all([task1(), task2(), task3()]);
  console.timeEnd("Время выполнения Promise.all");
  console.log("результаты:", results);
}
runParallelTasks();

async function loadUserWithPosts(userId: number) {
  const user = await new Promise<{id: number; name: string; email: string}>((resolve) => {
    setTimeout(() => {
      resolve({
        id: userId,
        name: `пользователь ${userId}`, 
        email: `user${userId}@example.com`
      });
    }, 1000);
  });
  const posts = await new Promise<
    {id: number; title: string; body: string}[]
  >((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "пост 1", body: "содержание поста 1" },
        { id: 2, title: "пост 2", body: "содержание поста 2" }
      ]);
    }, 1000);
  });

  return {
    user: user,
    posts: posts
  };
}

async function main() {
  try {
    const data = await loadUserWithPosts(123);
    console.log("данные пользователя и постов:", data);
  } catch (error) {
    console.error("ошибка:", error);
  }
}

main()