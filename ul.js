var size=20
var input=document.getElementById("input")


funtion upper(){
    document.getElementById("output").textContent=input.value.toUpperCase();
}

funtion lower(){
    document.getElementById("output").textContent=input.value.tolowerCase();
}

function fontsize(){
    size+=2;
    document.getElementById("output").style.fontsize=size+'px'
}
