//45 *
// **
// ***
// ****
// *****

// const input=require ("readline-sync");
// let n= input.questionInt("enter the number :");
// for(let i =1;i<=n;i++){
//     row="";
//     for(let j = 1;j<=i;j++){
//         row+="*";
//     }
//     console.log(i);
// }



// 46.
//     *
//    **
//   ***
//  ****
// *****      





// const input =require ("readline-sync");
// let n =input.questionInt("Enter the number :");
// for (let i=1;i<=n;i++){
//     row="";
//     for(let j=1;j<=n-i;j++){
//         row +=" ";
//     }
//         for(let k=1;k<=i;k++){
//             row +="*";
      
//     }
// console.log(row)
// }




























// 47.
// *****
// ****
// ***
// **
// *



// const input=require ("readline-sync");
// let n = input.questionInt("Enter the number :");
// for(let i=1;i<=n;i++){
//     row="";
//     for(let j =0;j<=n-i;j++){
//         row+="*";
//     }
//   console.log(row);
// }


// 1
// 2 3
// 4 5 6
// 7 5 9 10


// const input = require ("readline-sync");
// let n = input .questionInt("Enter the number :");
// let a =1 ;
// for (let i=1;i<=n;i++){
//     let a=1;
//     for(let j = 1;j<=i;j++){
//         a++;
        
//         console.log("\n");

//     }
//     console.log(a);
// }


// 1
// 2 2
// 3 3 3
// 4 4 4 4
// 5 5 5 5 5




// const input = require ("readline-sync");
// let n = input .questionInt ("Enter the number :");


// let i = 0;
// let a =1;
// while(i<n){
//     i++;
//     row="";
// let j = 1;
// while(j<=i){
//     j++;
//     a++;
//     row+=a;
// }

// console.log(row);
// }




// let a =1;


// for(let i =1;i<=n;i++){
//     row="";
//     for(let j =1 ; j<=n;j++){
//         row+= a++;
//     }
//     console.log(row);
// }


// 5) N=4
// 0 
// 2 4 
// 4 8 8 
// 8 16 16 16


// const input = require ("readline-sync");
// let n = input.questionInt("Enter thr n :");
// let m=1;
// let k=2;
// let s;
// for(let i = 1; n>=i;i++){
//     row="";
// if(i>=m){
//     console.log(s);
// }else{
//  j=k**i;   
// }

//     s=j;
// m=1;


// }



// const input=require ("readline-sync");
// let n = input.questionInt("Enter the number :");
// for(let i=1;i<=n;i++){
//     row="";
//     for(let j =0;j<=n-i;j++){
//         row+="*";
//     }
//   console.log(row);
// }


 const input=require ("readline-sync");
 let n = input.questionInt("Enter the number :");
 let m =1;
 let str =" ";
    for(let i = 0; i<=n ;i++){
    for(let j =1; j<=n-i; j++){
      console.log(" ");
    }
    for(let k =1;k<=m;k++){
    str+=""

    }
    m=m+2;
    // str+="/n";

    console.log(str);

 }  

