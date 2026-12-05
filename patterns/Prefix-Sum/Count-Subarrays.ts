export {}

function countSubarrays(
    nums: number[],
    target: number
){
    let sum:number = 0
    let count:number = 0

    const seen = new Map<number, number>()
    seen.set(0 , 1)

    for(let num of nums){
        sum += num

        const need = sum - target

        if(seen.has(need)){
            count += seen.get(need)!
        }

        seen.set(sum , (seen.get(sum) ?? 0) + 1)
    }

    return count
}

console.log(countSubarrays([1, 2, 1, 2], 3))
