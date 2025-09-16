 
// let deliveries = ["tomato", "onion", "bread", "lettuce", "tomato", "cheese", "onion"]  
// let required = ["tomato", "cheese", "onion"]  

// function know(deliveries,required){

//     let minLen = Infinity

//    for(let i = 0;i < deliveries.length;i++){
//     let  found = new Set()

//     for(let j = i;j < deliveries.length;j++){
//         if(required.includes(deliveries[j])){
//             found.add(deliveries[j])
//         }
    
//     if(found.size===required.length){
//         minLen = Math.min(minLen,j-i+1)
//         break;
//     }
//     }

//    }

//   return minLen === Infinity? -1 : minLen
// }
// console.log(know(deliveries,required));


// function smallestWindow(deliveries, required) {
//   let requiredSet = new Set(required);
//   let requiredCount = requiredSet.size;

//   let windowCount = new Map();
//   let have = 0; // number of unique required ingredients we currently have
//   let res = Infinity;

//   let left = 0;
//   for (let right = 0; right < deliveries.length; right++) {
//     let ing = deliveries[right];

//     // update window count
//     if (requiredSet.has(ing)) {
//       windowCount.set(ing, (windowCount.get(ing) || 0) + 1);
//       if (windowCount.get(ing) === 1) {
//         have++;
//       }
//     }

//     // shrink window if valid
//     while (have === requiredCount) {
//       res = Math.min(res, right - left + 1);

//       // remove leftmost ingredient
//       let leftIng = deliveries[left];
//       if (requiredSet.has(leftIng)) {
//         windowCount.set(leftIng, windowCount.get(leftIng) - 1);
//         if (windowCount.get(leftIng) === 0) {
//           have--;
//         }
//       }
//       left++;
//     }
//   }

//   return res === Infinity ? -1 : res;
// }

// // Example usage:
// let deliveries = ["tomato", "onion", "bread", "lettuce", "tomato", "cheese", "onion"];
// let required = ["tomato", "cheese", "onion"];
// console.log(smallestWindow(deliveries, required)); // Output: 3





 