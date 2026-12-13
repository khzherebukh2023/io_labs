/* Завдання 1: Hoisting */
console.log(numVar); // undefined — var піднімається, але ще не має значення
var numVar = 10;

// console.log(numLet); // Помилка ReferenceError (тимчасова мертва зона для let)
let numLet = 20;

// console.log(numConst); // Помилка ReferenceError (аналогічно для const)
const numConst = 30;

/* Завдання 2: Область видимості */
function checkVisibility() {
    if (true) {
        var first = 5;
        let second = 10;
        const third = 15;
    }
    console.log(first); // 5 — доступна в усій функції
    // console.log(second); // ReferenceError — не існує поза блоком {}
    // console.log(third); // ReferenceError — не існує поза блоком {}
}
checkVisibility();

/* Завдання 3: Приведення типів */
console.log(5 + "5"); // "55" — склеювання рядків
console.log("5" - 2); // 3 — віднімання переводить рядок у число
console.log(true + false); // 1 — 1 + 0
console.log(null + 1); // 1 — 0 + 1
console.log(undefined + 1); // NaN — нечисловий результат
console.log(0 == false); // true — типи приводяться до одного
console.log(0 === false); // false — типи різні (number і boolean)

/* Завдання 4: Робота з const та Object.freeze */
const user = {
    name: "John",
    age: 30
};
user.age = 31;
user.city = "New York";
console.log(user); // Об'єкт оновився, бо const блокує лише саме посилання

// user = { name: "Alice", age: 25 }; // Не спрацює, буде TypeError

Object.freeze(user);
user.name = "Bob"; // Не зміниться після заморозки
console.log(user);

/* Завдання 5: Визначення типу */
function checkType(val) {
    let typeResult = typeof val;
    return typeResult;
}

console.log(checkType(10)); // "number"
console.log(checkType("Hello")); // "string"
console.log(checkType(null)); // "object"
