export {}

function heightChecker(height:number[]):number{
    const sortedHeight:number[] = [...height].sort((a , b)=> a - b)
    let count:number = 0

    for(let i= 0; i< height.length; i++){
        if(height[i] !== sortedHeight[i]){
            count++
        }
    }

    return count
}

console.log(heightChecker([1, 1, 4, 2, 1, 3]));