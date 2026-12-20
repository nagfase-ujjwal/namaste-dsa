// Print Hello World using function
function printHelloWorld(message) {
  console.log(message);
}

printHelloWorld("Hello World");

// Greeting Function
function greet(greeting) {
  console.log(`Namaste, ${greeting}`);
}

let personName = "MS Dhoni";
greet("Ujjwal");
greet(personName);

// Function to add two numbers
let num1 = 12;
let num2 = 24;

function addition(n1, n2) {
  const result = n1 + n2;
  console.log(`Result of Addition: ${result}`);
}

addition(num1, num2);
console.log(typeof addition);

// Function to multiply two numbers
function multiply(n1, n2) {
  const result = n1 * n2;
  console.log(`Result of Multiplication: ${result}`);
}

multiply(num1, num2);

// Return the result of function - Function to calculate Square of number
function square(n) {
  const result = n * n;
  return result;
}

let value = square(num1);
console.log(`Value of Square: ${value}`);

value = square(2);
console.log(`Value of Square: ${value}`);

// Create a function to check if a person is eligible to vote or not - If/else learning
function vote(age) {
  let result;
  if (age < 0) {
    result = "Invalid Input";
  } else if (age >= 18) {
    result = "Eligible to Vote";
  } else {
    result = "Not Eligible to Vote";
  }
  return result;
}

let voteCriteria = vote(18);
console.log(`She is ${voteCriteria}`);

voteCriteria = vote(7);
console.log(`He is ${voteCriteria}`);

// Function to check if a number is even or odd
function isEvenOdd(num) {
  let result;
  if (num % 2 === 0) {
    result = "Even";
  } else {
    result = "Odd";
  }
  return result;
}

let output = isEvenOdd(2);
console.log(`Number is ${output}`);

output = isEvenOdd(1);
console.log(`Number is ${output}`);

output = isEvenOdd(9258274);
console.log(`Number is ${output}`);

// Q5. Practical coding

// Write a function called checkNumber() that:
// - Accepts a number.
// - Returns "Positive" if greater than zero.
// - Returns "Negative" if less than zero.
// - Returns "Zero" if equal to zero.
// Call it with 10, -5, and 0, and print all three results.

function checkNumber(num) {
  if (num > 0) {
    return "Positive";
  } else if (num < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}

let checking = checkNumber(12);
console.log(`Number is ${checking}`);

checking = checkNumber(-21);
console.log(`Number is ${checking}`);

checking = checkNumber(0);
console.log(`Number is ${checking}`);
