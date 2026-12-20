// Example 1:-
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    console.log(`i = ${i} j = ${j}`);
  }
}

console.log("------------------------------------");

// Example 2:-
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < i; j++) {
    console.log(`i = ${i} j = ${j}`);
  }
}

console.log("------------------------------------");

// Example 3:-
for (let i = 0; i < 5; i++) {
  for (let j = 0; j <= i; j++) {
    console.log(`i = ${i} j = ${j}`);
  }
}

console.log("------------------------------------");

// Example 4:-
for (let i = 0; i < 3; i++) {
  for (let j = i; j > 0; j--) {
    console.log(`i = ${i} j = ${j}`);
  }
}

console.log("------------------------------------");

// Example 5:-
for (let i = 0; i < 3; i++) {
  for (let j = i; j >= 0; j--) {
    console.log(`i = ${i} j = ${j}`);
  }
}

console.log("------------------------------------");

// Example 6:-
for (let i = 5; i > 0; i--) {
  for (let j = 0; j < i; j++) {
    console.log(`i = ${i} j = ${j}`);
  }
}

console.log("------------------------------------");

// Example 7:-
let output = "";

for (let row = 1; row <= 5; row++) {
  for (let col = 1; col <= 5; col++) {
    output += row * col + " ";
  }
  output += "\n";
}

console.log(output);
console.log(typeof output);
