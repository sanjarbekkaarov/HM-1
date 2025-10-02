let name = "Sanjarbek";

// console.log(name[0])
// console.log(name[1])
// console.log(name[2])
// console.log(name[3])
// console.log(name[4])
// console.log(name[5])
// console.log(name[6])
// console.log(name[7])
// console.log(name[8])


//    start     check    step
// for (let i = 0; i < 9 или name.length; i = i + 1) {
//     console.log(name[i]);
    
// }

// let a = 8;

// a + 4;
// a = a + 4;

// console.log(a);

// let a = 5;

// a++;

// a--;

// console.log(a);
// console.log(5 ** 3);

    
// for(let i = 0; i < 7; i++){
//     if(i % 2 == 0) {
//         continue;

//     }
//     console.log(i);
// }



for(let i = 1; i <= 100; i++){
    if( i % 7 ==0 && i !== 0){
      console.log("Том и Джери " + i);    
    } else if(i % 5 == 0 && i !==0){
         console.log("Джерри " + i); 
    }else if(i % 3 == 0 && i !==0){
         console.log("Том "+i); 
    }else{
        console.log(i);
        
    }

}


let number = [1,3,7,4,12,6,18,11,14,21,27]
