/*"Write a program to take three numbers from the user and print the greater number of the three numbers. (Assume all three numbers are distinct)

Test Case1:
Input:
20
3
43
Output:
43"*/ 

const Input= require("readline-sync");
let a = Input.questionInt("Enter the first number");
let b = Input.questionInt("Enter the second number");
let c = Input.questionInt("Enter the third number");
let greatest;

// let max1,min1 ;`
// if(a>b){
//     max1=a;
//     min1=b;
// } else {
//     max1=b;
//     min1=a;
// } 
// if(c>max1){
//     max1=c;
    
// } else if (c<min1){
//     min1=c;
// }
// console.log(("maximum number is:",max1));
if(a>b&&a>c){
greatest=a;
}else if(b>a&&b>c){
    greatest=b;
}else{
    greatest=c;
}
console.log(greatest);