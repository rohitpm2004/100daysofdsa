// let items = [
//   { name: "Pen", qty: 3, price: 10 },
//   { name: "Notebook", qty: 2, price: 50 },
//   { name: "Bag", qty: 1, price: 400 }
// ];



// let item = items.map((word)=>{
//    return {
//     name :word.name,
//     total :word.qty*word.price
//    }
// })
// console.log(item);

 


// let users = ['Ali', 'Sara', 'Zoya', 'Ali', 'Zara', 'Sara'];


// // let cou = {};
// let rel = [];

// //  for(let user of users){
// //    cou[user] = (cou[user] ||0)+1
//  // }

// let cou = users.reduce((prev,curr)=>{
//     prev[curr] = (prev[curr] || 0) + 1
//     return prev

// },{})

//  for(let user in cou){
//     if(cou[user]>1){
//        rel.push(user);
//     }
//  }
// console.log(rel);
// console.log(cou);




// let obj = {
//     name : "rohit",
//     roll : 20,
//     age : 20,
// }

// for(let i in obj){
//     if(obj[i]==20){
//         console.log(i);
        
// }
// }




// let votes = ['A', 'C', 'A', 'C', 'B', 'A',];

// let data = []

// let result = votes.reduce((prev,curr)=>{
//     prev[curr] = (prev[curr] ||0)+1
//     return prev
// },{})
// // console.log(result);

// for(let i in result){
//     if(result[i]>1){
//         data.push(i);
         
//     }
// }
// console.log(data);



// 3 problem


// let orders = [
//   { product: 'Pen', qty: 10 },
//   { product: 'Notebook', qty: 5 },
//   { product: 'Pen', qty: 15 },
//   { product: 'Bag', qty: 1 },
//   { product: 'Notebook', qty: 10 }
// ];

// let empty = []

// for(let i of orders){
//     // console.log(i.product);
//     empty.push(i.product)

// }
// console.log(empty);


// let result = empty.reduce((prev,curr)=>{
//     prev[curr] = (prev[curr] ||0)+1
//     return prev
// },{})

// console.log(result);
// let data = []
// for(let i in result){
//     if(result[i]==2){
//         data.push(i);
        
//     }
// }
// console.log(data);





// let orders = [
//   { product: 'Pen', qty: 10 },
//   { product: 'Notebook', qty: 5 },
//   { product: 'Pen', qty: 15 },
//   { product: 'Bag', qty: 1 },
//   { product: 'Notebook', qty: 10 }
// ];


// let result = orders.reduce((prev,curr)=>{
//     return (prev.qty > curr.qty) ? prev:curr
       
// }) 
// console.log(result.product);
