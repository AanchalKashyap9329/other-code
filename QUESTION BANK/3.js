/*
"Write a program to take two values from the user and swap them. 

Hint: You can use a third variable.

Test Case1:
Input:
12
4
Output:
4
12

Test Case2:
Input:
99
45
Output:
45
99"
*/



const input= require('readline-sync');
let a= input.question('enter the number');
let b= input.question('enter the number');
let c ;

c=a
a=b
b=c

console.log(a);

console.log(b);