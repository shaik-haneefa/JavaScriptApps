//loops in js
//for loop
for(let i = 1; i <= 10; i++){
    console.log(i);
}
//while
let j = 1;
while(j <= 10){
    console.log(j);
    j++;
}
//do-while loop
let k = 1;
do{
    console.log(k);
    k++;
}
while(k <= 100);
{
    console.log(k);
}
//new loops in es6
//forIn is one loop and forOf is another loop
//it is used for retrive data from iterables(strings/array/objects)
// taken value from array is called forIn
let p_names=["samsung","nokia","oppo","soni"]
for(let names of p_names){
    console.log(names);
}
//for using in it is showing indexes values but we are using of it is showing array values
let emp_info={
    "e_id":101,
    "e_name":"sai",
    "e_salary":60000
}
for (let info in emp_info){
    console.log(emp_info[info]);
}
//how to retrive from string
let clgName="vlits";
for(let char of clgName)
    {
    console.log(char);
}
