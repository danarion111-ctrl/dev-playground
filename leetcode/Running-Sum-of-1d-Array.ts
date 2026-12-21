export {}

function runningSum(arr:number[]) :number[]{
    let prefixArr:number[] = [];
    let sum:number = 0

    for(let num of arr){
        sum += num
        prefixArr.push(sum)
    }

    return prefixArr;
}

console.log(runningSum([3, 1, 2, 10, 1]))