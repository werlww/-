const film: Film = {
    title: 'Интерстеллар',
    year: 2014,
    rating: 8.5
};
console.log(film.title, film.year, film.rating);
interface Film {
    title: string;
    year: number;
    rating: number;
    director?: string;
}
film.year = 2023;
film.director = 'Кристофер Нолан';
console.log(film);

const person = {
    name: 'Алексей',
    age: 30,
    address: {
        city: 'Санкт-Петербург',
        street: 'Невский проспект'
    }
};
console.log(person.address.city);

const obj = { name: 'Анна', age: 25, city: 'Москва' };

Object.entries(obj).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});

const obj1 = { a: 1, b: 2, c: 3 };
const obj1Copy = { ...obj1 };

obj1Copy.b = 5;

console.log('Оригинал:', obj1);
console.log('Копия:', obj1Copy);

const personData = { name: 'Иван', age: 25 };
const contactData = { email: 'ivan@example.com', phone: '+71234567890' };

const profile = { ...personData, ...contactData };
console.log(profile);

const user = { name: 'Иван', age: 25, city: 'Москва' };
const updatedUser = { ...user, city: 'СПб' };
console.log(updatedUser);

const students = [
    { name: 'Анна', grade: 4.5 },
    { name: 'Борис', grade: 3.8 },
    { name: 'Виктория', grade: 5.0 }
];

const names = students.map(student => student.name);
console.log('Имена студентов:', names);

const highGradeStudents = students.filter(student => student.grade > 4);
console.log('Студенты с оценкой выше 4:', highGradeStudents);

const averageGrade =
    students.reduce((sum, student) => sum + student.grade, 0) / students.length;

console.log('Средняя оценка:', averageGrade);