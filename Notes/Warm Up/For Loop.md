# For Loop

A `for` loop repeats a block of code while a condition is true. It is useful when you know how many times you want to repeat an action.

## Syntax

```js
for (initialization; condition; update) {
  // Code to repeat
}
```

The three parts inside the parentheses are evaluated in this order:

1. **Initialization** runs once before the loop starts. It commonly creates and initializes a counter.
2. **Condition** is checked before each iteration. If it is `true`, the loop body runs. If it is `false`, the loop ends.
3. **Update** runs after each iteration. It commonly changes the counter.

In short, the execution order is:

```text
Initialization (once) → condition check → loop body → update
                         ↑                         |
                         └──── check again ────────┘
```

The condition is checked again after every update. When it becomes `false`, the loop ends without running the body again.

## Example

```js
for (let i = 0; i < 5; i++) {
  console.log("Hello World");
}
```

This prints `Hello World` five times. The counter `i` starts at `0`; after each iteration, `i++` adds `1`. When `i` becomes `5`, the condition `i < 5` is false, so the loop stops.

### Understanding the first iteration

```js
for (let i = 0; i <= 4; i = i + 1) {
  console.log(i + 1);
}
```

On the first iteration, `i` is initialized to `0`. The condition `i <= 4` is true, so the body runs and prints `i + 1`, which is `1`. Then `i` is updated to `1`, and the condition is checked again.

This prints `1`, `2`, `3`, `4`, and `5`.

## Counting from 0 to 4

```js
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```

Output:

```text
0
1
2
3
4
```

The condition is checked before the loop body, so `5` is not printed.
