/*"Write a program to take two inputs from the user and swap them without using a temporary or third variable.

Test Case1:
Input:
2
3
Output:
3
2
"
*/



const input = require ('readline-sync');
let a = input.questionInt ('enter the number');
let b = input.questionInt('enter the number');
  a= a+b;
 b=a-b;
 a=a-b;
 console.log(a);
 console.log(b);