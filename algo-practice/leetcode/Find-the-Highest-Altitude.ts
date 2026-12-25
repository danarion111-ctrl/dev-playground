export{}

function largestAltitude(gain:number[]):number {
    let maxAltitude:number = 0
    let currentAltitude:number = 0

    for(let altitude of gain){
        currentAltitude += altitude
        if(currentAltitude > maxAltitude){
            maxAltitude = currentAltitude
        }
    }

    return maxAltitude
}

console.log(largestAltitude([-5, 1, 5, 0, -7]));
