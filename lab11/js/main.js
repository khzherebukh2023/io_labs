// Завдання 1: Іменована функція суми від 1 до n
function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log("Сума від 1 до 5:", calculateSum(5));

// Завдання 2: Функціональний вираз для множення
const multiply = function(a, b) {
    return a * b;
};
console.log("Множення 4 * 6:", multiply(4, 6));

// Завдання 3: Стрілкова функція піднесення до степеня
const power = (a, b) => Math.pow(a, b);
console.log("2 у степені 3:", power(2, 3));

// Завдання 4: Рекурсивна функція гармонічного ряду
function harmonicSeries(n) {
    if (n === 1) {
        return 1;
    }
    return 1 / n + harmonicSeries(n - 1);
}
console.log("Гармонічний ряд (n=4):", harmonicSeries(4));

// Завдання 5: Замикання-множник
function createMultiplier(multiplier) {
    return function(num) {
        return num * multiplier;
    };
}
const double = createMultiplier(2);
console.log("Подвоєння 7:", double(7));

// Завдання 6*: Обробка Set через колбек
function processSet(set, callback) {
    for (let item of set) {
        callback(item);
    }
}
const mySet = new Set([1, 2, 3, 4]);
processSet(mySet, (el) => console.log("Елемент Set:", el * 10));
