export{}

function compactArray(nums: number[]){
    let write = 1

    for(let read = 1 ; read < nums.length; read++){
        if(nums[read] !== nums[write - 1 ]){
            nums[write] = nums[read]
            write++
        }
    }
    return write
}

const numbers = [1, 1, 2, 2, 2, 3, 4, 4];
const length = compactArray(numbers);
console.log(length);