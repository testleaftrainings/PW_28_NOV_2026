# JavaScript — Last 15 Minutes: Interview Questions & Theory

## 1. Asynchronous Programming

### Q1. Does JavaScript support asynchronous programming?

Yes. JavaScript supports asynchronous programming using mechanisms such as timers, callbacks, Promises, and `async/await`.

### Q2. What is the output?

```javascript
// Print the first message immediately.
console.log("Enter username");

// Schedule the password message after 5 seconds.
setTimeout(() => {

    // Print the delayed message.
    console.log("Enter password");

}, 5000);

// Print the click message immediately.
console.log("Click");
```

**Answer:**

```text
Enter username
Click
Enter password
```

### Q3. Why does `Click` print before `Enter password`?

`setTimeout()` schedules its callback asynchronously. The next synchronous statement continues executing without waiting for the timer.

### Q4. What is `async`?

`async` is used to declare an asynchronous function. An async function returns a Promise.

### Q5. What is `await`?

`await` waits for an awaited Promise to settle within an async function.

### Q6. Why is `await` commonly used in Playwright?

Playwright actions are asynchronous. `await` makes the test wait for an action such as navigation, filling, or clicking to complete before proceeding.

---

## 2. Odd and Even Numbers

### Q7. How do you identify an even number?

Use:

```javascript
// Check whether the number is divisible by 2.
if (number % 2 === 0) {
    // The number is even.
}
```

### Q8. How do you identify an odd number?

Use:

```javascript
// Check whether the number is not divisible by 2.
if (number % 2 !== 0) {
    // The number is odd.
}
```

### Q9. Write a program to print odd and even numbers separately.

```javascript
// Print the heading for odd numbers.
console.log("Odd Numbers");

// Loop from 1 to 20.
for (var i = 1; i <= 20; i++) {

    // Check whether the current number is odd.
    if (i % 2 !== 0) {

        // Print the odd number.
        console.log(i);
    }
}

// Print the heading for even numbers.
console.log("Even Numbers");

// Loop from 1 to 20.
for (var i = 1; i <= 20; i++) {

    // Check whether the current number is even.
    if (i % 2 === 0) {

        // Print the even number.
        console.log(i);
    }
}
```

---

## 3. `break`

### Q10. What does `break` do?

`break` completely terminates the current loop or switch statement.

### Q11. What is the output?

```javascript
// Start the loop from 1 and continue until 5.
for (let i = 1; i <= 5; i++) {

    // Stop the loop when i becomes 3.
    if (i === 3) {
        break;
    }

    // Print the current value.
    console.log(i);
}
```

**Answer:**

```text
1
2
```

### Q12. Does `break` skip one iteration?

No. It stops the loop completely.

---

## 4. `continue`

### Q13. What does `continue` do?

It skips the current iteration and moves to the next iteration.

### Q14. What is the output?

```javascript
// Start the loop from 1 and continue until 5.
for (let i = 1; i <= 5; i++) {

    // Skip the iteration when i is 3.
    if (i === 3) {
        continue;
    }

    // Print the current value.
    console.log(i);
}
```

**Answer:**

```text
1
2
4
5
```

### Q15. Difference between `break` and `continue`?

| `break` | `continue` |
|---|---|
| Stops the loop | Skips current iteration |
| No further iterations execute | Next iteration executes |

---

## 5. `for` Loop

### Q16. What are the three parts of a `for` loop?

```javascript
for (initialization; condition; increment/decrement) {
    // statements
}
```

### Q17. What is the output?

```javascript
// Start the loop from 0 and continue while i is less than 5.
for (let i = 0; i < 5; i++) {

    // Print the current value.
    console.log(i);
}
```

**Answer:**

```text
0
1
2
3
4
```

### Q18. How do you print numbers from 5 to 1?

```javascript
// Start from 5 and decrement until 1.
for (let i = 5; i >= 1; i--) {

    // Print the current number.
    console.log(i);
}
```

---

## 6. Hoisting and TDZ

### Q19. What is hoisting?

Hoisting is JavaScript's behavior of processing declarations before executing code within their applicable scope.

### Q20. What happens with `var`?

A `var` declaration is hoisted and initialized with `undefined`.

```javascript
// Declare the variable.
var num;

// Print the variable before assigning a value.
console.log(num);

// Assign the value.
num = 10;
```

**Answer:**

```text
undefined
```

### Q21. What happens with `let` or `const` before initialization?

Accessing them before initialization causes a `ReferenceError` because they are in the Temporal Dead Zone.

```javascript
// Try to access the variable before initialization.
console.log(num);

// Declare and initialize the variable.
const num = 10;
```

### Q22. What is the Temporal Dead Zone?

The TDZ is the period where a `let` or `const` variable has been created in its scope but cannot be accessed until initialization is executed.

### Q23. Are `let` and `const` hoisted?

Their declarations are processed during scope creation, but they are not initialized for use before their declaration is reached. Therefore, accessing them before initialization causes a TDZ `ReferenceError`.

---

## 7. Conditional Statements

### Q24. What is the purpose of `if`?

It executes a block when a condition is true.

### Q25. What is `else if`?

It provides another condition to check when the previous condition is false.

### Q26. What is `else`?

It executes when all previous conditions are false.

### Q27. Write a positive, negative, or zero program.

```javascript
// Store the input number.
var inputNumber = 0;

// Check whether the number is negative.
if (inputNumber < 0) {

    // Print the negative message.
    console.log("The number is negative");

// Check whether the number is positive.
} else if (inputNumber > 0) {

    // Print the positive message.
    console.log("The number is positive");

// Execute when the number is zero.
} else {

    // Print the zero message.
    console.log("The number is zero");
}
```

---

## 8. `var`, `let`, `const`

### Q28. What is the scope of `var`?

Function scope.

### Q29. What is the scope of `let`?

Block scope.

### Q30. What is the scope of `const`?

Block scope.

### Q31. What is the output?

```javascript
// Define a function.
function learnVarLetConst() {

    // Declare the outer variable.
    var num = 100;

    // Create a block.
    if (true) {

        // Redeclare the same var variable.
        var num = 10;

        // Print the value.
        console.log(num);
    }

    // Print the value outside the block.
    console.log(num);
}

// Call the function.
learnVarLetConst();
```

**Answer:**

```text
10
10
```

### Q32. Why are both values 10?

Because `var` is function-scoped. The `var num` inside the `if` block refers to the same function-scoped variable.

### Q33. What happens if `let` is used instead?

The output becomes:

```text
10
100
```

because `let` is block-scoped.

### Q34. Can `let` be reassigned?

Yes.

### Q35. Can `let` be redeclared in the same scope?

No.

### Q36. Can `const` be reassigned?

No.

### Q37. Can `const` be redeclared in the same scope?

No.

---

## 9. `switch(true)`

### Q38. What is `switch(true)`?

It is a condition-based switch pattern where each `case` is evaluated as a Boolean expression.

### Q39. What is the output?

```javascript
// Store the input number.
var inputNum = 0;

// Use true as the switch expression.
switch (true) {

    // Check whether the number is positive.
    case inputNum > 0:

        // Print the positive message.
        console.log("The number is positive");

        // Exit the switch.
        break;

    // Check whether the number is negative.
    case inputNum < 0:

        // Print the negative message.
        console.log("The number is negative");

        // Exit the switch.
        break;

    // Check whether the number is zero.
    case inputNum === 0:

        // Print the zero message.
        console.log("The number is zero");

        // Exit the switch.
        break;

    // Handle all other cases.
    default:

        // Print the invalid-number message.
        console.log("The number is not a valid number");
}
```

**Answer:**

```text
The number is zero
```

### Q40. Why is `break` used in a switch?

It exits the switch after the matching case so execution does not continue into subsequent cases.

---

## 10. Scenario-Based Questions

### Q41. You want to stop a loop when a value is found. What do you use?

`break`.

### Q42. You want to ignore one record but continue processing the remaining records. What do you use?

`continue`.

### Q43. You want to print only even numbers. What condition do you use?

`number % 2 === 0`.

### Q44. Why can `var` be accessed outside an `if` block?

Because `var` is function-scoped, not block-scoped.

### Q45. Why can't a `let` variable declared inside an `if` block be accessed outside it?

Because `let` is block-scoped.

### Q46. Why does `var` give `undefined` before assignment?

Because the declaration is hoisted and initialized with `undefined`.

### Q47. Why does `const` before initialization cause a `ReferenceError`?

Because the variable is in the Temporal Dead Zone until initialization.

### Q48. Why does `Click` execute before `Enter password` in the `setTimeout()` example?

Because the timer callback is asynchronous and the synchronous `console.log("Click")` continues immediately.

---

## 11. Rapid-Fire Revision

1. **`break`?** → Stops the loop completely.
2. **`continue`?** → Skips the current iteration.
3. **`var` scope?** → Function scope.
4. **`let` scope?** → Block scope.
5. **`const` scope?** → Block scope.
6. **`var` before assignment?** → `undefined`.
7. **`let`/`const` before initialization?** → TDZ and `ReferenceError`.
8. **Even-number condition?** → `number % 2 === 0`.
9. **Odd-number condition?** → `number % 2 !== 0`.
10. **Forward loop?** → `i++`.
11. **Reverse loop?** → `i--`.
12. **`async`?** → Declares an asynchronous function.
13. **`await`?** → Waits for an awaited Promise within an async function.
14. **`setTimeout()`?** → Schedules a callback after a delay.
15. **`switch(true)`?** → Evaluates condition-based cases.
16. **`break` in switch?** → Exits the switch after a matching case.
17. **TDZ?** → Period before `let`/`const` initialization where access is not allowed.
