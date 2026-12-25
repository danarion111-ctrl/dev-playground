export {}

function isPalindrome(x:number): boolean {
    if(x < 0){
        return false;
    }

    const string = String(x)

    let right = string.length - 1
    let left = 0

    while (left < right) {
        if(string[right] !== string[left]) {
            return false;
        }
        else{
            right--;
            left++
        }
    }
    return true;
}

console.log(isPalindrome(-676)); // false
console.log(isPalindrome(676));  // true