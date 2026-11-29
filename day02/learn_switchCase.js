// Define a function to learn conditional-based switch statements.
function learnSwitch() {

    // Store the input number.
    var inputNum = 0;

    // Use true as the switch expression to evaluate conditions.
    switch (true) {

        // Check whether the input number is greater than zero.
        case inputNum > 0:

            // Print that the number is positive.
            console.log("The number is positive");

            // Exit the switch after executing this case.
            break;

        // Check whether the input number is less than zero.
        case inputNum < 0:

            // Print that the number is negative.
            console.log("The number is negative");

            // Exit the switch after executing this case.
            break;

        // Check whether the input number is exactly zero.
        case inputNum === 0:

            // Print that the number is zero.
            console.log("The number is zero");

            // Exit the switch after executing this case.
            break;

        // Execute this case when none of the above conditions are true.
        default:

            // Print that the input is not a valid number.
            console.log("The number is not a valid number");
    }
}

// Call the learnSwitch function.
learnSwitch();