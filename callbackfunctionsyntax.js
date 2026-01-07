//call back function as anonomus function
// anonomus function means nameless function
let prices =[20000, 30000, 40000, 50000];
const newPrices = prices.map((val)=>{
    return val - 5000;
});
console.log(newPrices);
//anonomous function that is nameless function .
//callback function with name 
function sample()
{
    console.log("hi");
};
function demo(callback){
    return callback;
}
demo(sample());
//without blocking we use libuv 
