let Input = "abcabcbb";

function substring(Input){
    let left = 0
    let seen = new Set()
    let maxLen = 0
    
    
    for(let right = 0;right<Input.length;right++){
        while(seen.has(Input[right])){
            seen.delete(Input[left])
            left++
        }
        seen.add(Input[right])
        maxLen = Math.max(maxLen,right-left+1)
    }
    return maxLen
}
console.log(substring(Input));
 