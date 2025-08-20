


// 29



const input=require("readline-sync");
let n=input.questionInt("Enter the number:");
let count=0;


while(n>0){
    n%10;
    count=count+1;
    n=(Math.floor(n/10));
}console.log(count);