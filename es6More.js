//multi line strings
//use the bicktick syntax symbol (`)
let description = `Vignan's Lara Institute of Technology & Science (VLITS) is a
 well-regarded private engineering college in Vadlamudi, Guntur District, Andhra Pradesh, established 
 in 2007 under the Vignan Group. Known for its green campus, strong faculty, and focus on quality technical education,
  it offers B.Tech and M.Tech programs, is AICTE approved, and affiliated with JNTUK, aiming to develop holistic, industry-
  ready engineers with a focus on innovation, ethics, and practical skills
Location & Environment: Situated in a serene, green campus on the Guntur-Tenali highway, ideal for focused learning`
console.log(description);
//string  interpolation
let first_name = "haneefa"
let last_name = "Shaik"
console.log(`${first_name}`);
console.log(`${last_name}`);
//array destructing
let p_names = ["realme","vivo","lg"];
let [brand1,brand2,brand3] = p_names;
console.log(p_names);
console.log(brand1);
console.log(brand2);
console.log(brand3);
//object destructing
const moive_info = {
    moive_name: "mrperfect",
    director: "rajamouli",
    producer: "anjali"
}
let {moive_name,director, producer} = moive_info;
console.log(moive_name);
console.log(director);
console.log(producer);