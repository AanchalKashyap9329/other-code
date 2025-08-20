

// 41. Write a program to find the second largest number .

const input=require("readline-sync");
let a =input.questionInt("Enter the number :");
let b =input.questionInt("Enter the number :");
let c =input.questionInt("Enter the number :");
let d =input.questionInt("Enter the number :");
let e =input.questionInt("Enter the number :");
let f =input.questionInt("Enter the number :");


let secondMax=a;
if(b>secondMax && b>a) secondMax=b;
if(c<secondMax && c>a) secondMax=c;
if(d<secondMax && d>a) secondMax=d;
if(e<secondMax && e>a) secondMax=e;
if(f<secondMax && f>a) secondMax=f;

console.log(secondMax);