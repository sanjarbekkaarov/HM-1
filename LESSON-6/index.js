const increment = document.getElementById("increment")
const number = document.getElementById("number")
const decrement = document.getElementById("decrement")
const multipy = document.getElementById("multiply")
let count = 0;

function setNumber() {
    count++;

    number.innerHTML = count
}

increment.addEventListener("click", setNumber)

function set() {
    if (count > 0) {
        count--;
        number.innerHTML = count
    }
 
}       
    decrement.addEventListener("click", set)


    function get() {
        let timer = prompt("San jaz")
    }
    function multiply() {
        let m = prompt("multiply")
        count = count * m
        number.innerHTML = count
    }

    multipy.addEventListener("click",get)


    // // let a = prompt("San jaz")

    // // console.log(a * 2);

    // let a = 3;

    // a += 2;

    // a = a + 3;

    // console.log(a);

