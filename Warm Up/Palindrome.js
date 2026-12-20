function findPalindrome(num) {
  if (num < 0) return console.log("Not Palindrome");
  let rev = 0;
  let input = num;

  while (num > 0) {
    let rem = num % 10;
    rev = 10 * rev + rem;
    num = Math.floor(num / 10);
  }

  if (rev === input) {
    console.log("Palindrome");
  } else {
    console.log("Not Palindrome");
  }
}

findPalindrome("121");
findPalindrome(121);
findPalindrome(-121);
findPalindrome(123);
findPalindrome(0);
findPalindrome(1);
