/*
Provide 3 unique implementations of the following function in JavaScript.
**Input**: `n` - any integer
**Output**: `return` - summation to `n`, i.e. `sum_to_n(5) === 1 + 2 + 3 + 4 + 5 === 15`.
*/

var sum_to_n_a = function (n: number): number {
  if (n <= 0) return 0;

  return (n * (n + 1)) / 2;
};

var sum_to_n_b = function (n: number): number {
  if (n <= 0) return 0;

  var total = 0;
  for (var i = 1; i <= n; i++) {
    total += i;
  }
  return total;
};

var sum_to_n_c = function (n: number): number {
  if (n <= 0) return 0;

  return n + sum_to_n_c(n - 1);
};

//Test cases
const input = 20;
console.log("Result of sum_to_n_a", sum_to_n_a(input));
console.log("Result of sum_to_n_b", sum_to_n_b(input));
console.log("Result of sum_to_n_c", sum_to_n_c(input));

//Test cases
const input2 = 0;
console.log("Result of sum_to_n_a", sum_to_n_a(input2));
console.log("Result of sum_to_n_b", sum_to_n_b(input2));
console.log("Result of sum_to_n_c", sum_to_n_c(input2));

//Test cases
const input3 = -1;
console.log("Result of sum_to_n_a", sum_to_n_a(input3));
console.log("Result of sum_to_n_b", sum_to_n_b(input3));
console.log("Result of sum_to_n_c", sum_to_n_c(input3));

//Test cases
const input4 = 1000000;
console.log("Result of sum_to_n_a", sum_to_n_a(input4));
console.log("Result of sum_to_n_b", sum_to_n_b(input4));
console.log("Result of sum_to_n_c", sum_to_n_c(input4));
