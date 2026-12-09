// Find the second Largest number in an array

const numbers = [4, 9, 7, 2, 8, 0, 9, 1];
const negativeNumbers = [-4, -9, -1, -7, -2, -8, -1];

function secondLargest(array) {
  if (array.length < 2) {
    return "Array should have atleast 2 elements";
  }
  let largest = -Infinity;
  let secondLargest = -Infinity;

  for (let i = 0; i < array.length; i++) {
    if (array[i] > largest) {
      secondLargest = largest;
      largest = array[i];
    } else if (array[i] > secondLargest && array[i] !== largest) {
      secondLargest = array[i];
    }
  }
  return secondLargest;
}

let output = secondLargest(numbers);
console.log(`Second Largest number in array: ${output}`);

output = secondLargest(negativeNumbers);
console.log(`Second Largest number in array with negative elements: ${output}`);

// ---------------------------------------------------------------------------------------------

// Find the Third Largest number in an array

function thirdLargest(arr) {
  if (arr.length < 3) {
    return "Array should have atleast 3 elements";
  }
  let largest = -Infinity;
  let secondLargest = -Infinity;
  let thirdLargest = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      thirdLargest = secondLargest;
      secondLargest = largest;
      largest = arr[i];
    } else if (arr[i] > secondLargest && arr[i] !== largest) {
      thirdLargest = secondLargest;
      secondLargest = arr[i];
    } else if (
      arr[i] > thirdLargest &&
      arr[i] !== secondLargest &&
      arr[i] !== largest
    ) {
      thirdLargest = arr[i];
    }
  }

  return thirdLargest;
}

let result = thirdLargest(numbers);
console.log(`Third Largest number in array: ${result}`);

result = thirdLargest(negativeNumbers);
console.log(
  `Third Largest number in an array with negative elements: ${result}`,
);
