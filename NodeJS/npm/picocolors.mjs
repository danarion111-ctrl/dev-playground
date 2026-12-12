import pc from 'picocolors'

function isEven(number){
    if(number % 2 === 0){
        return pc.green(`${number} is even`)
    }else {
         return pc.red(`${number} isn't even`)
    }
}

console.log(isEven(5))
console.log(isEven(8))