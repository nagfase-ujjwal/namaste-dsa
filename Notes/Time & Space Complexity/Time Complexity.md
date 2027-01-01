# Time Complexity

## What is time complexity?

**Time complexity** describes how the number of operations in an algorithm changes as the input size grows.

It helps us compare algorithms by their **speed efficiency**, especially when the input becomes very large.

```text
Low time complexity = Fewer operations = Faster growth
```

### Time complexity is not the same as execution time

The execution time of a program can change because of the machine, processor, browser, or other system conditions.

Time complexity, on the other hand, describes how the work performed by the algorithm grows when the input size grows.

For example, the same algorithm may take longer on a slower computer, but its time complexity remains the same.

---

## Input size

The input size is usually represented by **n**.

For array problems, `n` normally means the number of elements in the array.

```js
// n = 100
const numbers = [
  /* 100 elements */
];
```

---

## Linear search

Linear search checks each element one by one until it finds the required value.

```js
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }

  return -1;
}
```

If the array has `n` elements, the loop may need to check all `n` elements.

```text
n elements -> up to n checks
```

For an array with 100 elements, linear search may run 100 times in the worst case.

**Time complexity:** `O(n)`

---

## Binary search

Binary search finds an element by repeatedly dividing a sorted array into halves.

Binary search only works with a **sorted array**.

### How it works

1. Find the middle element.
2. Compare it with the element being searched.
3. If the required element is smaller, search the left half.
4. If the required element is larger, search the right half.
5. Repeat until the element is found or the remaining array has size `1`.

With each step, the number of possible elements becomes half:

```text
n -> n/2 -> n/4 -> n/8 -> ... -> 1
```

### Calculating logarithmic complexity

Let `x` be the number of times we divide the array.

```text
n / 2^x = 1
n = 2^x
x = log2(n)
```

Because the array is divided by `2` each time, the time complexity is:

```text
O(log n)
```

For an array with 100 elements, the array size may change as follows:

```text
100 -> 50 -> 25 -> 12 -> 6 -> 3 -> 1
```

This requires at most 7 steps.

**Time complexity:** `O(log n)`

---

## Comparing linear and binary search

| Algorithm     | Worst-case complexity | Array size | Maximum iterations |
| ------------- | --------------------- | ---------- | ------------------ |
| Linear search | `O(n)`                | 100        | 100                |
| Binary search | `O(log n)`            | 100        | 7                  |

As the input size grows, binary search checks much fewer elements than linear search.

```text
Binary search is more efficient than linear search.

O(log n) < O(n)
```

---

## Big O notation

**Big O notation** represents an upper bound on the growth of an algorithm.

In this context, it describes the worst-case number of operations required as the input size grows.

| Algorithm     | Big O      |
| ------------- | ---------- |
| Linear search | `O(n)`     |
| Binary search | `O(log n)` |

---

## Common time complexities

### Constant time: `O(1)`

An algorithm has constant time complexity when it always performs the same fixed number of operations, regardless of input size.

```js
function getFirstElement(arr) {
  return arr[0];
}
```

Accessing an array element using its index only requires one operation.

Even if the array contains 10, 100, or 1000 elements, accessing index `5` still takes constant time:

```js
function getElementAtIndexFive(arr) {
  return arr[5];
}
```

**Time complexity:** `O(1)`

---

### Linear time: `O(n)`

The time grows directly with the input size.

```text
n elements -> n operations
```

Examples include checking every element in an array or traversing a list once.

**Time complexity:** `O(n)`

---

### Logarithmic time: `O(log n)`

The input is repeatedly divided into smaller parts.

```text
n -> n/2 -> n/4 -> n/8 -> ... -> 1
```

Binary search is a common example.

**Time complexity:** `O(log n)`

---

### Quadratic time: `O(n²)`

A nested loop may produce quadratic time when both loops run based on `n`.

```js
for (let i = 0; i < n; i++) {
  for (let j = 0; j < n; j++) {
    // O(1) operation
  }
}
```

The outer loop runs `n` times, and the inner loop also runs `n` times for each outer-loop iteration.

```text
n × n = n² operations
```

**Time complexity:** `O(n²)`

---

### Linearithmic time: `O(n log n)`

This complexity occurs when an algorithm performs `n` operations and each operation involves a logarithmic process.

For example:

- An outer loop runs `n` times.
- Inside it, binary search takes `log n` time.

```text
n × log n = n log n
```

Merge Sort is an example of an algorithm with `O(n log n)` time complexity.

---

### Cubic time: `O(n³)`

Three nested loops can each run `n` times:

```text
n × n × n = n³
```

**Time complexity:** `O(n³)`

---

### Exponential time: `O(2ⁿ)`

Exponential algorithms can double their work when the input size increases by 1.

**Time complexity:** `O(2ⁿ)`

---

### Factorial time: `O(n!)`

Factorial complexity grows extremely quickly because it considers all possible permutations or arrangements.

**Time complexity:** `O(n!)`

---

## Complexity comparison

The following list is ordered from the most efficient to the least efficient:

```text
O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)
```

| Complexity   | Growth as n increases           |
| ------------ | ------------------------------- |
| `O(1)`       | Constant                        |
| `O(log n)`   | Slowly increasing               |
| `O(n)`       | Directly proportional to `n`    |
| `O(n log n)` | Slightly faster than linear     |
| `O(n²)`      | Quadratic                       |
| `O(n³)`      | Cubic                           |
| `O(2ⁿ)`      | Very fast exponential growth    |
| `O(n!)`      | Extremely fast factorial growth |

---

## Graph of common time complexities

The graphs below compare how quickly the operation count grows as `n` increases.

When all curves are shown on the same scale, very fast curves such as `O(n!)` make the slower curves almost flat. Therefore, the graphs are grouped by growth speed so every curve is easy to read.

### Constant, logarithmic, linear, and linearithmic growth

```mermaid
xychart-beta
    title "Slow-growth curves"
    x-axis "Input size (n)" [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    y-axis "Operations" 0 --> 40
    line [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    line [0, 1, 1.58, 2, 2.32, 2.58, 2.81, 3, 3.17, 3.32]
    line [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    line [0, 2, 4.75, 8, 11.61, 15.51, 19.65, 24, 28.53, 33.22]
```

The approximate values are:

| n | `O(1)` | `O(log n)` | `O(n)` | `O(n log n)` |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 1 | 0 | 1 | 0 |
| 2 | 1 | 1 | 2 | 2 |
| 5 | 1 | 2.32 | 5 | 11.61 |
| 10 | 1 | 3.32 | 10 | 33.22 |

As expected:

- `O(1)` remains constant.
- `O(log n)` grows very slowly.
- `O(n)` grows directly with the input.
- `O(n log n)` grows slightly faster than `O(n)`.

### Quadratic and cubic growth

```mermaid
xychart-beta
    title "Polynomial growth"
    x-axis "Input size (n)" [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    y-axis "Operations" 0 --> 1000
    line [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]
    line [1, 8, 27, 64, 125, 216, 343, 512, 729, 1000]
```

| n | `O(n²)` | `O(n³)` |
| ---: | ---: | ---: |
| 1 | 1 | 1 |
| 2 | 4 | 8 |
| 5 | 25 | 125 |
| 10 | 100 | 1000 |

These curves rise much faster than linear growth. When `n` doubles, a quadratic algorithm can become roughly four times slower, while a cubic algorithm can become roughly eight times slower.

### Exponential growth: `O(2ⁿ)`

```mermaid
xychart-beta
    title "Exponential growth"
    x-axis "Input size (n)" [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
    y-axis "Operations" 0 --> 1024
    line [2, 4, 8, 16, 32, 64, 128, 256, 512, 1024]
```

Every increase of `1` in `n` approximately doubles the number of operations.

### Factorial growth: `O(n!)`

```mermaid
xychart-beta
    title "Factorial growth"
    x-axis "Input size (n)" [1, 2, 3, 4, 5, 6, 7, 8]
    y-axis "Operations" 0 --> 40320
    line [1, 2, 6, 24, 120, 720, 5040, 40320]
```

Factorial growth becomes unusable much faster than polynomial or exponential growth:

| n | `n!` |
| ---: | ---: |
| 5 | 120 |
| 6 | 720 |
| 7 | 5040 |
| 8 | 40320 |

### Overall growth comparison

```text
O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)

Best / fastest-growing cost     ->     Worst / slowest-growing cost
Least operations for large n    ->     Most operations for large n
```

---

## Quick identification guide

| Code pattern                               | Typical complexity |
| ------------------------------------------ | ------------------ |
| Single or fixed operation                  | `O(1)`             |
| One loop through `n` elements              | `O(n)`             |
| Array divided in half repeatedly           | `O(log n)`         |
| Outer loop of `n` with inner binary search | `O(n log n)`       |
| Two nested loops over `n` elements         | `O(n²)`            |
| Three nested loops over `n` elements       | `O(n³)`            |

## Key takeaway

- Time complexity measures how an algorithm's work grows with input size.
- `n` represents the input size.
- Big O notation describes worst-case growth.
- Prefer lower time complexity for better performance.
- Binary search is faster than linear search for large sorted arrays.

---

# Space Complexity

## What is space complexity?

**Space complexity** describes how much additional memory an algorithm needs as the input size grows.

It includes memory used for variables, objects, arrays, and recursive function calls created by the algorithm.

The array or input is usually already stored in memory. When we calculate **auxiliary space**, we usually count only the extra memory the algorithm creates.

```text
Time complexity  -> How many operations?
Space complexity -> How much extra memory?
```

## Example: Find the 5th element

```js
function getFifthElement(arr) {
  return arr[4];
}
```

This function does not create a new list or depend on the array size. It only returns an existing value.

- **Time complexity:** `O(1)`
- **Space complexity:** `O(1)`

The memory usage stays constant even if the array contains 10 elements or 10 million elements.

---

## Example: Find the maximum value

```js
function findMaximum(arr) {
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
}
```

The loop checks every element in the array, so:

- **Time complexity:** `O(n)`

The function stores only one extra variable named `max`.

- **Space complexity:** `O(1)`

It does not create a new array, so a larger input does not require significantly more additional memory.

---

## Common space complexities

### Constant space: `O(1)`

The algorithm uses a fixed amount of extra memory.

```js
let sum = 0;

for (let i = 0; i < n; i++) {
  sum = sum + i;
}
```

Even if `n` becomes larger, the algorithm still mainly uses:

- `sum`
- `i`

**Extra space:** `O(1)`

---

### Linear space: `O(n)`

The extra memory grows with the input size.

```js
function copyArray(arr) {
  const result = [];

  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i]);
  }

  return result;
}
```

If the input has `n` elements, `result` will also store `n` elements.

**Extra space:** `O(n)`

---

### Quadratic space: `O(n²)`

The algorithm stores a two-dimensional structure containing roughly `n` rows and `n` columns.

```js
const matrix = [];

for (let i = 0; i < n; i++) {
  const row = [];

  for (let j = 0; j < n; j++) {
    row.push(0);
  }

  matrix.push(row);
}
```

**Extra space:** `O(n²)`

---

## Recursive space: the call stack

Recursion adds memory for every function call that is waiting to finish.

Example:

```js
function countDown(n) {
  if (n === 0) return;

  console.log(n);
  countDown(n - 1);
}
```

For `countDown(n)`, the function calls itself `n` times before reaching the stopping condition.

```text
n calls -> n call-stack frames
```

**Space complexity:** `O(n)`

The call stack is extra memory used by the algorithm.

---

## Space complexity comparison

| Complexity | Extra memory needed                     |
| ---------- | --------------------------------------- |
| `O(1)`     | Constant, regardless of input size      |
| `O(n)`     | Grows in proportion to input size       |
| `O(n²)`    | Grows by `n` for each of `n` dimensions |

```text
O(1) < O(n) < O(n²)
```

---

## Time and space may need to be balanced

An algorithm can use more memory to work faster, or use less memory and take more time.

| Example                  | Time    | Extra space |
| ------------------------ | ------- | ----------- |
| Find the fifth element   | `O(1)`  | `O(1)`      |
| Find the maximum value   | `O(n)`  | `O(1)`      |
| Copy an array            | `O(n)`  | `O(n)`      |
| Create an `n × n` matrix | `O(n²)` | `O(n²)`     |

## Quick identification guide

| Code pattern                                   | Typical space complexity |
| ---------------------------------------------- | ------------------------ |
| Uses only a few fixed variables                | `O(1)`                   |
| Creates an array or list with `n` elements     | `O(n)`                   |
| Creates `n` lists with `n` elements each       | `O(n²)`                  |
| Makes `n` recursive calls waiting on the stack | `O(n)`                   |

## Final key takeaway

- **Time complexity** measures the number of operations.
- **Space complexity** measures the extra memory used.
- `n` represents the input size.
- `O(1)` means memory usage stays constant.
- `O(n)` means extra memory grows with the input.
- The original input array is not normally counted as extra space.
