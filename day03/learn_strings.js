
// ======================================================
// JAVASCRIPT STRINGS
// ======================================================


// ------------------------------------------------------
// 1. STRING DECLARATION
// ------------------------------------------------------

// A string is a collection or sequence of characters.

// String Literal
// Create a string using double quotes.
let company = "Testleaf";

// String Object / Instantiation
// Create a String object using the new keyword.
let companyName = new String("Testleaf");


// ------------------------------------------------------
// 2. STRING LITERAL VS STRING OBJECT
// ------------------------------------------------------

// Create two primitive strings with the same value.
let str1 = "playwright";
let str2 = "playwright";

// Check the data type of the primitive string.
console.log(typeof str1);

// Compare the primitive string values.
console.log(str1 === str2);

// Create two separate String objects.
let str3 = new String("playwright");
let str4 = new String("playwright");

// Check the data type of the String object.
console.log(typeof str3);

// Compare the object references.
console.log(str3 === str4);

// Print a separator.
console.log("---------------------");

// Compare the data types of the primitive string and String object.
console.log(typeof str1 === typeof str3);


// ------------------------------------------------------
// 3. STRING CONCATENATION
// ------------------------------------------------------

// Declare the first name.
let firstname = "Rajesh";

// Declare the last name.
let lastname = "Kumar";

// Join both strings without a space.
console.log(firstname + lastname);

// Join both strings with a space.
console.log(firstname + " " + lastname);

// Combine strings with additional text.
console.log("My firstname is " + firstname + " and my lastname is " + lastname);


// ------------------------------------------------------
// 4. TEMPLATE LITERAL
// ------------------------------------------------------

// Insert variables into a string using backticks and ${}.
console.log(`My firstname is ${firstname} and my lastname is ${lastname}`);

// Print a separator.
console.log("---------------");


// ------------------------------------------------------
// 5. TYPE COERCION
// ------------------------------------------------------

// Store a string value.
let a = "30";

// Store a number value.
let b = 20;

// Get the data type of a and concatenate it with b.
console.log(typeof a + b); // Output: string20

// Evaluate typeof a first, then subtract b from the string "string".
// The result is NaN because "string" cannot be converted into a number.
console.log(typeof a - b); // Output: NaN

// Subtract b directly from a.
// JavaScript converts the numeric string "30" into the number 30.
console.log(a - b); // Output: 10


// ------------------------------------------------------
// 6. STRING LENGTH
// ------------------------------------------------------

// Declare a string.
let batchName = "Playwright";

// Get the total number of characters.
let stringLength = batchName.length;

// Print the string length.
console.log(stringLength);


// ------------------------------------------------------
// 7. indexOf() METHOD
// ------------------------------------------------------

// Find the first occurrence of the character "a".
let indexOfA = batchName.indexOf("a");

// Print the index of the character.
console.log(indexOfA);


// ------------------------------------------------------
// 8. charAt() METHOD
// ------------------------------------------------------

// Retrieve the character at index 3.
let charAtIndex3 = batchName.charAt(3);

// Print the retrieved character.
console.log(charAtIndex3);


// ------------------------------------------------------
// 9. split() METHOD
// ------------------------------------------------------

// Declare a string containing the batch name, month and year.
let batch = "Playwright Nov 2026";

// Split the string wherever a space occurs.
let splitedArray = batch.split(" ");

// Print the complete array.
console.log(splitedArray);

// Retrieve the element at index 1.
console.log(splitedArray[1]);


// ------------------------------------------------------
// 10. substring() METHOD
// ------------------------------------------------------

// Declare an email ID.
let emailid = "bharath@gmail.com";

// Declare another email ID.
let emailid2 = "vineethrajendran@gmail.com";

// Extract characters from index 0 up to (but excluding) index 7.
let subString = emailid.substring(0, 7);

// Print the extracted substring.
console.log(subString);


// ------------------------------------------------------
// 11. slice() METHOD
// ------------------------------------------------------

// Extract the string from index 0 up to 10 characters from the end.
let sliceString = emailid.slice(0, -10);

// Print the extracted string.
console.log(sliceString);


// ------------------------------------------------------
// 12. REVERSE A STRING USING charAt()
// ------------------------------------------------------

// Declare the string to be reversed.
let name = "vineeth";

// Initialize an empty string to store the reversed result.
let reversedName = "";

// Start from the last index and move towards index 0.
for (let i = name.length - 1; i >= 0; i--) {

    // Retrieve the character at the current index and append it.
    reversedName = reversedName + name.charAt(i);
}

// Print the reversed string.
console.log(reversedName);


// ------------------------------------------------------
// 13. REVERSE A STRING USING BRACKET NOTATION
// ------------------------------------------------------

// Declare another string to be reversed.
let anotherName = "vineeth";

// Initialize an empty string to store the reversed result.
let anotherReversedName = "";

// Start from the last index and move towards index 0.
for (let i = anotherName.length - 1; i >= 0; i--) {

    // Retrieve the character at the current index and append it.
    anotherReversedName = anotherReversedName + anotherName[i];
}

// Print the reversed string.
console.log(anotherReversedName);
