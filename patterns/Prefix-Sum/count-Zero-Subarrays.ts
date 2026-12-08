export {}

function countZeroSubarrays(nums: number[]) {
    let count = 0
    let sum = 0

    const map = new Map<number , number>()
    map.set(0 , 1 )

    for(let num of nums) {
        sum += num
        if(map.has(sum)) {
            count += map.get(sum) ?? 0
        }

        map.set(sum , (map.get(sum) || 0) + 1)
    }
    return count
}

console.log(countZeroSubarrays([1 , -1 , 2 ,-2]))