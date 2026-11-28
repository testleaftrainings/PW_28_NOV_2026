# JavaScript Fundamentals – Complete Theory & Reference Notes
## Last 3 Programs: Data Types, Operators, var/let/const

---

# 1. JavaScript Data Types

JavaScript is a dynamically typed language. A variable can hold different types of values, and the type can be checked using the `typeof` operator.

## 1.1 Number

The `number` type is used for numeric values.

```javascript
// Declare a variable with a numeric value.
var age = 10;

// Print the value of age.
console.log(age);

// Print the data type of age.
console.log(typeof age);
```

Output:

```text
10
number
```

### Real-time testing examples

Numbers can represent:

- Employee ID
- Age
- Count
- Price
- Timeout value
- Quantity

---

## 1.2 String

A string represents text.

```javascript
// Declare a variable with a string value.
var nameOfPerson = "Bharath";

// Print the string value.
console.log(nameOfPerson);

// Print the data type of the variable.
console.log(typeof nameOfPerson);
```

Output:

```text
Bharath
string
```

Strings can be written using:

```javascript
// Declare a string using double quotes.
var firstName = "Bharath";

// Declare a string using single quotes.
var lastName = 'Kumar';

// Declare a string using a template literal.
var fullName = `Bharath Kumar`;
```

---

## 1.3 Boolean

A boolean represents either `true` or `false`.

```javascript
// Declare a boolean variable.
var isDisplayed = true;

// Print the boolean value.
console.log(isDisplayed);

// Print the data type.
console.log(typeof isDisplayed);
```

Output:

```text
true
boolean
```

### Real-time automation examples

Boolean values are commonly used for conditions such as:

```text
isDisplayed
isEnabled
isChecked
isClickable
isLoggedIn
```

For example:

```javascript
// Store whether a button is displayed.
var isDisplayed = true;

// Check whether the button is displayed.
if (isDisplayed) {
    // Print the message when the button is displayed.
    console.log("Button is displayed");
}
```

---

## 1.4 Undefined

A variable that is declared but not assigned a value contains `undefined`.

```javascript
// Declare a variable without assigning a value.
var resp;

// Print the value of resp.
console.log(resp);

// Print the data type of resp.
console.log(typeof resp);
```

Output:

```text
undefined
undefined
```

### Important distinction

```text
undefined → value has not been assigned
null      → intentional absence of a value
```

---

## 1.5 Null

`null` represents an intentional absence of a value.

```javascript
// Declare a variable and explicitly assign null.
var lastName = null;

// Print the value.
console.log(lastName);

// Print the data type.
console.log(typeof lastName);
```

The output of `typeof null` is:

```text
object
```

This is a historical behavior of JavaScript.

### Important interview point

`null` is not actually an object. The `typeof` operator historically reports `"object"` for `null`.

---

# 2. typeof Operator

The `typeof` operator identifies the type of a value.

```javascript
// Check the type of a number.
console.log(typeof 10);

// Check the type of a string.
console.log(typeof "Bharath");

// Check the type of a boolean.
console.log(typeof true);

// Check the type of an undefined value.
console.log(typeof undefined);

// Check the type of null.
console.log(typeof null);
```

Expected result:

```text
number
string
boolean
undefined
object
```

---

# 3. JavaScript Operators

Operators are symbols used to perform operations on values and variables.

Major operators covered in the program:

1. Assignment
2. Arithmetic
3. Comparison
4. Logical
5. Increment
6. Decrement

---

# 3.1 Assignment Operator

The assignment operator is `=`.

```javascript
// Declare a variable and assign the value 10.
var num1 = 10;

// Print the assigned value.
console.log(num1);
```

The right-hand value is assigned to the left-hand variable.

---

# 3.2 Arithmetic Operators

Arithmetic operators perform mathematical operations.

```javascript
// Declare the first number.
var num1 = 10;

// Declare the second number.
var num2 = 3;

// Add the two numbers.
console.log(num1 + num2);

// Subtract num2 from num1.
console.log(num1 - num2);

// Multiply the two numbers.
console.log(num1 * num2);

// Divide num1 by num2.
console.log(num1 / num2);

// Find the remainder.
console.log(num1 % num2);

// Raise num1 to the power of num2.
console.log(num1 ** num2);

// Return the floor value of the division.
console.log(Math.floor(num1 / num2));
```

### Arithmetic operator table

| Operator | Operation | Example | Result |
|---|---|---:|---:|
| `+` | Addition | `10 + 3` | `13` |
| `-` | Subtraction | `10 - 3` | `7` |
| `*` | Multiplication | `10 * 3` | `30` |
| `/` | Division | `10 / 3` | `3.333...` |
| `%` | Remainder | `10 % 3` | `1` |
| `**` | Exponentiation | `10 ** 3` | `1000` |

---

# 3.3 `%` Modulus Operator

The `%` operator returns the remainder.

```javascript
// Divide 10 by 3 and return the remainder.
console.log(10 % 3);
```

Output:

```text
1
```

### Real-time example

To check whether a number is even:

```javascript
// Store a number.
var number = 10;

// Check whether the remainder is zero.
console.log(number % 2 === 0);
```

Output:

```text
true
```

---

# 3.4 Math.floor()

`Math.floor()` returns the greatest integer less than or equal to the given number.

```javascript
// Divide 10 by 3.
var result = 10 / 3;

// Return the floor value.
console.log(Math.floor(result));
```

Output:

```text
3
```

---

# 3.5 Comparison Operators

Comparison operators compare values and return a boolean result.

```javascript
// Declare the first number.
var a = 10;

// Declare the second number.
var b = 20;

// Check whether a is less than b.
console.log(a < b);

// Check whether a is greater than b.
console.log(a > b);

// Check whether a is less than or equal to b.
console.log(a <= b);

// Check whether a is greater than or equal to b.
console.log(a >= b);

// Check strict equality.
console.log(a === b);

// Check inequality.
console.log(a != b);
```

Output:

```text
true
false
true
false
false
true
```

---

# 3.6 `==` vs `===`

## `==`

Loose equality can perform type conversion.

```javascript
// Compare a number with a numeric string using loose equality.
console.log(10 == "10");
```

Output:

```text
true
```

## `===`

Strict equality checks both value and type.

```javascript
// Compare a number with a numeric string using strict equality.
console.log(10 === "10");
```

Output:

```text
false
```

### Best practice

Prefer `===` and `!==` in modern JavaScript because they avoid unexpected type coercion.

---

# 3.7 Logical Operators

Logical operators combine conditions.

## AND – `&&`

Both conditions must be true.

```javascript
// Declare the first number.
var c = 20;

// Declare the second number.
var d = 30;

// Check whether both conditions are true.
console.log(c > d && c < d);
```

Output:

```text
false
```

## OR – `||`

At least one condition must be true.

```javascript
// Check whether either condition is true.
console.log(c > d || c < d);
```

Output:

```text
true
```

## NOT – `!`

`!` reverses a boolean result.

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

# 3.8 Increment Operator

The increment operator increases a value by one.

## Post-increment

```javascript
// Declare the variable with the value 7.
var s = 7;

// Use the current value first and increment afterward.
console.log(s++);
```

` s++ ` means:

1. Use the current value.
2. Increment afterward.

## Pre-increment

```javascript
// Declare the variable with the value 7.
var s = 7;

// Increment first and then use the updated value.
console.log(++s);
```

`++s` means:

1. Increment first.
2. Use the updated value.

---

# 3.9 Decrement Operator

The decrement operator decreases a value by one.

## Post-decrement

```javascript
// Declare the variable with the value 7.
var s = 7;

// Use the current value first and decrement afterward.
console.log(s--);
```

## Pre-decrement

```javascript
// Declare the variable with the value 7.
var s = 7;

// Decrement first and then use the updated value.
console.log(--s);
```

---

# 3.10 Mixed Increment/Decrement Expression

Consider:

```javascript
// Declare the variable with the value 10.
var m = 10;

// Evaluate the mixed expression.
console.log(++m + --m - m++);
```

Step-by-step:

```text
Initial m = 10

++m → 11
--m → 10
m++ → uses 10, then m becomes 11

11 + 10 - 10
= 11
```

Final result:

```text
11
```

### Interview rule

```text
Pre  → change first, use later
Post → use first, change later
```

---

# 4. var, let and const

JavaScript provides `var`, `let`, and `const` for declaring variables.

---

# 4.1 var

`var`:

- Is function-scoped.
- Allows redeclaration.
- Allows reassignment.
- Does not require initialization.

Example:

```javascript
// Declare the variable.
var mark;

// Assign the value 100.
mark = 100;

// Redeclare the variable.
var mark = 150;

// Reassign the variable.
mark = 200;

// Print the current value.
console.log(mark);
```

Output:

```text
200
```

---

# 4.2 var is Function-Scoped

`var` is not block-scoped.

```javascript
// Start a block.
{
    // Declare a var variable inside the block.
    var name = "Bharath";
}

// Access the variable outside the block.
console.log(name);
```

Output:

```text
Bharath
```

---

# 4.3 let

`let`:

- Is block-scoped.
- Cannot be redeclared in the same scope.
- Can be reassigned.

```javascript
// Declare score and assign 50.
let score = 50;

// Reassign score.
score = 100;

// Print score.
console.log(score);
```

Output:

```text
100
```

---

# 4.4 const

`const`:

- Is block-scoped.
- Cannot be redeclared in the same scope.
- Cannot be reassigned.
- Must be initialized during declaration.

```javascript
// Declare a constant password.
const password = 12345;

// Print the constant.
console.log(password);
```

Output:

```text
12345
```

This is invalid:

```javascript
// Declare a constant password.
const password = 12345;

// Attempt to reassign the constant.
password = 54321;
```

---

# 5. var vs let vs const

| Feature | `var` | `let` | `const` |
|---|---|---|---|
| Scope | Function | Block | Block |
| Redeclaration | Yes | No, same scope | No, same scope |
| Reassignment | Yes | Yes | No |
| Initialization required | No | No | Yes |
| Modern recommendation | Generally avoid when possible | Yes | Yes |

---

# 6. Practical Automation Relevance

These fundamentals appear throughout Playwright automation.

### Number

```typescript
// Store the expected number of search results.
let expectedCount: number = 10;
```

### String

```typescript
// Store a username.
let username: string = "Demosalesmanager";
```

### Boolean

```typescript
// Store the expected login status.
let isLoggedIn: boolean = true;
```

### Variables

```typescript
// Declare a value that can be changed.
let environment = "QA";

// Change the environment.
environment = "UAT";
```

Use `const` when the variable reference should not be reassigned:

```typescript
// Store a locator reference.
const loginButton = page.getByRole("button", { name: "Login" });
```

---

# 7. Quick Reference

## Data Types

```text
number
string
boolean
undefined
null
```

## Operators

```text
Assignment       =
Arithmetic       + - * / % **
Comparison       < > <= >= == === !=
Logical          && || !
Increment        ++
Decrement        --
```

## Variable Declaration

```text
var
    Function-scoped
    Redeclare: Yes
    Reassign: Yes

let
    Block-scoped
    Redeclare: No in same scope
    Reassign: Yes

const
    Block-scoped
    Redeclare: No
    Reassign: No
```

# Key Takeaways

- JavaScript is dynamically typed.
- `typeof` is used to inspect the type of a value.
- `undefined` means a value has not been assigned.
- `null` represents intentional absence of a value.
- `typeof null` returns `"object"` due to historical behavior.
- `===` performs strict equality.
- `%` returns the remainder.
- `++` increments and `--` decrements.
- Prefix changes the value before using it.
- Postfix uses the value before changing it.
- `var` is function-scoped.
- `let` and `const` are block-scoped.
- `let` can be reassigned.
- `const` cannot be reassigned.
