// // 🚀 Day 19 - DSA Challenge

// // Topic: Arrays / Strings – Sliding Window (Optimized Approach)

// // 🧠 Problem Statement:
// // You're analyzing user browsing behavior. You are given a list of webpages (as strings), visited in order, and a window size k. You need to determine if any window of k consecutive pages contains all unique pages (no repeats).

// // If such a window exists, return true. Otherwise, return false.

// // 📥 Input:
// // pages = ["home", "about", "products", "home", "cart", "checkout"]  
// // k = 3

// // 📤 Output: true

// // Explanation:
// // The window ["about", "products", "home"] contains all unique entries.

// // ⚡ Your Task:
// // ▫ Solve this using an optimized sliding window approach.
// // ▫ Avoid using brute force (O(n*k))  aim for O(n) time complexity.



// // let pages = ["home", "about", "products", "home", "cart", "checkout"]  

// // let k = 3

// // function unique(pages,k){
// //     for(let i = 0;i<=pages.length-k;i++){
// //         let window = pages.slice(i,i+k);
// //         let set = new set(window)

// //     }
// // }

// // let pages = ["home",  "about",  "home","products", "cart", "checkout"]

// // let k = 3

// // function abcUnique(pages,k){
// // for(let i = 0 ; i<=pages.length - k;i++){
// //     let window = pages.slice(i,i+k)
// //     let set = new Array(window)
// //     console.log(set);
// //     if (set.length === k) { 
// //             return true;
// //         }
// // }
// // return false
// // }
// // console.log(abcUnique(pages, k))

// let pages = ["home",  "about",  "home","products", "cart", "checkout"]

// let k = 3


// function unique(pages,k){
//     let win = []
//     let left = 0

//     for (let right = 0; right < pages.length; right++) {
        
//         while(win.includes(pages[right])){
//             win.shift()
//             left++
//         }
//         win.push(pages[right])

//         if(win.length===k){
//             return true
//         }
        
//     }
//     return false
// }



// console.log(unique(pages,k));





// let arr = ["home",  "about",  "home","products", "cart", "checkout"]



// let result = []

// for(let i= 0 ;i<arr.length;i++){
//     if(!result.includes(arr[i])){
//         result.push(arr[i])
//     }
// }
// console.log(result.length);

// if(result.length >= 3){
//     console.log(true);
     
// }else{
//    console.log(false);
// }

