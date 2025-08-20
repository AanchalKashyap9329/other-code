// 31

 const input= require("readline-sync");
 let n = input.questionInt("Enter a number: ");
 let i = 1;
 while(i<=n){
    if(i*i==n){
        console.log("yes");
        break;
    }
    i++;

    
 } 
 
 if(i*i>n){
    console.log("no");

 }