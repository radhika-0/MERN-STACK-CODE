 let age=20;

if(age>18){
    console.log("can vote");
}
else{
    console.log("cannot vote")
}
// check wheather number is negative or posotive
let a=-5;
if(a>0){
    console.log("posotive number")
}
else{
    console.log("negative number");
}

//nested if-elseif-else
let marks=90;
if(marks>90){
console.log("a grade");
}
else if(marks>=75&& marks<90)
{
    console.log("b grade");
}
else if(marks>35&& marks<75)
{
    console.log("c grade");
}
else {
    console.log("fail");
}


//EVEN ODD 
let number=21;
if (number%2==0)
{
    console.log("even number");
}
else {
    console.log("odd number");
}


//ternary operator
console.log(number%2===0?"even":"odd");
     

// nested if else
    let x=3;
if(x==1){
    console.log("pink");
}
else if(x==2){
    console.log("yellow");
}
else if(x==3){
    console.log("blue");
}
else{
    console.log("wrong number entered");
}

// else if 
let amount=1050;
if(amount>15000){
    console.log("1500 rs discont");
}
else if(amount>=2000 && amount<15000){
    console.log("500 rs discount");
}
else if(amount>=1000 && amount<2000){
    console.log("100 rs discount");
}
else{
    console.log("no discount");
}

//leap year
//greatest of three number

//leap year 
let year=2026;
if(year%400==0){
    console.log("it is leap year");
}
else if(year%100==0){
    console.log("it is not a leap year");
}
else if(year%4==0){
    console.log("it is a leap year");
}
else{
    console.log("it is not leap year")
}

//greatest of three number 
let num_1=100;
let num_2=60;
let num_3=30;
if(num_1>num_2 && num_1>num_3){
    console.log("num_1 is greater");
}
else if(num_2>num_3){
    console.log("num_2 is greater");
}
else{
    console.log("num_3 is greater");
}


//switch statement
let day=5;

switch(day){
    case 1:console.log('monday');
    break;
    case 2:console.log('tuesday');
    break;
    case 3:console.log('wednesday');
    break;
    case 4:console.log('thursday');
    break;
    case 5:console.log('friday');
    break;
    case 6:console.log('saturday');
    break;
    case 7:console.log('sunday');
    break;
}

//discount amount
let amt=20000;
 let discount; 
switch(true){
    case amt>=18000:
        discount=amt*0.50;
        break;
        case amt>=10000 && amt<18000:
        discount=amt*0.20;
        break;
        
}
console.log("discount is:",discount);
