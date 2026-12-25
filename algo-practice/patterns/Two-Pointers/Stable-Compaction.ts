export{}

function moveNegatives(numbers:number[]) {
    let write = 0
    const negatives: number[] = []

    for (let read = 0; read < numbers.length; read++) {
        if (numbers[read] >= 0) {
            numbers[write] = numbers[read];
            write++;
        }else{
            negatives.push(numbers[read]);
        }
    }

    for(let i = 0 ; i < negatives.length; i++){
        numbers[write] = negatives[i]
        write++;
    }

    return numbers;
}

console.log(moveNegatives([4, -2, 7, -5, 3]))
