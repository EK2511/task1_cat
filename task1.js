// task 1
function isPalindrome(str) {
  const cleaned = str.toLowerCase().replaceAll(" ", "");
  const reversed = cleaned.split("").reverse().join("");

  return cleaned === reversed;
}

console.log(isPalindrome("Never odd or even")); 
console.log(isPalindrome("Frontend")); 


