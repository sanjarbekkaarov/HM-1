// function home () {
//     alert("Hello Orozbek")
// }


// // setTimeout(home, 2000 / 7)
// // let text =  setInterval(home, 2000)

// // setTimeout(() => {
// //     clearInterval(text)
// // }, 10000)

const startBtn = document.getElementById("start")
const timer = document.querySelector("#timer")


let seconds = 0;
let minute = 0;
let hours = 0;
let intervalId;

function updateTimer() {
    seconds++;
   if(seconds == 60)
    minute++;
    seconds = 0;





    timer.innerHTML = `00:${minute}:${seconds}`
}

function startTimer() {
    intervalId = setInterval(updateTimer, 1000)
    startBtn.disabled = true

}

startBtn.addEventListener("click", startTimer)