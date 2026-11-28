// JS/TS Operators

// Operators are symbols used to perform operations on values and variables.

// Assignment Operator
// Used to assign a value to a variable.

// Declare a variable named age and assign the value 10.
var age = 10;


// Arithmetic / Mathematical Operators
// Used to perform mathematical calculations.

// Declare the first number.
var num1 = 10;

// Declare the second number.
var num2 = 3;

// Add two numbers.
console.log(num1 + num2);

// Subtract the second number from the first number.
console.log(num1 - num2);

// Multiply two numbers.
console.log(num1 * num2);

// Calculate the power of num1 raised to num2.
// 10 ** 3 = 10 * 10 * 10 = 1000.
console.log(num1 ** num2);

// Calculate the remainder after division.
// 10 % 3 = 1.
console.log(num1 % num2);

// Divide the first number by the second number.
// 10 / 3 = 3.3333333333333335.
console.log(num1 / num2);

// Calculate the rounded-down quotient.
// Math.floor(10 / 3) = 3.
console.log(Math.floor(num1 / num2));


// Comparison Operators
// Used to compare two values.

// Less than: <
console.log("-----------------------------------");

// Declare the first comparison value.
var a = 10;

// Declare the second comparison value.
var b = 20;

// Check whether a is less than b.
// 10 < 20 → true.
console.log(a < b);

// Check whether a is greater than b.
// 10 > 20 → false.
console.log(a > b);

// Check whether a is less than or equal to b.
// 10 < 20 OR 10 == 20 → true.
console.log(a <= b);

// Check whether a is greater than or equal to b.
// 10 > 20 OR 10 == 20 → false.
console.log(a >= b);

// Check whether both the value and data type are equal.
// 10 === 20 → false.
console.log(a === b);

// Check whether the values are not equal.
// 10 != 20 → true.
console.log(a != b);

console.log("-----------------------------------");


// Logical Operators
// Used to combine or compare multiple conditions.

// Declare the first logical comparison value.
var c = 20;

// Declare the second logical comparison value.
var d = 30;

// AND operator: &&
// Returns true only when both conditions are true.

// Check whether c is greater than d AND c is less than d.
// 20 > 30 → false.
// 20 < 30 → true.
// false && true → false.
console.log(c > d && c < d);

// OR operator: ||
// Returns true when at least one condition is true.

// Check whether c is greater than d OR c is less than d.
// 20 > 30 → false.
// 20 < 30 → true.
// false || true → true.
console.log(c > d || c < d);


// Increment and Decrement Operators

// Declare a variable with the value 7.
var s = 7;

// Increment operator: ++
// Increases the value by 1.

// Post-increment: s++
// First use the current value, then increase it by 1.

// Print the current value first and then increment s.
// Output: 7.
console.log(s++);

// Print the updated value of s.
// Output: 8.
console.log(s);

// Pre-increment: ++s
// First increase the value by 1, then use the updated value.

// Increase s from 8 to 9 and print it.
// Output: 9.
console.log(++s);


// Decrement operator: --
// Decreases the value by 1.

// Post-decrement: s--
// First use the current value, then decrease it by 1.

// Print the current value first and then decrement s.
// Output: 9.
console.log(s--);

// Print the updated value of s.
// Output: 8.
console.log(s);

// Pre-decrement: --s
// First decrease the value by 1, then use the updated value.

// Decrease s from 8 to 7 and print it.
// Output: 7.
console.log(--s);


// Increment and decrement in a single expression

// Declare a variable with the value 10.
var m = 10;

// Evaluate the expression from left to right.

// ++m → first increment m from 10 to 11.
// --m → then decrement m from 11 to 10.
// m++ → use 10 first, then increment m to 11.
//
// Therefore:
// 11 + 10 - 10 = 11.
console.log(++m + --m - m++);