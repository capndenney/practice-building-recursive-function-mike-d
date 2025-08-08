function reverseString(string) {
    if (string.length <= 1) { //<=1 to account for nulls as opposed to === 1
        return string;
    } return reverseString(string.slice(1)) + string[0];
}

console.log(reverseString("hello"));
console.log(reverseString("recursion"));
console.log(reverseString("a"));
console.log(reverseString(""));