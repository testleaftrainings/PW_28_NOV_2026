# JavaScript Fundamentals – Interview Questions & Answers
## Last 3 Programs: Data Types, Operators, var/let/const

---

# Part 1 – Data Types

## 1. What are JavaScript data types?

JavaScript data types define the kind of value stored in a variable.

The programs cover:

- Number
- String
- Boolean
- Undefined
- Null

JavaScript also has other types such as Object, Symbol, BigInt, and Function.

---

## 2. What is the `number` data type?

`number` represents numeric values.

```javascript
// Store a numeric value.
var age = 10;

// Print the value.
console.log(age);

// Print the data type.
console.log(typeof age);
```

Output:

```text
10
number
```

---

## 3. What is a string?

A string represents text.

```javascript
// Store a person's name.
var nameOfPerson = "Bharath";

// Print the name.
console.log(nameOfPerson);

// Print the data type.
console.log(typeof nameOfPerson);
```

---

## 4. What is a boolean?

A boolean represents `true` or `false`.

```javascript
// Store a boolean value.
var isDisplayed = true;

// Print the value.
console.log(isDisplayed);

// Print the data type.
console.log(typeof isDisplayed);
```

Automation examples include `isDisplayed`, `isEnabled`, and `isChecked`.

---

## 5. What is `undefined`?

`undefined` is the value of a variable that has been declared but has not been assigned a value.

```javascript
// Declare a variable without assigning a value.
var resp;

// Print the variable value.
console.log(resp);
```

---

## 6. What is `null`?

`null` represents an intentional absence of a value.

```javascript
// Explicitly assign null to a variable.
var lastName = null;

// Print the value.
console.log(lastName);
```

---

## 7. What is the output of `typeof null`?

```javascript
// Check the type of null.
console.log(typeof null);
```

Output:

```text
object
```

This is a historical JavaScript behavior.

---

## 8. Difference between `undefined` and `null`?

| `undefined` | `null` |
|---|---|
| Value has not been assigned | Intentional absence of value |
| Commonly occurs automatically | Usually assigned explicitly |
| `typeof` returns `"undefined"` | `typeof` returns `"object"` |

---

## 9. What does `typeof` do?

`typeof` returns a string describing the type of a value.

```javascript
// Check the type of a number.
console.log(typeof 10);

// Check the type of a string.
console.log(typeof "Testleaf");
```

---

# Part 2 – Operators

## 10. What is an operator?

An operator is a symbol used to perform an operation on values or variables.

Examples:

```text
=
+
-
*
/
%
===
&&
||
++
--
```

---

## 11. What is the assignment operator?

`=` assigns a value to a variable.

```javascript
// Declare and assign a value.
var age = 10;

// Print the value.
console.log(age);
```

---

## 12. What are arithmetic operators?

Arithmetic operators perform mathematical operations.

```text
+
-
*
/
%
**
```

Example:

```javascript
// Declare the first number.
var num1 = 10;

// Declare the second number.
var num2 = 3;

// Add the numbers.
console.log(num1 + num2);

// Subtract the numbers.
console.log(num1 - num2);

// Multiply the numbers.
console.log(num1 * num2);

// Divide the numbers.
console.log(num1 / num2);

// Find the remainder.
console.log(num1 % num2);

// Calculate the power.
console.log(num1 ** num2);
```

---

## 13. What does `%` do?

`%` returns the remainder after division.

```javascript
// Find the remainder of 10 divided by 3.
console.log(10 % 3);
```

Output:

```text
1
```

### Practical question

How do you check whether a number is even?

```javascript
// Store a number.
var number = 10;

// Check whether the remainder is zero.
console.log(number % 2 === 0);
```

---

## 14. What is the difference between `/` and `%`?

`/` returns the division result.

`%` returns the remainder.

```text
10 / 3 → 3.333...
10 % 3 → 1
```

---

## 15. What does `Math.floor()` do?

It returns the greatest integer less than or equal to the supplied number.

```javascript
// Calculate the division.
var result = 10 / 3;

// Return the floor value.
console.log(Math.floor(result));
```

Output:

```text
3
```

---

## 16. What are comparison operators?

Comparison operators compare values and return a boolean.

Examples:

```text
<
>
<=
>=
==
===
!=
```

---

## 17. Difference between `==` and `===`?

`==` performs loose equality and may perform type conversion.

`===` performs strict equality and checks value and type.

```javascript
// Compare a number and numeric string using loose equality.
console.log(10 == "10");

// Compare them using strict equality.
console.log(10 === "10");
```

Output:

```text
true
false
```

### Interview recommendation

Prefer `===` when strict equality is required.

---

## 18. What are logical operators?

Logical operators combine or reverse conditions.

```text
&& → AND
|| → OR
!  → NOT
```

---

## 19. What does `&&` mean?

Both conditions must be true.

```javascript
// Check two conditions using AND.
console.log(10 > 5 && 20 > 10);
```

Output:

```text
true
```

---

## 20. What does `||` mean?

At least one condition must be true.

```javascript
// Check two conditions using OR.
console.log(10 > 20 || 20 > 10);
```

Output:

```text
true
```

---

## 21. What does `!` do?

It reverses a boolean result.

```javascript
// Store a true value.
var isLoggedIn = true;

// Reverse the boolean value.
console.log(!isLoggedIn);
```

Output:

```text
false
```

---

# Part 3 – Increment and Decrement

## 22. What is the increment operator?

`++` increases a value by one.

```javascript
// Declare the variable.
var count = 5;

// Increment the variable.
count++;

// Print the updated value.
console.log(count);
```

Output:

```text
6
```

---

## 23. What is the difference between pre-increment and post-increment?

### Pre-increment

```text
++x
```

Changes the value first and then uses it.

### Post-increment

```text
x++
```

Uses the current value first and then changes it.

Example:

```javascript
// Declare the variable with value 5.
var x = 5;

// Use the current value first and increment afterward.
console.log(x++);

// Print the updated value.
console.log(x);
```

Output:

```text
5
6
```

---

## 24. What is the difference between pre-decrement and post-decrement?

```text
--x → decrement first, then use
x-- → use first, then decrement
```

---

## 25. Explain this expression:

```javascript
// Declare the variable with value 10.
var m = 10;

// Evaluate the expression.
console.log(++m + --m - m++);
```

Evaluation:

```text
m = 10

++m → 11
--m → 10
m++ → uses 10, then becomes 11

11 + 10 - 10
= 11
```

Answer:

```text
11
```

---

# Part 4 – var, let and const

## 26. What is `var`?

`var` declares a function-scoped variable.

It allows:

- Redeclaration
- Reassignment

Example:

```javascript
// Declare the variable.
var mark = 100;

// Redeclare the variable.
var mark = 150;

// Reassign the variable.
mark = 200;

// Print the value.
console.log(mark);
```

---

## 27. What is `let`?

`let` declares a block-scoped variable.

It allows reassignment but does not allow redeclaration in the same scope.

```javascript
// Declare the variable.
let score = 50;

// Reassign the variable.
score = 100;

// Print the value.
console.log(score);
```

---

## 28. What is `const`?

`const` declares a block-scoped binding that cannot be reassigned.

It must be initialized when declared.

```javascript
// Declare the constant.
const password = 12345;

// Print the constant.
console.log(password);
```

---

## 29. Can we redeclare a `var` variable?

Yes.

```javascript
// Declare the variable.
var name = "Bharath";

// Redeclare the variable.
var name = "Vineeth";

// Print the latest value.
console.log(name);
```

---

## 30. Can we redeclare a `let` variable?

No, not in the same scope.

```javascript
// Declare the variable.
let score = 50;

// Attempt to redeclare the variable in the same scope.
let score = 100;
```

This causes a syntax error.

---

## 31. Can we reassign a `let` variable?

Yes.

```javascript
// Declare the variable.
let score = 50;

// Reassign the variable.
score = 100;

// Print the updated value.
console.log(score);
```

---

## 32. Can we reassign a `const` variable?

No.

```javascript
// Declare the constant.
const password = 12345;

// Attempt to reassign the constant.
password = 54321;
```

This causes an error.

---

## 33. What is the difference between `var`, `let`, and `const`?

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Scope | Function | Block | Block |
| Redeclare | Yes | No, same scope | No, same scope |
| Reassign | Yes | Yes | No |
| Initialization required | No | No | Yes |

---

## 34. What is block scope?

A block is generally represented by `{ }`.

Variables declared using `let` and `const` are accessible only within their block.

```javascript
// Start a block.
{
    // Declare a block-scoped variable.
    let message = "Hello";

    // Print the variable inside the block.
    console.log(message);
}
```

The variable cannot be accessed outside that block.

---

## 35. Is `var` block-scoped?

No. `var` is function-scoped.

```javascript
// Start a block.
{
    // Declare a var variable.
    var name = "Bharath";
}

// Access the var variable outside the block.
console.log(name);
```

---

# Part 5 – Scenario-Based Questions

## 36. You have a value that changes during execution. Which declaration would you use?

Use `let`.

Example:

```javascript
// Declare a value that can change.
let environment = "QA";

// Change the environment.
environment = "UAT";
```

---

## 37. You have a locator reference that should not be reassigned. Which keyword is suitable?

Use `const`.

```typescript
// Store the login button locator in a constant.
const loginButton = page.getByRole("button", { name: "Login" });
```

---

## 38. When would you use a boolean in automation?

Boolean values are useful when representing states such as:

```text
isDisplayed
isEnabled
isChecked
isLoggedIn
isClickable
```

Example:

```javascript
// Store whether the element is displayed.
var isDisplayed = true;

// Check the displayed state.
if (isDisplayed) {
    // Print the status.
    console.log("Element is displayed");
}
```

---

## 39. How would you check whether a number is divisible by 5?

Use the modulus operator.

```javascript
// Store the number.
var number = 25;

// Check whether the remainder is zero.
console.log(number % 5 === 0);
```

---

## 40. How would you check whether two values are exactly equal?

Use `===`.

```javascript
// Compare the two values strictly.
console.log(10 === 10);
```

---

# Part 6 – Practical Coding Questions

## 41. Write a program to check whether a number is positive, negative, or zero.

```javascript
// Store the number.
var number = 0;

// Check whether the number is positive.
if (number > 0) {
    // Print the positive message.
    console.log("Positive");
}

// Check whether the number is negative.
else if (number < 0) {
    // Print the negative message.
    console.log("Negative");
}

// Handle the zero condition.
else {
    // Print the zero message.
    console.log("Zero");
}
```

---

## 42. Write a program to find whether a number is even or odd.

```javascript
// Store the number.
var number = 10;

// Check whether the remainder is zero.
if (number % 2 === 0) {
    // Print the even message.
    console.log("Even");
}

// Handle the odd condition.
else {
    // Print the odd message.
    console.log("Odd");
}
```

---

## 43. Predict the output.

```javascript
// Declare the variable.
var x = 10;

// Print the current value and increment afterward.
console.log(x++);

// Print the updated value.
console.log(x);
```

Answer:

```text
10
11
```

---

## 44. Predict the output.

```javascript
// Declare the variable.
var x = 10;

// Increment first and print the updated value.
console.log(++x);

// Print the current value.
console.log(x);
```

Answer:

```text
11
11
```

---

## 45. Predict the output.

```javascript
// Declare a variable without assigning a value.
var value;

// Print the value.
console.log(value);

// Print the type.
console.log(typeof value);
```

Answer:

```text
undefined
undefined
```

---

## 46. Predict the output.

```javascript
// Assign null to the variable.
var value = null;

// Print the type.
console.log(typeof value);
```

Answer:

```text
object
```

---

# Part 7 – Rapid-Fire Interview Revision

### Q1. Which operator gives the remainder?

`%`

### Q2. Which operator performs strict equality?

`===`

### Q3. Which operator performs logical AND?

`&&`

### Q4. Which operator performs logical OR?

`||`

### Q5. Which operator reverses a boolean result?

`!`

### Q6. What does `x++` mean?

Use the value first, then increment.

### Q7. What does `++x` mean?

Increment first, then use the value.

### Q8. Is `var` block-scoped?

No. It is function-scoped.

### Q9. Are `let` and `const` block-scoped?

Yes.

### Q10. Can `let` be reassigned?

Yes.

### Q11. Can `const` be reassigned?

No.

### Q12. Can `var` be redeclared?

Yes.

### Q13. Can `let` be redeclared in the same scope?

No.

### Q14. Can `const` be redeclared in the same scope?

No.

### Q15. What does `typeof null` return?

`"object"`.

---

# Interview Tips

When answering these questions in an interview:

1. Give the definition first.
2. Mention the key difference.
3. Give a small code example if asked.
4. For output questions, evaluate prefix/postfix operations step by step.
5. For `var`, `let`, and `const`, always mention both scope and redeclaration/reassignment behavior.
6. For `==` and `===`, clearly mention type coercion versus strict comparison.
