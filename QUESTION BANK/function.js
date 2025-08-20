// const input=require("readline-sync");
// let a = input.questionInt("Enter the number :");
// let b = input.questionInt("Enter the number :");


// const add = (a,b) => {
//     return a+b;
// }
// console.log(add(a,b));



// const add = (a,b) =>a+b;
// console.log(add(a,b));

// function add (a,b){
//     return a+b;
// }
// console.log(add(a,b));

// const makeperson = (firstname,lastname)=>
//     ({first:firstname,last:lastname});
//     console.log(makeperson("Aanchal","Kashyap"))








// const input = require ("readline-sync");
// let n = input.questionInt ("Enter the number :");

// let a=0;b=1;c=0;

//  while(c<n){
//     console.log(a);

//     let next=a+b;
//     a=b;
//     b=next;
//     c++;

//  }
// let x=0;
// let y=1

// for(let z=0;z<n;z++){
//     console.log(z);
//     let next= x+y;
//     x=y;
//     y=next;
    
// } console.log(x)


const input = require ("readline-sync");
function greet (){
    let name = input.question("enter the name  :");
    let language = input.question("enter the language :");
    if (language==="English"){
        console.log(language + "name is ",name );
    }else {
        console.log(language+ "name is",name)
    }
}

greet();






// const input= require("readline-sync");
// let n = input.questionInt("Enter the number:");


// function fibonacciseries(n){



// let a =0 ;   
// let b = 1;
// console.log(a);
// for(let c = 0;c< n;c++){
// let next=a+b;
// a=b;
// b=next;
// console.log(a);

// }
// }
// (fibonacciseries(4))




// Basic Questions
// Write a function to add two numbers.


// const input = require("readline-sync");
// let  a = input.questionInt("Enter the first number :");
// let  b = input.questionInt("Enter the second number :");
// function add (a,b){
//     return a+b;

// }
// console.log("Sum is:",add(a,b));

// const input = require("readline-sync");
// let
//  a = input.questionInt("Enter the first number :");
//  let b = input.questionInt("Enter the second number :");

//   function subtract (a,b){
//     return a-b;
//   }
// console.log("subtract is :", subtract(a,b));





// Write a function that returns the square of a number.
//  const input = require ("readline-sync");
//  let n = input.questionInt("Enter the number :");
//  function square(n){
//     return n*n;
//  }
//  console.log("square is :",square(n));


// check odd or even



// const input = require ("readline-sync");
// let n = input.questionInt("enter the number :");
// function  evenorodd(n){
  
//     if(n%2===0){
//         console.log("even");
//     }else{
//         console.log("odd");
//     }
// }
// evenorodd(n);


// Write a function that takes a name as input and prints "Hello, <name>!".

// const input = require ("readline-sync");
// let name = input.question("Enter the name :");
// function Name(name){
//     return "Hello" +" "+name;

// }console.log("Name with hello:",Name(name));

// Write a function to find the largest of two numbers.

// const input = require ("readline-sync");
// let a = input .questionInt("enter the number :");
// let b = input .questionInt("enter the number :");




// function findmax(a,b){

//     if (a>b){
//         console.log("maximum is :",a);
//     }else{
//         console.log("maximum is :",b);
//     }

// // }findmax(a,b);


// Write a function to find the factorial of a number.

// const input = require ("readline-sync");
// let n = input.questionInt("Enter the number :");
// function factorial(n){
//     let factor=1;
//     let i = 1;
//     while(i<=n){
//         i++;
//         factor *=i;
//     }
  
// console.log("factorial is :",factor);
// }

// factorial(n);


// Write a function that returns the sum of all elements in an array.
// const input = require ("readline-sync");
// let a = input.questionInt("Enter the first number  :");
// let b = input.questionInt("Enter the second  number  :");
// let c = input.questionInt("Enter the third number  :");
// let d = input.questionInt("Enter the fourth number  :");
// let e = input.questionInt("Enter the fifth number  :");

// function array (a,b,c,d,e){
//     let arr =[a,b,c,d,e];
//     let sum= 0;
//     for (let i = 0 ; i< arr.length; i++){
//         sum+= arr[i];
//     }

//     console.log("Sum is :",sum);
// }
// array(a,b,c,d,e);

// Write a function to reverse a string.

// // 

// const name = ()=>{
//     return "aanchal" ;
// };


// console.log(name());