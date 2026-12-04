export {}

function sumOfNums(arr: number[] , queries: number[][]) {
    let prefixSum:number = 0
    const prefix: number[] = []
    const results : number[] = []

    for (let i = 0; i < arr.length; i++) {
        prefixSum += arr[i]
        prefix.push(prefixSum)
    }

    for (let j = 0; j < queries.length; j++) {
        const [left , right] = queries[j]
        const rangeSum = left === 0
        ?prefix[right]
        :prefix[right] - prefix[left - 1]
        results.push(rangeSum)
        }

    return results
}
const nums = [3, 5, 2, 8, 1]

const queries = [
    [0, 2],
    [1, 3],
    [2, 4]
]

console.log(sumOfNums(nums , queries))