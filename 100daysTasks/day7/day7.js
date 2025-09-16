// let arr = [
//   { orderId: 1, deliveryTime: "12:00" },
//   { orderId: 2, deliveryTime: "12:30" }
// ]

// let add = { orderId: 3, deliveryTime: "12:15" }

// arr.splice(1,0,add)
// console.log(arr);



// let arr = [
//   { orderId: 1, deliveryTime: "12:00" },
//   { orderId: 2, deliveryTime: "12:30" }
// ]

// let add = { orderId: 3, deliveryTime: "13:15" }

// let insert = false

// for(let i = 0;i<arr.length;i++){
//     if(add.deliveryTime<arr[i].deliveryTime){
//         arr.splice(i,0,add)
//         insert = true
//         break
//     }
    
// }
//       if(!insert){
//         arr.push(add)
//       }
//       console.log(arr);





// let arr = [
//   { username: "ali", isActive: true },
//   { username: "sara", isActive: false },
//   { username: "john", isActive: true }
// ]
//  arr = arr.filter(task =>!task.isActive)

//  console.log(arr);
 


//  let arr = [
//   { username: "ali", isActive: true },
//   { username: "sara", isActive: false },
//   { username: "john", isActive: true }
// ]

// for (let i = arr.length - 1; i >= 0; i--) {
//   if (!arr[i].isActive) {
//     arr.splice(i, 1);
//   }
// }
// console.log(arr);




// arr = [90, 85, 75, 60, 120, 130, 125]  
// targetTime = 250

// let left = 0
// let right = 1
// let found = false
// while(right<arr.length){
//     if(arr[left]+arr[right]==targetTime){
//         console.log("yes there is a pair");
//         found = true
//         break;
//     }else{
//         left++
//         right++
        
//     }
    
// }
//     if(!found){
//         console.log("there is no pair")
//     }


// console.log("Rohith");
