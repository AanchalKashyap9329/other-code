// 30
const input=require("readline-sync");
let n = input.questionInt("Enter the number:");
 let sum=0;
 while(n>0){
    a=n%10;
    sum+=a;
    n=(Math.floor(n/10));

 }
    console.log(sum);