# JavaScript Interview Questions and Theory: Functions, Parameters, Return Values, Strings and Arrays

This document contains concise theory, interview questions, output-based questions, scenario questions and coding exercises based on the training topics.

---

# Part A – Functions, Parameters and Return Values

## 1. Core theory

A function is a reusable block of code that performs a task. Parameters receive input values, arguments are the actual values passed during a function call, and `return` sends a result back to the caller.

```javascript
function add(a, b) {
    return a + b;
}

let result = add(10, 20);
console.log(result);
```

Output:

```text
30
```

## 2. Basic interview questions

### Q1. What is a function in JavaScript?

A function is a reusable block of code designed to perform a specific task. It executes when called.

### Q2. Why do we use functions?

- Code reusability.
- Reduced duplication.
- Better organization.
- Easier maintenance and testing.

### Q3. What is the difference between parameters and arguments?

Parameters are variables declared in the function definition. Arguments are actual values passed during the function call.

```javascript
function login(username, password) {
    console.log(username, password);
}

login("Demo1", "12345");
```

Here, `username` and `password` are parameters. `"Demo1"` and `"12345"` are arguments.

### Q4. What is a function call?

A function call is an expression that executes a function, such as `add(10, 20)`.

### Q5. What is the purpose of the `return` statement?

It sends a value back to the caller and ends the current function execution.

### Q6. What is the difference between `console.log()` and `return`?

`console.log()` displays a value in the console. `return` sends a value back to the calling code so it can be stored, passed or used in another expression.

### Q7. What happens if a function does not have a return statement?

If the function completes without an explicit return value, its call evaluates to `undefined`.

### Q8. Can a returned value be stored in a variable?

Yes.

```javascript
function getTotal() {
    return 100 + 200;
}

let total = getTotal();
console.log(total);
```

Output: `300`.

### Q9. Does JavaScript require a return type in the function declaration?

No. JavaScript is dynamically typed and does not require a return-type annotation. TypeScript supports annotations such as `: number`, `: string` and `: void`.

### Q10. What does `void` mean in TypeScript?

`void` is a TypeScript return-type annotation indicating that a function does not return a meaningful value. It is not a JavaScript return-type annotation.

## 3. Output-based questions

### Q11. What is the output?

```javascript
function add() {
    let a = 20;
    let b = 30;
    console.log(a + b);
}

console.log(add());
```

**Answer:**

```text
50
undefined
```

**Explanation:** The function prints `50`, but it does not return a value. Therefore, the outer `console.log()` prints `undefined`.

### Q12. What is the output?

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
console.log(add(100, 200));
```

**Answer:**

```text
30
300
```

### Q13. What is the output?

```javascript
function display() {
    return "Hello";
    console.log("Welcome");
}

console.log(display());
```

**Answer:**

```text
Hello
```

**Explanation:** A `return` statement immediately ends the function. The statement after it is not executed.

### Q14. What is the output?

```javascript
function calculate(a, b) {
    let result = a + b;
    console.log(result);
}

let value = calculate(10, 20);
console.log(value);
```

**Answer:**

```text
30
undefined
```

**Explanation:** The function logs the result but does not return it.

## 4. Scenario-based questions

### Q15. You have to perform login with different usernames and passwords. How would you avoid writing the login steps repeatedly?

Create a reusable function with `username` and `password` parameters. Pass different arguments for each login.

### Q16. A function calculates a total, and another function needs to use that total. Should you use `console.log()` or `return`?

Use `return`, because the calling code needs to receive and reuse the calculated value.

### Q17. What is the benefit of passing values through parameters instead of hardcoding them?

The same function can work with different input values without changing its implementation.

## 5. Coding questions

1. Write a function to add two numbers using parameters.
2. Write a function to subtract two numbers and return the result.
3. Write a function that accepts a username and password and prints them.
4. Write a function that accepts three numbers and returns their sum.
5. Write a function that returns the length of a given string.
6. Write a function that accepts an array and returns its length.
7. Write a function to check whether a number is even or odd.
8. Write a function that accepts a first name and last name and returns the full name.

---

# Part B – Strings

## 6. Core theory

A string is a sequence of characters. JavaScript supports primitive strings created with quotes and String objects created using `new String()`.

```javascript
let company = "Testleaf";
let companyObject = new String("Testleaf");
```

Primitive strings are generally preferred for normal string operations.

## 7. Basic interview questions

### Q1. What is a string in JavaScript?

A string is a sequence of characters used to represent text.

### Q2. How many ways can we create a string?

Two common ways:

1. String literal: `let name = "Vineeth";`
2. String object: `let name = new String("Vineeth");`

### Q3. What is the difference between a string literal and a String object?

A string literal creates a primitive string. `new String()` creates an object wrapper around a string value.

### Q4. What is the output?

```javascript
let str1 = "playwright";
let str2 = "playwright";

console.log(typeof str1);
console.log(str1 === str2);
```

**Answer:**

```text
string
true
```

### Q5. What is the output?

```javascript
let str1 = new String("playwright");
let str2 = new String("playwright");

console.log(typeof str1);
console.log(str1 === str2);
```

**Answer:**

```text
object
false
```

**Explanation:** Each `new String()` call creates a separate object. Strict equality compares object identity.

### Q6. Why is `str1 === str2` true for primitive strings but false for two String objects?

Primitive strings are compared by value. Objects are compared by reference identity.

### Q7. What is string concatenation?

String concatenation means joining strings, commonly using the `+` operator.

```javascript
let firstName = "Rajesh";
let lastName = "Kumar";

console.log(firstName + " " + lastName);
```

### Q8. What is a template literal?

A template literal is a string enclosed in backticks. It supports expression interpolation using `${}` and can span multiple lines.

```javascript
let name = "Rajesh";
console.log(`Hello ${name}`);
```

### Q9. What is type coercion?

Type coercion is the automatic conversion of a value from one data type to another during an operation.

### Q10. What is the difference between `==` and `===`?

- `==` compares values after applying type conversion where needed.
- `===` compares both value and type without coercion.

### Q11. Is `length` a method or a property?

`length` is a property.

Correct: `name.length`

Incorrect: `name.length()`

### Q12. What does `indexOf()` return if the value is not found?

It returns `-1`.

### Q13. What is the difference between `charAt()` and bracket notation?

Both can retrieve a character by index.

```javascript
let value = "Playwright";

console.log(value.charAt(3));
console.log(value[3]);
```

Both print `y`. One distinction is that `charAt()` returns an empty string for an out-of-range index, while bracket notation returns `undefined`.

### Q14. What does `split()` do?

It divides a string into an array using a specified separator.

```javascript
let batch = "Playwright Nov 2026";
console.log(batch.split(" "));
```

### Q15. What is the difference between `substring()` and `slice()`?

Both extract part of a string. `slice()` supports negative indexes that count from the end. `substring()` treats negative indexes as zero.

### Q16. Are JavaScript strings mutable?

No. Strings are immutable. String methods return new strings rather than changing the original string.

## 8. Output-based string questions

### Q17. What is the output?

```javascript
let a = "30";
let b = 20;

console.log(a + b);
console.log(a - b);
```

**Answer:**

```text
3020
10
```

**Explanation:** `+` performs concatenation when one operand is a string. Subtraction converts the numeric string to a number.

### Q18. What is the output?

```javascript
let a = "30";
let b = 20;

console.log(typeof a + b);
console.log(typeof a - b);
```

**Answer:**

```text
string20
NaN
```

**Explanation:** `typeof a` evaluates to `"string"` first. The second expression attempts `"string" - 20`, which produces `NaN`.

### Q19. What is the output?

```javascript
let name = "Playwright";

console.log(name.length);
console.log(name.indexOf("a"));
console.log(name.charAt(3));
```

**Answer:**

```text
10
2
y
```

### Q20. What is the output?

```javascript
let batch = "Playwright Nov 2026";
let values = batch.split(" ");

console.log(values[0]);
console.log(values[1]);
console.log(values[2]);
```

**Answer:**

```text
Playwright
Nov
2026
```

### Q21. What is the output?

```javascript
let email = "bharath@gmail.com";

console.log(email.substring(0, 7));
console.log(email.slice(0, -10));
```

**Answer:**

```text
bharath
bharath@
```

## 9. Scenario-based string questions

### Q22. You need to extract the first seven characters from an email ID. Which method can you use?

Use `substring(0, 7)` or `slice(0, 7)`.

### Q23. You need to find the position of a character in a string. Which method can you use?

Use `indexOf()`.

### Q24. You need to split a batch name into course, month and year. Which method can you use?

Use `split(" ")`, which returns an array.

### Q25. You need to compare two strings without considering case. What can you do?

Convert both strings to the same case before comparing.

```javascript
let first = "Playwright";
let second = "PLAYWRIGHT";

console.log(first.toLowerCase() === second.toLowerCase());
```

Output: `true`.

## 10. String coding questions

1. Find the length of a string without hardcoding the answer.
2. Find the index of a particular character using `indexOf()`.
3. Retrieve the character at a given index using `charAt()`.
4. Split a full name into separate words.
5. Extract the username portion from an email ID.
6. Convert a string to uppercase and lowercase.
7. Check whether a string contains a given word using `includes()`.
8. Reverse a string using a reverse `for` loop.
9. Count the number of vowels in a string.
10. Check whether a string is a palindrome.

### Q26. Write a program to reverse a string using `charAt()`.

**Answer:**

```javascript
let name = "vineeth";
let reversedName = "";

for (let i = name.length - 1; i >= 0; i--) {
    reversedName += name.charAt(i);
}

console.log(reversedName);
```

Output: `hteeniv`.

### Q27. Can you reverse a string using bracket notation?

Yes.

```javascript
let name = "vineeth";
let reversedName = "";

for (let i = name.length - 1; i >= 0; i--) {
    reversedName += name[i];
}

console.log(reversedName);
```

Output: `hteeniv`.

---

# Part C – Arrays

## 11. Core theory

An array stores multiple values in a single variable. JavaScript arrays use zero-based indexing and provide methods to add, remove, extract and sort elements.

```javascript
let marks = [100, 70, 60, 80, 50];
```

## 12. Basic interview questions

### Q1. What is an array?

An array is a data structure used to store multiple values in a single variable.

### Q2. How do you declare an array?

```javascript
let marks = [100, 70, 60, 80, 50];
```

### Q3. What is array indexing?

Array indexing is the position used to access an element. JavaScript array indexes start at zero.

### Q4. How do you find the number of elements in an array?

Use the `length` property.

```javascript
let marks = [100, 70, 60, 80, 50];
console.log(marks.length);
```

Output: `5`.

### Q5. What is the last valid index of an array?

For a non-empty array, it is `array.length - 1`.

### Q6. What happens if you access an invalid array index?

Reading an index that does not contain an element returns `undefined`.

### Q7. How do you print all array elements using a loop?

Use a `for` loop and access each element using its index.

```javascript
let marks = [100, 70, 60, 80, 50];

for (let i = 0; i < marks.length; i++) {
    console.log(marks[i]);
}
```

### Q8. What does `push()` do?

It adds one or more elements to the end of an array, modifies the original array and returns the new length.

### Q9. What does `unshift()` do?

It adds one or more elements to the beginning of an array, modifies the original array and returns the new length.

### Q10. What does `pop()` do?

It removes and returns the last element of an array.

### Q11. What does `shift()` do?

It removes and returns the first element of an array.

### Q12. What is the difference between `push()` and `unshift()`?

`push()` adds elements at the end. `unshift()` adds elements at the beginning.

### Q13. What is the difference between `pop()` and `shift()`?

`pop()` removes the last element. `shift()` removes the first element.

### Q14. What does `slice()` do?

It returns a shallow copy of a selected portion of an array without modifying the original array. The end index is excluded.

### Q15. What does `splice()` do?

It can add, remove or replace elements in an array. It modifies the original array and returns the removed elements.

### Q16. What is the difference between `slice()` and `splice()`?

`slice()` extracts elements without modifying the original array. `splice()` modifies the original array by adding, removing or replacing elements.

### Q17. Does `sort()` modify the original array?

Yes. `sort()` sorts the array in place.

### Q18. How do you sort numbers in ascending order?

```javascript
let scores = [20, 40, 10, 30, 60, 50];

scores.sort((a, b) => a - b);
console.log(scores);
```

Output: `[10, 20, 30, 40, 50, 60]`.

### Q19. How do you sort numbers in descending order?

```javascript
let scores = [20, 40, 10, 30, 60, 50];

scores.sort((a, b) => b - a);
console.log(scores);
```

Output: `[60, 50, 40, 30, 20, 10]`.

### Q20. Why should you use a compare function when sorting numbers?

Without a compare function, `sort()` compares elements as strings by default. A numeric compare function ensures numeric ordering.

## 13. Output-based array questions

### Q21. What is the output?

```javascript
let marks = [100, 70, 60, 80, 50];

console.log(marks.length);
console.log(marks[0]);
console.log(marks[4]);
console.log(marks[5]);
```

**Answer:**

```text
5
100
50
undefined
```

### Q22. What is the output?

```javascript
let marks = [100, 70, 60];

marks.push(80);
marks.unshift(50);

console.log(marks);
```

**Answer:**

```text
[50, 100, 70, 60, 80]
```

### Q23. What is the output?

```javascript
let marks = [100, 70, 60, 80, 50];

marks.pop();
marks.shift();

console.log(marks);
```

**Answer:**

```text
[70, 60, 80]
```

### Q24. What is the output?

```javascript
let marks = [20, 100, 70, 60, 80, 50, 65];

let result = marks.slice(2, 5);

console.log(result);
console.log(marks);
```

**Answer:**

```text
[70, 60, 80]
[20, 100, 70, 60, 80, 50, 65]
```

**Explanation:** `slice()` does not modify the original array.

### Q25. What is the output?

```javascript
let marks = [20, 100, 70, 60, 80, 50, 65];

let result = marks.splice(2, 4);

console.log(result);
console.log(marks);
```

**Answer:**

```text
[70, 60, 80, 50]
[20, 100, 65]
```

**Explanation:** `splice(2, 4)` removes four elements starting at index 2.

### Q26. What is the output?

```javascript
let numbers = [10, 20, 50, 60];

numbers.splice(2, 0, 30, 40);

console.log(numbers);
```

**Answer:**

```text
[10, 20, 30, 40, 50, 60]
```

**Explanation:** Zero elements are deleted; `30` and `40` are inserted at index 2.

### Q27. What is the output?

```javascript
let scores = [20, 40, 10, 30];

scores.sort();

console.log(scores);
```

**Answer:**

```text
[10, 20, 30, 40]
```

For this particular set of values, the default string-based ordering happens to match numeric ascending order. It is still best practice to use a numeric compare function for numbers.

### Q28. What is the output?

```javascript
let scores = [2, 10, 1];

scores.sort();

console.log(scores);
```

**Answer:**

```text
[1, 10, 2]
```

**Explanation:** Default sorting compares string representations, so `"10"` comes before `"2"`.

### Q29. What is the output?

```javascript
let scores = [2, 10, 1];

scores.sort((a, b) => a - b);

console.log(scores);
```

**Answer:**

```text
[1, 2, 10]
```

## 14. Scenario-based array questions

### Q30. You need to add a new learner to the end of an array. Which method would you use?

Use `push()`.

### Q31. You need to add a new learner at the beginning of an array. Which method would you use?

Use `unshift()`.

### Q32. You need to remove the last learner from an array. Which method would you use?

Use `pop()`.

### Q33. You need to remove the first learner from an array. Which method would you use?

Use `shift()`.

### Q34. You need to extract elements from an array without changing the original. Which method would you use?

Use `slice()`.

### Q35. You need to remove an element at a specific index. Which method would you use?

Use `splice(index, 1)`.

### Q36. You need to replace an element at a specific index. How can you do it?

Use `splice(index, 1, newValue)`.

### Q37. You need to sort numeric marks from highest to lowest. How would you do it?

Use `sort((a, b) => b - a)`.

## 15. Array coding questions

1. Declare an array of five marks and print its length.
2. Print the first and last elements of an array.
3. Print all elements using a `for` loop.
4. Add two elements to the end using `push()`.
5. Add two elements to the beginning using `unshift()`.
6. Remove the last element using `pop()`.
7. Remove the first element using `shift()`.
8. Extract the middle three elements using `slice()`.
9. Remove two elements starting from index 1 using `splice()`.
10. Insert two elements at index 2 using `splice()`.
11. Replace an element at index 1 using `splice()`.
12. Sort course names alphabetically.
13. Sort numbers in ascending order.
14. Sort numbers in descending order.
15. Find the largest number in an array.
16. Find the smallest number in an array.
17. Calculate the sum of all numbers in an array.
18. Find duplicate values in an array.

---

# Part D – Combined Revision and Practical Questions

## 16. Combined concept questions

### Q1. Can a function accept an array as a parameter?

Yes. Arrays can be passed as function arguments.

```javascript
function printMarks(marks) {
    for (let i = 0; i < marks.length; i++) {
        console.log(marks[i]);
    }
}

printMarks([100, 70, 60]);
```

### Q2. Can a function return an array?

Yes.

```javascript
function getMarks() {
    return [100, 70, 60];
}

let marks = getMarks();
console.log(marks);
```

### Q3. Can a function accept a string and return another string?

Yes.

```javascript
function convertToUpperCase(value) {
    return value.toUpperCase();
}

console.log(convertToUpperCase("playwright"));
```

Output: `PLAYWRIGHT`.

### Q4. How can you use a function to find the total of an array?

```javascript
function calculateTotal(numbers) {
    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }

    return total;
}

console.log(calculateTotal([10, 20, 30]));
```

Output: `60`.

## 17. Practical coding assignment

### Assignment 1 – Function with parameters and return value

Create a function named `calculateTotal` that accepts two numbers and returns their sum. Store the returned value in a variable and print it.

### Assignment 2 – String operations

Create a string containing a learner's full name. Perform the following:

1. Print the length.
2. Find the index of a chosen character.
3. Retrieve a character at a chosen index.
4. Convert the string to uppercase.
5. Reverse the string using a `for` loop.

### Assignment 3 – Array operations

Create an array of learner marks:

```javascript
let marks = [75, 90, 65, 80, 95];
```

Perform the following:

1. Print the array length.
2. Print each mark using a `for` loop.
3. Add a mark using `push()`.
4. Add a mark at the beginning using `unshift()`.
5. Remove the last mark using `pop()`.
6. Extract a portion using `slice()`.
7. Remove elements using `splice()`.
8. Sort the marks in ascending order.
9. Sort the marks in descending order.

### Assignment 4 – Function and array combination

Create a function named `getHighestMark` that accepts an array of marks and returns the highest mark.

Expected input:

```javascript
[75, 90, 65, 80, 95]
```

Expected output:

```text
95
```

### Assignment 5 – Function and string combination

Create a function named `reverseString` that accepts a string as a parameter and returns the reversed string.

Expected input:

```text
Playwright
```

Expected output:

```text
thgirwyalP
```

---

# Final Quick Revision

| Topic | Must-remember point |
|---|---|
| Function | Reusable block of code |
| Parameter | Variable in function definition |
| Argument | Value passed during function call |
| `return` | Sends a value back to caller |
| No explicit return | Function call evaluates to `undefined` |
| String literal | Primitive string |
| `new String()` | Creates a String object |
| `===` with strings | Compares primitive values or object identity, depending on operands |
| Template literal | Backticks and `${}` |
| `length` | Property, not method |
| `indexOf()` | Returns `-1` when not found |
| `split()` | Returns an array |
| `substring()` | Negative indexes are treated as zero |
| `slice()` | Supports negative indexes |
| Array index | Starts at zero |
| `push()` / `unshift()` | Add elements |
| `pop()` / `shift()` | Remove elements |
| `slice()` | Extracts without modifying original |
| `splice()` | Adds/removes/replaces and modifies original |
| `sort()` | Modifies original; use a compare function for numeric sorting |

**Interview preparation tip:** Practise predicting the output before running each code snippet. Be ready to explain not only what a method does, but also whether it changes the original string or array.
