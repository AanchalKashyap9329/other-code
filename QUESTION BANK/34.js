
// 43 fibonacci series







const input = require("readline-sync");
let n = input.questionInt("Enter the n:");




 let a=0;b=1;c=0;

 while(c<n){
    console.log(a);

    let next=a+b;
    a=b;
    b=next;
    c++;
 }

























