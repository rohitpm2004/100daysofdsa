let visitors = [120, 80, 100, 90, 150, 110, 70]  
let k = 3

function minimum(visitors,k){
    let max = 0
    let curr = 0
    for(let i = 0;i<k;i++){
        curr+=visitors[i]
    }
    max = curr
    for(let i = k;i<visitors.length;i++){
        curr = curr - visitors[i-k]+visitors[i]
        max = Math.min(max,curr)
    }
    return max
}
console.log(minimum(visitors,k));
