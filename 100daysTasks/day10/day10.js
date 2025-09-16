
let userA = [[9, 11], [13, 15], [18, 20]]  
let userB = [[10, 12], [14, 16], [17, 18]]

let marg = userA.concat(userB)

marg.sort((a,b)=>a[0]-b[0])
console.log(marg);

let result = [];
result.push(marg[0])

for(let i = 1;i<marg.length;i++){
    let last = result[result.length-1]
    let current = marg[i]
    if (current[0] <= last[1]) {
        last[1] = Math.max(last[1], current[1]);
    } else {
        result.push(current);
    }
}
console.log(result);


 