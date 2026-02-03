var value=document.getElementById("value")
console.log(value)
var a=0
function increment(){
    a+=1;
    value.textContent=a
   
}
function decrement(){
    a-=1;
    value.textContent=a
}

function reset(){
    value.textContent=0;
}
document.getElementById(("desc"))
document.getElementById("desc").style.color="red"
