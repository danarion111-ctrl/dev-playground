export{}

function longestValid(nums:number[] , target:number){
    let left = 0
    let sum = 0
    let maxLength = 0

    for(let right = 0 ; right < nums.length; right++){
sum += nums[right];

while( sum > target){
    sum -= nums[left]
    left++
}
maxLength = Math.max(right - left + 1, maxLength)
    }
    return maxLength
}


console.log(longestValid([2, 1, 3, 2, 1, 1], 5))