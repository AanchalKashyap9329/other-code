// const num = 24;
// switch(num){
//     case 6:
//     console.log("wake up");
  
//     case 12:
//     console.log("school");
    
//     case 18:
//     console.log("dinner");
    
//     case 24:
//     console.log("sleep");
    
//     default:
//         console.log("time is stopped ");
// }


// let arr = [1,2,3,4,5]
// let result = [];

// arr.map((item) => (item % 2 === 0 )? "continue" : result.push(item))


// let a= "nezuko";
// switch(a){
//     case "tanjiro":
//         console.log("Tanjiro");
//         break;
//         case "zenitsu":
//             console.log("Zenitsu");
//             break;
//             case "inosuke":
//                 console.log("Inosuke");
//                 break;
//                 case "nezuko":
//                     console.log("Nezuko");
//                     break;
//                     default:
//                         console.log("Nezuko is sleeping");
// }





// for(let i = 0; i < arr.length; i++) {
    //     if(arr[i] % 2 === 0){
    //         continue;
    //     }
    //     result.push(arr[i])
        
        
    // }
    // console.log(result);
    // const input=require ("readline-sync");
    // let a = input.question("Enter a number: ");

// let a = 10;
//     ( a > 10) ? console.log("a is less than 10"):  console.log ("a is greater than 10");

const input = require("readline-sync");

let n = input.questionInt("Enter n: ");
let arr = [];
let arr1 = [];

let a = 0;
let b = 0;

console.log(n, "Numbers");
for (let i = 0; i < n; i++) {
    let num = input.questionInt();
    arr.push(num);
    a+=num;
}

console.log(n, "Numbers");
for (let i = 0; i < n; i++) {
    let num = input.questionInt();
    arr1.push(num);
    b+=num;
}

if (a === b) {
    console.log("Equal");
} else {
    console.log("Not Equal");
}