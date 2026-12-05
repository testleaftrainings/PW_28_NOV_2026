
// ======================================================
// JAVASCRIPT ARRAYS
// ======================================================


// ------------------------------------------------------
// 1. ARRAY DECLARATION
// ------------------------------------------------------

// Declare an array containing five marks.
// Index:       0   1   2   3   4
let marks = [100, 70, 60, 80, 50];


// ------------------------------------------------------
// 2. ARRAY LENGTH
// ------------------------------------------------------

// Get the total number of elements in the array.
const arrayLength = marks.length;

// Print the total number of elements.
console.log(arrayLength);

// Length is always one greater than the last index.
// Length = 5
// Last index = 4


// ------------------------------------------------------
// 3. RETRIEVE AN ELEMENT USING INDEX
// ------------------------------------------------------

// Retrieve the element at index 5.
// Since the array has indexes 0 to 4, the result is undefined.
console.log(marks[5]);


// ------------------------------------------------------
// 4. RETRIEVE ALL ARRAY ELEMENTS
// ------------------------------------------------------

// Print the complete array.
console.log(marks);


// ------------------------------------------------------
// 5. ITERATE AN ARRAY USING FOR LOOP
// ------------------------------------------------------

// Start from index 0 and iterate until the last valid index.
for (let i = 0; i < marks.length; i++) {

    // Retrieve and print the element at the current index.
    console.log(marks[i]);
}


// ------------------------------------------------------
// 6. push() METHOD
// ------------------------------------------------------

// Add one or more elements to the end of the array.
marks.push(65, 75);

// Print the updated array.
console.log(marks);


// ------------------------------------------------------
// 7. unshift() METHOD
// ------------------------------------------------------

// Add one or more elements to the beginning of the array.
marks.unshift(10, 20);

// Print the updated array.
console.log(marks);


// ------------------------------------------------------
// 8. pop() METHOD
// ------------------------------------------------------

// Remove the last element from the array.
marks.pop();

// Print the updated array.
console.log(marks);


// ------------------------------------------------------
// 9. shift() METHOD
// ------------------------------------------------------

// Remove the first element from the array.
marks.shift();

// Print the updated array.
console.log(marks);


// ------------------------------------------------------
// 10. slice() METHOD
// ------------------------------------------------------

// Extract elements from index 2 up to (but excluding) index 5.
let slicedArray = marks.slice(2, 5);

// Print the extracted elements.
console.log(slicedArray);

// Print the original array to verify that it is unchanged.
console.log(marks);


// ------------------------------------------------------
// 11. splice() METHOD
// ------------------------------------------------------

// Remove 4 elements starting from index 2.
let splicedArray = marks.splice(2, 4);

// Print the removed elements.
console.log(splicedArray);

// Print the original array after removing the elements.
console.log(marks);


// ------------------------------------------------------
// 12. SORT STRING ELEMENTS
// ------------------------------------------------------

// Declare an array containing course names.
let course = ["Playwright", "Selenium", "GenAI"];

// Sort the string elements in alphabetical order.
course.sort();

// Print the sorted array.
console.log(course);


// ------------------------------------------------------
// 13. SORT NUMBERS IN ASCENDING ORDER
// ------------------------------------------------------

// Declare an array containing numbers.
let scores = [20, 40, 10, 30, 60, 50];

// Sort the numbers in ascending order using a compare function.
scores.sort((a, b) => a - b);

// Print the sorted array.
console.log(scores);


// ------------------------------------------------------
// 14. SORT NUMBERS IN DESCENDING ORDER
// ------------------------------------------------------

// Sort the numbers in descending order using a compare function.
scores.sort((a, b) => b - a);

// Print the sorted array.
console.log(scores);
