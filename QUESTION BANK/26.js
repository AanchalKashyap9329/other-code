
// 35
const input=require("readline-sync");
let n = input.questionInt("Enter the number :");

let i=1;
while(i<=n){
    if(n%i==0){
        console.log(i);
    }

    i++;

}
