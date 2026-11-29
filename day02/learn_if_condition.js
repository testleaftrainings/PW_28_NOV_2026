// Define a function to check whether a number is positive, negative, or zero.
function learnIf() {

    // Store the input number.
    var inputNumber = 0;

    // Check whether the number is less than zero.
    if (inputNumber < 0) {

        // Print that the number is negative.
        console.log("The number is negative");

    // Check whether the number is greater than zero.
    } else if (inputNumber > 0) {

        // Print that the number is positive.
        console.log("The number is positive");

    // Execute this block when the number is neither positive nor negative.
    } else {

        // Print that the number is zero.
        console.log("The number is zero");
    }
}

// Call the learnIf function.
learnIf();