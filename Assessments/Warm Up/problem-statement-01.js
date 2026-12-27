// Problem: Analyze an array of numbers

// Implement:
// The function must return an object containing:
// 1. largest — largest number in the array.
// 2. secondLargest — second-largest distinct number.
// 3. evenCount — total number of even elements.
// 4. negativeNumbers — an array containing all negative elements.

function analyzeNumbers(numbers) {
  let largest = null;
  let secondLargest = null;
  let evenCount = 0;
  let negativeNumbers = [];

  for (let i = 0; i < numbers.length; i++) {
    if (largest === null || numbers[i] > largest) {
      secondLargest = largest;
      largest = numbers[i];
    } else if (
      numbers[i] !== largest &&
      (secondLargest === null || numbers[i] > secondLargest)
    ) {
      secondLargest = numbers[i];
    }
    if (numbers[i] % 2 === 0) {
      evenCount++;
    }
    if (numbers[i] < 0) {
      negativeNumbers.push(numbers[i]);
    }
  }

  return { largest, secondLargest, evenCount, negativeNumbers };
}

console.log(analyzeNumbers([10, 5, 10, 8, 7, -4, -2, 0]));

console.log(analyzeNumbers([-10, -5, -20]));
console.log(analyzeNumbers([5, 5, 5]));
console.log(analyzeNumbers([0]));
console.log(analyzeNumbers([]));
console.log(analyzeNumbers([-5, -10, -3, -3, -8]));
