

// 34

const input=require("readline-sync");
let n = input.questionInt("Enter the number :");
let b=0;
let c=n;

while(n>0){
    let a=n%10;
    b=b*10+a;
    n=Math.floor(n/10);
}
if(b==c){
    console.log("yes");


}else{
    console.log("no");
}