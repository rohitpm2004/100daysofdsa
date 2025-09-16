visits = [10, 20, 30, 40, 50, 60, 70]  
k = 3

let total = 0 
for (let i = 0; i <=visits.length-3; i++) {
    let currentSum = 0
    for (let j = i; j < i+k; j++) {
        currentSum+=visits[j]
    }
    total = Math.max(total,currentSum)
}
console.log(total);

