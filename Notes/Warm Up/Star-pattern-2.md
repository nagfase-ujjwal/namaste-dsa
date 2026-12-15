# Right-Aligned Increasing Star Triangle

## Problem statement

Given a positive integer `n`, print a right-aligned triangle with `n` rows. The
first row contains one star, and each following row contains one more star than
the previous row. Add leading spaces so that the stars form a right-aligned
triangle.

For `n = 5`, print:

```text
        *
      * *
    * * *
  * * * *
* * * * *
```

## Solution

The program sets `n` to `5` and builds each row as a string before printing it.
For each row, the outer loop:

1. Adds one space for each missing star position. The number of leading space
   groups decreases from `n - 1` to `0`, shifting the triangle to the right.
2. Adds stars, with one more star on each successive row.
3. Prints the completed row.

The inner loops use `i` as a zero-based row index:

- The spaces loop runs `n - (i + 1)` times.
- The star loop runs `i + 1` times.

Together, these counts produce `n` rows, with the final row containing `n`
stars and no leading spaces.
