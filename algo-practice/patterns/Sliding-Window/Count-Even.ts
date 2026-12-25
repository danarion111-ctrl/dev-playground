export {}

function countEven(nums:number[] , k:number):number[]{
if(k <= 0 || k > nums.length){
    return []
}

const result:number[] = []
let evenCount:number = 0

    for(let right = 0; right < nums.length; right++){
        if(nums[right] % 2 == 0){
            evenCount++
        }

        if(right >= k - 1){
            result.push(evenCount)

            if(nums[right - k + 1 ] % 2 == 0){
                evenCount--
            }
        }

    }
    return result
}

console.log(countEven([2 , 3 ,4 ,6 ,5 ,7, 8] , 3))