//arrays in js
//for storing one value used the primitive datatype , more than one we used  the arrays etc
//ways to create an array
//work:-webpage, background image, lara logo, menu, lara menu and discription or matter in the middle
//work:-use strings,arrays to develop one program
let p_names = ["realme","lg","samsung","vivo"];//literal syntax
let prices = new Array(20000,30000,40000,50000);//object syntax
//to get array values 
console.log (p_names[2]);
for(let names of (p_names))
{
console.log(names);
}
for(let names in (p_names))
{
    console.log(names);
}
//using for-each method
let names = p_names.forEach((val) => {
console.log(val);
}
)//call back functions:-function inside another function is called call back functions
//to add elements
//use push method, unshift , splice method
p_names.push("oneplus");
for (let names of p_names)
{
    console.log(names);
}
p_names.unshift("pro");
for (let names of p_names)
{
    console.log(names);
}
p_names.splice(2,0,"OPPO","moto");
for (let names of p_names)
{
  console.log(names);
}
//pop,shift,splice, delete to remove elements in array
p_names.pop();
for (let names of p_names)
{
    console.log(names);
}//last element will be removed
p_names.shift();
for (let names of p_names) {
  console.log(names);
}//first element will be removed
p_names.splice(2,1);
for (let names of p_names) {
  //remove the middle element
  console.log(names);
}
//delete p_names[2];//by using delete remove the item but not memory it is showing undefined
//for (let names of p_names)
//{
  //  console.log(names);
//}
// to get portion of an array
//slice method
console.log(p_names.slice(2,4));
console.log(p_names.slice(-4,-2));
//to  search
//indexof,last indeOf,includes,find  are the methods
console.log(p_names.indexOf("realme"));//left to right to be searched in the indexOf
//sort
console.log(p_names.sort());
//reverse
console.log(p_names.reverse());
//array advance methods(es6+)
//reduce
let sum=prices.reduce((total,value) =>{
return total+value;

});
console.log(sum);
//map:-existing array will be their it doesn't change but valuse are changed
//it is call back method
let offerPrice = prices.map((value) => {
  return value-5000;

})
console.log(offerPrice);
//to concate
let p_names1 = ["susu","manasa","jaya"];
console.log(p_names.concat (p_names1));
//spread operator
let brands = [...p_names,...p_names1];
console.log(brands);
//in the rest parameter we can use the the ... in the last but the spread operators has use from the first

