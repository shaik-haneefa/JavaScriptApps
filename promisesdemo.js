//promises logic in js
const moiveRating = new Promise((resolve,reject) => {
    let rating = 3;
    if (rating > 4){
        resolve("moive is good");
    }
    else{
        reject("it is waste of our time");
    }
});
//call promises
//two methods is their so .then and 
moiveRating.then((result)=>{
    console.log(result);
}).catch((result)=>{
    console.log(result);
})