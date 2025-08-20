// let n = 10;
// for(let i = 1 ; i<= n;i++){
// console.log(i);
// }

// let n = 5;

// for(let i = 1; i<=n;i++){
//     let row=" ";
//     for(let j = 1; j<=i;j++){
//         row+= "*";
        
//     }
//     console.log(row);
// }
// Write a program to check if a number is prime or not.

// const input = require ("readline-sync");
// let a = input.questionInt("enter the number :");
// let count = 0;
// for(let i = 1; i<=a;i++){
//     if(a%i===0){
//         count++;
//     }
// }
// if (count===2){
//     console.log("yes");
// }else{
//     console.log("no");
// }



// function  checkprime (num){

//     let count= 0;
//     for(let i = 1; i<=num;i++){
//         if(num%i===0){
//             count++;
//         }
//     }

//     if(count===2){
//         console.log("yes");
//     }else{
//         console.log("no");
//     }
// }
// checkprime(a);


// let arr= [22,43,45,33,89];
// let n = arr.length;
// for(let i = 0 ; i < n-1;i++){
//     for(let j =  0 ; j< n-1-i;j++){
//         if(arr[j]>arr[j+1]){
//             let temp= arr[j];
//             arr[j]=arr[j+1];
//             arr[j+1]=temp;
//         }
//     }
// }

// console.log(arr);


// let a =2;
//  console.log(Math.abs(a));

// const input = require("readline-sync");
// let arr=[]
// let n = input.questionInt("Enter the length:");

// for(let i = 0 ; i<n;i++){
//     let num = input.questionInt("Enter the number:");
//     arr.push(num);
// }

// console.log("Array is :",arr);

// for(let i = 0 ; i< arr.length-1;i++){
//     for(let j = 0;j<arr.length-1-i;j++){
//         if(arr[j] < arr[j+1]){
//           let   temp= arr[j];
//             arr[j]=arr[j+1];
//             arr[j+1]=temp;

//         }
//     }
// }
// console.log(arr);
// function sort(a,b) {
//     return a-b;

// }
// let arr=[22,155,44,33,22];
// arr.sort(sort);
// arr.reverse();
// let a = arr.join('*');
// let a = arr.slice(4)
// console.log(a);


// let laptop = {
//     brand: "HP",
//     model: "Pavilion",
//     ram: "16GB",
//     storage: "512GB SSD"
//   };

  
//   for(let details in  key ){
//     console.log(laptop.brand(key));
//   }

// let arr= [ 22,45,67,87,98];
// for (i =0;i<arr.length-1;i++){
// for(j = 0 ; j<arr.length-1-i;j++){
//     if(arr[j]>arr[j+1]){
//         temp=arr[j];
//         arr[j]=arr[j+1];
//         arr[j+1]=temp;
//     }
// }
// }
// console.log(arr);



// let name = "Aanchal";
// for(let aanchal of name){
//     console.log(aanchal)
// }


// let numbers=[2,4,6,];
// for(let [index,value] of numbers.entries()){
//     numbers[index]= value +  2;
//     console.log(index,value)
// }


// let numbers = [70,80,90];
// for(let [index,value] of numbers.  entries()){
// numbers[index]= value + 5;
// console.log(index,value);
// }

 // let nums = [1, 2, 3, 4];
// Use for...of and push squared numbers into new array
// let sqr=[];
// for(let n of nums){
// let square=n**2;
// sqr.push(square);
// }

// console.log(sqr);



// let sentence = "Navgurukul is great";
// Use for...of to check and print vowels only

// let vowels = "aeiouAEIOU";

// for (let char of sentence) {
//     if (vowels.includes(char)) {
//         console.log(char);
//     }
// }

// let message = "I love JavaScript";
// Task: Use `for...of` to print each character one by one
//  for (let msg of message){
//     console.log(msg);
//  }

// let name = "aanchal";
// Task: Use `for...of` to print each letter in CAPITAL (like AANCHAL)
//  for (let char of name){
// console.log(char.toUpperCase());
//  }


// let quote = "Consistency is the key to success";
// // Task: Use `for...of` to count how many vowels are there (a, e, i, o, u)
// let vowels= "AEIOUaeiou";
// let count = 0 ;
// for(let char of quote){
//     if(vowels.includes(char)){
        
//         count++;
//     }
// }

// console.log(count);


// let nums = [5, 10, 15];
// // Task: Use `for...of` to double each number and store them in a new array
//  let arr=[];
//  for(let num of nums){
//     let add = num*2;
//     arr.push(add);
//  }
//  console.log(arr);
// let numbers = [1, 2, 3, 4, 5, 6];
// // Task: Use `for...of` to print only even numbers
// for(let even of numbers){
//     if(even %2===0){
//         console.log(even);
//     }
// }



// let line = "Aanchal is learning coding";
// // Task: Use `for...of` to remove spaces and create a new string: "Aanchalislearningcoding"
// let t  = "";
// for(let char of line){
//     if(char !== " "){
//         t += char;
//     }
// }

// console.log(t);


// let word = "NavGurukul";
// // Task: Use `for...of` to reverse this string
// // Final output should be: "lukuruGvaN"
// for(let reverse of word){
//     for(let i = 0 ; i< word.lenght-i;i++){
//         console.log(i);
//     }
// }

// let word = "NavGurukul";
// let reversed = "";
// for (let char of word) {
//     reversed = char + reversed;
//   }
  
// console.log(reversed);



// let arr = [1,2,3,4,5];
// let qwe = [];
// let str= "";
// for(let reverse of arr){
//     str = reverse+str;
// }
// qwe.push(str);
// console.log(str);


// spread operator
// let fruits = ["banana", "mango", "apple"];
// let newArr=["berry" ,...fruits ];
// console.log(newArr);

// let odd = [1, 3, 5];
// let even = [2, 4, 6];
//  let newaArr= [...odd,...even];
//  console.log(newaArr);

// let word= "Navgurukul";
// let  arr= [...word];
// arr.reverse();
// let reversed = arr.join("");
// console.log(reversed);


// let student = {
//   name: "Aanchal",
//   course: "Full Stack",
// };

// let extraDetails = {
//   batch: "June 2025",
//   location: "NavGurukul",
// };
// let finalprofile={...student,...extraDetails};
// console.log(finalprofile);


// let student = {
//   name: "Aanchal",
//   course: "Full Stack",
// };

// let extraDetails = {
//   course: "Frontend Developer",
//   batch: "June 2025",
// };

// let finalProfile = { ...student, ...extraDetails };
// console.table(finalProfile);
