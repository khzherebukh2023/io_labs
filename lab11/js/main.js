function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}
console.log("Сума від 1 до 5:", calculateSum(5));

const multiply = function(a, b) {
    return a * b;
};
console.log("Множення 4 * 6:", multiply(4, 6));

const power = (a, b) => Math.pow(a, b);
console.log("2 у степені 3:", power(2, 3));

function harmonicSeries(n) {
    if (n === 1) {
        return 1;
    }
    return 1 / n + harmonicSeries(n - 1);
}
console.log("Гармонічний ряд (n=4):", harmonicSeries(4));

function createMultiplier(multiplier) {
    return function(num) {
        return num * multiplier;
    };
}
const double = createMultiplier(2);
console.log("Подвоєння 7:", double(7));

function processSet(set, callback) {
    for (let item of set) {
        callback(item);
    }
}
const mySet = new Set([1, 2, 3, 4]);
processSet(mySet, (el) => console.log("Елемент Set:", el * 10));
