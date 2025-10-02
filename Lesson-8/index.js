const number = document.querySelector(".number")
const red = document.querySelector(".red")
const green = document.querySelector(".green")
const number1 = document.querySelector(".number1")






let timer = 15;

function getTimer() {
    timer--;
    if(timer < 0) {
        timer = 15;


        red.style.backgroundColor = red.style.backgroundColor == "black" ? "red" : "black";     
        green.style.backgroundColor = green.style.backgroundColor == "green" ? "black" : "green";   

    }

    number.innerHTML = timer

}

setInterval(getTimer, 1000)