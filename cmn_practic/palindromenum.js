function isPalindrome(num) {
    if (num < 0) {
        return false;
    }

    let reversedNum = 0;
    let originalNum = num;

    while (num > 0) {
        const digit = num % 10;
        reversedNum = reversedNum * 10 + digit;
        num = Math.floor(num / 10);
    }
    return originalNum === reversedNum;
}
console.log(isPalindrome(parseInt(prompt("Enter a number: "))));  