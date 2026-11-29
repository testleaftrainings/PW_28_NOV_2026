// Define a function to learn how the break statement works.
function learnBreak() {

    // Start the loop from 1 and continue until i reaches 5.
    for (let i = 1; i <= 5; i++) {

        // Check whether the current value of i is 3.
        if (i === 3) {

            // Stop the loop completely when i becomes 3.
            break;
        }

        // Print the current value of i.
        console.log(i);
    }
}

// Call the learnBreak function.
learnBreak();