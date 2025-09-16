// let arr = [-1, 0, 1, 2, -1, -4]
 
// for(let j = 0;j<arr.length;j++){
// for(let i = 0 ;i<arr.length;i++){
//     if(arr[i]>arr[i+1]){
//         let temp = arr[i]
//         arr[i]=arr[i+1]
//         arr[i+1]=temp
        
//     }
// }
// }
// let arr1 = arr
// console.log(arr1);







// // console.log(arr1);

// let i = 0;
// let j = 1;
// let k = 2;

// let result = []
// while (k<arr1.length) {
//     let sum = arr1[i]+arr1[j]+arr[k]
//     if(sum ==0){
//         result.push([arr1[i],arr1[j],arr[k]])
//     }else if(sum>0){
//         i++
//         j++
//         k++
//     } 
// }
// console.log(result);


// let arr = [-1, 0, 1, 2, -1, -4];
// arr.sort((a, b) => a - b);

// let result = [];

// for (let i = 0; i < arr.length - 2; i++) {
//     if (i > 0 && arr[i] === arr[i - 1]) continue;  // Skip duplicates
    
//     let left = i + 1;
//     let right = arr.length - 1;
    
//     while (left < right) {
//         let sum = arr[i] + arr[left] + arr[right];
        
//         if (sum === 0) {
//             result.push([arr[i], arr[left], arr[right]]);
            
//             // Skip duplicate lefts
//             while (left < right && arr[left] === arr[left + 1]) left++;
//             // Skip duplicate rights
//             while (left < right && arr[right] === arr[right - 1]) right--;
            
//             left++;
//             right--;
//         } else if (sum < 0) {
//             left++;  // Need a larger number
//         } else {
//             right--;  // Need a smaller number
//         }
//     }
// }

// console.log(result);


// let arr = [-1, 0, 1, 2, -1, -4]

// let arr1 = arr.sort((a,b)=>a-b)

// console.log(arr);

// let result = []

// for(let i = 0;i<arr1.length-2;i++){
//     if (i>0&&arr1[i]===arr1[i-1]) {
//         continue;
//     }    
//     let left = i+1
//     let right = arr1.length-1

//     while (left<right) {
//         let sum = arr[i] + arr[left] + arr[right]

//         if (sum===0) {
//             result.push([arr[i], arr[left], arr[right]])

//              while (left < right && arr[left] === arr[left + 1]) left++;
//              while (left < right && arr[right] === arr[right - 1]) right--;
//             left++
//             right--
//         }else if (sum < 0) {
//             left++;  
//         } else {
//             right--;   
//         }
//     }
// }
// console.log(result);
