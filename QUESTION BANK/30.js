// 39 armstrong number or not

const input= require("readline-sync");
let n = input .questionInt("Enter the number :");
let sum=0;
arms=n;
while(n>0){
    let a= n%10;
    let cube =a*a*a;
    n=Math.floor(n/10);
    sum+=cube;

}

if (sum==arms){
    console.log("yes");
}else{
    console.log("no");
}