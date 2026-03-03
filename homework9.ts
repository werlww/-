type ID = string | number;
const id1: ID = "abc123";
const id2: ID = 456;


type DayOfWeek = "пн" | "вт" | "ср" | "чт" | "пт" | "сб" | "вс";
const today: DayOfWeek = "ср";


type Person = {
    name: string;
    age: number;
    city: string;
};
const person: Person = { name: "Анна", age: 30, city: "Москва" };
console.log(person);


type Car = {
    brand: string;
    model: string;
    year?: number;
};
const car1: Car = { brand: "Toyota", model: "Camry", year: 2020 };
const car2: Car = { brand: "Honda", model: "Civic" };


const settings = {
    theme: "dark",
    fontSize: 14,
    language: "ru"
};
type SettingsType = typeof settings;
const newSettings: SettingsType = { theme: "light", fontSize: 16, language: "en" };


type PersonKeys = keyof Person;
const key: PersonKeys = "age";


const directions = ["north", "south", "east", "west"] as const;
type Direction = typeof directions[number];
function move(direction: Direction) {
    console.log(`Moving ${direction}`);
}
move("north");


type Color = string | { r: number; g: number; b: number };
const color = {
    primary: "red",
    accent: { r: 255, g: 165, b: 0 }
} satisfies { [key: string]: Color };


type Config = {
    readonly apiUrl: string;
    readonly timeout: number;
    readonly debug: boolean;
};
const config: Config = {
    apiUrl: "https://api.example.com",
    timeout: 5000,
    debug: true
};


function reverseArray<T>(arr: T[]): T[] {
    return [...arr].reverse();
}
const reversedNumbers = reverseArray([1, 2, 3]);
const reversedStrings = reverseArray(["a", "b", "c"]);
type Pair<T, U> = {
    first: T;
    second: U;
    };
const pair: Pair<string, number> = { first: "hello", second: 42 };
