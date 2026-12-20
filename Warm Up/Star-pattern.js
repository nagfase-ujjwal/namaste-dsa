const n = 4;

// Example 1: Square pattern with n stars in each row

for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j < n; j++) {
    row += "* ";
  }
  console.log(row);
}

console.log("-----------------------------------------------");

// Example 2: Increasing left-aligned star triangle

for (let i = 0; i < n; i++) {
  let row = "";
  for (let j = 0; j <= i; j++) {
    row += "* ";
  }
  console.log(row);
}

console.log("-----------------------------------------------");

// Example 3: Increasing number triangle (each row counts from 1)
const m = 5;

for (let i = 1; i <= m; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += j + " ";
  }
  console.log(row);
}

console.log("-----------------------------------------------");

// Example 4: Repeated-row-number triangle

for (let i = 1; i <= m; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += i + " ";
  }
  console.log(row);
}

console.log("-----------------------------------------------");

// Example 5: Decreasing-height number triangle (each row counts from 1)
let x = 5;
for (let i = 0; i < x; i++) {
  let row = "";
  for (let j = 0; j < x - i; j++) {
    row += j + 1 + " ";
  }
  console.log(row);
}

console.log("-----------------------------------------------");

// Example 6: Decreasing-height star triangle

for (let i = 0; i < x; i++) {
  let row = "";
  for (let j = 0; j < x - i; j++) {
    row += "* ";
  }
  console.log(row);
}
