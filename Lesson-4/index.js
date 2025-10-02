// let i = 0;

// do {
//     console.log(i);
//     i++;

//     while (false)

//         let y = 0;
//     while (false) {
//         y++;
//         console.log(y);


//     }

// }

// const item = document.querySelector(".item")


// for (let i = 0; i < 4; i++) {
//     for (let j = 0; j < 5; j++) {
//         console.log("i", i, "j", j);
//         item.innerHTML += `${i + j} <br>`
//     }
//     item.innerHTML += "<hr> "
// }

// let number = [1,7,5,9,46,36,23,56,10,44]
// let number1 = [58,12,7,3,22,5,8,90,66,14,24]


// function findMax(arr) {
//     let min = arr[0]

//     for(let value of arr) {
//         if(value > min) {
//             min = value
//         }
//     }

//     console.log(min);
// }

// findMax(number);
// findMax(number1);


let san = prompt("Биринчи сан");

let san2 = prompt("Экинчи сан");

let i = 1;

do {
  let j = 1;

  do {
    document.write(i + " x " + j + " = " + (i * j) + "<br>");
    j++;
  } while (j <= san);

  document.write("<hr>"); 
  i++;
} while (i <= san2);