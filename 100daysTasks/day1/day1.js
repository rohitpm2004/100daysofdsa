// 1 problem

// let products = ['Laptop', 'Mobile', 'Tablet', 'Camera', 'Watch'];
// let result = products.splice(2,2)
// console.log(products)

// 2problem

// let products1 = ['Laptop', 'Mobile', 'Watch'];
// let result1 = products1.splice(2,0,'Tablet', 'Camera')
// console.log(products1)

// 3 problem
                    
// let scores = ['Zainab', 'Ali', 'Farhan', 'Nida', 'Ayaan'];

// let result = scores.slice(0,3)
// console.log(result);

// 4 problem

// let sales = [220, 300, 280, 150, 400, 390, 310];

// let result = sales.splice(0,sales.length-2)

// console.log(sales);


// let arr = [1, 2, 3, 4, 5];
// arr.splice(2, 2); // remove 2 elements from index 2
// console.log(arr); // [1, 2, 5]


// 5 problerm

// let users = [
//   {name: 'Ahmed', active: true},
//   {name: 'Mira', active: false},
//   {name: 'John', active: true},
// ];

// users.pop()
// console.log(users);


// 6 problem

// let phoneNumbers = ['1234567890', '12345', '9876543210', '678901234','1234567891'];

// for(let i =1;i<phoneNumbers.length;i++){
//     if(phoneNumbers[i].length!==10){
//         phoneNumbers.splice(i,1)
//     }
// }
// console.log(phoneNumbers);


// 7 problem

// let prices = [100, 200, 300,400];

// let afterGst = prices.map((num)=> {
//    return num + num*0.18
// })
// console.log(afterGst);

// 8 problem 


// let sites = ['google', 'amazon', 'microsoft'];

// let afterMap = sites.map((com)=>{
//     return `${com}.com`
// })
// console.log(afterMap);

 
// 9 problem 

// let cart = [499, 1299, 299, 799];

// let total = cart.reduce(function(prev,curr){
//     return prev+curr
// })
// console.log(total)


// 10 problem


// let votes = ['A', 'C', 'A', 'C', 'B', 'A'];


// let result = votes.reduce((prev,curr)=>{
//     prev[curr] = (prev[curr] ||0)+1
//     return prev
// },{})
// console.log(result);


// let votes = ['A', 'C', 'A', 'C', 'B', 'A'];

// let result = votes.reduce((prev,curr)=>{
//     prev[curr] = (prev[curr] ||0) + 1
//     return prev
// },{})

// console.log(result);
