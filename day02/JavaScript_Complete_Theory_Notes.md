# JavaScript — Last 15 Minutes: Complete Theory & Reference Notes

## 1. Asynchronous Programming

JavaScript supports asynchronous programming. An asynchronous operation can be scheduled while the program continues executing other synchronous statements.

### Example

```javascript
// Print the username message immediately.
console.log("Enter username");

// Schedule the password message to execute after 5 seconds.
setTimeout(() => {

    // Print the password message after the delay.
    console.log("Enter password");

}, 5000);

// Print the click message immediately.
console.log("Click");
```

### Output order

```text
Enter username
Click
Enter password
```

`setTimeout()` schedules the callback. The next synchronous statement does not wait for the timer.

### `async` and `await`

`async` is used to define an asynchronous function. `await` is used inside an async function to wait for an asynchronous operation, commonly a Promise.

In Playwright, this pattern is common:

```typescript
// Define a Playwright test.
test("Login test", async ({ page }) => {

    // Wait for navigation to complete.
    await page.goto("https://example.com");

    // Wait for the username to be entered.
    await page.getByLabel("Username").fill("DemoUser");

    // Wait for the password to be entered.
    await page.getByLabel("Password").fill("DemoPassword");

    // Wait for the login button click to complete.
    await page.getByRole("button", { name: "Login" }).click();
});
```

---

## 2. Odd and Even Numbers

The `%` operator returns the remainder.

- Even number: `number % 2 === 0`
- Odd number: `number % 2 !== 0`

### Print odd and even numbers separately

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

## 3. `break` Statement

`break` completely stops the current loop.

```javascript
// Define a function to learn the break statement.
function learnBreak() {

    // Start the loop from 1 and continue until 5.
    for (let i = 1; i <= 5; i++) {

        // Check whether the current value is 3.
        if (i === 3) {

            // Stop the loop completely.
            break;
        }

        // Print the current value.
        console.log(i);
    }
}

// Call the function.
learnBreak();
```

### Output

```text
1
2
```

Execution stops when `i` becomes `3`.

---

## 4. `continue` Statement

`continue` skips only the current iteration and then continues with the next iteration.

```javascript
// Define a function to learn the continue statement.
function learnBreak() {

    // Start the loop from 1 and continue until 5.
    for (let i = 1; i <= 5; i++) {

        // Check whether the current value is 3.
        if (i === 3) {

            // Skip the current iteration.
            continue;
        }

        // Print the current value.
        console.log(i);
    }
}

// Call the function.
learnBreak();
```

### Output

```text
1
2
4
5
```

### `break` vs `continue`

| Statement | Meaning |
|---|---|
| `break` | Stops the loop completely |
| `continue` | Skips only the current iteration |

---

## 5. `for` Loop — 1 to 5

```javascript
// Start the loop from 1 and continue until 5.
for (let i = 1; i <= 5; i++) {

    // Print the current value.
    console.log(i);
}
```

Output:

```text
1
2
3
4
5
```

### Important point

This loop:

```javascript
for(let i=0;i<5;i++){
    console.log(i);
}
```

prints:

```text
0
1
2
3
4
```

because it starts at `0` and uses `i < 5`.

---

## 6. `for` Loop — 5 to 1

```javascript
// Start the loop from 5 and continue until 1.
for (let i = 5; i >= 1; i--) {

    // Print the current value.
    console.log(i);
}
```

Output:

```text
5
4
3
2
1
```

---

## 7. Hoisting and Temporal Dead Zone

Hoisting refers to JavaScript processing declarations before executing code within their applicable scope.

### `var`

`var` is function-scoped. A `var` declaration is hoisted and initialized with `undefined`.

```javascript
// Declare the variable using var.
var num;

// Access the variable before assigning a value.
console.log(num);

// Assign the value 10.
num = 10;
```

Output:

```text
undefined
```

### `let` and `const`

`let` and `const` are block-scoped. They are hoisted but remain uninitialized until their declaration is reached. Accessing them before initialization causes a Temporal Dead Zone error.

```javascript
// Try to access the const variable before initialization.
console.log(num);

// Declare and initialize the const variable.
const num = 10;
```

Result:

```text
ReferenceError: Cannot access 'num' before initialization
```

### Quick comparison

| Keyword | Scope | Hoisting behavior before initialization |
|---|---|---|
| `var` | Function | `undefined` |
| `let` | Block | TDZ |
| `const` | Block | TDZ |

---

## 8. `if`, `else if`, `else`

Conditional statements execute different blocks based on conditions.

### Positive, negative, or zero

```javascript
// Define a function to check whether a number is positive, negative, or zero.
function learnIf() {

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

    // Execute when the number is neither negative nor positive.
    } else {

        // Print the zero message.
        console.log("The number is zero");
    }
}

// Call the function.
learnIf();
```

Output:

```text
The number is zero
```

---

## 9. `var`, `let`, and `const`

### `var` is function-scoped

```javascript
// Define a function to learn var scope.
function learnVarLetConst() {

    // Declare the function-scoped variable.
    var num = 100;

    // Create a block.
    if (true) {

        // Redeclare the same var variable and assign 10.
        var num = 10;

        // Print the current value.
        console.log(num);
    }

    // Print the current value outside the block.
    console.log(num);
}

// Call the function.
learnVarLetConst();
```

Output:

```text
10
10
```

The `var num = 10` inside the `if` block refers to the same function-scoped variable.

### `let` is block-scoped

```javascript
// Define a function to demonstrate block scope.
function learnLet() {

    // Declare the outer block-scoped variable.
    let num = 100;

    // Create a block.
    if (true) {

        // Declare a separate inner block-scoped variable.
        let num = 10;

        // Print the inner value.
        console.log(num);
    }

    // Print the outer value.
    console.log(num);
}

// Call the function.
learnLet();
```

Output:

```text
10
100
```

### Scope summary

| Keyword | Scope | Same-scope redeclaration | Reassignment |
|---|---|---|---|
| `var` | Function | Allowed | Allowed |
| `let` | Block | Not allowed | Allowed |
| `const` | Block | Not allowed | Not allowed |

---

## 10. Conditional-Based `switch(true)`

`switch(true)` is a condition-based switch pattern. Each `case` contains a Boolean condition.

```javascript
// Define a function to learn conditional-based switch statements.
function learnSwitch() {

    // Store the input number.
    var inputNum = 0;

    // Use true as the switch expression.
    switch (true) {

        // Check whether the input number is positive.
        case inputNum > 0:

            // Print the positive message.
            console.log("The number is positive");

            // Exit the switch.
            break;

        // Check whether the input number is negative.
        case inputNum < 0:

            // Print the negative message.
            console.log("The number is negative");

            // Exit the switch.
            break;

        // Check whether the input number is exactly zero.
        case inputNum === 0:

            // Print the zero message.
            console.log("The number is zero");

            // Exit the switch.
            break;

        // Handle cases where none of the conditions are true.
        default:

            // Print the invalid-number message.
            console.log("The number is not a valid number");
    }
}

// Call the function.
learnSwitch();
```

Output:

```text
The number is zero
```

### How `switch(true)` works

Each case is evaluated as a Boolean expression:

```text
inputNum > 0   → true / false
inputNum < 0   → true / false
inputNum === 0 → true / false
```

The first case that evaluates to `true` is executed.

---

## 11. Quick Revision

### Asynchronous Programming

- `setTimeout()` schedules a callback after a delay.
- Synchronous statements can execute before the delayed callback.
- `async` defines an asynchronous function.
- `await` waits for an awaited asynchronous operation.

### Loops

- `i++` moves the loop forward.
- `i--` moves the loop backward.
- `break` stops the loop.
- `continue` skips the current iteration.

### Hoisting

- `var` is function-scoped and gives `undefined` before assignment.
- `let` and `const` are block-scoped.
- `let` and `const` remain in the TDZ before initialization.

### Conditions

- `if` checks a condition.
- `else if` checks another condition when the previous condition is false.
- `else` executes when previous conditions are false.
- `switch(true)` can evaluate conditional cases.

### Scope

- `var` → function scope
- `let` → block scope
- `const` → block scope
