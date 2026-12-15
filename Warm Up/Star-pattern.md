# Star and Number Patterns

This guide explains the six patterns in [Star-pattern.js](./Star-pattern.js).
Each example uses loops to build and print one row at a time.

## How the loops work

- The **outer loop** chooses which row to make.
- At the start of each row, `row` is set to an empty string: `""`.
- The **inner loop** adds stars or numbers to `row`.
- `console.log(row)` prints the finished row. Then the outer loop starts the
  next row with a new empty `row`.
- The dashed lines in the JavaScript separate the examples in the output.

The values `n`, `m`, and `x` control how many rows or items are printed. In this
file, `n` is `4`, while `m` and `x` are `5`.

## Example 1: Square pattern of stars

**Goal:** Print four rows, each with four stars.

```text
* * * *
* * * *
* * * *
* * * *
```

The outer loop runs four times. For every row, the inner loop also runs four
times and adds `"* "` each time. This gives every row the same number of stars.

## Example 2: Increasing left-aligned star triangle

**Goal:** Print one more star on each row.

```text
*
* *
* * *
* * * *
```

The outer loop starts `i` at `0`. The inner loop runs while `j <= i`:

- When `i` is `0`, it adds one star.
- When `i` is `1`, it adds two stars.
- It continues until the last row has four stars.

## Example 3: Increasing number triangle

**Goal:** On each row, print the numbers starting at `1` and ending at that
row's number.

```text
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```

Here, `i` is the row number. The inner loop counts `j` from `1` up to `i`, and
adds `j` to the row. For example, on row `3`, it adds `1`, then `2`, then `3`.

## Example 4: Repeated-row-number triangle

**Goal:** Repeat the row number as many times as that row's position.

```text
1
2 2
3 3 3
4 4 4 4
5 5 5 5 5
```

The inner loop runs from `1` to `i`, just like Example 3. The difference is
that it adds `i` each time instead of `j`. On row `3`, it therefore adds `3`
three times.

## Example 5: Decreasing-height number triangle

**Goal:** Start with five numbers and print one fewer number on each new row.
Each row starts counting from `1`.

```text
1 2 3 4 5
1 2 3 4
1 2 3
1 2
1
```

The outer loop moves through five rows. The inner loop runs `x - i` times:
that is `5` times on the first row, `4` on the next, and so on. It adds `j + 1`
so the numbers begin at `1` even though `j` starts at `0`.

## Example 6: Decreasing-height star triangle

**Goal:** Start with five stars and print one fewer star on each new row.

```text
* * * * *
* * * *
* * *
* *
*
```

The loop counts are the same as Example 5: `x - i` stars on each row. The
difference is that the inner loop adds `"* "` instead of a number.
