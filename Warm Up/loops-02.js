// Problem Statement 1:-
// Write a function that searches for an element in an array and returns the first matching index,
// if the element is not present then just return -1

const arr = [12, 7, 18, 5, 20, 9, 2];
const arr2 = [34, 3, 44, 9, 2, 4];

function elementFinder(array, target) {
  for (let i = 0; i < array.length; i++) {
    if (target === array[i]) {
      return i;
    }
  }
  return -1; // Return passes the result to the caller
}

let result = elementFinder(arr, 9);
console.log(result); // Output: 5

result = elementFinder(arr2, 89);
console.log(result); // Output: -1

// ------------------------------------------------------------------

// Problem Statement 2:-
// Write a function that returns the number of negative numbers in an array
// 1. Return the total number of negative numbers present
// 2. Return a new array containing all the negative numbers
// 3. Return an object containing the total count and a new array of negative numbers.

const numbers = [34, -3, 44, 0, -9, 2, 4];

function negativeFinder(array) {
  let totalNegative = 0;
  const negativeNumbers = [];

  for (let i = 0; i < array.length; i++) {
    if (array[i] < 0) {
      negativeNumbers.push(array[i]);
      totalNegative++;
    }
  }
  return { totalNegative, negativeNumbers };
}

const total = negativeFinder(numbers);
console.log(`Total Negative numbers in the array: ${total.totalNegative}`); // Output: 2
console.log(`Negative numbers in the array: ${total.negativeNumbers}`); // Output: -3, -9

// ------------------------------------------------------------------

// Problem Statement 3:-
// Write a function that returns
// 1. largest number in an array
// 2. Smallest number in an array

const data = [, -2, 0, 12, 1, , -1, 7, 18, 5, 20, -9, 2];
const data2 = [-2, 0, 12, 1, , -1, 7, 18, 5, 20, -9, 2];

function largestAndSmallestNumber(array) {
  let largest;
  let smallest;
  if (0 in array) {
    // Index 0 exists
    largest = array[0];
    smallest = array[0];
  } else {
    // Infinity in JS exists
    largest = -Infinity; // Min value
    smallest = Infinity; // Max value
  }

  for (let i = 1; i < array.length; i++) {
    if (array[i] > largest) {
      largest = array[i];
    } else if (array[i] < smallest) {
      smallest = array[i];
    }
  }
  return { largest, smallest };
}

let output = largestAndSmallestNumber(data); // Index 0 is empty
console.log(`Largest number within the array: ${output.largest}`); // Output: 20
console.log(`Smallest number within the array: ${output.smallest}`); // Output: -9

output = largestAndSmallestNumber(data2);
console.log(`Largest number within the array: ${output.largest}`); // Output: 20
console.log(`Smallest number within the array: ${output.smallest}`); // Output: -9
