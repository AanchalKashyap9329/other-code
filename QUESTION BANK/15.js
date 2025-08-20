




/*"Write a program to take four numbers from the user and print the greater number of the four numbers. (assume all the numbers are distinct).

Test Case1:
Input:
98
13
29
58
Output:
98"*/


const Input = require ("readline-sync");
let num1= Input.questionInt("enter the integer :");
let num2 = Input.questionInt("enter the integer :");
let num3 = Input.questionInt("enter the integer :");
let num4 = Input.questionInt("enter the integer :");
let greatest;
if(num1>num2&&num1>num3&&num1>num4){
  greatest=num1;
} else if(num2>num1&&num2>num3&&num2>num4){
  greatest=num2;
}else if(num3>num1&&num3>num2&&num3>num4){
  greatest=num3;
}else{
  greatest=num4;
} 
console.log(greatest);

