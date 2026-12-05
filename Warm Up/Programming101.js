const fName = "Ujjwal";
const lName = "Nagfase";

const FullName = fName + " " + lName;

const a = 10;
const b = 22;

let sum = a + b;
let sub = a - b;
let multiply = a * b;

console.log(`Hello ${FullName}`);
console.log(`Sum is ${sum}, ` + `Sub is ${sub},` + ` Multiply is ${multiply}`);

// Arrays - Stores Data in Index Value pairs starting from 0 indexing

let arr = [2, "", 0, 4, 99, "nagaland", true, NaN, ["Ujjwal", 4, 21, false]];
let arrSum = arr[0] + arr[4];

console.log(
  `Array ${arr}` +
    ` Value of 1st position is ${typeof arr[1]}` +
    ` Sum of Array ${arrSum}`,
);

console.log(`Accessing Nested Array value ${arr[8][0]}`);

// Objects - Stores data in key value pairs, no indexing

let obj = {
  roll_no: 21,
  name: "Ujjwal",
  bool: true,
  arr: [21, 34, 65, 7687, 23, "Nagfase"],
};

console.log(
  `Object ${JSON.stringify(obj)}` +
    ` Roll No ${obj.roll_no}` +
    ` Array inside Object ${obj.arr}`,
);
