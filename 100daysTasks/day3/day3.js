// let inventory = [
//   { id: 101, name: 'Laptop' },
//   { id: 102, name: 'Mobile' },
//   { id: 103, name: 'laptop' },
//   { id: 104, name: 'Tablet' },
//   { id: 105, name: 'MOBILE' },
//   { id: 106, name: 'Camera' }
// ];
// let result = inventory.map((mapit)=>{
//     return mapit.name.toLocaleLowerCase()
// })


// let result1 = result.reduce((prev,curr)=>{
//     prev[curr] = (prev[curr] ||0)+1
//     return prev
// },{})
// console.log(Object.keys(result1));
// // console.log(result1);





// let inventory = [
//   { id: 101, name: 'Laptop' },
//   { id: 102, name: 'Mobile' },
//   { id: 103, name: 'laptop' },
//   { id: 104, name: 'Tablet' },
//   { id: 105, name: 'MOBILE' },
//   { id: 106, name: 'Camera' }
// ];

// let data = []
// let result = inventory.filter((item)=>{
//     let lowernwme = item.name.toLowerCase()
//     if (!data.includes(lowernwme)){
//         data.push(lowernwme)
//         return true
//     }
//     return false
// })
// console.log(result);
// console.log(data);




// let transactions = [
//   { category: 'Food', amount: 120 },
//   { category: 'Transport', amount: 50 },
//   { category: 'Food', amount: 80 },
//   { category: 'Shopping', amount: 300 },
//   { category: 'Transport', amount: 70 },
// ];

// let result = transactions.reduce((prev,curr)=>{

//     if(prev[curr.category]){
//         prev[curr.category] += curr.amount
//     }
//     else{
//         prev[curr.category] = curr.amount
//     }
//     return prev
// },{})

// // console.log(Object.values(result));
// console.log(result);

// second time


// let transactions = [
//   { category: 'Food', amount: 120 },
//   { category: 'Transport', amount: 50 },
//   { category: 'Food', amount: 80 },
//   { category: 'Shopping', amount: 300 },
//   { category: 'Transport', amount: 70 },
// ];

// let result = transactions.reduce((prev,curr)=>{
//     if (prev[curr.category]) {
//         prev[curr.category] += curr.amount
//     }else{
//         prev[curr.category] = curr.amount
//     }
//     return prev
// },[])
// console.log(result);
