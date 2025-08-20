

// 33

const input=require("readline-sync");
let n = input.questionInt("Enter the number :");
let i=1;count=0;

while (i<=n){
    if(n%i==0){
        
        count++;

      
        
    }

    i++;
        
}
if(count==3){
    console.log("yes");

}else{
    console.log("no");
}
