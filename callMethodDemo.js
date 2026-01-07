//call method
const pInfo ={
    pId : 101,
    pName : "samsung",
    pDetails: function(rating,price) {
        return this.pId + " "+ this.pName + " "+rating+" "+ price;


    },
};
const product={
    pId:102,
    pName: "iphone",
};
console.log(pInfo.pDetails.call(product,4,100000));