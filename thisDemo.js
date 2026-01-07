//this keyword
const empInfo = {
    eFirstName:"haneefa",
    eLastName:"Shaik",
    FullName:function(){
        return this.eFirstName + " "+ this.eLastName;
    },
};
console.log(empInfo.FullName());