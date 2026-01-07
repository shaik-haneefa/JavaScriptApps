//event logic
function sample() {
    alert("hi");
}
let btnvalue = document.getElementById("demo");
btnvalue.addEventListener("click", sample);
//event logic
function sample1() {
    alert("hello");
}
let btnvalue1 = document.getElementById("demo1");
btnvalue.addEventListener("click", sample);
let headervalue = document.getElementById("header");
const mousehover = () => {
    headervalue.style.color = "blue";
};
let mouseout = () => {
    headervalue.style.color = " ";

};
headervalue.addEventListener("mouseover", mousehover);
headervalue.addEventListener("mouseout", mouseout);
let inputvalue = document.getElementById("ip");
let pvalue = document.getElementById("p1");
const inputlogic = () => {
    let uservalue = inputvalue.value;
    pvalue.textContent = uservalue;

};
inputvalue.addEventListener("keyup", inputlogic);