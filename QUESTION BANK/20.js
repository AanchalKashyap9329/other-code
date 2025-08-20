// 31
// const input = require ("readline-sync");
// let n = input.question("Enter a n: ");
// let j = input.questionInt("Enter a number: ");


// let i = parseInt(input.question("Enter a number: ")); 

// let isPerfectSquare = false;  

// for (let i = 1; i <= n; i++){
//     if (i * i === n) { 
//         isPerfectSquare = true;
//           }
// }
// if(isPerfectSquare){
//     console.log("yes");
// }
// else{
//     console.log("no");
// }
// let i = 1;
// while(i<=n){
//     let j = 1;
//     while(j<=n){
//         console.log(i="*",j="*");
//         j++;
//     }
//     i++
// }
const input = require("readline-sync");
let n = input.questionInt("Enter a number: ");
let a=0;
for (let i = 1; i<n;i++){
    if(n%i==0){
        a+=i;
    }
    }
if(a==n){
    console.log("yes");
} else{
    console.log("no");
}
