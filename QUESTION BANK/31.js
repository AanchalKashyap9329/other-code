
// 40



const input=require("readline-sync");
let a= input.questionInt("Enter the number :");
let b = input.questionInt("Enter the number :");
let c = input.questionInt("Enter the number :");
let d = input.questionInt("Enter the number :");
let e = input.questionInt("Enter the number :");
let f = input.questionInt("Enter the number :");

let max=a;
let min=a;

if(b>max) max=b;
if(b<min)min=b;


if(c>max) max=c;
if(c<min) min=c;

if(d>max) max=d;
if(d<min) min=d;

if(e>max) max=e;
if(e<min) min=e;

if(f>max) max=f;
if(f<min) min=f;

console.log(max);
console.log(min);