// *_*
// *_*
// *_*

// const input = require("readline-sync");
// let n = input.questionInt("Enter the n: ");
// for (let i = 1; i <= n; i++) {
//     let a= "";  
//     for (let j = 1; j <= n; j++) {
//         a += "*";  
//     }
//     console.log(a);  
// }
// for(leti=1;i<=n;i++){
//   let a="";
//   for(let j=1;j<=n;j++);
//   if(j==2){
//       console.log("_");
//   }else {
//       console.log("*");
//   }
// }








const input = require("readline-sync");
let n = input.questionInt("Enter the n: ");

let str = ""; 

for (let i = 1; i <= n; i++) {


  for (let j = 1; j <= n; j++) {
    str += "*"; 
  }
      str+="\n";
  
}
console.log(str); 


// const input = require("readline-sync");
// let n = input.questionInt("Enter the n:");

// let a = 0, b = 1, count = 0;
// while (count < n) {
//   console.log(a);


//   let next = a + b;
//   a = b;
//   b = next;
//   count++;

// }