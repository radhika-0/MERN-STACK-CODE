function greet(){                   //function declaration
    console.log("good morning");
}

console.log("hi");
console.log("how are you");
greet();  //function calling

function greeting(){
    console.log("vansh");
}
console.log("hy");
console.log("good morning");
greeting();

//function with parameter
function add(a,b){
    console.log(a+b);

}
add(10,20);

//multiplication
function multiplication(a,b){
console.log(a*b);
}
multiplication(5,10);

//divide
function divide(a,b){
console.log(a/b)
}
divide(20,10);


//function scope
function add(a,b){
    let c=5;
    console.log(c);
    console.log(a+b);
}
add(30,4);

//EVEN NUMBER

function iseven(num){
    if(num%2==0){
        console.log("even");
    }
    else{
        console.log("odd");
    }
}
iseven(6);

//square of number using function
function square(p){
    console.log(p*p);
}
square(5);

// return statement
function add(a,b){
    return a+b;
}
//2nd way
let result=add(5,6);
console.log(result);
//1st way
console.log(add(5,6))


//arrow function
const addition=(a,b)=>{console.log(a+b);}
addition(8,4);

const welcome=()=>{console.log("welcome to our website");}
welcome();

//string interpolation
