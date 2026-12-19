// Example 1: Write a function that returns the count of digits in a number

const positiveNum = 235265;
const negativeNum = -2395265;

function countDigits(n) {
  if (n === 0) return 1;

  n = Math.abs(n); // Returns the absolute, converting negative numbers to positive

  let count = 0;
  while (n > 0) {
    n = Math.floor(n / 10);
    count++;
  }
  return count;
}

const result = countDigits(positiveNum);
console.log(`Total number of digits: ${result}`);

const output = countDigits(negativeNum);
console.log(`Total number of digits: ${output}`);

const result1 = countDigits(0);
console.log(`Total number of digits: ${result1}`);
