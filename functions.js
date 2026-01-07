//functions in js
//function show message
function showmessage(){
    console.log("HI");
}
showmessage();
//function with parameters
function sumOfNumbers(a,b){//a, b are parameters
    console.log(a+b);
}
sumOfNumbers(10,20);// 10, 20 are the arguments
//return a value from function
function mulOfNumbers(a,b){
    console.log(a*b);
}
let x = mulOfNumbers(10,20);
console.log(x);
//es6 new functions(arrow function)
const arrowDemo = () => {
    console.log("arrow function demo");
}
arrowDemo();
//arrow function with parameters
const addNum = (a,b) => {
    console.log(a+b);
}
addNum(20,30);
//arrow function in a simple way
const addNum1 = (a,b) => a + b;
let ans=addNum1(10,20);
console.log(ans);
//with return
const mulNums2 = (a, b) => a * b
console.log(mulNums2(10, 20));

//without return
const mulNums1 = (a, b) => { return a*b}

console.log(mulNums1(10, 20));
const printNumbers=(a,b,...c)=>{
    console.log(a);
    console.log(b);
    console.log(...c);
}

printNumbers(10,20,30,40,50,60,70);
//rest parameter :it is using for more numbers will be asaign to the one variable i.e is ...c
//default parameters
const sumNumbers = (a=54,b) => {
    console.log(a+b);
}
sumNumbers(100);


