//objects in js
const moive_info = {
    title:"mrperfect",
    hero:"prabhas",
    director:"rajamouli"
}//how to get
console.log(moive_info.hero);
console.log(moive_info["director"]);
//for_in
for(let info in moive_info ){
    console.log(info);
}
//advanced methods
//object.keys
Object.keys(moive_info).forEach((key)=>{
    console.log(key);
});
//object.values
Object.values(moive_info).forEach((values)=>{
    console.log(values);
});
//Object.entries
Object.entries(moive_info).forEach((entries)=>{
    console.log(entries);
});
for(let [info,infoval] of Object.entries(moive_info))

{
    console.log(info + " " + infoval);
}
//nested object

const myObj = {
  name: "John",
  age: 30,
  cars: [
    { name: "Ford", models: ["Fiesta", "Focus", "Mustang"] },
    { name: "BMW", models: ["320", "X3", "X5"] },
    { name: "Fiat", models: ["500", "Panda"] },
  ],
};
console.log(myObj.cars[0].models);
//cart object
const cart_items = {
    products:[{
        pid:1001,pname:"drone",price:1500},
    {pid:1002,pname:"AC",price:30000},
],
shippingAddress:{street:"lr colony",area:"Guntur",pincode:56843},
    userinfo: { name:"haneefa", id: 101},
};
console.log(cart_items.userinfo.name);
