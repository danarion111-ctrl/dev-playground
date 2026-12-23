export {}

function findMaxAverage(arr:number[] , k:number):number{
    let sum:number = -Infinity;
    let windowSum:number = 0;

    for (let i= 0; i<arr.length; i++){
        windowSum += arr[i];
        if(i >= k - 1){
            sum = Math.max(windowSum, sum);
            windowSum -= arr[i-k+1]
        }
    }

    return sum/k
}