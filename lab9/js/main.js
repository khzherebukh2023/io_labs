console.log(numVar);
var numVar = 10;

let numLet = 20;

const numConst = 30;

function checkVisibility() {
    if (true) {
        var first = 5;
        let second = 10;
        const third = 15;
    }
    console.log(first);
}
checkVisibility();

console.log(5 + "5");
console.log("5" - 2);
console.log(true + false);
console.log(null + 1);
console.log(undefined + 1);
console.log(0 == false);
console.log(0 === false);

const user = {
    name: "John",
    age: 30
};
user.age = 31;
user.city = "New York";
console.log(user);

Object.freeze(user);
user.name = "Bob";
console.log(user);

function checkType(val) {
    let typeResult = typeof val;
    return typeResult;
}

console.log(checkType(10));
console.log(checkType("Hello"));
console.log(checkType(null));
