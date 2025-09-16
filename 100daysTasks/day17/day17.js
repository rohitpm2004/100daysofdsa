nums = [2, 1, 5, 1, 3, 2]
let k = 8  
function countValid(nums,k) {
let count = 0
for (let i = 0; i < nums.length-2; i++) {
    let num = nums.slice(i,i+3)
    let result = num.reduce((prev,curr)=>{
        return prev+curr
    },0)
    console.log(num);
    
    if (result<=k) {
        count++
    }
}
return count
}
console.log(countValid(nums,k));







// Output: 4  
// Explanation: The subarray [1, 5, 1, 3] has a sum of 10 (too large),  
// but [2, 1, 5] has sum 8 and length 3,  
// [1, 5, 1, 3] → sum = 10 (invalid),  
// Longest valid length is 4 ([1, 5, 1, 1] or [5, 1, 3, 2] etc.).



