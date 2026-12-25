export{}

function isPalindrome(numbers:number[]){
    let right = numbers.length - 1
    let left = 0
    while (left < right){
        if (numbers[right] !== numbers[left]){
    return false;
        }
        right--
        left++
    }
    return true;
}
console.log(isPalindrome([6 ,7 ,6] ));
console.log(isPalindrome([1, 2 , 2 , 1]));
console.log(isPalindrome([3, -1, 0, -5, 8, -2, 4]));