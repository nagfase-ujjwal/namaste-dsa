# Palindrome Number

A palindrome looks the same when read forwards or backwards.

- `121` backwards is `121`, so it is a palindrome.
- `123` backwards is `321`, so it is not a palindrome.

## What the program does

The program takes a number, reverses its digits, then checks whether the reversed number is the same as the original.

```js
function findPalindrome(num) {
  if (num < 0) return console.log("Not Palindrome");

  let rev = 0;
  let input = num;

  while (num > 0) {
    let rem = num % 10;
    rev = 10 * rev + rem;
    num = Math.floor(num / 10);
  }

  if (rev === input) {
    console.log("Palindrome");
  } else {
    console.log("Not Palindrome");
  }
}
```

## The important variables

- `input` keeps a copy of the number we started with. We need it because `num` gets smaller in the loop.
- `num` is the part of the number we still need to check.
- `rev` is the number we are building in reverse order. It starts at `0`.
- `rem` is the last digit of `num`.

## How the `while` loop works

The loop says:

```js
while (num > 0)
```

This means: **keep repeating while `num` is bigger than zero.** Each time through the loop, the program takes off one digit. When there are no digits left, `num` becomes `0` and the loop stops.

Inside each loop:

1. `num % 10` gets the last digit. For example, `123 % 10` is `3`.
2. `10 * rev + rem` adds that digit to the end of `rev`. Multiplying by `10` makes room for the new digit.
3. `Math.floor(num / 10)` removes the last digit. For example, `Math.floor(123 / 10)` is `12`.

## Second function call: `findPalindrome(121)`

Start with `num = 121`, `input = 121`, and `rev = 0`.

1. Last digit is `1`. Add it to `rev`: `rev` is now `1`. Remove the last digit: `num` is now `12`.
2. Last digit is `2`. Add it to `rev`: `rev` is now `12`. Remove the last digit: `num` is now `1`.
3. Last digit is `1`. Add it to `rev`: `rev` is now `121`. Remove the last digit: `num` is now `0`.
4. `num > 0` is now false, so the loop stops.

The program compares `rev` (`121`) with `input` (`121`). They match, so it prints **Palindrome**.

## Fourth function call: `findPalindrome(123)`

The loop takes the digits from the end: `3`, then `2`, then `1`. This builds `rev` as `3`, then `32`, then `321`.

When the loop ends, the program compares `rev` (`321`) with `input` (`123`). They do not match, so it prints **Not Palindrome**.

## A couple of details

- A negative number is immediately reported as **Not Palindrome**.
- For `0`, the loop does not run. Both `rev` and `input` are `0`, so the program reports **Palindrome**.
- Pass a number without quotes, such as `findPalindrome(121)`. `"121"` with quotes is text, and this program compares the reversed number to the original using an exact type-and-value check.
