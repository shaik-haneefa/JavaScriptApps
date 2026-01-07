//async await logic
//it is simple to develop a code  based on promises
let moiveRating = ()=>(

    new Promise((resolve,reject)=>{
    let rating = 4.5;
    if (rating > 4){
        resolve("good moive");

    }
    else{
        resolve("waste of our time");
    }
}));
//how to call promises async await 
const moiveResult = async()=>{
    try{
        const result = await moiveRating();
        console.log(result);
    }
    catch(error){
        console.log(error);
    }

};
moiveResult();
