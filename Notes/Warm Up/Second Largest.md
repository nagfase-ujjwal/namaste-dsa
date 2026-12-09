# Second and Third Largest Numbers

These functions find the second- and third-largest **distinct** numbers in an array. A repeated number does not take another rank.

For example, the distinct values in `[4, 9, 7, 2, 8, 0, 9, 1]`, from largest to smallest, are `9`, `8`, and `7`.

## Keeping track of the largest values

Instead of sorting the array, the functions scan it once and keep track of the largest values seen so far.

They start with `-Infinity` as a placeholder. It is smaller than any regular finite number, so negative numbers can be compared correctly too.

### Finding the second-largest number

The function keeps two values:

- `largest`: the largest number seen so far
- `secondLargest`: the second-largest distinct number seen so far

For each array value:

1. If it is larger than `largest`, the previous `largest` becomes `secondLargest`.
2. Otherwise, if it is smaller than `largest` but larger than `secondLargest`, it becomes `secondLargest`.
3. A value equal to `largest` is skipped so a duplicate does not take the second rank.

### Finding the third-largest number

The function tracks `largest`, `secondLargest`, and `thirdLargest`.

- A new largest value shifts the old largest values down one rank.
- A value between the largest and second-largest becomes second-largest; the old second-largest moves to third.
- A value between the second- and third-largest becomes third-largest.
- Values equal to a higher-ranked value are skipped, so duplicates do not take another rank.

## Examples

```js
const numbers = [4, 9, 7, 2, 8, 0, 9, 1];
```

The distinct values in descending order are `9`, `8`, and `7`, so:

```text
Second largest: 8
Third largest: 7
```

The same approach works with negative values:

```js
const negativeNumbers = [-4, -9, -1, -7, -2, -8, -1];
```

The distinct values in descending order are `-1`, `-2`, and `-4`, so:

```text
Second largest: -2
Third largest: -4
```

## Complexity

- **Time:** `O(n)` because each array value is checked once.
- **Extra space:** `O(1)` because the functions keep only a few number variables.

## Important edge case

The current functions return a message when the array has fewer than two or three elements.
