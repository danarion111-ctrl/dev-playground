export {}

function longestUnique(str:string){
    let maxLength = 0
    let left = 0
    let unique = new Set()

    for(let right = 0; right < str.length; right++){
        while(unique.has(str[right])){
            unique.delete(str[left])
            left++
        }
        unique.add(str[right])
        maxLength = Math.max(maxLength, right - left + 1)
    }
    return maxLength
}

console.log(longestUnique("abcabcbb"))
console.log(longestUnique("aaaa"))