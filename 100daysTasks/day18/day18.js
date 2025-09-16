// let nums = [4, 2, 1, 7, 8, 1, 2, 8, 1]
// let k = 8  
// let len = 3
// function findEights(nums,k,len){
//     let count = 0
//     let curr = 0
//     for(let i = 0;i<len;i++){
//         curr += nums[i]
//     }
//       if(curr <= k) count++
     
//     for(let i =len;i<nums.length;i++){
//         curr = curr-nums[i-len]+nums[i]
//           if(curr <= k) count++
//     }


//     return count
    
    
// }
// console.log(findEights(nums,k,len))






// let arr = [20,2,81,3,4,50,5,6,7,30]
// let k = 3
// function maxsum(arr,k){
   
//    let win = 0
//    for(let i =0;i<k;i++){
//       win += arr[i]
//    }
//     let max = win
//    for(let i = k;i<arr.length;i++){
//       win = win-arr[i-k]+arr[i]
//       max = Math.max(max,win)
//    }
   
//    return max
// }
// console.log(maxsum(arr,k));











// let nums = [4, 2, 1, 7, 8, 1, 2, 8, 1]
// let k = 8 
// function findLength(nums,k){
//     let start = 0 
//     let win = 0
//     let max = 0

//     for(let i = 0;i<nums.length;i++){
//       win += nums[i]
//       while(win>k){
//         win-=nums[start]
//         start++
//       }
//       max = Math.max(max,i-start+1)

//     }
//     return max
// }
// console.log(findLength(nums,k));
