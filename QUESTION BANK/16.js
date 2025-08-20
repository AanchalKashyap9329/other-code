// /*"Wr"ite a program to take a year from the user and output whether a given year is a leap year or not.

// Note: A year is said to be a leap year if it is either divisible by 400 or it should be divisible by 4 and not by 100.

// Test Case1:
// Input:
// 1800
// Output:
// No

// Test Case2:
// Input:
// 2000
// Output:
// Yes

// Test Case3:
// Input:
// 2024
// Output:
// Yes"*/

// // const input= require ("readline-sync");
// // let n =  input.questionInt("Enter the year :");
// // if(n%400===0){
// //     console.log("yes");
// // }else if(n%100===0){
// //   console.log("no");
// // }  else if(n%4===0){
// //   console.log("yes");
// // }else{
// //   console.log("no");
// // }

// /*17."Write a program to take 3 numbers from the user and output the second max of 3 numbers.
// (First, do it in the normal way then do it by using 3 comparisons)

// Test Case1:
// Input:
// 5
// 4
// 6
// Output:
// 5"*/
// // const input = require ("readline-sync");
// // let a = input.questionInt ("Enter the number :");
// // let b = input.questionInt ("Enter the number");
// // let c = input .questionInt ("Enter the nummber:");

// // let greatest,secondmax;
// // // if(a>=b&&a>=c){
// //     greatest=a;
// // }else if (b>=a&&b>=c){
// //     greatest=b;
// // }else{
// //     greatest=c;
// // }


// // if(a===greatest){
// //     if(b>=c){
// //         secondmax=b;
// //     }else{
// //         secondmax=c;
// //     }
// // }else if (b===greatest){
// //     if(a>=c){
// //         secondmax=a;
// //     }else{
// //         secondmax=c;
// //     }
// // }else{
// //     if(c===greatest){
// //         if(a>=b){
// //             secondmax=a;
// //         }else{
// //             secondmax=b;
// //         }
// //     }
// // }
// // console.log(secondmax);

// /*18. "Write a program to take the basic salary of an employee and calculate its Gross salary according to the following: (Gross salary is the sum of basic salary, HRA, and DRA)
// Basic Salary <= 10000 : HRA = 20%, DA = 80%
// Basic Salary <= 20000 : HRA = 25%, DA = 90%
// Basic Salary > 20000 : HRA = 30%, DA = 95%

// Test Case1:
// Input:m, 
// 17000
// Output:
// 36550
// Explanation:
// Since the basic salary lies in the bracket 10000 <= basic salary <= 20000, the HRA equals 25% of the salary = 4250, and the DRA equals 90% of the basic salary = 15300. Hence the total salary is 17000+15300+4250 = 36550
// "*/
// // const input=require("readline-sync");
// // let salary = input.questionInt("Enter the salary :")
// // let hra,da,totalsalary;
// // if(salary<=10000){
// //     hra=salary*20/100;
// //     da=salary*80/100;
// // }else if(salary<=20000){
// //     hra=salary*25/100;
// //     da=salary*90/100;
// // }else {
// //     hra=salary*30/100;
// //     da=salary*30/100;
// // }
// // totalsalary=salary+hra+da;

// // console.log(totalsalary);


// /*  19."Write a program  to input electricity unit charges and calculate the total electricity bill according to the given condition:
// For the first 50 units Rs. 0.50/unit
// For the next 100 units Rs. 0.75/unit
// For the next 100 units Rs. 1.20/unit
// For units above 250 Rs. 1.50/unit
// An additional surcharge of 20% is added to the bill

// Test Case1:
// Input:
// 200
// Output:
// 192
// "*/

// // const input=require ("readline-sync");
// // let a= input.questionInt("Enter The Units");
// // const input = require ("readline-sync");
// // let a = input.questionInt ("Enter the units");





// // let srt = "enter the number"
// // let a = srt.length();

// // console.log(a);


// // const input = require ("readline-sync");
// // let a = input.questionInt("Enter the number");
// // let thought=[1,2,3,4,5];
// // let chosen=[1,2,3,4,5];
// // if(thought===chosen){
// //     console.log(win);
// // }else{
// //     console.log(loose);
// // let units = input.questionInt("Enter the units: ");
// // let bill = 0;

// // if (units <= 50) {
// //   bill = units * 0.50;
// // } else if (units <= 150) {
// //   bill = 50 * 0.50 + (units - 50) * 0.75;
// // } else if (units <= 250) {
// //   bill = 50 * 0.50 + 100 * 0.75 + (units - 150) * 1.20;
// // } else {
// //   bill = 50 * 0.50 + 100 * 0.75 + 100 * 1.20 + (units - 250) * 1.50;
// // }

// // bill += bill * 0.20; // Adding 20% surcharge

// // console.log("Total electricity bill: " + bill);

// /*chatgpt 1 question*/



// // for(let i=0;i<10;i++){
// //     console.log(i);
// // }
// // for (let i =1;i<=3;i++) {
// //    for (let j=1;j<=3;j++) {
// //     console.log(i*j);
// //    }
// // }

// // const input= require ("readline-sync");
// // let a = input.question("Enter then name:");
// // console.log(a);
// // const input = require ("readline-sync");
// // let a = input.questionInt("Enter the number :");
// // let b= input.questionInt("Enter the number :");
// // let c = input.questionInt("Enter the number :");
// //  let addition ,multiply;
// //  addition=a+b+c;
// //  multiply=a*b*c;
// //  console.log(addition);
// //  console.log(multiply);
// // const input = require ("readline-sync");
// // let a = input.questionInt("Enter the number :");
// // let b = input.questionInt("Enter the number :");
// //  if(a>b){
// //    console.log(a);
// //  }else{
// //    console.log(b);
// //  }
// // const input = require ("readline-sync");  
// // let a = input.questionInt("Enter the number :");
// // let b= input.questionInt("Enter the number:");
// // let c = input.questionInt("Enter the number:");

// // let greatest;
// // if(a>b&&a>c){
// //   greatest=a; 
// // }else{
// //    if(b>a&&b>c){
// //       greatest=b;
// //    }else{
// //      greatest=c;
// //    }
// // }
// // console.log(greatest);


// // if(a > b && a > c){
// //    console.log(a);
// // }else if(b > a && b > c){
// //    console.log(b);
// // }else{
// //    console.log(c);
// // }

// // const input =require("readline-sync");
// // let a = input.questionInt("Enter the number:");
// // let b= input.questionInt("Enter the number:");
// // let c= input.questionInt("Enter the number:");
// // let d= input.questionInt("Enter the number:");
// // let e= input.questionInt("Enter the number:");
// // if(a>b && a>c &&a>d &&a>e){
// //    console.log(a);
// // }else if(b>a && b>c && b>d && b>e){
// //    console.log(b);
// // }else if(c>a && c>b && c>d && c>e){
// //    console.log(c);

// // }else if(d>a && d>b && d>c && d>e){
// //    console.log(d);
// // }else{
// //    console.log(e);

// // }
// //  const input =require ("readline-sync");
// //  let a = input.questionInt("Enter the number:");
// //  let b = input.questionInt("Enter the number:");
// //  let c= input.questionInt("Enter the number:");
// //  let d = input.questionInt("Enter the number:");

// //  if((a>b && a>c && a<d)||(a>b && a<c && a>d)||(a<b && a>c && a>d)) {
// //       console.log(a);
// //  } else if((b>a && b>c && b<d)||(b>a && b<c && b>d)||(b<a && b>c && b>d)){
// //    console.log(b);
// //  }else if((c>a && c>b && c<d)||(c>a && c<b && c>d)||(c<a && c>b && c>d)){
// //    console.log(c);
// //  }else{
// //    console.log(d);
// //  }

// // const input = require('readline-sync');
// // let a =input.questionInt("Enter the number:");
// // let b=input.questionInt("Enter the number:");
// // let c=input.questionInt("Enter the number:");
// // let d =input.questionInt("Enter the number:");
// // let e =input.questionInt("Enter the number:");
// // let f =input.questionInt("Enter the number:");
// // if((a<b && a<c && a<d && a<e && a>f) ||(a<b && a<c && a<d && a>e && a<f) ||(a<b && a<b && a<c && a>d && a<e && a<f) || (a<b && a>c && a<d && a<e && a<f)||(a>b && a<c && a<d && a<e && a<f)){
// //    console.log(a);
// // }else if((b<a && b<c &&b<d && b<e  && b>f) ||(b<a && b<c && b<d && b>e && b<f) ||(b<a && b<c && b>d && b<e && b<f) || (b<a && b>c && b<d && b<e && b<f) || (b>a && b<c && b<d && b<e && b<f)){
// //    console.log(b);
// // }else if((c<a && c<b && c<d && c<e && c>f) ||(c<a && c<b && c<d && c>e && c<f)|| (c<a && c<b && c>d && c<e && c<f) || (c<a && c>b && c<d && c<e && c<f) || (c>a && c<b && c<d && c<e && c<f)){
// //    console.log(c);
// // }else if(( d>a && d>b && d>c && d>e && d<f) || (d>a && d>b && d>c && d<e && d>f) || (d>a && d>b && d<c && d>e && d>f) ||(d>a && d<b && d>c && d>e && d>f) ||(d<a && d>b && d>c && d>e && d>f)){
// //    console.log(d);
// // }else if(( e<a && e<b && e<c && e<d && e>f) ||(e<a && e<b && e<c && e>d && e<f) ||(e<a && e<b && e>c && e<d && e<f) ||(e<a && e>b && e<c && e<d && e<f) ||(e>a && e<b && e<c && e<d && e<f)){
// //    console.log(e);
// // }else{
// //    console.log(f);
// // }

// // const input = require("readline-sync");
// // let a = input.questionInt("Enter the number:");
// // let b = input.questionInt("Enter the number:");
// // let c = input.questionInt("Enter the number:");
// // let d  = input.questionInt("Enter the number:");
// // let e  = input.questionInt("Enter the number:");
// // if((a>b && a>c && a<d &&a<e) || (a>c&& a>d && a<b && a<e) || (a>b && a>d && a<c && a<e) || (a<b && a<d && a>c && a>e)){ 
// //     console.log(a);
// // }    else if((b>a && b>c && b<d && b<e) || (b<a && b<c && b>d && b>e) || (b>a && b>d && b>c && b>e) || (b<a && b<d && b>c && b>e )){
// //     console.log(b);
// // }else if((c>a && c>b && c<d && c<e) || (c<a && c<b && c>d && c>e) || (c>a && c>d && c<b && c<e) || (c<a && c<d && c>b && c>e)){
// //     console.log(c);

// // }else if((d>a && d>b && d<c && d<e) || (d<a && d<b && d>c && d>e) || (d>a && d>c && d<b && d<e) || (d<a && d<c && d>b && d>e)){
// //     console.log(d);
// // }else{
// //     console.log(e);
// // }
// /*"Write a program to take 4 numbers from the user and output the second max of these 4 numbers.

// Test Case1:
// Input:
// 5
// 4
// 6
// 7
// Output:
// 6
// "/*/
// // const input=require("readline-sync");
// // let a = input.questionInt("Enter the number:");
// // let b = input.questionInt("Enter the number:");
// // let c = input.questionInt("Enter the number:");
// // let d = input.questionInt("Enter the number:");
// // if((a>b &&  a>c && a<d ) || (a>b && a>d && a<c) ||(a<b && a>c && a>d)){
// //     console.log(a);
// // }else if((b>a && b>c && b<d) ||(b>a && b<c && b>d) || (b<a && b>c && b>d)){
// //     console.log(b);
// // }else if((c>a && c>b && c<d) || (c>a && c<b && c>d) || (c<a && c>b && c>d)){
// //     console.log(c);
// // }else{
// //     console.log(d);
// // }
// /*20"Write a program to take 8 numbers from the user and output the second max of these 8 numbers.

// Test Case1:
// Input:
// 5
// 4
// 6
// 7
// 8 
// 9
// 2
// 3
// Output:
// 8"*/
// // const input=require("readline-sync");
// // let a = input.questionInt("Enter the number :");
// // let b = input.questionInt("ENter the number:");
// // let c = input.questionInt("Enter the number:");
// // let d = input.questionInt("Enter the number:");
// // let e= input.questionInt("Enter the number:");
// // let f = input.questionInt("Enter the number:");
// // let g = input.questionInt("Enter the number:");
// // let h = input.questionInt("Enter the number:");
// // if((a>b && a>c && a>d && a>e && a>f && a>g && a<h) || (a>b && a>c && a>d && a>e &&  a>f && a<g && a>h)|| (a>b && a>c && a>d &&  a>e && a<f && a>g && a>h) || (a>b && a>c && a>d &&  a<e && a>f && a>g && a>h) || (a>b && a>c && a<d && a>e && a>f && a>g && a>h) || (a>b && a<c && a>d && a>e && a>f && a>g && a>h) || (a<b && a>c && a>d && a>e && a>f && a>g && a>h)){
// // console.log(a);
// // }else if((b>a && b>c && b>d && b>e && b>f && b>g && b<h)|| (b>a && b>c && b>d && b>e && b>f && b<g && b>h) || (b>a && b>c && b>d && b>e &&b<f && b>g && b>h) || (b>a && b>c && b>d && b<e && b>f && b>g && b>h) || (b>a && b>c && b<d && b>e && b>f && b>g && b>h) || (b>a && b<c && b>d && b>e && b>f && b>g && b>h)|| (b<a && b>c && b>d && b>e && b>f && b>g &&b>h)){
// //     console.log(b);
// // }else if
// //     ((c>a && c>b && c>d && c>e && c>f && c>g && c<h) || (c>a && c>b && c>d && c>e && c>f && c<g && c>h) ||(c>a && c>b && c>d && c>e && c<f && c>g && c>h) || (c>a && c>b && c>d && c<e && c>f && c>g && c>h) || (c>a && c>b && c<d && c>e && c>f && c>g && c>h) || (c>a && c<b && c>d && c>e && c>f && c>g && c>h) || (c<a && c>b && c>d && c>e && c>f && c>g && c>h)){
// //         console.log(c);
// //     }else if((d>a && d>b && d>c && d>e && d>f && d>g && d<h) || (d>a && d>b && d>c && d>e && d>f && d<g && d>h) || (d>a && d>b && d>c && d>e && d<f && d>g && d>h) || (d>a && d>b && d>c && d<e && d>f && d>g && d>h) || (d>a && d>b && d<c && d>e && d>f && d>g && d>h) || (d>a && d<b && d>c && d>e && d>f && d>g && d>h) || (d<a && d>b && d>c && d>e && d>f && d>g && d>h)){
// //         console.log(d);
// //     }else if((e>a && e>b && e>c && e>d && e>f && e>g && e<h) || (e>a && e>b && e>c && e>d && e>f && e<g && e>h) || (e>a && e>b && e>c && e>d && e<f && e>g && e>h) || (e>a && e>b && e>c && e<d && e>f && e>g && e>h) || (e>a && e>b && e<c && e>d && e>f && e>g && e>h) || (e>a && e<b && e>c && e>d && e>f && e>g && e>h) || (e<a && e>b && e>c && e>d && e>f && e>g && e>h)){
// //         console.log(e)
// //     }else if((f>a && f>b && f>c && f>d && f>e && f>g && f<h) || (f>a && f>b && f>c && f>d && f>e && f<g && f>h) || (f>a && f>b && f>c && f>d && f<e && f>g && e>h) || (f>a && f>b && f>c && f<d && f>e && f>g && f>h) || (f>a && f>b && f<c && f>d && f>e && f>g && f>h) || (f>a && f<b && f>c && f>d && f>e && f>g && f>h) || (f<a && f>b && f>c && f>d && f>e && f>g && f>h)){
// //         console.log(f);
// //     }else if((g>a && g>b && g>c && g>d && g>e && g>f && g<h) || (g>a && g>b && g>c && g>d && g>e && g<f && g>h) || (g>a && g>b && g>c && g>d && g<e && g>f && g>h) || (g>a && g>b && g>c && g<d && g>e && g>f && g>h) || (g>a && g>b && g<c && g>d && g>e && g>f && g>h) || (g>a && g<b && g>c && g>d && g>e && g>f && g>h) || (g<a && g>b && g>c && g>d && g>e && g>f && g>h)){
// //         console.log(g);
// //     }else{
// //         console.log(h);
// //     }

// // "24.Take the number N and the name from the user as inputs, and print the name N times.

// // Test Case1:
// // Input:
// // 2
// // Badanti
// // Output:
// // Bedanti 
// // Bedanti"

// // const input=require("readline-sync");

// // let N = input.question("Enter the name:");
// // for (let i = 0; i < N; i++){
// //     console.log("Bedanti"); 
// // }


// // const input=require("readline-sync");
// // let n=input.questionInt("Enter the number:");
// // let str = ''


// // for(let i = 1; i <= n; i++){
// //     for(let j = 1; j <= i; j++){
// //         str += '*'
// //     }
// //     str+='\n'
// // }

// // console.log(str)
// //  const input=require("readline-sync");
// //  let n =  input.questionInt ("  enter the number :");
// //  let str=''; let a=1;
// //  for(let i=1 ; i<=n ; i++){
// //     for (let j=1 ; j<=i ; j++){
// //         a++;
// //         str+='a'
// //     }
// //     str+='\n'
// //  }
// //  console.log(str);


// // let a = 1
// // let str = ''
// // for(let i=0; i<=n; i++){
// //     for(let j=1; j<=i; j++){
// //         str += a;
// //         a++;
// //     }
// //     str += '\n'
// // }

// // console.log(str);


// // 25."Take a number N from the user as input, and print even numbers up to N.

// // Test Case1:
// // Input:
// // 10
// // Output:
// // 2  4 6 8 "

// // const input = require("readline-sync");
// // let n = input.questionInt("enter the number:");
// //  for (let i = 2; i < n; i += 2){
// //     console.log(i);
// //  }

// // 26."Write a program to print the sum of odd numbers up to N.

// // Test Case1:
// // Input:
// // 20
// // Output:
// // 100
// // "
// //  const input= require("readline-sync");
// //  let n = input .questionInt("Enter the number :");
// //  let sum = 0;

// //  for(let i=1; i<n; i++){
// //     if(i%2!==0){
// //     sum+=i;
// //     }
// //  }
// //     console.log(sum);
// // 27."Write a program to take two integers M, and N and print the sum of numbers in the range M to N.

// // Test Case1:
// // Input:
// // 2
// // 7
// // Output:
// // 27
// // Explanation:
// // Output should be 27 as the sum of numbers (2+3+4+5+6+7=27)"
// // const input= require("readline-sync");
// // let m = input.questionInt("Enter the number:");
// // let n = input .questionInt("Enter the number:");

// // let sum=0;

// // let i=1;
// // for( i = m; i <= n; i++ ){
// //     sum+=i;
// // }
// // console.log(sum);
// // 28"Write a program to take a number from the user and print the number digits in the given number.

// // Test Case1:
// // Input:
// // 456
// // Output:
// // 3"


// // const input= require ("readline-sync");
// // let n = input.questionInt("Enter the number :");
// // if(n<=6 && n>=7){
// //     console.log("exercise");
// // }else if (n<=7 && n>=8){
// //     console.log("freshn & up");
// // }else if(n<=8 && n>=9){
// //     console.log("getting ready");
// // }else if(n<=9 && n>=10){
// //     console.log("go to campus");
// // }else if (n>=10 && n<=13){
// //     console.log("attend class");
// // }else if(n<=14 &&  n>=15){
// //     console.log("lunch break");
// // }else if(n>=13 && n<=15){
// //     console.log("classes");
// // }else {
// //     console.log("go to home");
// // }

// const input=require("readline-sync");
// let a=input.questionInt("Enter the number :");
// let b=input.questionInt("Enter the number :");
// let c=input.questionInt("Enter the number :");
// let d=input.questionInt("Enter the number :");
// if((a>b && a>c && a<d) || (a>c&& a>d && a<b) || (a>d && a<c && a>b)){
//     console.log(a);
// }else if((b>a && b>c && b<d) || (b<c && b>d && b<a) || (b>d && b<c && a>b)){
//     console.log(b);
// }else if((c>a && c>b && c<d) || (c>b && c>d && c<a) || (c>d && c<b && a>d)){
//     console.log(c);
// }else{
//     console.log(d);
// }
// // const input=require("readline-sync");
// // let a = input.questionInt("Enter the number :");
// // let b = input.questionInt("Enter the number :");
// // let c = input.questionInt("Enter the number :");
// // let d = input.questionInt("Enter the number :");
// // let e = input.questionInt("Enter the number :");
// // let f = input.questionInt("Enter the number :");
// // let g = input.questionInt("Enter the number :");
// // let h = input.questionInt("Enter the number :");

// // if((a>b && a>c && a>d && a>e && a>f && a<g && a<h) || (a>b && a<c &&  a<d && a>e && a>f && a>g && a>h) || (a>b && a>c && a>d && a>e && a>f && a<g && a<h) || (a>b && a>c && a>d && a>e && a>f && a<g && a<h) || (a>b && a>c && a>d &&a<e && a<f && a>g && a<h) || (a>b && a>c && a>d &&)


// // const input=require("readline-sync");
// // let n =input.questionInt("Enter the number :");
// // let a = 0;
// // let b = 1;

// // for(let i=1;i<=n; i++){
// //     console.log(b);
// //     b = a + b;
// //     a = b - a;
// // }
// //   -------------------------------28--------------------->


// // const input =require("readline-sync");
// // let n =input.questionInt("Enter the number :");
// // let sum=0;

// // for( let i=1; i<=n; i++){
// //     sum=sum+1/i;
// // }console.log(sum);

// // ---------------------29------------------------>



// const input = require("readline-sync");
// let a = input.questionInt("ENter the number:");
// let b = input.questionInt("ENter the number:");
// let c = input.questionInt("ENter the number:");
// let d = input.questionInt("ENter the number:");
// let e = input.questionInt("ENter the number:");
// i = 0;
// s = 0;
// while (a > 0) {
//     r = a % 10;
//     s = r * 2 ** i + s;
//     i++;
//     a = Math.floor(a / 10);
// }
// console.log(s);




// const readline= require('readline')


// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// })

// let arr = []

// rl.on('line',(line)=>{
//     arr.push(line.trim())
// })

// rl.on('close',()=>{
//     let n = parseInt(arr[0])
//     console.log(n+20); 
// })
// console.log([]==[]);

