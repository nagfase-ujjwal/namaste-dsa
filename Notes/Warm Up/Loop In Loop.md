# Nested Loops

A nested loop is a loop inside another loop.

```js
for (let i = 0; i < 5; i++) {
  for (let j = 0; j < 5; j++) {
    // Code
  }
}
```

- The outer loop uses `i`.
- The inner loop uses `j`.
- For every one value of `i`, the complete inner loop runs.
- When `i` changes, `j` starts again from `0`.

In this example, the outer loop runs 5 times and the inner loop runs 5 times for each outer-loop value.

| Outer loop (`i`) | Inner loop values (`j`) | Inner loop iterations |
| --- | --- | --- |
| `i = 0` | `0, 1, 2, 3, 4` | 5 |
| `i = 1` | `0, 1, 2, 3, 4` | 5 |
| `i = 2` | `0, 1, 2, 3, 4` | 5 |
| `i = 3` | `0, 1, 2, 3, 4` | 5 |
| `i = 4` | `0, 1, 2, 3, 4` | 5 |

Total inner-loop iterations:

```text
5 outer iterations × 5 inner iterations = 25
```

## Example 1: Fixed inner loop

```js
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    console.log(`i = ${i} j = ${j}`);
  }
}
```

Here, `j` always runs 3 times for every value of `i`.

| Step | `i` | `j` values | Output |
| --- | --- | --- | --- |
| 1 | `0` | `0, 1, 2` | `i = 0 j = 0`<br>`i = 0 j = 1`<br>`i = 0 j = 2` |
| 2 | `1` | `0, 1, 2` | `i = 1 j = 0`<br>`i = 1 j = 1`<br>`i = 1 j = 2` |
| 3 | `2` | `0, 1, 2` | `i = 2 j = 0`<br>`i = 2 j = 1`<br>`i = 2 j = 2` |

Complete console output:

```text
i = 0 j = 0
i = 0 j = 1
i = 0 j = 2
i = 1 j = 0
i = 1 j = 1
i = 1 j = 2
i = 2 j = 0
i = 2 j = 1
i = 2 j = 2
```

**Calculation:** `3 × 3 = 9` log statements.

## Example 2: Inner loop depends on the outer loop

```js
for (let i = 0; i < 5; i++) {
  for (let j = 0; j <= i; j++) {
    console.log(`i = ${i} j = ${j}`);
  }
}
```

The inner loop uses `i` in its condition:

```text
j <= i
```

This means the number of inner-loop iterations increases as `i` increases.

| `i` | Condition | `j` values | Iterations |
| --- | --- | --- | --- |
| `0` | `j <= 0` | `0` | 1 |
| `1` | `j <= 1` | `0, 1` | 2 |
| `2` | `j <= 2` | `0, 1, 2` | 3 |
| `3` | `j <= 3` | `0, 1, 2, 3` | 4 |
| `4` | `j <= 4` | `0, 1, 2, 3, 4` | 5 |

Complete console output:

```text
i = 0 j = 0
i = 1 j = 0
i = 1 j = 1
i = 2 j = 0
i = 2 j = 1
i = 2 j = 2
i = 3 j = 0
i = 3 j = 1
i = 3 j = 2
i = 3 j = 3
i = 4 j = 0
i = 4 j = 1
i = 4 j = 2
i = 4 j = 3
i = 4 j = 4
```

**Calculation:** `1 + 2 + 3 + 4 + 5 = 15` log statements.

## Remember

```text
Outer loop iteration
  -> Restart inner loop
  -> Complete every inner-loop iteration
  -> Move to the next outer-loop iteration
```
