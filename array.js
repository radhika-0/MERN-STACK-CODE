let arr =[2,5,50,"A",62,true];

//accesing an element
console.log(arr[2]);

//updating an element
arr[4]=65;
console.log(arr[4]);

//adding an element
arr.push(26);//adding element at the end
console.log(arr[6]);

arr.unshift(32);//add element at starting 
console.log(arr[0]);

//to delete an array
arr.pop();//deleting element at the end 
arr.unshift();//to delete element from start

//TRAVERSE 0R PRINT
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);

}
arr.forEach(i=> {console.log(i)});

console.log(arr.includes(5)); //check that an array contain an element or not
console.log(arr.indexOf("A")); // check index of an array

function printingElements(arr){
    for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}
}

const student=["john","sia","sid"];
printingElements(student);

printingElements(arr);

let vansh=[5,10,15,20,25,30];

printingElements(vansh);

let arr2=[1,2,4,5,6,8,10,13];
function even(arr2){
    for(let j=0;j<arr2.length;j++){
    if(arr2[j]%2==0){
        console.log(arr2[j]);
        
    }
}
}
even(arr2);

function rss(arr2,n){
    for(let i=0;i<arr2.length;i++){
        if(arr2[i]==n){
            console.log("element found on index", i);
        }
    }
}
rss(arr2,6);