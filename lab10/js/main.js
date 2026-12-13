// Завдання 1: Ромб із цифр
let n = Number(prompt("Завдання 1. Введіть розмір ромба n:"));

for (let i = 1; i <= n; i++) {
    let row = "";
    for (let s = 0; s < n - i; s++) {
        row += " ";
    }
    for (let j = 1; j <= i; j++) {
        row += j;
    }
    for (let j = i - 1; j >= 1; j--) {
        row += j;
    }
    console.log(row);
}

for (let i = n - 1; i >= 1; i--) {
    let row = "";
    for (let s = 0; s < n - i; s++) {
        row += " ";
    }
    for (let j = 1; j <= i; j++) {
        row += j;
    }
    for (let j = i - 1; j >= 1; j--) {
        row += j;
    }
    console.log(row);
}

// Завдання 2: Числовий ряд S = 1 + 1/2 + ... + 1/n
let count = Number(prompt("Завдання 2. Введіть n для ряду:"));
let sum = 0;
let series = "";

for (let i = 1; i <= count; i++) {
    sum += 1 / i;
    if (i === 1) {
        series += "1";
    } else {
        series += " + 1/" + i;
    }
}
console.log("Ряд: " + series);
console.log("Сума S = " + sum);

// Завдання 3: Вгадай число від 1 до 20
let secret = Math.floor(Math.random() * 20) + 1;
let guess;

do {
    guess = Number(prompt("Завдання 3. Вгадайте число від 1 до 20:"));
    if (guess < secret) {
        alert("Більше!");
    } else if (guess > secret) {
        alert("Менше!");
    } else {
        alert("Вітаю! Ви вгадали число " + secret);
    }
} while (guess !== secret);
