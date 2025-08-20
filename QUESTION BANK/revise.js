// 13)

// const input=require("readline-sync");
// let a = input.questionInt("Enter the Integer :");
// if(a%2===0){
//  console.log(a)
// }else{
//     let s=a*2;
//     console.log(s);
// }


// 15)

// const input = require("readline-sync");
// let a = input.questionInt("Enter the number :");
// let b = input.questionInt("Enter the number :");
// let c = input.questionInt("Enter the number :");
// let d = input.questionInt("Enter the number :");

// if (a>b &&a>c && a>d){
//     console.log(a);
// }else if (b>a && b>c && b>d){
// console.log(b);
// }else if(c>a && c>b && c>d){
// console.log(c);

// }else{
//     console.log(d);
// }
//   16)

// const input = require("readline-sync");
// let year= input.questionInt("Enter the number :");
// if(year%400===0){
//     console.log("yes");
// }else if (year%4===0 && year%100!==0){
//     console.log("yes");
// }else{
//     console.log("no");
// }


// 17)

// const input = require("readline-sync");
// let a = input.questionInt("Enter the number :");
// let b = input.questionInt("Enter the number :");
// let c = input.questionInt("Enter the number :");
// let d = input.questionInt("Enter the number :");

// if((a>b && a>c && a<d) || (a>b && a<c && a>d) || (a<b && a>c && a>d)
// ){
//     console.log(a);
// }else if ((b>a && b>c && b<d) || (b>a && b<c && b>d) || (b<a && b>c && b>d)){
//     console.log(b);
// }else if ((c>a && c>b && c<d) || (c>a && c<b && c>d) || (c<a && c>b && c>d)){
//     console.log(c);
// }else{
//     console.log(d);
// }

// 31)

// const input = require("readline-sync");
// let a = input.questionInt("Enter the number :");
// for (let i = 1; i<=a;i++){
//     if(i**2==a){
//         console.log("yes");
//     }else{
//         console.log("no");
//     }
// }


// fibonacci series

//  const input = require("readline-sync");
// let n = input.questionInt("Enter the number :");

// let a=0;b=1;c=0;

// while(c<n){
//    console.log(a);

//    let next=a+b;
//    a=b;
//    b=next;
//    c++;
// }



// const input = require("readline-sync");
// let n = input.questionInt("Enter the number  :");

// let i = 1;
// let c= 0;
// while(i<n){
//     a= n%10;
//     c++;
// }

// if(c===a){
//     console.log("Yes");
// }else{
//     console.log("No");
// }




//  const input = require("readline-sync");
// let n = input.questionInt("Enter the number  :");

// let m =n;
// let s=0;
// while (n>0){
//      a = n%10;
//     n=Math.floor(n/10);
//     s=s*10+a;
// }

// if(a===m){
//     console.log("yes");
// }else{
//     console.log("no");
// }



// const input = require("readline-sync");
//  let n = input.questionInt("Enter the number  :");
//  let k=n;
//  let s=0;

//  while(n>0){
//     a= n%10;
//     c=a**3;
//     s=s+c;

//     n=Math.floor(n/10);
//  }



// if(s===k){
//     console.log("yes");
// }else{
//     console.log("no");
// }




//  const input = require("readline-sync");
// let n = input.questionInt("Enter the number  :");

// while(n>0){
//     n=Math.floor(n/10);

// }
    

  
// let next= a+b;
// a=b;
// b=next;




// console.log(next);

// prime Number

//   const input = require("readline-sync");
// let n = input.questionInt("Enter the number  :");
// let c = 0;
// for(let i = 0;i<=n;i++){
//     if(n%i===0){
//         c++;
        
//     }

// }

// if(c===2){
//     console.log("yes");
// }else{
//     console.log("no");
// }




//    const input = require("readline-sync");
//  let a = input.questionInt("Enter the a :");
//  let b = input.questionInt("Enter the b  :");
//   for(let i=a;i<=b;i++){
//     let c=0;
//     for (let j = 1; j<=i; j++){
//       if (i%j==0){
//          c++;
//       }
//     }
//     if(c==2){
//       console.log(i);
//     }


//   }


// perfect Number

  //  const input = require("readline-sync");
  // let n = input.questionInt("Enter the n :");

  // let s=0;
  // for(let i = 1;i<n;i++){
  //   if(n%i===0){
  //     s+=i;
  //   }
  // }

  // if(s===n){
  //   console.log("yes");
  // }else{
  //   console.log("no");
  // }




// armstrong
//    const input = require("readline-sync");
//   let n = input.questionInt("Enter the n :");

//   let s=0;
//   let ak = n;
//   while(n>0){
//     let a= n%10;
//     let c= a**3;
//     s+=c;
//     n=Math.floor(n/10);
//   }
// if(s===ak){
//   console.log("yes");
// }else{
//   console.log("no");
// }
  

//     const input = require("readline-sync");
//   let a = input.questionInt("Enter the a :");
//   let b = input.questionInt("Enter the b :");
// if(a>b){
//   max=a;
//   min=b;
// }else{
//   max=b;
//   min=a;
// c=Math.floor(min/2);

// }
// if(a%c===0 && b%c===0){
//   lcm=a*b/c;
//   console.log(lcm);

// }else{
//   c--;
// }


// divisor 3

//     const input = require("readline-sync");
//   let n = input.questionInt("Enter the n :");
// let count=0;
//   for (let i =1;i<=n;i++){
//     if(n%i===0){
//     count++;
//     }
//   }
// if(count===3){
//   console.log("yes");
// }else{
//   console.log("no");
// }

// armstrong

  //    const input = require("readline-sync");
  //  let n = input.questionInt("Enter the n :");
  //  let count=0;
  //  let m=n;
  //  let k=m;

  //  let s=0;

  //  while (n>0){
  // a= n%10;
  // count++;
  // n=Math.floor(n/10);

  //  }

  //  while (m>0){
  //   b=m%10;
  //   s+=(b**count);
  //   m=Math.floor(m/10);
  //  }

  //  console.log(s);
  //  if(s==k){
  //   console.log("yes");
  //  }else{
  //   console.log("no");
  //  }3



  //   const input = require("readline-sync");
  //   let n = input.questionInt("Enter the n :");

  // for(let i =1;i<=n;i++){
  //   if(i*i===n){
  //     console.log(yes);
  //   }else{
  //     console.log("no")
  //   }
  // }


//      const input = require("readline-sync");
//      let n = input.questionInt("Enter the n :");
//      let i ;
//   for(i = 1; i*i<=n;i++){
//     if(i*i===n){
//       console.log("yes");
//       break;
//   }
// }


// if(i*i>n){
//   console.log("no");
// }

// const input = require ("readline-sync");
// let a = input.questionInt("Enter the number:");
// let b = input.questionInt("Enter the number:");
// let c = input.questionInt("Enter the number:");
// let sm;
// let max;
// if(a>b){
//   max=a;
//   sm=b;
// }else{
//   max=b;
//   sm=a;
// }
// if(c>max){
//   console.log(max)
// }else if(c>sm){
//   console.log(c);
// }else{
//   console.log(sm);
// }


const input = require ("readline-sync");
let a = input.questionInt("Enter a");
let b = input.questionInt("Enter b");
let c = input.questionInt("Enter c");
let d = input.questionInt("Enter d");
let e = input.questionInt("Enter e");
let f = input.questionInt("Enter f");
let g = input.questionInt("Enter g");
let h = input.questionInt("Enter h");

let max=0;
let min=0;

if(a>b){
  max1= a;
  min1=b;
}else{
  max1= b; 
  min1= a; 
}

if(c>d){
  max2= c; 
  min2= d;
}else{
  max2= d; 
  min2= c;
}

if(e>f){
  max3= e;
  min3= f;
}else{
  max3= f;
  min3= e;
}

if(g>h){
  max4= g;
  min4=h;
}else{
  max4= h ;
  min4= g;
}

