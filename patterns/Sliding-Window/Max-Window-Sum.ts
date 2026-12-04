export {}

function maxWindowSum(nums:number[] , k:number) {
    let sum:number = 0;

    for(let i:number = 0 ; i < k ; i++) {
        sum += nums[i];
    }
    let maxSum:number = sum;

    for(let right = k ; right < nums.length; right++) {
        sum += nums[right];
        sum -= nums[right - k];

        maxSum = Math.max(maxSum, sum);
    }
    return maxSum;
}

console.log(maxWindowSum([4, 2, 7, 1, 8, 3], 3)
)   