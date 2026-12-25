export {}

type Interval = [number, number]


const busy:Interval[] = [
    [9, 11],
    [10, 13],
    [15, 17],
    [16, 19],
    [22, 23]
];

function mergeBusyTime(intervals:Interval[]):Interval[] {
    const sortedArr = [...intervals].sort((a, b) => a[0] - b[0])
    const merged:Interval[] = [sortedArr[0]]
    for(let i = 1; i < sortedArr.length; i++){
        const current = sortedArr[i]
        const last = merged[merged.length - 1]

        if(current[0] <= last[1]){
            last[1] = Math.max(last[1], current[1],
        )
        }else{
            merged.push(current)
        }
    }
    return merged
}


console.log(mergeBusyTime(busy))