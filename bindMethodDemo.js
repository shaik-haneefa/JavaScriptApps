//bindMethod
const moiveInfo = {
    moiveDetails:function(){
        return this.heroName+ " "+ this.vName;

    },

};
const pushpa={
    heroName:"allu arjun",
    vName:"fahad fassil",
};
let res = moiveInfo.moiveDetails.bind(pushpa);
console.log(res());
