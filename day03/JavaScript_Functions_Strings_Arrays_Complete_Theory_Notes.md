# JavaScript Training Notes: Functions, Parameters, Return Values, Strings and Arrays

## 1. Introduction

This document combines the JavaScript concepts and examples covered in the training programs:

- Functions with parameters
- Return values and return types
- String declaration and String objects
- String comparison and concatenation
- Template literals and type coercion
- Common string properties and methods
- Array declaration, indexing and iteration
- Array methods: `push()`, `unshift()`, `pop()`, `shift()`, `slice()`, `splice()` and `sort()`
- Reversing a string using a `for` loop

The examples use JavaScript syntax and can be executed in a `.js` file using Node.js or in a browser console.

---

# Part A – JavaScript Functions

## 2. What is a function?

A function is a reusable block of code designed to perform a particular task. A function runs when it is called.

### Syntax

```javascript
function functionName() {
    // Statements to execute
}

functionName(); // Function call
```

### Example: Function without parameters and without a return value

```javascript
function add() {
    let a = 20;
    let b = 30;
    let c = a + b;
    console.log(c);
}

add();
```

Output:

```text
50
```

The function performs the calculation and prints the result. It does not explicitly return a value.

## 3. Parameters and arguments

**Parameters** are variable names declared in the function definition. **Arguments** are the actual values supplied when the function is called.

```javascript
function add(a, b) {
    let c = a + b;
    console.log(c);
}

add(10, 20);
add(100, 200);
add(400, 300);
```

Output:

```text
30
300
700
```

Explanation:

| Term | Example | Meaning |
|---|---|---|
| Function name | `add` | Name used to call the function |
| Parameters | `a`, `b` | Inputs declared in the function |
| Arguments | `10`, `20` | Values passed during a call |
| Function call | `add(10, 20)` | Executes the function |

### Example: Login function with parameters

```javascript
function login(username, password) {
    console.log(username);
    console.log(password);
}

login("Demo1", "12345");
login("Demo2", "67890");
```

Output:

```text
Demo1
12345
Demo2
67890
```

The same function can be reused with different input values.

### Benefits of parameters

- Reuse the same function with different data.
- Avoid writing duplicate code.
- Make functions easier to maintain.
- Separate input data from the operations performed on it.

## 4. Return statement

The `return` statement sends a value from a function back to the code that called it.

```javascript
function addNumbers() {
    let a = 100;
    let b = 200;
    let c = a + b;
    return c;
}

console.log(addNumbers());
```

Output:

```text
300
```

### Execution flow

1. `console.log(addNumbers())` calls the function.
2. The function creates `a` and `b`.
3. It calculates `c = 100 + 200`.
4. `return c` sends `300` back to the caller.
5. `console.log()` displays the returned value.

### Store a returned value in a variable

```javascript
function addNumbers() {
    let a = 100;
    let b = 200;
    return a + b;
}

let result = addNumbers();
console.log(result);
```

Output:

```text
300
```

## 5. `console.log()` versus `return`

| `console.log()` | `return` |
|---|---|
| Displays a value in the console. | Sends a value back to the caller. |
| Does not make the displayed value the function's return value. | Makes the returned value available to the calling code. |
| Useful for output and debugging. | Useful when another part of the program needs the result. |

Example:

```javascript
function add() {
    let result = 10 + 20;
    console.log(result);
}

let value = add();
console.log(value);
```

Output:

```text
30
undefined
```

The function prints `30`, but because it has no `return` statement, the function call evaluates to `undefined`.

## 6. JavaScript return values and TypeScript return types

JavaScript is dynamically typed. It does not require a return-type annotation in a function declaration.

```javascript
function getName() {
    return "Rajesh";
}
```

In TypeScript, a return type can be explicitly declared:

```typescript
function getName(): string {
    return "Rajesh";
}

function add(a: number, b: number): number {
    return a + b;
}

function printMessage(): void {
    console.log("Hello");
}
```

Important distinctions:

- `string` and `number` describe the returned value's type in TypeScript.
- `void` is a TypeScript return-type annotation indicating that the function does not return a meaningful value.
- `undefined` is the value returned by a JavaScript function that completes without an explicit return value.
- Do not write `function add(): void` in a plain JavaScript `.js` file; that annotation is TypeScript syntax.

---

# Part B – JavaScript Strings

## 7. What is a string?

A string is a sequence of characters. Examples include `"Testleaf"`, `"Vineeth"` and `"Playwright"`.

JavaScript supports primitive strings and String objects.

## 8. String literal

A string literal creates a primitive string using quotes.

```javascript
let company = "Testleaf";
let firstName = 'Vineeth';
```

Both single and double quotes can be used.

## 9. String object

The `String` constructor with `new` creates a String object.

```javascript
let companyName = new String("Testleaf");
```

For ordinary string handling, string literals are recommended. String objects behave differently during comparisons because they are objects.

## 10. String literal versus String object

```javascript
let str1 = "playwright";
let str2 = "playwright";

console.log(typeof str1);
console.log(str1 === str2);

let str3 = new String("playwright");
let str4 = new String("playwright");

console.log(typeof str3);
console.log(str3 === str4);
```

Output:

```text
string
true
object
false
```

Explanation:

- `typeof str1` is `"string"` because it is a primitive.
- `str1 === str2` is `true` because primitive strings with the same characters compare by value.
- `typeof str3` is `"object"` because `new String()` creates an object.
- `str3 === str4` is `false` because each constructor call creates a distinct object and strict equality compares object identity.

### Comparing their types

```javascript
console.log(typeof str1 === typeof str3);
```

Output:

```text
false
```

The values being compared are `"string"` and `"object"`.

## 11. String concatenation

Concatenation means joining strings using the `+` operator.

```javascript
let firstname = "Rajesh";
let lastname = "Kumar";

console.log(firstname + lastname);
console.log(firstname + " " + lastname);
console.log("My firstname is " + firstname + " and my lastname is " + lastname);
```

Output:

```text
RajeshKumar
Rajesh Kumar
My firstname is Rajesh and my lastname is Kumar
```

A space must be added explicitly when it is required between the names.

## 12. Template literals

Template literals use backticks and allow expressions to be embedded with `${}`.

```javascript
let firstname = "Rajesh";
let lastname = "Kumar";

console.log(`My firstname is ${firstname} and my lastname is ${lastname}`);
```

Output:

```text
My firstname is Rajesh and my lastname is Kumar
```

### Concatenation versus template literals

| Concatenation | Template literal |
|---|---|
| Uses the `+` operator. | Uses backticks. |
| Variables are joined using `+`. | Expressions are embedded using `${}`. |
| Can become difficult to read in long strings. | Often easier to read for strings containing variables. |

Template literals can also span multiple lines.

## 13. Type coercion

Type coercion is JavaScript's conversion of a value from one type to another during an operation.

```javascript
let a = "30";
let b = 20;

console.log(typeof a + b);
console.log(typeof a - b);
console.log(a - b);
```

Output:

```text
string20
NaN
10
```

Explanation:

1. `typeof a` evaluates to the string `"string"`.
2. `"string" + 20` performs concatenation and produces `"string20"`.
3. `"string" - 20` attempts numeric conversion. Since `"string"` is not a numeric string, the result is `NaN`.
4. `"30" - 20` converts `"30"` to the number `30`, so the result is `10`.

**Important:** `console.log(typeof a - b)` is not the same as `console.log(a - b)`. The `typeof` operator is evaluated first.

## 14. `length` property

The `length` property returns the number of UTF-16 code units in a string. For ordinary English letters, this generally corresponds to the number of characters.

```javascript
let batchName = "Playwright";
let stringLength = batchName.length;

console.log(stringLength);
```

Output:

```text
10
```

`length` is a property, not a method. Do not write `batchName.length()`.

## 15. `indexOf()` method

`indexOf()` returns the index of the first occurrence of a specified character or substring. Indexing starts at zero.

```javascript
let batchName = "Playwright";
let indexOfA = batchName.indexOf("a");

console.log(indexOfA);
```

Output:

```text
2
```

If the search value is not found, `indexOf()` returns `-1`.

## 16. `charAt()` method

`charAt(index)` returns the character at the specified index.

```javascript
let batchName = "Playwright";
let charAtIndex3 = batchName.charAt(3);

console.log(charAtIndex3);
```

Output:

```text
y
```

The character at index `3` is `y`.

Bracket notation can also retrieve a character:

```javascript
console.log(batchName[3]);
```

## 17. `split()` method

`split(separator)` divides a string into an array using the specified separator.

```javascript
let batch = "Playwright Nov 2026";
let splitedArray = batch.split(" ");

console.log(splitedArray);
console.log(splitedArray[1]);
```

Output:

```text
[ 'Playwright', 'Nov', '2026' ]
Nov
```

The resulting array has three elements:

| Index | Value |
|---:|---|
| 0 | `Playwright` |
| 1 | `Nov` |
| 2 | `2026` |

Note: `split()` does not modify the original string. It returns a new array.

## 18. `substring()` method

`substring(startIndex, endIndex)` extracts characters from the start index up to, but not including, the end index.

```javascript
let emailid = "bharath@gmail.com";
let subString = emailid.substring(0, 7);

console.log(subString);
```

Output:

```text
bharath
```

The start index is included and the end index is excluded.

## 19. `slice()` method

`slice(startIndex, endIndex)` extracts a portion of a string. It supports negative indexes, which count from the end.

```javascript
let emailid = "bharath@gmail.com";
let sliceString = emailid.slice(0, -10);

console.log(sliceString);
```

Output:

```text
bharath@
```

### `substring()` versus `slice()`

| Feature | `substring()` | `slice()` |
|---|---|---|
| Positive indexes | Supported | Supported |
| Negative indexes | Treated as `0` | Count from the end |
| End index | Excluded | Excluded |
| Returns extracted text | Yes | Yes |

## 20. Reversing a string using a reverse `for` loop

A string can be reversed by reading its characters from the last index to the first and appending them to a new string.

### Approach 1: Using `charAt()`

```javascript
let name = "vineeth";
let reversedName = "";

for (let i = name.length - 1; i >= 0; i--) {
    reversedName = reversedName + name.charAt(i);
}

console.log(reversedName);
```

Output:

```text
hteeniv
```

Execution trace:

| Iteration | Index | Character | Reversed result |
|---:|---:|---|---|
| 1 | 6 | h | h |
| 2 | 5 | t | ht |
| 3 | 4 | e | hte |
| 4 | 3 | e | htee |
| 5 | 2 | n | hteen |
| 6 | 1 | i | hteeni |
| 7 | 0 | v | hteeniv |

### Approach 2: Using bracket notation

```javascript
let name = "vineeth";
let reversedName = "";

for (let i = name.length - 1; i >= 0; i--) {
    reversedName = reversedName + name[i];
}

console.log(reversedName);
```

Output:

```text
hteeniv
```

Both approaches work for this example. JavaScript strings are immutable, so the code builds a new string instead of changing the original string.

## 21. Additional useful string methods

| Method | Purpose | Example |
|---|---|---|
| `toUpperCase()` | Converts letters to uppercase | `"hello".toUpperCase()` |
| `toLowerCase()` | Converts letters to lowercase | `"HELLO".toLowerCase()` |
| `includes()` | Checks whether a string contains text | `"Playwright".includes("wright")` |
| `startsWith()` | Checks the beginning of a string | `"Playwright".startsWith("Play")` |
| `endsWith()` | Checks the ending of a string | `"Playwright".endsWith("wright")` |
| `trim()` | Removes whitespace from both ends | `" hello ".trim()` |
| `replace()` | Replaces the first matching occurrence | `"hello".replace("h", "H")` |

---

# Part C – JavaScript Arrays

## 22. What is an array?

An array is a data structure used to store multiple values in a single variable. JavaScript arrays are zero-indexed and can hold values of different types.

```javascript
let marks = [100, 70, 60, 80, 50];
```

Index positions:

| Index | Value |
|---:|---:|
| 0 | 100 |
| 1 | 70 |
| 2 | 60 |
| 3 | 80 |
| 4 | 50 |

## 23. Array length

The `length` property returns the number of elements in an array.

```javascript
let marks = [100, 70, 60, 80, 50];

const arrayLength = marks.length;
console.log(arrayLength);
```

Output:

```text
5
```

For this array:

- Length = `5`
- Last valid index = `4`
- Last index = `length - 1`

In a non-empty array, the length is one greater than the last index.

## 24. Retrieve an array element using its index

```javascript
let marks = [100, 70, 60, 80, 50];

console.log(marks[0]);
console.log(marks[2]);
console.log(marks[4]);
console.log(marks[5]);
```

Output:

```text
100
60
50
undefined
```

An index outside the array's valid element positions returns `undefined` when accessed this way.

## 25. Print the complete array

```javascript
let marks = [100, 70, 60, 80, 50];

console.log(marks);
```

## 26. Iterate an array using a `for` loop

```javascript
let marks = [100, 70, 60, 80, 50];

for (let i = 0; i < marks.length; i++) {
    console.log(marks[i]);
}
```

Output:

```text
100
70
60
80
50
```

Execution:

1. `i` starts at `0`.
2. The condition checks whether `i < marks.length`.
3. `marks[i]` retrieves the current element.
4. `i++` increments the index.
5. The loop stops when `i` reaches `marks.length`.

## 27. `push()` method

`push()` adds one or more elements to the end of an array. It modifies the original array and returns the new length.

```javascript
let marks = [100, 70, 60, 80, 50];

marks.push(65, 75);

console.log(marks);
```

Output:

```text
[100, 70, 60, 80, 50, 65, 75]
```

## 28. `unshift()` method

`unshift()` adds one or more elements to the beginning of an array. It modifies the original array and returns the new length.

```javascript
let marks = [100, 70, 60, 80, 50];

marks.unshift(10, 20);

console.log(marks);
```

Output:

```text
[10, 20, 100, 70, 60, 80, 50]
```

## 29. `pop()` method

`pop()` removes the last element from an array. It modifies the original array and returns the removed element.

```javascript
let marks = [100, 70, 60, 80, 50];

let removedValue = marks.pop();

console.log(removedValue);
console.log(marks);
```

Output:

```text
50
[100, 70, 60, 80]
```

## 30. `shift()` method

`shift()` removes the first element from an array. It modifies the original array and returns the removed element.

```javascript
let marks = [100, 70, 60, 80, 50];

let removedValue = marks.shift();

console.log(removedValue);
console.log(marks);
```

Output:

```text
100
[70, 60, 80, 50]
```

## 31. `slice()` method

`slice(startIndex, endIndex)` returns a shallow copy of a selected portion of an array. The end index is excluded. It does not modify the original array.

```javascript
let marks = [20, 100, 70, 60, 80, 50, 65];

let slicedArray = marks.slice(2, 5);

console.log(slicedArray);
console.log(marks);
```

Output:

```text
[70, 60, 80]
[20, 100, 70, 60, 80, 50, 65]
```

Indexes selected: `2`, `3` and `4`.

## 32. `splice()` method

`splice()` can remove, insert or replace elements in an array. It modifies the original array and returns an array containing the removed elements.

### Syntax

```javascript
array.splice(startIndex, deleteCount, item1, item2, ...);
```

- `startIndex`: position where the change begins.
- `deleteCount`: number of elements to remove.
- Additional items: optional values to insert at that position.

### Example: Remove elements

```javascript
let marks = [20, 100, 70, 60, 80, 50, 65];

let splicedArray = marks.splice(2, 4);

console.log(splicedArray);
console.log(marks);
```

Output:

```text
[70, 60, 80, 50]
[20, 100, 65]
```

Four elements starting at index `2` are removed.

### Example: Insert elements without deleting

```javascript
let numbers = [10, 20, 50, 60];

numbers.splice(2, 0, 30, 40);

console.log(numbers);
```

Output:

```text
[10, 20, 30, 40, 50, 60]
```

### Example: Replace deleted elements

```javascript
let numbers = [10, 20, 50, 60];

numbers.splice(2, 1, 30, 40);

console.log(numbers);
```

Output:

```text
[10, 20, 30, 40, 60]
```

The element at index `2` is removed and `30`, `40` are inserted at that position.

## 33. `slice()` versus `splice()`

| Feature | `slice()` | `splice()` |
|---|---|---|
| Main purpose | Extracts a portion | Adds, removes or replaces elements |
| Changes original array | No | Yes |
| Returns | Selected elements | Removed elements |
| End argument | End index, excluded | Number of elements to delete |
| Can insert elements | No | Yes |

## 34. `sort()` method for strings

`sort()` sorts array elements in place. By default, elements are sorted according to their string representations and Unicode code units.

```javascript
let course = ["Playwright", "Selenium", "GenAI"];

course.sort();

console.log(course);
```

Output:

```text
[ 'GenAI', 'Playwright', 'Selenium' ]
```

## 35. Sorting numbers in ascending order

When sorting numbers, provide a compare function. `(a, b) => a - b` sorts in ascending numeric order.

```javascript
let scores = [20, 40, 10, 30, 60, 50];

scores.sort((a, b) => a - b);

console.log(scores);
```

Output:

```text
[10, 20, 30, 40, 50, 60]
```

### How does the compare function work?

- If the result is negative, `a` is ordered before `b`.
- If the result is positive, `b` is ordered before `a`.
- If the result is zero, their relative order is treated as equal by the comparator.

## 36. Sorting numbers in descending order

`(a, b) => b - a` sorts numbers in descending numeric order.

```javascript
let scores = [20, 40, 10, 30, 60, 50];

scores.sort((a, b) => b - a);

console.log(scores);
```

Output:

```text
[60, 50, 40, 30, 20, 10]
```

**Important:** `sort()` modifies the original array. If the original order must be preserved, sort a copy:

```javascript
let scores = [20, 40, 10, 30, 60, 50];

let ascendingScores = [...scores].sort((a, b) => a - b);

console.log(ascendingScores);
console.log(scores);
```

---

# Part D – Quick Reference

## 37. Function quick reference

| Concept | Meaning |
|---|---|
| Function | Reusable block of code |
| Parameter | Variable declared in the function definition |
| Argument | Actual value passed to a function |
| Function call | Executes the function |
| `return` | Sends a value back to the caller |
| No explicit return | Function returns `undefined` |

## 38. String quick reference

| Property / Method | Purpose |
|---|---|
| `length` | Gets string length |
| `indexOf()` | Finds the first matching index |
| `charAt()` | Gets a character by index |
| `split()` | Splits a string into an array |
| `substring()` | Extracts part of a string |
| `slice()` | Extracts part of a string; supports negative indexes |
| `toUpperCase()` | Converts to uppercase |
| `toLowerCase()` | Converts to lowercase |
| `includes()` | Checks whether text exists |
| `trim()` | Removes whitespace from both ends |

## 39. Array quick reference

| Property / Method | Purpose | Modifies original array? |
|---|---|---|
| `length` | Gets number of elements | No |
| `push()` | Adds at the end | Yes |
| `unshift()` | Adds at the beginning | Yes |
| `pop()` | Removes from the end | Yes |
| `shift()` | Removes from the beginning | Yes |
| `slice()` | Extracts a portion | No |
| `splice()` | Adds, removes or replaces | Yes |
| `sort()` | Sorts elements | Yes |

## 40. Important trainer reminders

1. Explain the difference between parameters and arguments with the `add()` and `login()` examples.
2. Demonstrate that `console.log()` displays a value while `return` sends a value to the caller.
3. Clarify that JavaScript does not use TypeScript-style return-type annotations.
4. Compare primitive strings and String objects using `typeof` and `===`.
5. Explain zero-based indexing before teaching string and array methods.
6. Demonstrate that `length` is a property, not a method.
7. Highlight that `slice()` does not modify the original array, while `splice()` does.
8. Explain why numeric arrays need a compare function with `sort()`.
9. Run the reverse-string example one iteration at a time to demonstrate how the result is built.
10. Ask learners to predict the output before executing each code example.
