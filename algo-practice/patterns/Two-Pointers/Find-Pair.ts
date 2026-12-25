export {}

function hasPair(
    numbers: number[],
    target: number
):boolean{
    let left = 0
    let right = numbers.length - 1;

    while (left < right){
        const sum = numbers[left]+numbers[right]

        if(sum < target){
            left++
        }
        else if(sum > target){
            right--
        }
        else{
            return true
        }
    }
    return false
}

console.log(hasPair([1, 3, 5, 7, 9], 10))
console.log(hasPair([2, 4, 6, 8], 15))