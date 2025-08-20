// 32

const input = require("readline-sync");
let n = input.questionInt("Enter the number:");
let b = 0;

while (n > 0) {
    let a = n % 10;
    b = b * 10 + a;
    n = Math.floor(n / 10);

}
console.log(b);
