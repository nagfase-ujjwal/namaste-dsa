// For Loops:-

// Print Hello World onto console 5 times
for (let i = 0; i <= 4; i++) {
  console.log("Hello World");
}

for (let i = 2; i < 9; i = i + 3) {
  console.log(`HW + ${i + 2}`);
}

// Decrement Update
for (let i = 5; i > 0; i--) {
  console.log(`HW - ${i}`);
}

// Infinite Loop
// for (i = 1; i > 0; i++) {
//   console.log(i);
// }

// Call a function inside for loop
function greet(name) {
  console.log(`Namaste ${name}`);
}
for (let i = 0; i < 10; i++) {
  greet("Ujjwal");
}

// Printing all elements present inside an array
// Print all the even numbers within the array

const arr = [34, 3, 44, 9, 2, 4];

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
  if (arr[i] % 2 === 0) {
    console.log(`${arr[i]} is even`);
  } else {
    console.log(`${arr[i]} is odd`);
  }
}

// ------------------------------------------------------------------

// While Loop:-
let x = 0;
while (x < 5) {
  console.log(`${x} + While Loop`);
  x++;
}

// Write a for loop that:
// 1. Prints every number.
// 2. Prints only the even numbers.
// 3. Counts how many even numbers are present.
// 4. Prints the final count after the loop.
const numbers = [12, 7, 18, 5, 20, 9, 2];
let counter = 0;

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
  if (numbers[i] % 2 === 0) {
    console.log(numbers[i] + " is even");
    counter++;
  }
}
console.log("Total even numbers within the array:" + counter);
