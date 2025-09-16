let days = [1, 0, 1,,0, 1, 0,1,0, 0,1, 1, 1, 1, 0];
let k = 2;

let maxLength = 0;

for (let start = 0; start < days.length; start++) {
    let zerosCount = 0;
    for (let end = start; end < days.length; end++) {
        if (days[end] === 0) {
            zerosCount++;
        }
        if (zerosCount > k) {
            break; // 
        }
        let currentLength = end - start + 1;
        if (currentLength > maxLength) {
            maxLength = currentLength;
        }
    }
}

console.log(maxLength); 
