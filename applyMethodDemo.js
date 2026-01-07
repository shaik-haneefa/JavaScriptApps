//apply method 
//same as call method
//call method
const sInfo ={
    
    sDetails: function(qualification,mobileNo) {
        return this.sRoll + " "+ this.sName + " "+qualification+" "+ mobileNo;


    },
};
const student={
    sRoll:102,
    sName: "teja",
};
console.log(sInfo.sDetails.apply(student,["btech",1234569876]));
//in the apply has use the array but in he call we use parenthesis