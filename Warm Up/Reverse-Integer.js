// Example: Reverse Integer

function reverseInteger(num) {
  let rev = 0;
  let copyNum = num;
  num = Math.abs(num);

  while (num > 0) {
    let rem = num % 10;
    rev = 10 * rev + rem;
    num = Math.floor(num / 10);
  }

  //   let limit = 2 ** 31;
  let limit = Math.pow(2, 31);
  if (rev < -limit || rev > limit - 1) return 0;

  return copyNum < 0 ? -rev : rev;
}

console.log(reverseInteger(123));
console.log(reverseInteger(-123));
